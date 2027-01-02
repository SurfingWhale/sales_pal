// Akses AI (MCP): alat yang bisa dipakai AI buat ngatur SalesPal. Spec: docs/AKSES-AI.md
//
// Nulis cuma di ruang kerja Pribadi: users/{uid}/... dari izin yang dikasih user sendiri.
// Guild DIBACA (tulisannya cuma: kolom `draft` di lead milik user, dan paket, komponen & Profil bisnis buat Leader/Officer), dan cuma kalau user nyentang "Ikutin guild" waktu ngasih izin. Perannya dicek tiap panggilan, batasnya
// sama dengan firestore.rules: Leader & Officer lihat semua baris, Member baris miliknya sendiri, Viewer gak bisa.
// Server pakai Admin SDK, jadi firestore.rules gak berlaku di sini: batasnya ada di file ini.
// Tiap tulisan = satu transaksi Firestore (baca isi terbaru di dalamnya) + satu catatan `aiChanges/{id}` (koleksi akar,
// server only) yang nyimpen isi sebelumnya, jadi bisa diurungkan dari alat `urungkan` atau dari halaman /izin-ai.
//
// Yang SENGAJA gak bisa lewat AI: rekening & logo di Profil bisnis (salah rekening = uang klien nyasar), kirim WA/PDF
// ke klien, hapus paket/penawaran/invoice, dan ngubah apa pun di guild selain yang di atas.
//
// Hitungan uang sama dengan lib/billing.ts (subtotal, pajak, total, dibayar, status invoice, nomor dokumen). File itu
// "use client" dan narik Firebase klien, jadi rumusnya disalin di sini. Ubah satu = ubah dua-duanya.
import { ANGLES } from "../playbook.mjs";
import crypto from "node:crypto";

export const MAX_ROWS = 20;
const MAX_LOG_BYTES = 900_000;
export const CHANGES = "aiChanges";
const MAX_DRAFT = 1500;   // satu pesan WhatsApp di Antrean kirim

export class ToolError extends Error {}

// ── kecil-kecil ──────────────────────────────────────────────────────────
const s = v => String(v ?? "").trim();
const cut = (v, n = 200) => s(v).slice(0, n);
const num = v => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : NaN);
const YMD = /^\d{4}-\d{2}-\d{2}$/;
const clean = v => JSON.parse(JSON.stringify(v));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k) && o[k] !== undefined;
export const todayWIB = (now = Date.now()) => new Date(now + 7 * 3600 * 1000).toISOString().slice(0, 10);
export function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function stable(v) {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object") return `{${Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}`;
  return JSON.stringify(v ?? null);
}
export const hashOf = v => crypto.createHash("sha256").update(stable(v ?? null)).digest("hex");
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o && has(o, k)).map(k => [k, o[k]]));
const omit = (o, keys) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => !keys.includes(k)));
// Nomor 10–19 angka (rekening, kartu) cuma 4 terakhir yang keluar ke AI.
export const maskDigits = v => s(v).replace(/\d[\d -]{8,}\d/g, m => { const d = m.replace(/\D/g, ""); return d.length >= 10 ? `••••${d.slice(-4)}` : m; });

// ── hitungan, sama dengan lib/billing.ts ───────────────────────────────────
export const subtotal = items => (items || []).reduce((a, i) => a + (i.qty || 0) * (i.price || 0), 0);
export function taxAmount(d) { const base = Math.max(0, subtotal(d.items) - (d.discount || 0)); return d.taxPercent ? Math.round((base * d.taxPercent) / 100) : 0; }
export const total = d => Math.max(0, subtotal(d.items) - (d.discount || 0)) + taxAmount(d);
export const paid = inv => (inv.payments || []).reduce((a, p) => a + (p.amount || 0), 0);
export const balance = inv => Math.max(0, total(inv) - paid(inv));
export const isIssued = inv => !inv.issue || inv.issue === "Diterbitkan";
export function invoiceState(inv, on) {
  if (inv.issue === "Dibatalkan") return "Dibatalkan";
  if (inv.issue === "Draft" && paid(inv) === 0) return "Draft";
  const p = paid(inv);
  if (p >= total(inv) && total(inv) > 0) return "Lunas";
  if (inv.dueDate && inv.dueDate < on) return "Telat";
  return p > 0 ? "DP masuk" : "Belum bayar";
}
export function nextNumber(prefix, existing, on) {
  const stem = `${prefix}-${on.slice(2, 4)}${on.slice(5, 7)}-`;
  const seq = existing.filter(n => s(n).startsWith(stem)).map(n => parseInt(s(n).slice(stem.length), 10) || 0);
  return stem + String((seq.length ? Math.max(...seq) : 0) + 1).padStart(3, "0");
}
const EMPTY_BUSINESS = { name: "", phone: "", email: "", bank: "", accountNo: "", accountName: "", footer: "", tagline: "", logo: "", address: "" };
export function accountsOf(b) {
  const list = (b.accounts || []).filter(a => s(a.bank) || s(a.accountNo));
  if (list.length) return list;
  return s(b.bank) || s(b.accountNo) ? [{ bank: b.bank || "", accountNo: b.accountNo || "", accountName: b.accountName || "" }] : [];
}
export function issuerOf(b) {
  const rest = omit(b, ["docs", "accounts", "brands"]), main = accountsOf(b)[0];
  return { ...EMPTY_BUSINESS, ...rest, ...(main ? { bank: main.bank, accountNo: main.accountNo, accountName: main.accountName } : {}) };
}
export const STATUSES = ["Cold", "Warm", "Hot", "Closed", "Lost"];
const firstContact = (status, on) => (["Warm", "Hot", "Closed"].includes(status) ? on : "");
function channelOf(source) {
  if (/\big\b|insta/i.test(source)) return "DM Instagram";
  if (/mail/i.test(source)) return "Email";
  if (/linkedin/i.test(source)) return "LinkedIn";
  return "WhatsApp";
}

// ── bentuk yang keluar ke AI ──────────────────────────────────────────────
const leadOut = l => ({
  id: l.id, nama: cut(l.name, 120), status: s(l.status) || "Cold", ...(s(l.contact) ? { kontak: cut(l.contact, 80) } : {}),
  ...(s(l.source) ? { sumber: cut(l.source, 40) } : {}), ...(s(l.category) ? { kategori: cut(l.category, 40) } : {}),
  ...(s(l.phone) ? { telepon: cut(l.phone, 40) } : {}), ...(s(l.email) ? { email: cut(l.email, 120) } : {}),
  nilai: Number(l.value) || 0, ...(s(l.notes) ? { catatan: cut(l.notes, 400) } : {}),
  ...(s(l.lastContact) ? { kontak_terakhir: s(l.lastContact) } : {}), ...(s(l.lastReplyAt) ? { balas_terakhir: s(l.lastReplyAt).slice(0, 10) } : {}),
  ...(s(l.nextAction) || s(l.nextActionDate) ? { follow_up: { aksi: cut(l.nextAction, 120), tanggal: s(l.nextActionDate) } } : {}),
  ...(s(l.address) ? { alamat: cut(l.address, 200) } : {}), ...(s(l.draft?.text) ? { pesan_siap: cut(l.draft.text, MAX_DRAFT) } : {}),
});
const itemOut = i => ({ nama: cut(i.name, 120), qty: i.qty || 0, harga: i.price || 0, ...(s(i.description) ? { deskripsi: cut(i.description, 300) } : {}), ...(s(i.serviceId) ? { paket_id: s(i.serviceId) } : {}) });
const quoteOut = q => ({
  id: q.id, nomor: s(q.number), status: s(q.status), tanggal: s(q.date), berlaku_sampai: s(q.validUntil), lead_id: s(q.leadId), klien: cut(q.leadName, 120),
  total: total(q), ...(s(q.project) ? { project: cut(q.project, 120) } : {}), ...(s(q.eventDate) ? { tanggal_acara: s(q.eventDate) } : {}),
  item: (q.items || []).slice(0, 30).map(itemOut), ...(s(q.notes) ? { catatan: cut(q.notes, 400) } : {}),
});
const invoiceOut = (i, on) => ({
  id: i.id, nomor: s(i.number), status: invoiceState(i, on), tanggal: s(i.date), jatuh_tempo: s(i.dueDate), lead_id: s(i.leadId), klien: cut(i.leadName, 120),
  total: total(i), dibayar: paid(i), sisa: balance(i), ...(s(i.quoteId) ? { penawaran_id: s(i.quoteId) } : {}),
  ...(s(i.project) ? { project: cut(i.project, 120) } : {}), ...(s(i.eventDate) ? { tanggal_acara: s(i.eventDate) } : {}),
  item: (i.items || []).slice(0, 30).map(itemOut), pembayaran: (i.payments || []).map(p => ({ tanggal: s(p.date), nominal: p.amount || 0, ...(s(p.note) ? { catatan: cut(p.note, 120) } : {}) })),
  ...(s(i.notes) ? { catatan: cut(i.notes, 400) } : {}),
});
const serviceOut = v => ({
  id: v.id, nama: cut(v.name, 120), kategori: cut(v.category, 40), harga: v.price || 0, satuan: cut(v.unit, 30), deskripsi: cut(v.description, 600),
  ...(s(v.excludes) ? { tidak_termasuk: cut(v.excludes, 400) } : {}), ...(typeof v.cost === "number" ? { hpp: v.cost } : {}),
  ...(shownOnSite(v) ? { tampil_di_situs: true, situs: SITES.filter(x => v.sites[x.id]?.shown).map(x => ({ situs: x.name, harga: onSite(v, x.id), ikut_harga_salespal: v.sites[x.id].linked === true })) } : {}),
});
const KINDS = ["Jasa sendiri", "Alat", "Vendor", "Tempat/studio", "Transport & akomodasi", "Lainnya"];   // COMPONENT_KINDS di lib/billing.ts
const componentOut = v => ({
  id: v.id, nama: cut(v.name, 120), jenis: cut(v.kind, 40), satuan: cut(v.unit, 30), modal: v.cost || 0, harga: v.price || 0, ...(s(v.vendor) ? { vendor: cut(v.vendor, 120) } : {}),
  ...(v.asset ? { alat: { harga_beli: v.asset.bought || 0, harga_jual_lagi: v.asset.salvage || 0, jumlah_job: v.asset.jobs || 0 } } : {}),
});
export const CONTACTS = ["baru", "intro", "terhubung", "dnc"];
const prospectOut = p => ({
  id: p.id, platform: cut(p.platform, 20), akun: cut(p.handle, 80), kontak: s(p.contact) || "baru", ...(p.contact === "dnc" ? { jangan_dihubungi: true } : {}), ...(p.closed === true ? { ditutup: true } : {}),
  ...(s(p.name) ? { nama: cut(p.name, 120) } : {}), ...(s(p.url) ? { url: cut(p.url, 300) } : {}), ...(s(p.segment) ? { segmen: s(p.segment) } : {}), ...(s(p.result) ? { hasil: s(p.result) } : {}),
  percobaan: Number(p.attempts) || 0, ...(s(p.lastSentAt) ? { kirim_terakhir: s(p.lastSentAt).slice(0, 10) } : {}), ...(s(p.lastReplyAt) ? { balas_terakhir: s(p.lastReplyAt).slice(0, 10) } : {}),
  ...(s(p.nextAt) ? { follow_up: s(p.nextAt).slice(0, 10) } : {}), ...(s(p.parkedUntil) ? { diamkan_sampai: s(p.parkedUntil).slice(0, 10) } : {}), ...(s(p.leadId) ? { lead_id: s(p.leadId) } : {}),
  ...(s(p.context?.need) ? { kebutuhan: cut(p.context.need, 200) } : {}), ...(s(p.source?.text) ? { post: cut(p.source.text, 400) } : {}), ...(s(p.remark) ? { catatan: cut(p.remark, 300) } : {}),
});
const scriptOut = t => ({
  id: t.id, judul: cut(t.title, 120), isi: cut(t.body, 4000), ...(s(t.stage) ? { tahap: cut(t.stage, 20) } : {}), ...(s(t.workflow) ? { dipakai_di: cut(t.workflow, 20) } : {}),
  ...(s(t.brand) ? { brand: cut(t.brand, 40) } : {}), ...(Array.isArray(t.categories) && t.categories.length ? { kategori: t.categories.slice(0, 20).map(x => cut(x, 40)) } : {}), ...(t.isDefault === true ? { utama: true } : {}),
});
// SITES di lib/sites.ts.
const SITES = [{ id: "visufavor", name: "Visufavor" }, { id: "untmd-sports", name: "UNTMD Sports" }, { id: "beuntamed", name: "BeUntamed" }];
const onSite = (v, id) => { const p = v?.sites?.[id]; return p?.shown ? (p.linked ? v.price || 0 : p.from || 0) : null; };
const shownOnSite = v => Object.values(v.sites || {}).some(x => x && x.shown);

