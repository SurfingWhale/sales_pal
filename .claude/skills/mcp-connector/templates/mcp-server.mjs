// The MCP endpoint and its discovery documents, without a web framework: give it a request, send back what it returns.
import { OAuthError } from './mcp-auth.mjs'

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26']
const HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' }

/** Throw this from a tool when the assistant can do something about it. The message is shown to the assistant. */
export class ToolError extends Error {}

/**
 * @param {object} o
 * @param {string} o.baseUrl       https://your-app.example, no slash at the end
 * @param {string} o.consentPath   page in your app where the signed-in user presses "Allow"
 * @param {object} o.auth          from createAuth()
 * @param {Array}  o.tools         [{ name, title, description, inputSchema, write?, destructive?, run(ctx, args) }]
 * @param {string} o.instructions  a few lines of domain rules. No secrets.
 * @param {(uid: string) => Promise<boolean>} [o.limitUser]  false = too many calls
 * @param {(ip: string) => Promise<boolean>} [o.limitIp]     false = too many calls to register and token
 */
export function createMcpServer({ name, version = '1.0.0', baseUrl, consentPath, auth, tools, instructions, limitUser, limitIp, origins = ['https://claude.ai', 'https://claude.com'] }) {
  const resource = `${baseUrl}/api/mcp`, scopes = ['read', 'write']
  const reply = (status, json, headers = {}) => ({ status, headers: { ...HEADERS, ...headers }, json })
  const allowed = scope => tools.filter(t => scope === 'write' || !t.write)
  const describe = t => ({ name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema || { type: 'object', properties: {}, additionalProperties: false },
    annotations: { title: t.title, readOnlyHint: !t.write, destructiveHint: !!t.destructive, openWorldHint: false } })

  async function rpc({ method, headers, body }) {
    if (headers.origin && ![baseUrl, ...origins].includes(headers.origin)) return reply(403, { error: 'Forbidden origin' })
    const who = await auth.authenticate(headers.authorization)
    if (!who) return reply(401, { error: 'invalid_token' }, { 'WWW-Authenticate': `Bearer resource_metadata="${baseUrl}/.well-known/oauth-protected-resource/api/mcp"` })
    if (method !== 'POST') return reply(405, undefined, { Allow: 'POST' })
    if (!body || Array.isArray(body) || body.jsonrpc !== '2.0' || typeof body.method !== 'string') return reply(400, { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request' } })
    if (body.id === undefined) return reply(202)
    const ok = result => reply(200, { jsonrpc: '2.0', id: body.id, result }), err = (code, message) => reply(200, { jsonrpc: '2.0', id: body.id, error: { code, message } })
    const say = (v, isError) => ok({ content: [{ type: 'text', text: typeof v === 'string' ? v : JSON.stringify(v) }], ...(isError ? { isError: true } : {}) })
    if (body.method === 'initialize') return ok({ protocolVersion: VERSIONS.includes(body.params?.protocolVersion) ? body.params.protocolVersion : VERSIONS[0], capabilities: { tools: {} }, serverInfo: { name, version }, instructions })
    if (body.method === 'ping') return ok({})
    if (body.method === 'tools/list') return ok({ tools: allowed(who.scope).map(describe) })
    if (body.method !== 'tools/call') return err(-32601, 'Method not found')
    const tool = allowed(who.scope).find(t => t.name === body.params?.name)   // a read grant cannot reach write tools, listed or not
    if (!tool) return err(-32602, 'Unknown tool')
    if (limitUser && !(await limitUser(who.uid))) return say('Too many requests. Try again later.', true)
    const args = body.params.arguments
    try { return say(await tool.run({ uid: who.uid, by: who.label }, args && typeof args === 'object' && !Array.isArray(args) ? args : {})) }
    catch (e) {
      if (e instanceof ToolError) return say(`${e.message} Nothing was changed.`, true)
      console.error('mcp tool failed', tool.name, e?.message)
      // Unknown failure: a timeout may arrive after the write went through, so do not promise that nothing changed.
      return say('Something went wrong. Check the change history before trying again.', true)
    }
  }

  /** @param route 'mcp' | 'resource' | 'server' | 'register' | 'token'  @param req { method, headers (lowercase), body (parsed), ip } */
  return async function handle(route, req) {
    if (route === 'mcp') return rpc(req)
    if (route === 'resource' || route === 'server') {
      if (req.method !== 'GET') return reply(405)
      return reply(200, route === 'resource'
        ? { resource, authorization_servers: [baseUrl], scopes_supported: scopes, bearer_methods_supported: ['header'], resource_name: name }
        : { issuer: baseUrl, authorization_endpoint: `${baseUrl}${consentPath}`, token_endpoint: `${baseUrl}/api/ai/token`, registration_endpoint: `${baseUrl}/api/ai/register`, scopes_supported: scopes,
          response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'], code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'] })
    }
    if (route !== 'register' && route !== 'token') return reply(404)
    if (req.method !== 'POST') return reply(405)
    if (limitIp && !(await limitIp(req.ip))) return reply(429, { error: 'slow_down' })
    try { return route === 'register' ? reply(201, auth.register(req.body || {})) : reply(200, await auth.token(req.body || {})) }
    catch (e) {
      if (e instanceof OAuthError) return reply(e.status, { error: e.code, error_description: e.message })
      console.error('mcp oauth failed', e?.message)
      return reply(500, { error: 'server_error' })
    }
  }
}
