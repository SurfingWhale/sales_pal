// After the yes: the job itself, from the shoot to the follow-up (peta kreatif,
// 26 Des 2026). Selling ended at Lunas; nothing held the days after the shoot.
// This keeps, on the accepted quote, when the results are due, where they are,
// when they went out, when the client said they have them, the revisions used
// against what the SPK allows, and the ask for a testimonial and a next job.
//
// Pure: no Firebase, no React, no "@/" imports, so it runs under `node --test`
// (tests/job.test.mjs) without installing the app.

export interface JobRevision { at: string; id?: number; note?: string }

export interface Job {
  dueDate?: string;        // results due to the client, YYYY-MM-DD; unset = worked out (dueOf)
  link?: string;           // where the results are: a Drive folder, a gallery
  deliveredAt?: string;    // sent to the client
  receivedAt?: string;     // the client said they have them
  revisions?: JobRevision[];
  revisionLimit?: number;  // unset = read from the quote's terms (revisionLimitOf)
  followedUpAt?: string;   // asked for a testimonial and the next job
  review?: string;         // what they said back, kept to reuse
}

// The parts of a quote this reads. Structural, so lib/billing's Quote fits.
export interface JobQuote {
  number?: string;
  leadName?: string;
  contact?: string;
  phone?: string;
  project?: string;
  eventDate?: string;
  eventTime?: string;
  venue?: string;
  deliverables?: string;
  timeline?: string;
  exclusions?: string;
  notes?: string;
  acceptedAt?: string;
  status?: string;
  terms?: { revisions?: string };
  production?: { name: string; kind: string; qty: number; unit?: string; asset?: boolean; vendor?: string }[];
  job?: Job;
}

// When nothing in the quote says how long the edit takes.
export const DEFAULT_DELIVERY_DAYS = 7;
// The ask for a testimonial and the next job, this many days after the results land.
export const FOLLOW_UP_AFTER = 7;
// A due date this close shows on Beranda.
export const DUE_SOON_DAYS = 2;
// Older than this and Beranda lets it go: quotes accepted before this existed
// would otherwise all turn up late at once.
export const STALE_AFTER = 21;

// ---- dates (local calendar days, as lib/billing) --------------------------

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const at = (iso: string) => new Date(iso + "T00:00:00");
const isDay = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

export const todayLocal = () => ymd(new Date());

export function plusDays(iso: string, n: number): string {
  const d = at(iso);
  d.setDate(d.getDate() + n);
  return ymd(d);
}

// Working days: Saturday and Sunday don't count.
export function plusWorkdays(iso: string, n: number): string {
  const d = at(iso);
  let left = n;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const w = d.getDay();
    if (w !== 0 && w !== 6) left--;
  }
  return ymd(d);
}

export const dayGap = (from: string, to: string) => Math.round((at(to).getTime() - at(from).getTime()) / 86400000);

// ---- reading the quote ----------------------------------------------------