// ── baca ──────────────────────────────────────────────────────────────────
const userRef = (db, uid) => db.collection("users").doc(uid);
const ROLES = { leader: "Leader", officer: "Officer", member: "Member", viewer: "Viewer" };
const OWNED = ["leads", "prospects", "quotes", "invoices"];   // baris yang punya ownerUid di guild (lib/space.ts)
const ID = /^[A-Za-z0-9_-]{1,128}$/;
// Peran dibaca dari dokumen anggota guild, bukan dari users/{uid}/guilds: daftar itu ditulis user sendiri dan bisa basi.
async function guildRole(db, uid, g) {
  const snap = await db.collection("guilds").doc(g).collection("members").doc(uid).get();
  const role = snap.exists ? snap.data().role : "";
  return Object.hasOwn(ROLES, s(role)) ? role : "";
}
/** Ruang kerja yang dibaca. `only` = uid kalau user cuma boleh lihat baris miliknya. */
async function spaceOf({ db, uid, guild }, ruang) {
  const g = s(ruang);
  if (!g || g.toLowerCase() === "pribadi") return { root: userRef(db, uid), only: "" };
  if (!guild) throw new ToolError("Izin AI ini cuma buat ruang kerja Pribadi. Minta user sambungin ulang konektornya dan centang \"Ikutin guild\".");
  const role = ID.test(g) ? await guildRole(db, uid, g) : "";
  if (!role) throw new ToolError("Ruang kerjanya gak ketemu. Cek lihat_ruang.");
  if (role === "viewer") throw new ToolError("Viewer gak bisa lihat data jualan guild ini.");
  return { root: db.collection("guilds").doc(g), only: role === "member" ? uid : "" };
}
// Katalog & Profil bisnis: di guild cuma Leader & Officer yang boleh nulis, sama kayak firestore.rules.
async function catalogOf(c, ruang) {
  const sp = await spaceOf(c, ruang), guild = sp.root.path.startsWith("guilds/") ? sp.root.id : "";
  if (guild && sp.only) throw new ToolError("Cuma Leader & Officer yang bisa ngubah harga, modal, dan Profil bisnis guild.");
  return { root: sp.root, guild };
}
async function all({ space }, name) {
  const col = space.root.collection(name);
  const snap = await (space.only && OWNED.includes(name) ? col.where("ownerUid", "==", space.only) : col).get();
  return snap.docs.map(d => ({ ...d.data(), id: d.id }));
}
async function business({ space }) {
  const snap = await space.root.collection("settings").doc("business").get();
  return { ...EMPTY_BUSINESS, ...(snap.exists ? snap.data() : {}) };
}
const page = (a, list, map) => {
  const limit = Math.min(200, Math.max(1, Math.floor(Number(a.batas)) || 50)), from = Math.max(0, Math.floor(Number(a.lewati)) || 0);
  return { ketemu: list.length, ditampilkan: Math.min(limit, Math.max(0, list.length - from)), hasil: list.slice(from, from + limit).map(map) };
};
const hit = (q, ...fields) => !q || fields.map(s).join(" ").toLowerCase().includes(q);
const dateArg = (a, k) => { if (a[k] !== undefined && a[k] !== "" && !YMD.test(s(a[k]))) throw new ToolError(`"${k}" harus YYYY-MM-DD.`); return s(a[k]); };

