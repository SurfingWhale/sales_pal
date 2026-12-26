// OAuth 2.1 for one app's own MCP server. The user approves inside the app, the assistant gets a short-lived token.
// Stored: hashes only, in two root collections that no client rule may open: `ai_codes` and `ai_grants`.
import crypto from 'node:crypto'

export const ACCESS_MS = 60 * 60 * 1000
export const REFRESH_MS = 90 * 24 * 60 * 60 * 1000
export const CODE_MS = 5 * 60 * 1000
export const MAX_GRANTS = 10
const REUSE_GRACE_MS = 60 * 1000

export class OAuthError extends Error {
  constructor(code, message, status = 400) { super(message); this.code = code; this.status = status }
}

const str = v => (typeof v === 'string' ? v : '')
const sha = v => crypto.createHash('sha256').update(String(v)).digest('hex')
const random = () => crypto.randomBytes(32).toString('base64url')
const same = (a, b) => { const x = Buffer.from(sha(a)), y = Buffer.from(sha(b)); return crypto.timingSafeEqual(x, y) }
const sameUrl = (a, b) => str(a).replace(/\/$/, '') === str(b).replace(/\/$/, '')

// A fixed list, not "whatever the client registers": registration is open to everyone.
const HOSTED = { 'https://claude.ai/api/mcp/auth_callback': 'Claude', 'https://claude.com/api/mcp/auth_callback': 'Claude' }
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?\/callback$/
const anyPort = uri => str(uri).replace(/^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?\//, 'http://loopback/')

/** @param {{ db: object, resource: string, hosted?: Record<string, string>, now?: () => number }} options */
export function createAuth({ db, resource, hosted = HOSTED, now = Date.now }) {
  const codes = () => db.collection('ai_codes'), grants = () => db.collection('ai_grants')
  const labelOf = uri => (Object.hasOwn(hosted, str(uri)) ? hosted[uri] : LOCAL.test(str(uri)) ? 'Claude on your computer' : '')
  const scopeOf = v => (v === 'write' ? 'write' : 'read')
  const scopeText = v => (v === 'write' ? 'read write' : 'read')
  const checkResource = v => { if (v && !sameUrl(v, resource)) throw new OAuthError('invalid_target', 'This request is for another server.') }

  /** Dynamic client registration. Nothing is stored: the redirect addresses live inside the client id. */
  function register(body = {}) {
    const uris = [...new Set(Array.isArray(body?.redirect_uris) ? body.redirect_uris.map(str) : [])]
    if (!uris.length || uris.length > 5 || !uris.every(labelOf)) throw new OAuthError('invalid_redirect_uri', 'redirect_uris not allowed')
    return {
      client_id: `c1.${Buffer.from(JSON.stringify(uris)).toString('base64url')}`, redirect_uris: uris,
      token_endpoint_auth_method: 'none', grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'],
    }
  }
  function urisOf(clientId) {
    const m = /^c1\.([A-Za-z0-9_-]{4,1500})$/.exec(str(clientId))
    if (!m) return []
    try { const list = JSON.parse(Buffer.from(m[1], 'base64url').toString()); return Array.isArray(list) ? list.filter(labelOf) : [] } catch { return [] }
  }

  /** Check the query string of the consent page before showing anything. */
  function check(q = {}) {
    const redirect = str(q.redirect_uri)
    if (!labelOf(redirect) || !urisOf(q.client_id).some(u => anyPort(u) === anyPort(redirect))) throw new OAuthError('invalid_request', 'Unknown app.')
    if (q.response_type !== 'code') throw new OAuthError('unsupported_response_type', 'Unsupported request.')
    if (q.code_challenge_method !== 'S256' || !/^[A-Za-z0-9_-]{43}$/.test(str(q.code_challenge))) throw new OAuthError('invalid_request', 'PKCE is missing.')
    if (str(q.state).length > 2000) throw new OAuthError('invalid_request', 'The request is too long.')
    checkResource(q.resource)
    return { redirect, clientId: q.client_id, challenge: q.code_challenge, state: str(q.state), label: labelOf(redirect) }
  }
  const back = (r, params) => { const url = new URL(r.redirect); for (const [k, v] of Object.entries({ ...params, ...(r.state ? { state: r.state } : {}) })) url.searchParams.set(k, v); return { redirect: url.toString() } }

  /** The user pressed "Allow". `uid` MUST come from a verified sign-in, never from the request body. */
  async function approve(uid, q, scope) {
    if (!uid) throw new OAuthError('access_denied', 'Sign in first.', 401)
    if (scope !== 'read' && scope !== 'write') throw new OAuthError('invalid_scope', 'Choose what to allow.')
    const r = check(q)
    if ((await list(uid)).length >= MAX_GRANTS) throw new OAuthError('access_denied', 'Too many active grants. Revoke one first.')
    for (const d of (await codes().where('uid', '==', uid).get()).docs) if (d.data().exp < now()) await d.ref.delete()
    const code = random()
    await codes().doc(sha(code)).create({ uid, scope, clientId: r.clientId, redirect: r.redirect, challenge: r.challenge, exp: now() + CODE_MS })
    return back(r, { code })
  }
  const deny = q => back(check(q), { error: 'access_denied' })

  function mint(id) {
    const access = random(), refresh = random()
    return {
      stored: { access: sha(access), accessExp: now() + ACCESS_MS, refresh: sha(refresh), refreshExp: now() + REFRESH_MS },
      sent: { access_token: `at.${id}.${access}`, token_type: 'Bearer', expires_in: ACCESS_MS / 1000, refresh_token: `rt.${id}.${refresh}` },
    }
  }
  const parse = (token, kind) => { const m = new RegExp(`^${kind}\\.([A-Za-z0-9]{16,40})\\.([A-Za-z0-9_-]{43})$`).exec(str(token)); return m ? { id: m[1], secret: m[2] } : null }

  async function token(body = {}) {
    checkResource(body.resource)
    let out
    if (body.grant_type === 'authorization_code') out = await fromCode(body)
    else if (body.grant_type === 'refresh_token') out = await fromRefresh(body)
    else throw new OAuthError('unsupported_grant_type', 'Unsupported grant_type')
    if (!out) throw new OAuthError('invalid_grant', 'Not valid any more')
    return out
  }
  async function fromCode(body) {
    const ref = codes().doc(sha(str(body.code))), grant = grants().doc(), verifier = str(body.code_verifier)
    return db.runTransaction(async trx => {
      const snap = await trx.get(ref)
      if (!snap.exists) return null
      const c = snap.data()
      trx.delete(ref)   // same transaction as the grant: one code, one try, one grant
      const proof = /^[A-Za-z0-9._~-]{43,128}$/.test(verifier) && same(crypto.createHash('sha256').update(verifier).digest('base64url'), c.challenge)
      if (!proof || c.exp < now() || body.client_id !== c.clientId || body.redirect_uri !== c.redirect) return null
      const m = mint(grant.id)
      trx.create(grant, { uid: c.uid, scope: scopeOf(c.scope), clientId: c.clientId, label: labelOf(c.redirect), createdAt: now(), usedAt: now(), ...m.stored })
      return { ...m.sent, scope: scopeText(c.scope) }
    })
  }
  async function fromRefresh(body) {
    const p = parse(body.refresh_token, 'rt')
    if (!p) return null
    const ref = grants().doc(p.id)
    return db.runTransaction(async trx => {
      const snap = await trx.get(ref)
      if (!snap.exists) return null
      const g = snap.data(), hash = sha(p.secret)
      if (g.refreshExp < now() || (body.client_id && body.client_id !== g.clientId)) return null
      if (!same(hash, g.refresh)) {
        // A token that was already replaced is used again: somebody copied it. Two requests at the same moment are fine.
        if (g.prevRefresh && same(hash, g.prevRefresh) && now() - (g.rotatedAt || 0) > REUSE_GRACE_MS) trx.delete(ref)
        return null
      }
      const m = mint(p.id)
      trx.update(ref, { ...m.stored, prevRefresh: g.refresh, rotatedAt: now(), usedAt: now() })
      return { ...m.sent, scope: scopeText(g.scope) }
    })
  }

  /** Authorization header -> { uid, scope, id, label } or null. Reads the grant every time, so revoking works at once. */
  async function authenticate(header) {
    const p = parse(/^Bearer (.+)$/i.exec(str(header))?.[1], 'at')
    if (!p) return null
    const ref = grants().doc(p.id), snap = await ref.get()
    if (!snap.exists) return null
    const g = snap.data()
    if (!g.uid || g.accessExp < now() || !same(sha(p.secret), g.access)) return null
    if (now() - (g.usedAt || 0) > 5 * 60 * 1000) await ref.update({ usedAt: now() }).catch(() => { /* only a "last used" label */ })
    return { uid: g.uid, scope: scopeOf(g.scope), id: p.id, label: g.label || 'AI' }
  }

  async function list(uid) {
    const live = []
    for (const d of (await grants().where('uid', '==', uid).get()).docs) {
      const g = d.data()
      if (g.refreshExp < now()) await d.ref.delete()
      else live.push({ id: d.id, label: g.label || 'AI', scope: scopeOf(g.scope), createdAt: g.createdAt || 0, usedAt: g.usedAt || 0 })
    }
    return live.sort((a, b) => b.usedAt - a.usedAt)
  }
  async function revoke(uid, id) {
    if (!/^[A-Za-z0-9]{16,40}$/.test(str(id))) return false
    const ref = grants().doc(id), snap = await ref.get()
    if (!snap.exists || snap.data().uid !== uid) return false
    await ref.delete()
    return true
  }
  /** Call this when an account is deleted. */
  async function dropAll(uid) {
    for (const c of [grants(), codes()]) for (const d of (await c.where('uid', '==', uid).get()).docs) await d.ref.delete()
  }

  return { register, check, approve, deny, token, authenticate, list, revoke, dropAll }
}
