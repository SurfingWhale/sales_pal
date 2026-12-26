// node --test tests/intake/intake.test.mjs — no packages needed.
import test from "node:test";
import assert from "node:assert/strict";
import { intake } from "../../lib/intake/intake.mjs";
import { sign } from "../../lib/intake/sign.mjs";

const SECRET = "agenticwhale-inbound-secret-for-tests";
const fake = () => { const docs = new Map(); return { docs, async createIfAbsent(id, d) { if (docs.has(id)) return false; docs.set(id, d); return true; } }; };
const lead = { v: 1, site: "portfolio", siteUrl: "https://surfing-whale.vercel.app/", contact: { name: "Dina", email: "dina@contoh.id" }, answers: { need: "Project", message: "Butuh dashboard" } };
const call = (body, store, { secret = SECRET, ts } = {}) => { const raw = JSON.stringify(body); const h = sign(secret, raw, ts); return intake({ raw, timestamp: h["X-AW-Timestamp"], signature: h["X-AW-Signature"], secret: SECRET, store }); };

test("a signed lead becomes one inbound_leads document, status new", async () => {
  const store = fake();
  const r = await call({ id: "lead_0000001", lead }, store);
  assert.equal(r.status, 201);
  assert.equal(store.docs.get("aw_portfolio_lead_0000001").status, "new");
  assert.equal(store.docs.get("aw_portfolio_lead_0000001").contact.name, "Dina");
  const again = await call({ id: "lead_0000001", lead }, store);
  assert.equal(again.status, 200); assert.equal(again.body.duplicate, true); assert.equal(store.docs.size, 1);
});

test("refuses what AgenticWhale did not sign, or the wrong shape", async () => {
  const store = fake();
  assert.equal((await call({ id: "lead_0000002", lead }, store, { secret: "someone-else-secret-0000000000" })).status, 401);
  assert.equal((await call({ id: "lead_0000002", lead }, store, { ts: Math.floor(Date.now() / 1000) - 900 })).status, 401);
  assert.equal((await call({ id: "lead_0000002", lead: { ...lead, site: "evil" } }, store)).status, 400);
  assert.equal((await call({ id: "lead_0000002", lead: { ...lead, status: "imported" } }, store)).status, 400);
  assert.equal((await call({ id: "x", lead }, store)).status, 400);
  assert.equal(store.docs.size, 0);
  const raw = "{}"; const h = sign(SECRET, raw);
  assert.equal((await intake({ raw, timestamp: h["X-AW-Timestamp"], signature: h["X-AW-Signature"], secret: "", store })).status, 503);
});
