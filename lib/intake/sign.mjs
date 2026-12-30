// Signed requests between SurfingWhale services: HMAC-SHA256 over
// `${timestamp}.${rawBody}`, sent as
//   X-AW-Timestamp: unix seconds
//   X-AW-Signature: v1=<hex>
// A request older or newer than five minutes is refused, so a captured one
// cannot be replayed later. Same scheme in vibing_director skills/lead-intake.
import { createHmac, timingSafeEqual } from "node:crypto";

export const MAX_SKEW_S = 300;

export function sign(secret, body, ts = Math.floor(Date.now() / 1000)) {
  const mac = createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");
  return { "X-AW-Timestamp": String(ts), "X-AW-Signature": `v1=${mac}` };
}

export function verify(secret, body, tsHeader, sigHeader, now = Math.floor(Date.now() / 1000)) {
  if (!secret || secret.length < 24) return "not configured";
  const ts = Number(tsHeader);
  if (!Number.isInteger(ts)) return "missing timestamp";
  if (Math.abs(now - ts) > MAX_SKEW_S) return "timestamp too far from now";
  const got = String(sigHeader || "").replace(/^v1=/, "");
  if (!/^[0-9a-f]{64}$/.test(got)) return "bad signature";
  const want = createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");
  return timingSafeEqual(Buffer.from(got, "hex"), Buffer.from(want, "hex")) ? "" : "bad signature";
}