const READ = {
  async lihat_ruang({ db, uid, guild }) {
    const out = [{ ruang: "pribadi", nama: "Pribadi", bisa: "lihat & atur (sesuai izin)" }];
    if (!guild) return { ruang: out, catatan: "Guild gak ikut di izin ini. Kalau user mau, sambungin ulang konektornya dan centang \"Ikutin guild\"." };
    const refs = await userRef(db, uid).collection("guilds").get();
    for (const d of refs.docs.slice(0, 30)) {
      const role = await guildRole(db, uid, d.id);
      if (role) out.push({ ruang: d.id, nama: cut(d.data().name, 80), peran: ROLES[role], bisa: role === "viewer" ? "gak bisa lihat data jualan" : role === "member" ? "lihat data miliknya sendiri" : "lihat semua data" });
    }
    return { ruang: out };
  },
  async cari_prospek(c, a) {
    const q = s(a.teks).toLowerCase(), st = s(a.kontak);
    if (st && !CONTACTS.includes(st)) throw new ToolError(`kontak harus salah satu: ${CONTACTS.join(", ")}.`);
    const list = (await all(c, "prospects")).filter(p => hit(q, p.name, p.handle, p.remark, p.source?.text, p.context?.need)
      && (!st || (s(p.contact) || "baru") === st) && (!a.platform || s(p.platform) === s(a.platform)) && (a.termasuk_tutup === true || p.closed !== true))
      .sort((x, y) => (Number(y.updatedAt) || 0) - (Number(x.updatedAt) || 0) || s(x.id).localeCompare(s(y.id)));
    const r = page(a, list, prospectOut);
    return { ketemu: r.ketemu, ditampilkan: r.ditampilkan, prospek: r.hasil };
  },
  async lihat_script(c, a) {
    const list = (await all(c, "pitchTemplates")).filter(t => t.archived !== true && hit(s(a.teks).toLowerCase(), t.title, t.body))
      .sort((x, y) => s(x.stage).localeCompare(s(y.stage)) || s(x.title).localeCompare(s(y.title)));
    const r = page(a, list, scriptOut);
    return { ketemu: r.ketemu, ditampilkan: r.ditampilkan, script: r.hasil };
  },
  async lihat_ringkasan(c) {
    const { now } = c, on = todayWIB(now);
    const [leads, quotes, invoices] = await Promise.all([all(c, "leads"), all(c, "quotes"), all(c, "invoices")]);
    const count = (list, f) => list.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
    const open = invoices.filter(i => isIssued(i) && balance(i) > 0), late = open.filter(i => i.dueDate && i.dueDate < on);
    const month = on.slice(0, 7), masuk = invoices.flatMap(i => i.payments || []).filter(p => s(p.date).startsWith(month)).reduce((a, p) => a + (p.amount || 0), 0);
    return {
      hari_ini: on,
      lead: { jumlah: leads.length, per_status: count(leads, l => s(l.status) || "Cold"), follow_up_hari_ini_atau_telat: leads.filter(l => s(l.status) !== "Lost" && s(l.nextActionDate) && s(l.nextActionDate) <= on).length },
      penawaran: { jumlah: quotes.length, per_status: count(quotes, q => s(q.status) || "Draft"), nilai_terkirim: quotes.filter(q => q.status === "Terkirim").reduce((a, q) => a + total(q), 0) },
      invoice: { jumlah: invoices.length, per_status: count(invoices, i => invoiceState(i, on)), belum_tertagih: open.reduce((a, i) => a + balance(i), 0), telat: late.length, telat_nominal: late.reduce((a, i) => a + balance(i), 0), masuk_bulan_ini: masuk },
    };
  },
  async cari_lead(c, a) {
    const { now } = c, on = todayWIB(now), q = s(a.teks).toLowerCase(), st = s(a.status);
    if (st && !STATUSES.includes(st)) throw new ToolError(`status harus salah satu: ${STATUSES.join(", ")}.`);
    const list = (await all(c, "leads")).filter(l => hit(q, l.name, l.contact, l.notes, l.phone, l.email, l.address)
      && (!st || (s(l.status) || "Cold") === st) && (!a.sumber || s(l.source) === s(a.sumber)) && (!a.kategori || s(l.category) === s(a.kategori))
      && (a.follow_up_jatuh_tempo !== true || (s(l.status) !== "Lost" && s(l.nextActionDate) && s(l.nextActionDate) <= on)))
      .sort((x, y) => s(y.nextActionDate || y.lastContact).localeCompare(s(x.nextActionDate || x.lastContact)) || s(y.id).localeCompare(s(x.id)));
    const r = page(a, list, leadOut);
    return { ketemu: r.ketemu, ditampilkan: r.ditampilkan, lead: r.hasil };
  },
  async lihat_lead(c, a) {
    const { space, now } = c, id = s(a.id);
    if (!id) throw new ToolError("Isi id lead-nya.");
    if (!ID.test(id)) throw new ToolError("id lead-nya gak valid.");
    const snap = await space.root.collection("leads").doc(id).get();
    if (!snap.exists || (space.only && snap.data().ownerUid !== space.only)) throw new ToolError("Lead-nya gak ketemu.");
    const l = { ...snap.data(), id }, on = todayWIB(now);
    const [quotes, invoices] = await Promise.all([all(c, "quotes"), all(c, "invoices")]);
    const p = l.profile || {};
    return { lead: leadOut(l),
      ...(p.need || p.pain || p.objection || p.archetype ? { profil: pick({ kebutuhan: cut(p.need, 300), masalah: cut(p.pain, 300), keberatan: cut(p.objection, 300), tipe: cut(p.archetype, 60) }, ["kebutuhan", "masalah", "keberatan", "tipe"]) } : {}),
      penawaran: quotes.filter(q => q.leadId === id).map(q => ({ id: q.id, nomor: s(q.number), status: s(q.status), total: total(q), tanggal: s(q.date) })),
      invoice: invoices.filter(i => i.leadId === id).map(i => ({ id: i.id, nomor: s(i.number), status: invoiceState(i, on), total: total(i), sisa: balance(i) })) };
  },
  async lihat_paket(c) {
    const list = (await all(c, "services")).sort((x, y) => s(x.category).localeCompare(s(y.category)) || s(x.name).localeCompare(s(y.name)));
    const parts = (await all(c, "components")).sort((x, y) => s(x.name).localeCompare(s(y.name)));
    // HPP paket yang punya komponen dihitung dari modal komponennya sekarang (partsCost di lib/billing.ts).
    const hpp = v => v.parts?.length ? v.parts.reduce((n, p) => n + (p.qty || 0) * (parts.find(x => x.id === p.componentId)?.cost || 0), 0) : v.cost;
    return { jumlah: list.length, paket: list.map(v => { const h = hpp(v); return { ...serviceOut(v), ...(typeof h === "number" ? { hpp: h, ...(v.price > 0 ? { margin_persen: Math.round(((v.price - h) / v.price) * 100) } : {}) } : {}) }; }), komponen: parts.map(componentOut) };
  },
  async cari_penawaran(c, a) {
    const q = s(a.teks).toLowerCase();
    const list = (await all(c, "quotes")).filter(x => hit(q, x.number, x.leadName, x.project, x.notes) && (!a.status || s(x.status) === s(a.status)) && (!a.lead_id || s(x.leadId) === s(a.lead_id)))
      .sort((x, y) => s(y.date).localeCompare(s(x.date)) || s(y.number).localeCompare(s(x.number)));
    const r = page(a, list, quoteOut);
    return { ketemu: r.ketemu, ditampilkan: r.ditampilkan, penawaran: r.hasil };
  },
  async cari_invoice(c, a) {
    const { now } = c, on = todayWIB(now), q = s(a.teks).toLowerCase(), from = dateArg(a, "dari"), to = dateArg(a, "sampai");
    const list = (await all(c, "invoices")).filter(x => hit(q, x.number, x.leadName, x.project, x.notes) && (!a.status || invoiceState(x, on) === s(a.status))
      && (!a.lead_id || s(x.leadId) === s(a.lead_id)) && (!from || s(x.date) >= from) && (!to || s(x.date) <= to))
      .sort((x, y) => s(y.date).localeCompare(s(x.date)) || s(y.number).localeCompare(s(x.number)));
    const r = page(a, list, i => invoiceOut(i, on));
    return { ketemu: r.ketemu, ditampilkan: r.ditampilkan, invoice: r.hasil };
  },
  async lihat_profil_bisnis(c) {
    const b = await business(c), d = b.docs || {};
    return {
      nama: cut(b.name, 120), tagline: cut(b.tagline, 160), telepon: cut(b.phone, 40), email: cut(b.email, 120), alamat: cut(b.address, 300), syarat_ketentuan: cut(b.footer, 1500),
      lini_bisnis: (b.brands || []).map(x => ({ nama: cut(x.name, 80), jualan: cut(x.sells, 200), pasar: (x.markets || []).map(m => ANGLES.find(a => a.id === m)?.label).filter(Boolean), link: cut(x.link, 200), ...(s(x.area) ? { area: cut(x.area, 120) } : {}), ...(s(x.edge) ? { pembeda: cut(x.edge, 300) } : {}),
        ...(x.samples?.length ? { contoh: x.samples.map(y => ({ judul: cut(y.title, 120), link: cut(y.link, 200), pasar: (y.markets || []).map(m => ANGLES.find(z => z.id === m)?.label).filter(Boolean) })) } : {}) })),
      ada_logo: Boolean(b.logo), rekening: accountsOf(b).map(x => ({ bank: cut(x.bank, 40), nomor: maskDigits(x.accountNo), atas_nama: cut(x.accountName, 80) })),
      catatan_rekening: "Rekening & logo cuma bisa diubah di app (Profil & Pengaturan → Profil bisnis).",
      default_dokumen: { dp_persen: d.dpPercent ?? 50, berlaku_hari: d.validDays || 14, jatuh_tempo_hari: d.dueDays || 7, pajak_persen: d.taxPercent || 0,
        catatan_invoice: cut(d.invoiceNote, 400), dp_kapan: cut(d.dpWhen, 120), pelunasan_kapan: cut(d.finalWhen, 120), revisi: cut(d.revisions, 200), pembatalan: cut(d.cancellation, 400) },
    };
  },
  async riwayat_ai({ db, uid }) {
    const snap = await db.collection(CHANGES).where("uid", "==", uid).get();
    const list = snap.docs.map(d => ({ ...d.data(), id: d.id })).sort((x, y) => (y.at || 0) - (x.at || 0)).slice(0, 30);
    return { perubahan: list.map(c => ({ id: c.id, waktu: new Date((c.at || 0) + 7 * 36e5).toISOString().slice(0, 16).replace("T", " ") + " WIB", oleh: c.by || "AI", ringkasan: cut(c.summary, 200), jumlah: (c.items || []).length, ...(c.undoneAt ? { diurungkan: true } : {}) })) };
  },
};

// ── tulis ─────────────────────────────────────────────────────────────────
// Isi tiap kolom dari AI dicek di sini. Yang gak dikenal ditolak (skema `additionalProperties: false` juga).
const LEAD_TEXT = { nama: ["name", 120], kontak: ["contact", 80], sumber: ["source", 40], kategori: ["category", 40], telepon: ["phone", 40], email: ["email", 120], catatan: ["notes", 4000], alamat: ["address", 300], follow_up_aksi: ["nextAction", 200] };
function leadFields(x, { creating }) {
  const out = {};
  for (const [k, [f, n]] of Object.entries(LEAD_TEXT)) if (has(x, k)) out[f] = cut(x[k], n);
  if (has(x, "status")) { if (!STATUSES.includes(s(x.status))) throw new ToolError(`status harus salah satu: ${STATUSES.join(", ")}.`); out.status = s(x.status); }
  if (has(x, "nilai")) { const v = num(x.nilai); if (!(v >= 0)) throw new ToolError("nilai harus angka Rupiah 0 ke atas."); out.value = Math.round(v); }
  if (has(x, "follow_up_tanggal")) { const d = s(x.follow_up_tanggal); if (d && !YMD.test(d)) throw new ToolError("follow_up_tanggal harus YYYY-MM-DD (atau kosong buat ngapus)."); out.nextActionDate = d; }
  if (has(x, "email") && out.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(out.email)) throw new ToolError(`Email "${out.email}" gak valid.`);
  if (creating && !s(out.name)) throw new ToolError("Tiap lead baru wajib ada nama.");
  if (has(out, "name") && !s(out.name)) throw new ToolError("Nama lead gak boleh kosong.");
  return out;
}
const digits = v => s(v).replace(/\D/g, "").replace(/^62/, "0");
function parseItems(list, services) {
  if (!Array.isArray(list) || !list.length) throw new ToolError("Isi minimal satu item.");
  if (list.length > 30) throw new ToolError("Maksimal 30 item.");
  const byId = new Map(services.map(v => [v.id, v]));
  return list.map(x => {
    const svc = s(x.paket_id) ? byId.get(s(x.paket_id)) : null;
    if (s(x.paket_id) && !svc) throw new ToolError(`Paket "${s(x.paket_id)}" gak ada. Cek lihat_paket.`);
    const qty = has(x, "qty") ? num(x.qty) : 1, price = has(x, "harga") ? num(x.harga) : svc ? Number(svc.price) || 0 : NaN, name = cut(x.nama || svc?.name, 120);
    if (!name) throw new ToolError("Tiap item wajib ada nama (atau paket_id).");
    if (!(qty > 0)) throw new ToolError(`qty "${name}" harus di atas 0.`);
    if (!(price >= 0)) throw new ToolError(`harga "${name}" harus angka Rupiah 0 ke atas.`);
    const description = has(x, "deskripsi") ? cut(x.deskripsi, 600) : s(svc?.description) ? cut(svc.description, 600) : "";
    return clean({ name, qty, price: Math.round(price), ...(description ? { description } : {}), ...(svc ? { serviceId: svc.id, ...(s(svc.unit) ? { unit: s(svc.unit) } : {}), ...(typeof svc.cost === "number" ? { cost: svc.cost } : {}) } : {}) });
  });
}
const percent = (v, name) => { const n = num(v); if (!(n >= 0 && n <= 100)) throw new ToolError(`${name} harus 0–100.`); return n; };
const money = (v, name) => { const n = num(v); if (!(n >= 0)) throw new ToolError(`${name} harus angka Rupiah 0 ke atas.`); return Math.round(n); };
function brief(a) {
  const out = {};
  if (has(a, "project")) out.project = cut(a.project, 160);
  if (has(a, "tanggal_acara")) { const d = s(a.tanggal_acara); if (d && !YMD.test(d)) throw new ToolError("tanggal_acara harus YYYY-MM-DD."); out.eventDate = d; }
  if (has(a, "jam_acara")) out.eventTime = cut(a.jam_acara, 60);
  if (has(a, "lokasi")) out.venue = cut(a.lokasi, 200);
  if (has(a, "hasil_akhir")) out.deliverables = cut(a.hasil_akhir, 1500);
  if (has(a, "waktu_kerja")) out.timeline = cut(a.waktu_kerja, 300);
  if (has(a, "tidak_termasuk")) out.exclusions = cut(a.tidak_termasuk, 1500);
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== ""));
}

