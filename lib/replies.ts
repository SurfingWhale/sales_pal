// Balas cepat: what to send back once a hunted DM gets an answer (or none).
// Objection replies come from the Script Library (lib/salespal-data.ts), one
// per customer type, so the owner picks the one that fits the person.

import { archetypes, objections, scriptMatrix } from "@/lib/salespal-data";
import type { HuntStatus } from "@/lib/hunting";
import { KINDS, type BusinessKind } from "@/lib/businessKind";

export type Tone = "santai" | "formal";
export const NEXT_STEP = "next";

export interface Reply {
  key: string;
  text: string;
  hint: string;   // who it suits, or why it works
}

// A positive answer: move towards the work, one step at a time. A DM that got
// no answer even after the one follow-up (that is when a DM gets 👻) needs a
// new angle or a polite last word; the Script Library's ghosting scripts
// assume a conversation already happened ("did the PDF arrive?"). Both come
// from the workspace's Jenis bisnis (lib/businessKind.ts); Jasa lain, the
// neutral one, when none is given.

// The Script Library says "Bapak/Ibu"; a DM to a business account says "Kak".
function address(script: string): string {
  return script.replace(/\b(Bapak\/Ibu|Bu\/Pak)\b(?=,)/g, "Kak").replace(/\b(Bapak\/Ibu|Bu\/Pak)\b/g, "Kakak");
}

// A script with a blank to fill ("[tanggal]") is not ready to send.
const hasBlank = (script: string) => /\[[^\]]+\]/.test(script);

// Words the owner tends to type as the reason for a no, per objection.
const CUES: [string, RegExp][] = [
  ["price", /mahal|harga|budget|bujet|murah|diskon|kemahalan/i],
  ["already_own", /punya|udah ada|sudah ada|langganan|fotografer sendiri|foto sendiri|in-?house/i],
  ["timing", /nanti|belum sekarang|bulan depan|next|kapan-?kapan|tunggu/i],
  ["busy", /sibuk|repot|gak sempat|ga sempat|tidak sempat/i],
  ["not_confident", /pikir|ragu|belum yakin|diskusi|tanya (dulu|partner|owner)|mikir/i],
];

export function detectObjection(note: string): string | null {
  for (const [id, re] of CUES) if (re.test(note || "")) return id;
  return null;
}

// Where to start for a DM in this state.
export function defaultTopic(status: HuntStatus, note: string): string {
  if (status === "Ghosting") return "ghosting";
  if (status === "Ditolak") return detectObjection(note) || "not_confident";
  return NEXT_STEP;
}

export const TOPICS: { id: string; label: string }[] = [
  { id: NEXT_STEP, label: "👍 Lanjut ngobrol" },
  ...objections.map(o => ({ id: o.id, label: `${o.icon} ${o.label}` })),
];

// Replies picked per customer type from the Script Library, rather than written here.
export function fromLibrary(topic: string): boolean {
  return topic !== NEXT_STEP && topic !== "ghosting";
}

export function repliesFor(topic: string, tone: Tone, kind: BusinessKind = KINDS["jasa-lain"]): Reply[] {
  if (topic === NEXT_STEP) return kind.next[tone];
  if (topic === "ghosting") return kind.ghosted[tone];
  const out: Reply[] = [];
  for (const a of archetypes) {
    const s = scriptMatrix[a.id]?.[topic]?.find(x => x.tone === tone);
    if (s && !hasBlank(s.script)) out.push({ key: `${a.id}_${topic}_${tone}`, text: address(s.script), hint: `${a.animal} ${a.name}: ${s.tips}` });
  }
  return out;
}
