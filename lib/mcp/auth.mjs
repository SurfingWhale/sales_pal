// Akses AI (MCP): izin OAuth 2.1 buat klien MCP, mis. konektor Claude. Spec: docs/AKSES-AI.md
// Polanya sama dengan FinWhale (SurfingWhale/Personal_Finance_Dashboard api/_lib/mcpAuth.js).
//
//   daftar klien (tanpa nyimpen apa pun) → user pencet "Izinkan" di /izin-ai → kode 5 menit sekali pakai (PKCE S256)
//   → token akses 1 jam + token perpanjang 90 hari yang ganti tiap dipakai.
//
// Yang disimpan di Firestore cuma HASH-nya: `aiCodes`, `aiGrants` (koleksi akar, server only di firestore.rules).
// Izin dicabut = dokumennya dihapus, dan tiap permintaan baca dokumen itu dulu, jadi cabutnya langsung berlaku.
// Murni: `db` itu Firestore Admin (atau tiruannya di tes), gak ada import Next/Firebase di sini.
import crypto from "node:crypto";

export const SCOPES = ["lihat", "atur"];
export const ACCESS_MS = 60 * 60 * 1000;
export const REFRESH_MS = 90 * 24 * 60 * 60 * 1000;
export const CODE_MS = 5 * 60 * 1000;
export const MAX_GRANTS = 10;
const REUSE_GRACE_MS = 60 * 1000;
export const GRANTS = "aiGrants";
export const CODES = "aiCodes";

export class OAuthError extends Error {
  constructor(code, message, status = 400) { super(message); this.code = code; this.status = status; }
}