// "File final 7 hari kerja setelah acara" → 7 working days; "2 minggu" → 14
// days; "3 days" → 3. The first number with a unit after it wins.
export function deliveryDays(timeline?: string): { days: number; work: boolean } | null {
  const t = (timeline || "").toLowerCase();
  const m = t.match(/(\d+)\s*(hari\s*kerja|hk\b|working\s*days?|business\s*days?|hari|days?|minggu|pekan|weeks?)/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  if (!(n > 0)) return null;
  const unit = m[2];
  if (/minggu|pekan|week/.test(unit)) return { days: n * 7, work: false };
  return { days: n, work: /kerja|hk|working|business/.test(unit) };
}

// Counted from the shoot, or from the yes when the quote has no date.
export function defaultDue(q: JobQuote): string | null {
  const from = isDay(q.eventDate) ? q.eventDate : isDay(q.acceptedAt) ? q.acceptedAt : null;
  if (!from) return null;
  const d = deliveryDays(q.timeline);
  if (!d) return plusDays(from, DEFAULT_DELIVERY_DAYS);
  return d.work ? plusWorkdays(from, d.days) : plusDays(from, d.days);
}

export const dueOf = (q: JobQuote): string | null => (isDay(q.job?.dueDate) ? q.job!.dueDate! : defaultDue(q));

// "1x revisi minor" → 1, "2 kali revisi" → 2, "revisi 3x" → 3, "tanpa revisi"
// → 0. Null when the terms don't say.
export function revisionLimitOf(text?: string): number | null {
  const t = (text || "").toLowerCase();
  if (!t.trim()) return null;
  if (/(tanpa|tidak ada|no)\s+revisi|no\s+revisions?/.test(t)) return 0;
  const before = t.match(/(\d+)\s*(x|×|kali)?\s*(revisi|revision)/);
  if (before) return parseInt(before[1], 10);
  const after = t.match(/(revisi|revision)s?\D{0,12}?(\d+)/);
  if (after) return parseInt(after[2], 10);
  return null;
}

export const limitOf = (q: JobQuote): number | null =>
  typeof q.job?.revisionLimit === "number" ? q.job.revisionLimit : revisionLimitOf(q.terms?.revisions);

export const revisionsUsed = (q: JobQuote) => (q.job?.revisions || []).length;

// ---- where the job stands -------------------------------------------------

export type JobState = "Belum acara" | "Editing" | "Telat kirim" | "Terkirim" | "Diterima";
export const JOB_STATES: readonly JobState[] = ["Belum acara", "Editing", "Telat kirim", "Terkirim", "Diterima"];

export function jobState(q: JobQuote, on = todayLocal()): JobState {
  const j = q.job || {};
  if (j.receivedAt) return "Diterima";
  if (j.deliveredAt) return "Terkirim";
  if (isDay(q.eventDate) && q.eventDate > on) return "Belum acara";
  const due = dueOf(q);
  if (due && due < on) return "Telat kirim";
  return "Editing";
}

export const jobColor: Record<JobState, string> = {
  "Belum acara": "#64748b",
  Editing: "#005eb0",
  "Telat kirim": "#c62828",
  Terkirim: "#6d4fc2",
  Diterima: "#00a862",
};

// The day to ask for a testimonial and the next job; null once asked, or
// before the results went out.
export function followUpDue(q: JobQuote): string | null {
  const j = q.job || {};
  if (j.followedUpAt) return null;
  const landed = j.receivedAt || j.deliveredAt;
  return isDay(landed) ? plusDays(landed, FOLLOW_UP_AFTER) : null;
}

// What Beranda shows for one accepted quote today, if anything: results due
// soon or late, or a follow-up that has come round.
export type JobTask = { kind: "Hasil telat" | "Kirim hasil" | "Follow-up klien"; when: string };
export function jobTask(q: JobQuote, on = todayLocal()): JobTask | null {
  if (q.status && q.status !== "Disetujui") return null;
  const j = q.job || {};
  if (!j.deliveredAt && !j.receivedAt) {
    if (isDay(q.eventDate) && q.eventDate > on) return null;
    const due = dueOf(q);
    if (!due) return null;
    if (due < on) return dayGap(due, on) > STALE_AFTER ? null : { kind: "Hasil telat", when: due };
    if (dayGap(on, due) <= DUE_SOON_DAYS) return { kind: "Kirim hasil", when: due };
    return null;
  }
  const f = followUpDue(q);
  return f && f <= on && dayGap(f, on) <= STALE_AFTER ? { kind: "Follow-up klien", when: f } : null;
}

// ---- words ----------------------------------------------------------------

const nameOf = (q: JobQuote) => (q.contact || q.leadName || "").trim();
const hello = (q: JobQuote) => (nameOf(q) ? `Halo kak ${nameOf(q)},` : "Halo kak,");

export function deliveryText(q: JobQuote, link = q.job?.link || ""): string {
  const what = q.project ? `hasil ${q.project}` : "hasilnya";
  const limit = limitOf(q);
  const used = revisionsUsed(q);
  const left = limit === null ? null : Math.max(0, limit - used);
  return [
    `${hello(q)} ${what} udah jadi ya.`,
    link.trim() ? `Bisa dicek dan diunduh di sini: ${link.trim()}` : "",
    left === null ? "Kalau ada yang mau disesuaikan, kabarin aku ya."
      : left > 0 ? `Kalau ada yang mau disesuaikan, kabarin aku ya. Sesuai kesepakatan, masih ada ${left}x revisi.`
      : "Kalau ada yang kurang pas, kabarin aku ya.",
    "Terima kasih!",
  ].filter(Boolean).join("\n");
}

export function followUpText(q: JobQuote): string {
  const what = q.project ? ` buat ${q.project}` : "";
  return [
    `${hello(q)} makasih banyak udah percaya${what}.`,
    "Boleh minta satu-dua kalimat kesan kakak soal hasil dan prosesnya? Mau aku pajang di portofolio.",
    "Kalau nanti ada acara atau kebutuhan foto berikutnya, kabarin aja ya, aku siap bantu.",
  ].join("\n");
}

// ---- the session brief ----------------------------------------------------

const bullets = (text?: string) => (text || "").split("\n").map(l => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);
const human = (iso: string) => at(iso).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// One brief for the shoot, pulled from the quote the client agreed to, so it
// isn't written again by hand (gap 3 of the map). For the photographer, never
// the client: it carries the gear and crew from the internal costs, not prices.
export function sessionBrief(q: JobQuote, opts: { mapUrl?: string; on?: string } = {}): string {
  const lines: string[] = [];
  lines.push(`BRIEF SESI${q.number ? ` · ${q.number}` : ""}`);
  if (q.project) lines.push(q.project);
  lines.push("");
  lines.push(`Klien: ${q.leadName || "—"}${q.contact && q.contact !== q.leadName ? ` (${q.contact})` : ""}${q.phone ? ` · ${q.phone}` : ""}`);
  if (isDay(q.eventDate)) lines.push(`Hari-H: ${human(q.eventDate)}${q.eventTime ? `, ${q.eventTime}` : ""}`);
  else if (q.eventTime) lines.push(`Jam: ${q.eventTime}`);
  if (q.venue) lines.push(`Lokasi: ${q.venue}`);
  if (opts.mapUrl) lines.push(`Peta: ${opts.mapUrl}`);
  const del = bullets(q.deliverables);
  if (del.length) lines.push("", "Yang harus jadi:", ...del.map(l => `- ${l}`));
  const ex = bullets(q.exclusions);
  if (ex.length) lines.push("", "Di luar scope:", ...ex.map(l => `- ${l}`));
  const prod = q.production || [];
  const gear = prod.filter(l => l.asset || l.kind === "Alat").map(l => l.name.replace(/^Penyusutan\s+/i, ""));
  const crew = prod.filter(l => !(l.asset || l.kind === "Alat") && (l.kind === "Jasa sendiri" || l.kind === "Vendor")).map(l => `${l.name}${l.qty > 1 ? ` × ${l.qty}${l.unit ? ` ${l.unit}` : ""}` : ""}${l.vendor ? ` (${l.vendor})` : ""}`);
  const other = prod.filter(l => !(l.asset || l.kind === "Alat") && l.kind !== "Jasa sendiri" && l.kind !== "Vendor").map(l => l.name);
  if (gear.length) lines.push("", "Alat:", ...gear.map(l => `- [ ] ${l}`));
  if (crew.length) lines.push("", "Tim:", ...crew.map(l => `- ${l}`));
  if (other.length) lines.push("", "Lainnya:", ...other.map(l => `- ${l}`));
  const due = dueOf(q);
  const limit = limitOf(q);
  lines.push("");
  if (due) lines.push(`Kirim hasil paling lambat: ${human(due)}`);
  if (q.timeline) lines.push(`Waktu pengerjaan: ${q.timeline}`);
  if (limit !== null) lines.push(`Revisi: ${limit}x${revisionsUsed(q) ? `, udah kepakai ${revisionsUsed(q)}` : ""}`);
  if (q.notes?.trim()) lines.push("", "Catatan:", q.notes.trim());
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
