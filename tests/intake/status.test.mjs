// node --test tests/intake/status.test.mjs — no packages needed.
import test from "node:test";
import assert from "node:assert/strict";
import { status, STATUS_PATH } from "../../lib/intake/status.mjs";
import { sign } from "../../lib/intake/sign.mjs";

const SECRET = "agenticwhale-inbound-secret-for-tests";
const NOW = Date.parse("2026-12-26T12:00:00Z");
const h = (secret = SECRET, body = `GET ${STATUS_PATH}`, ts = Math.floor(NOW / 1000)) => sign(secret, body, ts);
const store = (rows) => ({ async since(from) { this.from = from; return rows; } });
const ask = (headers, s, extra = {}) => status({ timestamp: headers["X-AW-Timestamp"], signature: headers["X-AW-Signature"], secret: SECRET, store: s, now: NOW, ...extra });

test("counts leads by site for the last 7 days, no personal data", async () => {
  const s = store([
    { site: "visufavor", createdAt: new Date(NOW - 2 * 3600e3) },
    { site: "visufavor", createdAt: new Date(NOW - 3 * 86400e3) },
    { site: "portfolio", createdAt: new Date(NOW - 30 * 3600e3) },
    { site: "portfolio", createdAt: null },
  ]);
  const r = await ask(h(), s, { version: "abc1234" });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.inbound, { last24h: 1, last7d: 3, bySite: { visufavor: 2, portfolio: 1 }, lastAt: new Date(NOW - 2 * 3600e3).toISOString() });
  assert.equal(r.body.version, "abc1234");
  assert.equal(s.from.getTime(), NOW - 7 * 86400e3);
});

test("only AgenticWhale may ask, and a lead's signature doesn't work here", async () => {
  const s = store([]);
  assert.equal((await ask(h("someone-else-secret-0000000000"), s)).status, 401);
  assert.equal((await ask(h(SECRET, `GET ${STATUS_PATH}`, Math.floor(NOW / 1000) - 900), s)).status, 401, "old request");
  assert.equal((await ask(h(SECRET, '{"id":"lead_0000001"}'), s)).status, 401, "signature for another body");
  assert.equal((await status({ ...{ timestamp: "1", signature: "v1=00" }, secret: "", store: s, now: NOW })).status, 503);
});