/**
 * Satu tulisan: baca isi terbaru di dalam transaksi, `plan` nulis lewat `put`/`create`/`remove`, lalu satu catatan `aiChanges`.
 * Semua bacaan duluan, baru tulis (aturan transaksi Admin SDK). Satu baris ditolak = semuanya batal.
 */
async function write({ db, uid, by, now, dry }, { refs = [], cols = [], summary, guild = "" }, plan) {
  const user = userRef(db, uid), log = db.collection(CHANGES).doc();
  return db.runTransaction(async trx => {
    const snaps = refs.length ? await trx.getAll(...refs) : [];
    const docs = new Map(snaps.map(x => [x.ref.path, x.exists ? { ...x.data(), id: x.id } : null]));
    const lists = {};
    for (const c of cols) lists[c] = (await trx.get(user.collection(c))).docs.map(d => ({ ...d.data(), id: d.id }));
    const items = [], writes = [], preview = [];
    const rel = ref => ref.path.split("/").slice(2).join("/");   // users/{uid}/<ini> atau guilds/{g}/<ini>
    const ctx = {
      user, docs, lists, now, on: todayWIB(now),
      // Simpan isi baru (dokumen utuh). `keep`: kolom yang gak pernah diubah AI dan gak ikut disalin ke catatan (logo di kop).
      put(ref, data, before, keep = []) {
        const after = clean(data);
        writes.push(() => trx.set(ref, after));
        preview.push({ data: rel(ref), ...(before ? { jadi: Object.fromEntries(Object.keys({ ...omit(before, ["id", ...keep]), ...omit(after, keep) }).filter(k => stable(before[k]) !== stable(after[k])).map(k => [k, after[k] ?? null])) } : { baru: omit(after, keep) }) });
        items.push(before ? { kind: "ubah", path: rel(ref), before: clean(omit(before, ["id", ...keep])), keep, after: hashOf(omit(after, ["id"])) } : { kind: "baru", path: rel(ref), after: hashOf(omit(after, ["id"])) });
        return after;
      },
      remove(ref, before) {
        writes.push(() => trx.delete(ref));
        preview.push({ data: rel(ref), hapus: true });
        items.push({ kind: "hapus", path: rel(ref), before: clean(omit(before, ["id"])) });
      },
    };
    const out = await plan(ctx);
    if (!items.length) throw new ToolError("Gak ada yang berubah.");
    if (dry) return { coba: true, catatan: "Belum ada yang ditulis. Tunjukin ke user; kalau setuju, kirim lagi tanpa coba.", rencana: preview.slice(0, 40) };
    const record = { uid, at: now, by: by || "AI", summary: cut(summary || "Perubahan dari AI", 200), items, ...(guild ? { guild } : {}) };
    if (Buffer.byteLength(JSON.stringify(record)) > MAX_LOG_BYTES) throw new ToolError("Perubahannya kegedean buat sekali jalan. Pecah jadi beberapa kali.");
    for (const w of writes) w();
    trx.create(log, record);
    return { perubahan_id: log.id, ...out };
  });
}
const rows = (list, name) => {
  if (!Array.isArray(list) || !list.length) throw new ToolError(`Isi ${name}-nya.`);
  if (list.length > MAX_ROWS) throw new ToolError(`Maksimal ${MAX_ROWS} ${name} sekali jalan.`);
  return list;
};
const webLink = v => { const l = cut(v, 200); if (l && !/^https?:\/\/[^\s]+$/.test(l)) throw new ToolError(`Link "${l}" gak valid: mulai dari https://.`); return l; };
const marketIds = list => (list || []).map(m => { const a = ANGLES.find(y => y.label === m); if (!a) throw new ToolError(`pasar harus dari: ${ANGLES.map(y => y.label).join(", ")}.`); return a.id; });
const idsUnique = list => { const ids = list.map(x => s(typeof x === "string" ? x : x?.id)); if (ids.some(i => !/^[A-Za-z0-9_-]{1,128}$/.test(i))) throw new ToolError("Ada id yang kosong atau gak valid."); if (new Set(ids).size !== ids.length) throw new ToolError("Ada id yang dobel."); return ids; };
const must = (docs, ref, what) => { const d = docs.get(ref.path); if (!d) throw new ToolError(`${what} "${ref.id}" gak ketemu.`); return d; };

