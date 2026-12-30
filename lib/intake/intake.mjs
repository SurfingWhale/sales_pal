// POST /api/inbound: leads routed here by AgenticWhale (its docs:
// 03_ARCHITECTURE/LEAD_ROUTING.md). The sites never call this directly; they
// sign to AgenticWhale, which checks them and signs again with the secret
// only it and SalesPal share.
//
// Pure: the store is passed in, so tests/intake/ runs it on a fake. The route
// (app/api/inbound/route.ts) hands it the Admin SDK.
//
// The lead becomes an `inbound_leads` document in the same v1 shape the
// browser path writes, so the import into Leads (components/SalesTracker,
// lib/inbound.ts) needs no change.
import { validateLead } from "./lead-v1.mjs";
import { verify } from "./sign.mjs";

export async function intake({ raw, timestamp, signature, secret, store }) {
  if (raw.length > 8000) return { status: 413, body: { error: "too large" } };
  const bad = verify(secret, raw, timestamp, signature);
  if (bad === "not configured") return { status: 503, body: { error: "not set up" } };
  if (bad) return { status: 401, body: { error: bad } };
  let b;
  try { b = JSON.parse(raw); } catch { return { status: 400, body: { error: "invalid JSON" } }; }
  const id = String(b?.id || "");
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(id)) return { status: 400, body: { error: "bad id" } };
  const v = validateLead(b.lead);
  if (!v.ok) return { status: 400, body: { error: v.error } };
  // One id per site: the same submission sent twice is one lead.
  const docId = `aw_${v.lead.site}_${id}`.slice(0, 120);
  const created = await store.createIfAbsent(docId, { ...v.lead, status: "new" });
  return { status: created ? 201 : 200, body: { ok: true, id: docId, duplicate: !created } };
}
