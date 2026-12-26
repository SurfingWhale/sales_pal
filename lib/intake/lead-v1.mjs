// The lead, schema v1: the same limits SalesPal's firestore.rules enforce
// (creative-hub standards/leads.md §3). Same file as AgenticWhale gateway/ and
// vibing_director skills/lead-intake/templates/lead-v1.mjs.
//
// validateLead(input) -> { ok: true, lead } | { ok: false, error }
// The returned lead holds only known keys, trimmed. createdAt and status are
// not part of it: the app that stores the lead sets both.

export const SITES = ["visufavor", "beuntamed", "untmd-sports", "portfolio", "nobe-pawdel", "excelsio"];

const ANSWERS = { need: 120, timing: 60, heardFrom: 60, budget: 60, message: 600 };
const ATTRIBUTION = {
  utm_source: 100, utm_medium: 100, utm_campaign: 150, utm_content: 150, utm_term: 150,
  fbclid: 300, gclid: 300, ttclid: 300, referrer: 300, landing: 300, firstSeenAt: 40,
};
const ACCOUNT = { provider: 40, uid: 128, project: 60 };
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const WHATSAPP = /^\+?[0-9 -]{8,20}$/;

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function strings(src, limits, where) {
  if (src === undefined) return { value: undefined };
  if (!isObj(src)) return { error: `${where} must be an object` };
  const out = {};
  for (const [k, v] of Object.entries(src)) {
    if (!(k in limits)) return { error: `${where}.${k} is not allowed` };
    if (typeof v !== "string") return { error: `${where}.${k} must be text` };
    const t = v.trim();
    if (t.length > limits[k]) return { error: `${where}.${k} is longer than ${limits[k]}` };
    if (t) out[k] = t;
  }
  return { value: Object.keys(out).length ? out : undefined };
}

export function validateLead(input) {
  if (!isObj(input)) return { ok: false, error: "lead must be an object" };
  const allowed = ["v", "site", "siteUrl", "offer", "contact", "answers", "attribution", "account"];
  for (const k of Object.keys(input)) if (!allowed.includes(k)) return { ok: false, error: `${k} is not allowed` };
  if (input.v !== 1) return { ok: false, error: "v must be 1" };
  if (!SITES.includes(input.site)) return { ok: false, error: "unknown site" };

  const lead = { v: 1, site: input.site };
  if (input.siteUrl !== undefined) {
    if (typeof input.siteUrl !== "string" || input.siteUrl.length > 200 || !/^https?:\/\//.test(input.siteUrl)) return { ok: false, error: "siteUrl must be an http(s) address up to 200" };
    lead.siteUrl = input.siteUrl;
  }

  const c = input.contact;
  if (!isObj(c)) return { ok: false, error: "contact is required" };
  for (const k of Object.keys(c)) if (!["name", "email", "whatsapp", "business"].includes(k)) return { ok: false, error: `contact.${k} is not allowed` };
  const name = typeof c.name === "string" ? c.name.trim() : "";
  if (!name || name.length > 120) return { ok: false, error: "contact.name is required, up to 120" };
  const contact = { name };
  for (const [k, max] of [["email", 200], ["whatsapp", 30], ["business", 160]]) {
    if (c[k] === undefined || c[k] === "") continue;
    if (typeof c[k] !== "string" || c[k].trim().length > max) return { ok: false, error: `contact.${k} up to ${max}` };
    if (c[k].trim()) contact[k] = c[k].trim();
  }
  const emailOk = contact.email && EMAIL.test(contact.email);
  const waOk = contact.whatsapp && WHATSAPP.test(contact.whatsapp);
  if (contact.email && !emailOk) delete contact.email;
  if (contact.whatsapp && !waOk) delete contact.whatsapp;
  if (!emailOk && !waOk) return { ok: false, error: "a valid email or WhatsApp number is required" };
  lead.contact = contact;

  if (input.offer !== undefined) {
    const o = input.offer;
    if (!isObj(o) || Object.keys(o).some((k) => !["code", "kind", "value"].includes(k))) return { ok: false, error: "offer has unknown keys" };
    if (typeof o.code !== "string" || o.code.length > 40 || typeof o.kind !== "string" || o.kind.length > 20) return { ok: false, error: "offer.code/kind too long" };
    if (typeof o.value !== "number" || o.value < 0 || o.value > 100) return { ok: false, error: "offer.value must be 0-100" };
    lead.offer = { code: o.code, kind: o.kind, value: o.value };
  }

  for (const [key, limits] of [["answers", ANSWERS], ["attribution", ATTRIBUTION], ["account", ACCOUNT]]) {
    const r = strings(input[key], limits, key);
    if (r.error) return { ok: false, error: r.error };
    if (r.value) lead[key] = r.value;
  }
  return { ok: true, lead };
}

// Spam that passes the shape: a message stuffed with links, or text in a
// script nobody here writes in. Cheap checks; the honeypot on each site
// catches most bots before this.
export function looksLikeSpam(lead) {
  const text = [lead.answers?.message, lead.answers?.need, lead.contact?.business].filter(Boolean).join(" ");
  const links = (text.match(/https?:\/\/|www\./gi) || []).length;
  if (links > 2) return "too many links";
  if (/[\u0400-\u04FF\u4E00-\u9FFF]{12,}/.test(text)) return "unexpected script";
  return "";
}
