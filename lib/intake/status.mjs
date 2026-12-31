// GET /api/agentic/status: what AgenticWhale's owner dashboard shows about
// Sales Pal. Only AgenticWhale may ask: the request is signed with the same
// shared secret as /api/inbound (AGENTICWHALE_INBOUND_SECRET), over the text
// `GET /api/agentic/status`, so it can't be passed off as a lead. Five-minute
// window, like every signed request between SurfingWhale services.
//
// Answers counts only: how many leads came in, from which site, and when the
// last one arrived. No names, contacts or messages leave Sales Pal.
//
// Pure: the store is passed in (tests/intake/status.test.mjs runs it on a fake).
import { verify } from "./sign.mjs";

export const STATUS_PATH = "/api/agentic/status";
const DAY = 24 * 60 * 60 * 1000;

export async function status({ timestamp, signature, secret, store, version = "dev", now = Date.now() }) {
  const bad = verify(secret, `GET ${STATUS_PATH}`, timestamp, signature, Math.floor(now / 1000));
  if (bad === "not configured") return { status: 503, body: { error: "not set up" } };
  if (bad) return { status: 401, body: { error: bad } };

  const rows = await store.since(new Date(now - 7 * DAY)); // [{ site, createdAt: Date }]
  const bySite = {};
  let last24h = 0, lastAt = 0;
  for (const r of rows) {
    const t = r.createdAt instanceof Date ? r.createdAt.getTime() : 0;
    if (!t) continue;
    const site = typeof r.site === "string" && r.site ? r.site.slice(0, 40) : "lainnya";
    bySite[site] = (bySite[site] || 0) + 1;
    if (now - t <= DAY) last24h += 1;
    if (t > lastAt) lastAt = t;
  }
  return {
    status: 200,
    body: {
      app: "salespal",
      version,
      inbound: { last24h, last7d: Object.values(bySite).reduce((a, b) => a + b, 0), bySite, lastAt: lastAt ? new Date(lastAt).toISOString() : null },
    },
  };
}