const sha = v => crypto.createHash("sha256").update(String(v)).digest("hex");
const rand = () => crypto.randomBytes(32).toString("base64url");
const s = v => (typeof v === "string" ? v : "");
export function safeEqual(a, b) {
  const x = Buffer.from(s(a)), y = Buffer.from(s(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/**
 * Alamat balik yang dibolehin. Daftar tetap, bukan "apa aja yang didaftarin klien": pendaftaran klien terbuka
 * buat siapa pun, jadi tanpa daftar ini orang bisa bikin link "Izinkan" yang kodenya nyasar ke situs dia.
 */
const HOSTED = ["https://claude.ai/api/mcp/auth_callback", "https://claude.com/api/mcp/auth_callback"];
export function redirectKind(uri) {
  if (HOSTED.includes(uri)) return "claude";
  // Program di komputer sendiri (Claude Code): port-nya ganti-ganti, hostnya wajib komputer itu sendiri.
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?\/callback$/.test(s(uri)) ? "lokal" : "";
}
export const clientLabel = uri => ({ claude: "Claude", lokal: "Claude di komputer kamu" })[redirectKind(uri)] || "";
const loop = uri => s(uri).replace(/^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?\//, "http://loop/");

/** Pendaftaran klien (RFC 7591) tanpa nyimpen apa pun: alamat baliknya ditulis di dalam client_id. */
export function registerClient(body = {}) {
  const uris = [...new Set(Array.isArray(body?.redirect_uris) ? body.redirect_uris.map(s) : [])];
  if (!uris.length || uris.length > 5 || !uris.every(redirectKind)) throw new OAuthError("invalid_redirect_uri", "redirect_uris tidak diizinkan");
  return {
    client_id: `sp1.${Buffer.from(JSON.stringify(uris)).toString("base64url")}`, redirect_uris: uris,
    token_endpoint_auth_method: "none", grant_types: ["authorization_code", "refresh_token"], response_types: ["code"],
    ...(s(body?.client_name) ? { client_name: s(body.client_name).slice(0, 80) } : {}),
  };
}
export function clientUris(clientId) {
  const m = /^sp1\.([A-Za-z0-9_-]{4,1500})$/.exec(s(clientId));
  if (!m) return [];
  try { const u = JSON.parse(Buffer.from(m[1], "base64url").toString()); return Array.isArray(u) ? u.filter(redirectKind) : []; } catch { return []; }
}

const sameResource = (a, b) => s(a).replace(/\/$/, "") === s(b).replace(/\/$/, "");

/** Permintaan izin dari URL → dicek dulu. Balikannya aman ditampilin & dipakai bikin kode. */
export function checkRequest(q = {}, resource) {
  const redirect = s(q.redirect_uri);
  if (!redirectKind(redirect) || !clientUris(q.client_id).some(u => loop(u) === loop(redirect))) throw new OAuthError("invalid_request", "Aplikasi yang minta izin ini gak dikenal.");
  if (s(q.response_type) !== "code") throw new OAuthError("unsupported_response_type", "Jenis permintaannya gak didukung.");
  if (s(q.code_challenge_method) !== "S256" || !/^[A-Za-z0-9_-]{43}$/.test(s(q.code_challenge))) throw new OAuthError("invalid_request", "Permintaannya gak lengkap (PKCE).");
  if (q.resource && !sameResource(q.resource, resource)) throw new OAuthError("invalid_target", "Permintaannya bukan buat SalesPal.");
  if (s(q.state).length > 2000) throw new OAuthError("invalid_request", "Permintaannya kepanjangan.");
  return { redirect, clientId: s(q.client_id), challenge: s(q.code_challenge), state: s(q.state), label: clientLabel(redirect) };
}

export const scopeOf = v => (v === "atur" ? "atur" : "lihat");
export const scopeText = scope => (scope === "atur" ? "lihat atur" : "lihat");

/** User mencet "Izinkan" → alamat balik + kode sekali pakai. `uid` WAJIB dari token login yang udah diverifikasi. */
export async function approve({ db, now = Date.now() }, uid, q, scope, resource, guild = false) {
  if (!uid) throw new OAuthError("access_denied", "Kamu belum masuk.", 401);
  if (!SCOPES.includes(scope)) throw new OAuthError("invalid_scope", "Pilih dulu izinnya.");
  const r = checkRequest(q, resource);
  if ((await listGrants({ db, now }, uid)).length >= MAX_GRANTS) throw new OAuthError("access_denied", `Udah ada ${MAX_GRANTS} izin aktif. Cabut salah satu dulu.`);
  const stale = await db.collection(CODES).where("uid", "==", uid).get();
  for (const d of stale.docs) if (d.data().exp < now) await d.ref.delete();
  const code = rand();
  await db.collection(CODES).doc(sha(code)).create({ uid, scope, guild: guild === true, clientId: r.clientId, redirect: r.redirect, challenge: r.challenge, exp: now + CODE_MS });
  const url = new URL(r.redirect);
  url.searchParams.set("code", code);
  if (r.state) url.searchParams.set("state", r.state);
  return { redirect: url.toString() };
}

/** User mencet "Batal" → klien dikasih tau, gak ada yang dibuat. */
export function deny(q, resource) {
  const r = checkRequest(q, resource), url = new URL(r.redirect);
  url.searchParams.set("error", "access_denied");
  if (r.state) url.searchParams.set("state", r.state);
  return { redirect: url.toString() };
}

function mint(id, now) {
  const a = rand(), r = rand();
  return {
    hashes: { access: sha(a), accessExp: now + ACCESS_MS, refresh: sha(r), refreshExp: now + REFRESH_MS },
    out: { access_token: `spa.${id}.${a}`, token_type: "Bearer", expires_in: ACCESS_MS / 1000, refresh_token: `spr.${id}.${r}` },
  };
}
const parse = (token, kind) => { const m = new RegExp(`^${kind}\\.([A-Za-z0-9]{16,40})\\.([A-Za-z0-9_-]{43})$`).exec(s(token)); return m ? { id: m[1], secret: m[2] } : null; };

/** /token: tukar kode, atau perpanjang. */
export async function token({ db, now = Date.now() }, body = {}, resource) {
  if (body.resource && !sameResource(body.resource, resource)) throw new OAuthError("invalid_target", "resource tidak cocok");
  if (body.grant_type === "authorization_code") {
    const ref = db.collection(CODES).doc(sha(s(body.code)));
    const grant = db.collection(GRANTS).doc();
    const verifier = s(body.code_verifier);
    // Kodenya dihapus di transaksi yang sama dengan izinnya dibuat → satu kode gak bisa jadi dua izin. Salah verifier = kodenya ikut hangus.
    const got = await db.runTransaction(async trx => {
      const snap = await trx.get(ref);
      if (!snap.exists) return null;
      const c = snap.data();
      trx.delete(ref);
      const pkce = /^[A-Za-z0-9._~-]{43,128}$/.test(verifier) && safeEqual(crypto.createHash("sha256").update(verifier).digest("base64url"), c.challenge);
      if (c.exp < now || !pkce || s(body.client_id) !== c.clientId || s(body.redirect_uri) !== c.redirect) return null;
      const m = mint(grant.id, now);
      trx.create(grant, { uid: c.uid, scope: scopeOf(c.scope), guild: c.guild === true, clientId: c.clientId, label: clientLabel(c.redirect), createdAt: now, usedAt: now, ...m.hashes });
      return { ...m.out, scope: scopeText(c.scope) };
    });
    if (!got) throw new OAuthError("invalid_grant", "Kode tidak berlaku");
    return got;
  }
  if (body.grant_type === "refresh_token") {
    const p = parse(body.refresh_token, "spr");
    if (!p) throw new OAuthError("invalid_grant", "Token tidak berlaku");
    const ref = db.collection(GRANTS).doc(p.id);
    const got = await db.runTransaction(async trx => {
      const snap = await trx.get(ref);
      if (!snap.exists) return null;
      const g = snap.data(), h = sha(p.secret);
      if (g.refreshExp < now || (body.client_id && s(body.client_id) !== g.clientId)) return null;
      if (!safeEqual(h, g.refresh)) {
        // Token perpanjang yang UDAH diganti kepakai lagi = ada yang nyalin. Izinnya dimatiin (kecuali dua permintaan barengan).
        if (g.prevRefresh && safeEqual(h, g.prevRefresh) && now - (g.rotatedAt || 0) > REUSE_GRACE_MS) trx.delete(ref);
        return null;
      }
      const m = mint(p.id, now);
      trx.update(ref, { ...m.hashes, prevRefresh: g.refresh, rotatedAt: now, usedAt: now });
      return { ...m.out, scope: scopeText(g.scope) };
    });
    if (!got) throw new OAuthError("invalid_grant", "Token tidak berlaku");
    return got;
  }
  throw new OAuthError("unsupported_grant_type", "grant_type tidak didukung");
}

/** Token akses → { uid, scope, id, label } atau null. */
export async function authenticate({ db, now = Date.now() }, header) {
  const p = parse(/^Bearer (.+)$/i.exec(s(header))?.[1], "spa");
  if (!p) return null;
  const ref = db.collection(GRANTS).doc(p.id), snap = await ref.get();
  if (!snap.exists) return null;
  const g = snap.data();
  if (!g.uid || g.accessExp < now || !safeEqual(sha(p.secret), g.access)) return null;
  if (now - (g.usedAt || 0) > 5 * 60 * 1000) await ref.update({ usedAt: now }).catch(() => {});
  return { uid: g.uid, scope: scopeOf(g.scope), guild: g.guild === true, id: p.id, label: g.label || "" };
}

export async function listGrants({ db, now = Date.now() }, uid) {
  const snap = await db.collection(GRANTS).where("uid", "==", uid).get();
  const live = [];
  for (const d of snap.docs) {
    const g = d.data();
    if (g.refreshExp < now) { await d.ref.delete(); continue; }
    live.push({ id: d.id, label: g.label || "AI", scope: scopeOf(g.scope), guild: g.guild === true, createdAt: g.createdAt || 0, usedAt: g.usedAt || 0 });
  }
  return live.sort((a, b) => b.usedAt - a.usedAt);
}

/** Cabut satu izin, cuma kalau punya user ini. */
export async function revoke({ db }, uid, id) {
  if (!/^[A-Za-z0-9]{16,40}$/.test(s(id))) return false;
  const ref = db.collection(GRANTS).doc(id), snap = await ref.get();
  if (!snap.exists || snap.data().uid !== uid) return false;
  await ref.delete();
  return true;
}