const WRITE = {
  async tambah_lead(c, a) {
    const list = rows(a.lead, "lead"), fields = list.map(x => leadFields(x, { creating: true }));
    return write(c, { cols: ["leads"], summary: a.alasan || `Tambah ${list.length} lead` }, ctx => {
      const existing = ctx.lists.leads, made = [];
      fields.forEach((f, i) => {
        if (list[i].boleh_dobel !== true) {
          const twin = existing.find(l => (digits(f.phone) && digits(l.phone) === digits(f.phone)) || s(l.name).toLowerCase() === s(f.name).toLowerCase());
          if (twin) throw new ToolError(`"${f.name}" kayaknya udah ada (lead ${twin.id}, ${cut(twin.name, 60)}). Kalau memang beda, kirim lagi dengan boleh_dobel: true.`);
        }
        const status = f.status || "Cold", id = `lead_${ctx.now + i}`, ref = ctx.user.collection("leads").doc(id);
        ctx.put(ref, { name: "", contact: "", source: "Lainnya", email: "", phone: "", category: "", notes: "", value: 0, ...f, status, lastContact: firstContact(status, ctx.on) }, null);
        existing.push({ ...f, id }); made.push(id);
      });
      return { dibuat: made };
    });
  },
  async ubah_lead(c, a) {
    const list = rows(a.lead, "lead"), ids = idsUnique(list), refs = ids.map(id => userRef(c.db, c.uid).collection("leads").doc(id));
    const patches = list.map(x => leadFields(x, { creating: false }));
    return write(c, { refs, summary: a.alasan || `Ubah ${list.length} lead` }, ctx => {
      let gugur = 0;
      list.forEach((x, i) => {
        const before = must(ctx.docs, refs[i], "Lead"), patch = patches[i];
        const lost = patch.status === "Lost" && s(before.status) !== "Lost";
        if (lost && !s(x.alasan_gugur)) throw new ToolError(`Lead "${cut(before.name, 60)}" dijadiin Gugur: isi alasan_gugur (masuk Rejection Log).`);
        if (has(x, "coba_lagi") && s(x.coba_lagi) && !YMD.test(s(x.coba_lagi))) throw new ToolError("coba_lagi harus YYYY-MM-DD.");
        ctx.put(refs[i], { ...omit(before, ["id"]), ...patch, ...(lost ? { nextAction: "", nextActionDate: "" } : {}) }, before);
        if (lost) {
          gugur++;
          const name = patch.name || before.name, source = patch.source ?? before.source;
          ctx.put(ctx.user.collection("rejections").doc(`rej_${ctx.now + i}`), { leadName: s(name), leadId: before.id, date: ctx.on, reason: cut(x.alasan_gugur, 500), channel: channelOf(s(source)), followUpDate: s(x.coba_lagi), lesson: "" }, null);
        }
      });
      return { diubah: ids.length, ...(gugur ? { masuk_rejection_log: gugur } : {}) };
    });
  },
  // Satu-satunya tulisan yang boleh ke guild: cuma kolom `draft`, di lead yang memang boleh dikerjain user.
  async siapkan_pesan(c, a) {
    const { ruang, ...rest } = a, sp = await spaceOf(c, ruang), guild = sp.root.path.startsWith("guilds/") ? sp.root.id : "";
    const list = rows(rest.pesan, "pesan"), ids = idsUnique(list), refs = ids.map(id => sp.root.collection("leads").doc(id));
    const texts = list.map(x => { const v = s(x.isi); if (v.length > MAX_DRAFT) throw new ToolError(`Pesannya maksimal ${MAX_DRAFT} huruf.`); return v; });
    return write(c, { refs, guild, summary: a.alasan || `Siapkan ${list.length} pesan` }, ctx => {
      refs.forEach((ref, i) => {
        const before = must(ctx.docs, ref, "Lead"), name = cut(before.name, 60);
        if (guild && s(before.ownerUid) !== c.uid) throw new ToolError(`Lead "${name}" bukan punya user ini di guild.`);
        if (!texts[i]) { if (before.draft) ctx.put(ref, omit(before, ["id", "draft"]), before); return; }
        if (["Closed", "Lost"].includes(s(before.status))) throw new ToolError(`Lead "${name}" udah Closed/Gugur, jangan dibikinin pesan.`);
        if (digits(before.phone).length < 9) throw new ToolError(`Lead "${name}" belum punya nomor.`);
        ctx.put(ref, { ...omit(before, ["id"]), draft: { text: texts[i], at: ctx.now } }, before);
      });
      return { disiapkan: texts.filter(Boolean).length, catatan: "Belum ada yang dikirim. User buka Jualan → Leads → Antrean kirim, lalu ngirim sendiri." };
    });
  },
  async hapus_lead(c, a) {
    const list = rows(a.id, "id"), ids = idsUnique(list), refs = ids.map(id => userRef(c.db, c.uid).collection("leads").doc(id));
    return write(c, { refs, summary: a.alasan || `Hapus ${ids.length} lead` }, ctx => {
      refs.forEach(r => ctx.remove(r, must(ctx.docs, r, "Lead")));
      return { dihapus: ids.length, catatan: "Penawaran & invoice-nya gak ikut kehapus. Bisa dibalikin pakai urungkan." };
    });
  },
  async simpan_paket(c, a) {
    const id = s(a.id), editing = Boolean(id);
    if (editing && !/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new ToolError("id paketnya gak valid.");
    const patch = {};
    if (has(a, "nama")) patch.name = cut(a.nama, 120);
    if (has(a, "kategori")) patch.category = cut(a.kategori, 40);
    if (has(a, "harga")) patch.price = money(a.harga, "harga");
    if (has(a, "satuan")) patch.unit = cut(a.satuan, 30);
    if (has(a, "deskripsi")) patch.description = cut(a.deskripsi, 2000);
    if (has(a, "tidak_termasuk")) patch.excludes = cut(a.tidak_termasuk, 1500);
    if (has(a, "hpp")) patch.cost = money(a.hpp, "hpp");
    // Apa yang tampil di situs itu hak owner, sama kayak di app dan firestore.rules (sitesKeptOnUpdate).
    const sites = (a.situs || []).map(x => ({ id: SITES.find(y => y.name === x.situs)?.id, shown: x.tampil === true, ...(has(x, "harga") ? { from: money(x.harga, "harga situs") } : {}) }));
    if (sites.some(x => !x.id)) throw new ToolError(`situs harus dari: ${SITES.map(x => x.name).join(", ")}.`);
    if (sites.length && !(await c.isOwner?.(c.uid))) throw new ToolError("Cuma owner yang bisa ngatur paket mana tampil di situs mana.");
    if (sites.length && a.boleh_ubah_situs !== true) throw new ToolError("Ini ngubah pricelist publik di situs. Perlu persetujuan user: kirim lagi dengan boleh_ubah_situs: true.");
    if (!editing && !(s(patch.name) && has(patch, "price"))) throw new ToolError("Paket baru wajib ada nama dan harga.");
    if (has(patch, "name") && !patch.name) throw new ToolError("Nama paket gak boleh kosong.");
    const { root, guild } = await catalogOf(c, a.ruang), ref = root.collection("services").doc(editing ? id : `svc_${c.now}`);
    return write(c, { refs: [ref], guild, summary: a.alasan || `${editing ? "Ubah" : "Tambah"} paket ${s(patch.name)}`.trim() }, ctx => {
      const before = ctx.docs.get(ref.path);
      if (editing && !before) throw new ToolError(`Paket "${id}" gak ketemu.`);
      if (before && shownOnSite(before) && ["name", "price", "description", "excludes"].some(k => has(patch, k) && patch[k] !== before[k]) && a.boleh_ubah_situs !== true)
        throw new ToolError("Paket ini tampil di situs (pricelist publik). Tanya user dulu; kalau dia setuju, kirim lagi dengan boleh_ubah_situs: true.");
      if (has(patch, "cost") && before?.parts?.length) throw new ToolError("HPP paket ini dihitung dari komponennya. Ubah modal komponennya lewat simpan_komponen.");
      const next = { category: "", unit: "", description: "", ...omit(before || {}, ["id"]), ...patch, version: (Number(before?.version) || 0) + 1, updatedAt: ctx.now, updatedFrom: "salespal" };
      if (has(patch, "excludes") && !patch.excludes) delete next.excludes;
      // Tanpa harga = ngikut harga SalesPal. Disembunyiin = setelan harganya tetap disimpan.
      if (sites.length) next.sites = { ...(before?.sites || {}) };
      for (const x of sites) {
        const prev = next.sites[x.id];
        next.sites[x.id] = x.shown ? { ...(prev || {}), shown: true, linked: !has(x, "from"), from: x.from ?? next.price } : { linked: true, from: next.price, ...(prev || {}), shown: false };
      }
      ctx.put(ref, next, before);
      for (const { id: site } of sites) {
        const old = onSite(before, site), now = onSite(next, site);
        if (old !== now) ctx.put(root.collection("pricelistHistory").doc(`ph_${ctx.now}_${site}`), { serviceId: ref.id, name: next.name, field: `site:${site}`, from: "salespal", by: "AI", old, new: now, at: ctx.now }, null);
      }
      // Harga yang diikutin situs dicatat, sama kayak dari app (components/Services.tsx).
      if (before && has(patch, "price") && before.price !== patch.price && Object.values(before.sites || {}).some(x => x && x.shown && x.linked)) {
        const low = typeof next.cost === "number" && next.price > 0 && ((next.price - next.cost) / next.price) * 100 < 30;
        ctx.put(root.collection("pricelistHistory").doc(`ph_${ctx.now}`), { serviceId: ref.id, name: next.name, field: "price", from: "salespal", by: "AI", old: before.price, new: next.price, at: ctx.now, ...(low ? { belowTarget: true } : {}) }, null);
      }
      return { paket_id: ref.id, ...(editing ? { diubah: true } : { dibuat: true }) };
    });
  },
  async buat_penawaran(c, a) {
    const user = userRef(c.db, c.uid), leadRef = s(a.lead_id) ? user.collection("leads").doc(s(a.lead_id)) : null;
    const refs = [user.collection("settings").doc("business"), ...(leadRef ? [leadRef] : [])];
    return write(c, { refs, cols: ["quotes", "services"], summary: a.alasan || "Penawaran baru (draft)" }, ctx => {
      const b = { ...EMPTY_BUSINESS, ...(ctx.docs.get(refs[0].path) || {}) }, d = b.docs || {}, lead = leadRef ? must(ctx.docs, leadRef, "Lead") : null;
      const date = ctx.on, dp = has(a, "dp_persen") ? percent(a.dp_persen, "dp_persen") : d.dpPercent ?? 50, tax = has(a, "pajak_persen") ? percent(a.pajak_persen, "pajak_persen") : d.taxPercent || 0;
      const validDays = has(a, "berlaku_hari") ? Math.max(1, Math.min(365, Math.floor(num(a.berlaku_hari)) || 14)) : d.validDays || 14;
      const name = cut(a.nama_klien || lead?.name, 120);
      if (!name) throw new ToolError("Isi lead_id atau nama_klien.");
      const id = `q_${ctx.now}`, ref = ctx.user.collection("quotes").doc(id);
      const schedule = d.schedule?.length && !has(a, "dp_persen") ? d.schedule : !dp || dp >= 100 ? [{ label: "Pembayaran penuh", percent: 100 }] : [{ label: "DP", percent: dp }, { label: "Pelunasan", percent: 100 - dp }];
      const doc = {
        number: nextNumber("Q", ctx.lists.quotes.map(q => q.number), date), leadId: lead?.id || "", leadName: name, contact: cut(a.kontak ?? lead?.contact, 80), phone: cut(a.telepon ?? lead?.phone, 40),
        items: parseItems(a.item, ctx.lists.services), discount: has(a, "diskon") ? money(a.diskon, "diskon") : 0, notes: cut(a.catatan, 2000),
        dpPercent: schedule.length > 1 ? schedule[0].percent : 0, schedule, ...(tax ? { taxPercent: tax } : {}),
        date, validUntil: addDays(date, validDays), status: "Draft", ...brief(a),
      };
      ctx.put(ref, doc, null);
      return { penawaran_id: id, nomor: doc.number, total: total(doc), catatan: "Masih Draft. Kirim ke klien dari app (tab Penawaran)." };
    });
  },
  async buat_invoice(c, a) {
    const user = userRef(c.db, c.uid), leadRef = s(a.lead_id) ? user.collection("leads").doc(s(a.lead_id)) : null;
    const refs = [user.collection("settings").doc("business"), ...(leadRef ? [leadRef] : [])];
    return write(c, { refs, cols: ["invoices", "services"], summary: a.alasan || "Invoice baru (draft)" }, ctx => {
      const b = { ...EMPTY_BUSINESS, ...(ctx.docs.get(refs[0].path) || {}) }, d = b.docs || {}, lead = leadRef ? must(ctx.docs, leadRef, "Lead") : null;
      const date = has(a, "tanggal") && s(a.tanggal) ? s(a.tanggal) : ctx.on;
      if (!YMD.test(date)) throw new ToolError("tanggal harus YYYY-MM-DD.");
      const due = has(a, "jatuh_tempo") && s(a.jatuh_tempo) ? s(a.jatuh_tempo) : addDays(date, d.dueDays && d.dueDays > 0 ? d.dueDays : 7);
      if (!YMD.test(due) || due < date) throw new ToolError("jatuh_tempo harus YYYY-MM-DD, gak sebelum tanggal invoice.");
      const name = cut(a.nama_klien || lead?.name, 120);
      if (!name) throw new ToolError("Isi lead_id atau nama_klien.");
      const tax = has(a, "pajak_persen") ? percent(a.pajak_persen, "pajak_persen") : d.taxPercent || 0;
      const id = `inv_${ctx.now}`, ref = ctx.user.collection("invoices").doc(id);
      const doc = {
        number: nextNumber("INV", ctx.lists.invoices.map(i => i.number), date), quoteId: "", leadId: lead?.id || "", leadName: name,
        contact: cut(a.kontak ?? lead?.contact, 80), phone: cut(a.telepon ?? lead?.phone, 40), items: parseItems(a.item, ctx.lists.services),
        discount: has(a, "diskon") ? money(a.diskon, "diskon") : 0, dpPercent: has(a, "dp_persen") ? percent(a.dp_persen, "dp_persen") : d.dpPercent ?? 50,
        notes: has(a, "catatan") ? cut(a.catatan, 2000) : cut(d.invoiceNote, 2000), date, dueDate: due, payments: [],
        issuer: issuerOf(b), ...(tax ? { taxPercent: tax } : {}), issue: "Draft", ...brief(a),
      };
      ctx.put(ref, doc, null, ["issuer"]);
      return { invoice_id: id, nomor: doc.number, total: total(doc), jatuh_tempo: due, catatan: "Masih Draft, pakai kop & rekening utama dari Profil bisnis. Cek & kirim dari app (tab Invoice)." };
    });
  },
  async ubah_invoice(c, a) {
    const id = s(a.id), ref = userRef(c.db, c.uid).collection("invoices").doc(id);
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new ToolError("id invoice-nya gak valid.");
    return write(c, { refs: [ref], cols: ["services"], summary: a.alasan || "Ubah invoice" }, ctx => {
      const before = must(ctx.docs, ref, "Invoice"), next = { ...omit(before, ["id"]) };
      if (before.issue === "Dibatalkan") throw new ToolError("Invoice ini udah dibatalkan.");
      const draft = before.issue === "Draft" && paid(before) === 0;
      if (["item", "diskon", "pajak_persen", "dp_persen"].some(k => has(a, k)) && !draft) throw new ToolError("Item, diskon, pajak & DP cuma bisa diubah selagi invoice masih Draft tanpa pembayaran. Selain itu ubah dari app.");
      if (has(a, "item")) next.items = parseItems(a.item, ctx.lists.services);
      if (has(a, "diskon")) next.discount = money(a.diskon, "diskon");
      if (has(a, "pajak_persen")) { const t = percent(a.pajak_persen, "pajak_persen"); if (t) next.taxPercent = t; else delete next.taxPercent; }
      if (has(a, "dp_persen")) next.dpPercent = percent(a.dp_persen, "dp_persen");
      if (has(a, "jatuh_tempo")) { const d = s(a.jatuh_tempo); if (!YMD.test(d) || d < s(before.date)) throw new ToolError("jatuh_tempo harus YYYY-MM-DD, gak sebelum tanggal invoice."); next.dueDate = d; }
      if (has(a, "catatan")) next.notes = cut(a.catatan, 2000);
      Object.assign(next, brief(a));
      for (const k of ["project", "eventDate", "eventTime", "venue", "deliverables", "timeline", "exclusions"]) {
        const arg = { project: "project", eventDate: "tanggal_acara", eventTime: "jam_acara", venue: "lokasi", deliverables: "hasil_akhir", timeline: "waktu_kerja", exclusions: "tidak_termasuk" }[k];
        if (has(a, arg) && s(a[arg]) === "") delete next[k];
      }
      if (has(a, "status")) {
        const st = s(a.status);
        if (st === "Diterbitkan") { if (!isIssued(before)) { next.issue = "Diterbitkan"; next.issuedAt = ctx.on; } }
        else if (st === "Dibatalkan") { if (paid(before) > 0) throw new ToolError("Invoice yang udah ada pembayarannya gak bisa dibatalin lewat AI."); next.issue = "Dibatalkan"; }
        else throw new ToolError('status cuma bisa "Diterbitkan" atau "Dibatalkan".');
      }
      if (draft && total(next) <= 0 && has(a, "item")) throw new ToolError("Total invoice jadi 0.");
      ctx.put(ref, next, before, ["issuer"]);
      return { invoice_id: id, status: invoiceState(next, ctx.on), total: total(next), sisa: balance(next) };
    });
  },
  async catat_pembayaran(c, a) {
    const id = s(a.invoice_id), ref = userRef(c.db, c.uid).collection("invoices").doc(id);
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new ToolError("invoice_id-nya gak valid.");
    const amount = money(a.nominal, "nominal"), date = s(a.tanggal);
    if (!amount) throw new ToolError("nominal harus di atas 0.");
    if (!YMD.test(date)) throw new ToolError("tanggal harus YYYY-MM-DD (tanggal uang masuk).");
    return write(c, { refs: [ref], summary: a.alasan || `Pembayaran masuk ${amount}` }, ctx => {
      const before = must(ctx.docs, ref, "Invoice");
      if (before.issue === "Dibatalkan") throw new ToolError("Invoice ini udah dibatalkan.");
      if (date > ctx.on) throw new ToolError("Tanggal uang masuk gak boleh di masa depan.");
      if (amount > balance(before)) throw new ToolError(`Nominalnya lebih dari sisa tagihan (${balance(before)}). Cek lagi sama user.`);
      const next = { ...omit(before, ["id"]), payments: [...(before.payments || []), { date, amount, note: cut(a.catatan, 200) }], ...(isIssued(before) ? {} : { issue: "Diterbitkan", issuedAt: ctx.on }) };
      ctx.put(ref, next, before, ["issuer"]);
      return { invoice_id: id, status: invoiceState(next, ctx.on), dibayar: paid(next), sisa: balance(next) };
    });
  },
  async simpan_komponen(c, a) {
    const id = s(a.id), editing = Boolean(id);
    if (editing && !/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new ToolError("id komponennya gak valid.");
    const patch = {};
    for (const [k, f, n] of [["nama", "name", 120], ["jenis", "kind", 40], ["satuan", "unit", 30], ["vendor", "vendor", 120], ["catatan", "notes", 500]]) if (has(a, k)) patch[f] = cut(a[k], n);
    if (has(patch, "kind") && !KINDS.includes(patch.kind)) throw new ToolError(`jenis harus salah satu: ${KINDS.join(", ")}.`);
    if (has(a, "modal")) patch.cost = money(a.modal, "modal");
    if (has(a, "harga")) patch.price = money(a.harga, "harga");
    if (has(a, "alat")) {
      if (has(a, "modal")) throw new ToolError("Isi modal atau alat, jangan dua-duanya: modal alat dihitung sendiri.");
      const bought = money(a.alat.harga_beli, "harga_beli"), salvage = money(a.alat.harga_jual_lagi ?? 0, "harga_jual_lagi"), jobs = Math.floor(num(a.alat.jumlah_job));
      if (!(jobs >= 1) || salvage > bought) throw new ToolError("jumlah_job minimal 1, dan harga_jual_lagi gak boleh lebih dari harga_beli.");
      patch.asset = { bought, salvage, jobs };
      patch.cost = Math.round((bought - salvage) / jobs);   // = depreciation di lib/billing.ts
    }
    if (!editing && !(s(patch.name) && has(patch, "cost"))) throw new ToolError("Komponen baru wajib ada nama dan modal (atau alat).");
    if (has(patch, "name") && !patch.name) throw new ToolError("Nama komponen gak boleh kosong.");
    const { root, guild } = await catalogOf(c, a.ruang), ref = root.collection("components").doc(editing ? id : `cmp_${c.now}`);
    return write(c, { refs: [ref], guild, summary: a.alasan || `${editing ? "Ubah" : "Tambah"} komponen ${s(patch.name)}`.trim() }, ctx => {
      const before = ctx.docs.get(ref.path);
      if (editing && !before) throw new ToolError(`Komponen "${id}" gak ketemu.`);
      const next = { kind: "Lainnya", unit: "paket", price: 0, ...omit(before || {}, ["id"]), ...patch };
      if (has(a, "modal")) delete next.asset;   // modal diketik sendiri: bukan lagi hitungan alat
      ctx.put(ref, next, before);
      return { komponen_id: ref.id, modal: next.cost };
    });
  },
  async ubah_profil_bisnis(c, a) {
    const { root, guild } = await catalogOf(c, a.ruang), ref = root.collection("settings").doc("business");
    const top = { nama: ["name", 120], tagline: ["tagline", 160], telepon: ["phone", 40], email: ["email", 120], alamat: ["address", 300], syarat_ketentuan: ["footer", 3000] };
    const docs = { catatan_invoice: ["invoiceNote", 1000], dp_kapan: ["dpWhen", 120], pelunasan_kapan: ["finalWhen", 120], revisi: ["revisions", 200], pembatalan: ["cancellation", 1000] };
    return write(c, { refs: [ref], guild, summary: a.alasan || "Ubah Profil bisnis" }, ctx => {
      const before = ctx.docs.get(ref.path), next = { ...EMPTY_BUSINESS, ...omit(before || {}, ["id"]) }, d = { ...(next.docs || {}) };
      for (const [k, [f, n]] of Object.entries(top)) if (has(a, k)) next[f] = cut(a[k], n);
      for (const [k, [f, n]] of Object.entries(docs)) if (has(a, k)) d[f] = cut(a[k], n);
      if (has(a, "dp_persen")) d.dpPercent = percent(a.dp_persen, "dp_persen");
      if (has(a, "pajak_persen")) d.taxPercent = percent(a.pajak_persen, "pajak_persen");
      if (has(a, "berlaku_hari")) { const v = Math.floor(num(a.berlaku_hari)); if (!(v >= 1 && v <= 365)) throw new ToolError("berlaku_hari harus 1–365."); d.validDays = v; }
      if (has(a, "jatuh_tempo_hari")) { const v = Math.floor(num(a.jatuh_tempo_hari)); if (!(v >= 1 && v <= 365)) throw new ToolError("jatuh_tempo_hari harus 1–365."); d.dueDays = v; }
      if (has(next, "email") && next.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(next.email)) throw new ToolError("Email bisnisnya gak valid.");
      if (has(a, "lini_bisnis")) next.brands = a.lini_bisnis.map(x => {
        if (!s(x.nama)) throw new ToolError("Tiap lini bisnis wajib ada nama.");
        const samples = (x.contoh || []).map(y => ({ title: cut(y.judul, 120), link: webLink(y.link), markets: marketIds(y.pasar) }));
        if (samples.some(y => !y.title || !y.link)) throw new ToolError("Tiap contoh kerjaan wajib ada judul dan link.");
        return { name: cut(x.nama, 80), sells: cut(x.jualan, 200), markets: marketIds(x.pasar), link: webLink(x.link), ...(s(x.area) ? { area: cut(x.area, 120) } : {}), ...(s(x.pembeda) ? { edge: cut(x.pembeda, 300) } : {}), ...(samples.length ? { samples } : {}) };
      });
      if (Object.keys(d).length) next.docs = d;
      ctx.put(ref, next, before, ["logo", "accounts", "bank", "accountNo", "accountName"]);
      return { diubah: true, catatan: "Invoice & penawaran yang udah ada gak ikut berubah (kopnya dibekukan per dokumen)." };
    });
  },
  urungkan: (c, a) => undo(c, a.perubahan_id),
};

/** Dipakai alat `urungkan` DAN tombol "Urungkan" di /izin-ai. Ditolak kalau isinya udah diubah lagi sesudah AI. */
export async function undo({ db, uid, guild = false, now = Date.now() }, id) {
  if (!/^[A-Za-z0-9]{16,40}$/.test(s(id))) throw new ToolError("ID perubahannya gak valid.");
  const log = db.collection(CHANGES).doc(s(id)), first = await log.get(), g = first.exists && first.data().uid === uid ? s(first.data().guild) : "";
  // Perubahan di guild: perannya dicek lagi, siapa tahu user udah keluar atau turun jadi viewer.
  const { root, only } = await spaceOf({ db, uid, guild }, g);
  return db.runTransaction(async trx => {
    const snap = await trx.get(log), change = snap.exists ? snap.data() : null;
    if (!change || change.uid !== uid) throw new ToolError("Perubahannya gak ketemu.");
    if (change.undoneAt) throw new ToolError("Perubahan ini udah diurungkan.");
    const items = Array.isArray(change.items) ? change.items : [];
    const refs = items.map(i => { if (!/^[A-Za-z]+\/[A-Za-z0-9_-]{1,128}$/.test(s(i.path))) throw new ToolError("Catatan perubahannya rusak."); return root.collection(i.path.split("/")[0]).doc(i.path.split("/")[1]); });
    const cur = refs.length ? await trx.getAll(...refs) : [];
    // Dicek semua dulu: satu udah diubah lagi = gak ada yang dibalikin.
    if (g && items.some((it, n) => it.path.startsWith("leads/") && (!cur[n].exists || s(cur[n].data().ownerUid) !== uid))) throw new ToolError("Lead-nya udah bukan punya user ini di guild.");
    if (only && items.some(it => !it.path.startsWith("leads/"))) throw new ToolError("Cuma Leader & Officer yang bisa ngurungin perubahan katalog guild.");
    items.forEach((it, n) => {
      const c = cur[n], now_ = c.exists ? omit(c.data(), ["id"]) : null;
      if (it.kind === "hapus" ? c.exists : !c.exists || hashOf(now_) !== it.after)
        throw new ToolError(`"${it.path}" udah diubah lagi sesudah AI, jadi gak diurungkan otomatis. Benerin dari app.`);
    });
    items.forEach((it, n) => {
      // Riwayat harga guild gak pernah dihapus (firestore.rules onRecord): dicatat balik arahnya.
      if (g && it.path.startsWith("pricelistHistory/")) { const h = cur[n].data(); trx.create(root.collection("pricelistHistory").doc(`ph_${now}_${n}`), { ...omit(h, ["belowTarget"]), old: h.new, new: h.old, at: now }); }
      else if (it.kind === "baru") trx.delete(refs[n]);
      else if (it.kind === "hapus") trx.create(refs[n], it.before);
      else trx.set(refs[n], { ...it.before, ...pick(cur[n].data(), it.keep || []) });
    });
    trx.update(log, { undoneAt: now });
    return { diurungkan: items.length };
  });
}

// ── daftar alat ───────────────────────────────────────────────────────────
const obj = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
const str = description => ({ type: "string", description }), numb = description => ({ type: "number", description }), bool = description => ({ type: "boolean", description });
const ALASAN = str("Satu kalimat pendek buat user: apa yang diubah dan kenapa. Muncul di riwayat di app.");
const lihat = (name, title, description, inputSchema = obj({})) => ({ name, title, description, inputSchema, annotations: { title, readOnlyHint: true, openWorldHint: false } });
const COBA = bool("true = cuma lihat rencananya, gak nulis apa pun");
const atur = (name, title, description, inputSchema, destructiveHint) => ({ name, title, description, inputSchema: name === "urungkan" ? inputSchema : { ...inputSchema, properties: { ...inputSchema.properties, coba: COBA } }, annotations: { title, readOnlyHint: false, destructiveHint, idempotentHint: false, openWorldHint: false } });
const LEAD = {
  nama: str("Nama bisnis / orang"), kontak: str("Nama orang yang dihubungi"), sumber: str("GMaps, DM IG, Threads, Cold Email, Referral, WhatsApp, LinkedIn, Lainnya"),
  status: { type: "string", enum: STATUSES, description: "Cold, Warm, Hot, Closed, atau Lost (= Gugur)" }, kategori: str("F&B, Retail, Health, Property, Service, Tech, Education, atau lainnya"),
  telepon: str("Nomor WA/telepon"), email: str("Email"), nilai: numb("Perkiraan nilai deal, Rupiah"), catatan: str("Catatan"), alamat: str("Alamat"),
  follow_up_aksi: str("Apa yang mau dilakuin berikutnya"), follow_up_tanggal: str("YYYY-MM-DD; kosong = hapus pengingat"),
};
const PASAR = { type: "array", maxItems: 12, items: { type: "string", enum: ANGLES.map(x => x.label) } };
const ITEM = { type: "array", maxItems: 30, items: obj({ paket_id: str("Opsional: id dari lihat_paket; nama/harga/deskripsi diisi dari paket kalau kosong"), nama: str("Nama item"), qty: numb("Jumlah, bawaan 1"), harga: numb("Harga satuan, Rupiah"), deskripsi: str("Yang didapat klien") }) };
const BRIEF = { project: str("Judul pekerjaan"), tanggal_acara: str("YYYY-MM-DD"), jam_acara: str("Mis. 13.30–15.00 WIB"), lokasi: str("Tempat acara"), hasil_akhir: str("Yang didapat klien, satu per baris"), waktu_kerja: str("Perkiraan waktu kerja"), tidak_termasuk: str("Di luar lingkup, satu per baris") };
const DOC = { lead_id: str("Opsional: id dari cari_lead (nama, kontak, telepon diambil dari lead)"), nama_klien: str("Wajib kalau gak ada lead_id"), kontak: str("Nama orangnya"), telepon: str("Nomor WA"), item: ITEM, diskon: numb("Rupiah"), dp_persen: numb("0–100, bawaan dari Profil bisnis"), pajak_persen: numb("0–100, bawaan dari Profil bisnis"), catatan: str("Catatan buat klien"), ...BRIEF };

const RUANG = str("Kosong = Pribadi. Buat guild: id dari lihat_ruang (di guild yang bisa nulis: siapkan_pesan, simpan_paket, simpan_komponen, ubah_profil_bisnis)");
const diRuang = (properties = {}, required = []) => obj({ ...properties, ruang: RUANG }, required);

export const TOOLS = [
  lihat("lihat_ruang", "Lihat ruang kerja", "Ruang kerja yang bisa dibaca: Pribadi dan guild user, beserta perannya. Pakai `ruang` dari sini di alat lihat/cari lain."),
  lihat("cari_prospek", "Cari prospek", "Prospek dari Hunting: akun/nomor, status kontak, kebutuhan, dan post-nya. Yang kontak-nya dnc (jangan_dihubungi) JANGAN dibikinin pesan.", diRuang({ teks: str("Kata di nama, akun, catatan, kebutuhan, atau post"), kontak: { type: "string", enum: CONTACTS }, platform: str("Persis, mis. WA, IG, Threads"), termasuk_tutup: bool("true = ikutin yang ditutup/diarsip"), batas: numb("Bawaan 50, maksimal 200"), lewati: numb("Halaman berikutnya") })),
  lihat("lihat_script", "Lihat script", "Script pesan (template) beserta tahapnya. {nama}, {kebutuhan}, {tawaran}, {waktu}, {lokasi}, {post}, {bisnis} diisi per orang; bagian [dalam kurung siku] dibuang kalau isinya kosong.", diRuang({ teks: str("Kata di judul atau isi"), batas: numb("Bawaan 50, maksimal 200"), lewati: numb("Halaman berikutnya") })),
  lihat("lihat_ringkasan", "Lihat ringkasan", "Jumlah lead per status, follow-up yang jatuh tempo, penawaran per status, invoice per status, belum tertagih, telat bayar, dan uang masuk bulan ini.", diRuang()),
  lihat("cari_lead", "Cari lead", "Cari lead. Balikannya punya `id` buat diubah (cuma lead di Pribadi yang bisa diubah).", diRuang({ teks: str("Kata di nama, kontak, catatan, telepon, email, atau alamat"), status: { type: "string", enum: STATUSES }, sumber: str("Persis, mis. GMaps"), kategori: str("Persis, mis. F&B"), follow_up_jatuh_tempo: bool("true = cuma yang follow-up-nya hari ini atau udah lewat"), batas: numb("Bawaan 50, maksimal 200"), lewati: numb("Buat halaman berikutnya") })),
  lihat("lihat_lead", "Lihat satu lead", "Satu lead lengkap dengan profilnya (kebutuhan, masalah, keberatan) dan penawaran & invoice-nya.", diRuang({ id: str("id dari cari_lead") }, ["id"])),
  lihat("lihat_paket", "Lihat paket", "Semua paket/jasa: harga, satuan, isi, HPP, margin, komponen penyusun modalnya, dan apakah tampil di situs (pricelist publik).", diRuang()),
  lihat("cari_penawaran", "Cari penawaran", "Cari penawaran (quote) beserta item & totalnya.", diRuang({ teks: str("Nomor, nama klien, project, atau catatan"), status: { type: "string", enum: ["Draft", "Terkirim", "Disetujui", "Ditolak", "Digantikan"] }, lead_id: str("id lead"), batas: numb("Bawaan 50, maksimal 200"), lewati: numb("Halaman berikutnya") })),
  lihat("cari_invoice", "Cari invoice", "Cari invoice: total, dibayar, sisa, status (Draft, Belum bayar, DP masuk, Telat, Lunas, Dibatalkan), dan pembayarannya.", diRuang({ teks: str("Nomor, nama klien, project, atau catatan"), status: { type: "string", enum: ["Draft", "Belum bayar", "DP masuk", "Telat", "Lunas", "Dibatalkan"] }, lead_id: str("id lead"), dari: str("YYYY-MM-DD tanggal invoice"), sampai: str("YYYY-MM-DD"), batas: numb("Bawaan 50, maksimal 200"), lewati: numb("Halaman berikutnya") })),
  lihat("lihat_profil_bisnis", "Lihat Profil bisnis", "Lini bisnis (tiap bisnis di bawah studio: jualan apa, ke pasar mana, link-nya), kop (nama, tagline, kontak, alamat), syarat & ketentuan, rekening (nomornya disamarkan), dan default dokumen.", diRuang()),
  lihat("riwayat_ai", "Lihat perubahan AI", "30 perubahan terakhir yang dibuat AI, lengkap dengan `id` buat diurungkan."),
  atur("tambah_lead", "Tambah lead", `Tambah maksimal ${MAX_ROWS} lead baru. Yang nama atau nomornya udah ada ditolak, kecuali boleh_dobel: true. Satu ditolak = semuanya batal.`, obj({ lead: { type: "array", maxItems: MAX_ROWS, items: obj({ ...LEAD, boleh_dobel: bool("true = tetap tambah walau mirip lead yang ada") }, ["nama"]) }, alasan: ALASAN }, ["lead", "alasan"]), false),
  atur("ubah_lead", "Ubah lead", `Ubah maksimal ${MAX_ROWS} lead. Isi kolom yang mau diganti aja. Status Lost (Gugur) wajib bawa alasan_gugur, masuk Rejection Log, dan pengingatnya dihapus.`, obj({ lead: { type: "array", maxItems: MAX_ROWS, items: obj({ id: str("id dari cari_lead"), ...LEAD, alasan_gugur: str("Wajib kalau status jadi Lost"), coba_lagi: str("Opsional, YYYY-MM-DD: kapan dicoba lagi") }, ["id"]) }, alasan: ALASAN }, ["lead", "alasan"]), false),
  atur("siapkan_pesan", "Siapkan pesan (antrean kirim)", `Taruh pesan WhatsApp siap kirim di maksimal ${MAX_ROWS} lead; munculnya di Jualan → Leads → Antrean kirim. GAK ngirim apa pun: user yang ngecek dan pencet kirim di WhatsApp. Bisa juga buat lead guild milik user sendiri (isi ruang). Tulis beda-beda per lead, jangan ngarang fakta atau promo.`, diRuang({ pesan: { type: "array", maxItems: MAX_ROWS, items: obj({ id: str("id dari cari_lead"), isi: str(`Isi pesannya, maksimal ${MAX_DRAFT} huruf. Kosong = keluarin dari antrean`) }, ["id", "isi"]) }, alasan: ALASAN }, ["pesan", "alasan"]), false),
  atur("hapus_lead", "Hapus lead", `Hapus maksimal ${MAX_ROWS} lead. Tanya user dulu. Penawaran & invoice-nya gak ikut kehapus. Bisa dibalikin pakai urungkan.`, obj({ id: { type: "array", maxItems: MAX_ROWS, items: { type: "string" } }, alasan: ALASAN }, ["id", "alasan"]), true),
  atur("simpan_paket", "Tambah / ubah paket", "Tanpa `id` = paket baru (wajib nama & harga). Dengan `id` = ubah kolom yang diisi aja. Paket yang tampil di situs (pricelist publik) perlu persetujuan user: kirim boleh_ubah_situs: true setelah dia setuju. Di guild: Leader & Officer.", diRuang({ id: str("id dari lihat_paket; kosong = paket baru"), nama: str("Nama paket"), kategori: str("Kategori"), harga: numb("Rupiah"), satuan: str("Mis. sesi, paket, jam"), deskripsi: str("Yang termasuk"), tidak_termasuk: str("Yang gak termasuk, satu per baris"), hpp: numb("Biaya per satuan (internal, gak dicetak)"), situs: { type: "array", maxItems: 3, description: "Owner aja: paket ini tampil di situs mana. Cuma situs yang disebut yang berubah. Jangan nampilin paket di situs bisnis lain", items: obj({ situs: { type: "string", enum: SITES.map(x => x.name) }, tampil: bool("true = tampil, false = sembunyiin"), harga: numb("Harga khusus situs itu, Rupiah; kosong = ngikut harga SalesPal") }, ["situs", "tampil"]) }, boleh_ubah_situs: bool("true kalau user udah setuju harga/isi di situs ikut berubah"), alasan: ALASAN }, ["alasan"]), false),
  atur("simpan_komponen", "Tambah / ubah komponen HPP", "Bahan penyusun modal (HPP): jasa, alat, vendor, studio, transport. Tanpa `id` = baru. Alat yang dibeli: isi `alat`, modal per job-nya dihitung sendiri. Jangan ngarang angka: modal harus dari user. Di guild: Leader & Officer.", diRuang({ id: str("id dari lihat_paket (komponen); kosong = baru"), nama: str("Nama komponen"), jenis: { type: "string", enum: KINDS }, satuan: str("Mis. paket, sesi, jam, pcs"), modal: numb("Modal per satuan, Rupiah"), harga: numb("Harga jual per satuan, Rupiah"), alat: obj({ harga_beli: numb("Rupiah"), harga_jual_lagi: numb("Perkiraan harga jual bekasnya, Rupiah"), jumlah_job: numb("Kira-kira kepakai berapa job") }, ["harga_beli", "jumlah_job"]), vendor: str("Nama vendor"), catatan: str("Catatan"), alasan: ALASAN }, ["alasan"]), false),
  atur("buat_penawaran", "Buat penawaran (draft)", "Bikin penawaran baru berstatus Draft. Nomornya dipilih sistem. Gak dikirim ke klien: user yang ngirim dari app.", obj({ ...DOC, berlaku_hari: numb("Penawaran berlaku berapa hari, bawaan dari Profil bisnis"), alasan: ALASAN }, ["item", "alasan"]), false),
  atur("buat_invoice", "Buat invoice (draft)", "Bikin invoice baru berstatus Draft, pakai kop & rekening utama dari Profil bisnis. Nomornya dipilih sistem. Gak dikirim ke klien.", obj({ ...DOC, tanggal: str("YYYY-MM-DD, bawaan hari ini"), jatuh_tempo: str("YYYY-MM-DD, bawaan dari Profil bisnis"), alasan: ALASAN }, ["item", "alasan"]), false),
  atur("ubah_invoice", "Ubah invoice", "Ubah jatuh tempo, catatan, detail acara, atau status (Diterbitkan / Dibatalkan). Item, diskon, pajak & DP cuma selagi Draft tanpa pembayaran. Kop & rekening gak bisa diubah lewat AI.", obj({ id: str("id dari cari_invoice"), item: ITEM, diskon: numb("Rupiah"), pajak_persen: numb("0–100"), dp_persen: numb("0–100"), jatuh_tempo: str("YYYY-MM-DD"), catatan: str("Catatan buat klien"), ...BRIEF, status: { type: "string", enum: ["Diterbitkan", "Dibatalkan"] }, alasan: ALASAN }, ["id", "alasan"]), false),
  atur("catat_pembayaran", "Catat pembayaran", "Catat uang masuk ke satu invoice. Gak boleh lebih dari sisa tagihan. Invoice Draft otomatis jadi Diterbitkan.", obj({ invoice_id: str("id dari cari_invoice"), tanggal: str("YYYY-MM-DD, tanggal uang masuk"), nominal: numb("Rupiah"), catatan: str("Mis. DP, pelunasan, transfer BCA"), alasan: ALASAN }, ["invoice_id", "tanggal", "nominal", "alasan"]), false),
  atur("ubah_profil_bisnis", "Ubah Profil bisnis", "Ubah lini bisnis, kop (nama, tagline, telepon, email, alamat), syarat & ketentuan, dan default dokumen. Rekening & logo gak bisa lewat AI. Dokumen yang udah ada gak ikut berubah. Di guild: Leader & Officer.", diRuang({ nama: str("Nama bisnis"), tagline: str("Yang dikerjain"), telepon: str("Telepon"), email: str("Email"), alamat: str("Alamat"), syarat_ketentuan: str("Dicetak di bawah tiap penawaran & invoice"), lini_bisnis: { type: "array", maxItems: 12, description: "Bisnis di bawah studio ini. Ngeganti SEMUA daftarnya: baca lihat_profil_bisnis dulu, kirim yang lama juga", items: obj({ nama: str("Nama bisnisnya"), jualan: str("Jasa yang dijual"), pasar: PASAR, link: str("Situsnya, https://…"), area: str("Area kerjanya"), pembeda: str("Kenapa orang milih bisnis ini; fakta dari user atau situsnya, jangan ngarang"),
    contoh: { type: "array", maxItems: 12, description: "Kerjaan yang udah pernah, buat ditunjukin ke pasar yang sama", items: obj({ judul: str("Mis. acara yoga Studio Contoh"), link: str("https://…"), pasar: PASAR }, ["judul", "link"]) } }, ["nama"]) }, dp_persen: numb("0–100"), pajak_persen: numb("0–100"), berlaku_hari: numb("Penawaran berlaku berapa hari"), jatuh_tempo_hari: numb("Invoice jatuh tempo berapa hari"), catatan_invoice: str("Catatan di tiap invoice baru"), dp_kapan: str("Mis. saat booking"), pelunasan_kapan: str("Mis. H-1 acara"), revisi: str("Mis. 1x revisi minor"), pembatalan: str("Aturan batal & reschedule"), alasan: ALASAN }, ["alasan"]), false),
  atur("urungkan", "Urungkan perubahan AI", "Balikin satu perubahan yang dibuat AI. Ditolak kalau datanya udah diubah lagi sesudahnya.", obj({ perubahan_id: str("perubahan_id dari hasil tulis atau riwayat_ai") }, ["perubahan_id"]), true),
];
export const toolsFor = scope => TOOLS.filter(t => scope === "atur" || t.annotations.readOnlyHint);

/** Isi dari AI dicek ke skemanya: kolom yang gak dikenal (di level mana pun) dan daftar kepanjangan ditolak. */
function shape(schema, v, at) {
  if (v === undefined || v === null || !schema) return;
  if (schema.type === "object" && typeof v === "object" && !Array.isArray(v)) {
    const extra = Object.keys(v).filter(k => !Object.hasOwn(schema.properties || {}, k));
    if (extra.length) throw new ToolError(`Kolom gak dikenal${at ? ` di ${at}` : ""}: ${extra.join(", ")}.`);
    for (const [k, sub] of Object.entries(schema.properties || {})) shape(sub, v[k], at ? `${at}.${k}` : k);
  } else if (schema.type === "array" && Array.isArray(v)) {
    if (schema.maxItems && v.length > schema.maxItems) throw new ToolError(`${at} maksimal ${schema.maxItems}.`);
    v.forEach((x, i) => shape(schema.items, x, `${at}[${i}]`));
  }
}

export async function callTool(ctx, name, args) {
  const a = args && typeof args === "object" && !Array.isArray(args) ? args : {};
  const c = { ...ctx, now: ctx.now || Date.now() };
  if (Object.hasOwn(READ, name)) return READ[name]({ ...c, space: await spaceOf(c, a.ruang) }, a);
  if (!Object.hasOwn(WRITE, name)) return undefined;
  if (c.scope !== "atur") throw new ToolError("Izin yang dikasih user cuma buat lihat.");
  shape(TOOLS.find(t => t.name === name).inputSchema, a, "");
  const { coba, ...rest } = a;
  return WRITE[name]({ ...c, dry: coba === true }, rest);
}
