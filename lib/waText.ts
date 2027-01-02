// A WhatsApp chat pasted into Tambah lead (owner, 2 Jan: "kalo ada orderan wa
// bisnis"). Long-press → Salin on one or more messages, or a line of an
// exported chat, gives lines like these:
//   [14.02, 2/1/2027] Sinta: Halo kak, mau tanya foto kelas yoga   (Android)
//   [02/01/27 14.02.11] Sinta: Halo kak…                           (iPhone)
//   02/01/27 14.02 - Sinta: Halo kak…                              (exported chat)
// What they said, and who said it, is read with patterns only. Pure: no
// imports, so `node --test` reads it directly (tests/watext.test.mjs).

export interface WaText {
  from: string;   // who wrote first that isn't you ("Aku", "You", "Anda")
  said: string;   // their words, one line per message
  org: string;    // the business they say they're from ("dari Lentera Yoga"), if they say
}

const DATE = String.raw`\d{1,2}[./-]\d{1,2}[./-]\d{2,4}`;
const TIME = String.raw`\d{1,2}[.:]\d{2}(?:[.:]\d{2})?(?:\s?[AP]M)?`;
// [time, date] or [date time] in brackets, or "date time -" / "date, time -" bare.
const HEAD = new RegExp(String.raw`^\s*(?:\[(?:${TIME},?\s*${DATE}|${DATE},?\s*${TIME})\]|${DATE},?\s*${TIME}\s*-)\s*([^:\n]{1,40}?):\s?(.*)$`, "i");
const ME = /^(aku|saya|you|anda|kamu|me)$/i;
const SYSTEM = /^(<media tidak disertakan>|<media omitted>|pesan ini telah dihapus|this message was deleted|null)$/i;
// "aku dari Lentera Yoga", "saya Sinta dari Studio Lentera": capitalised words after "dari".
const ORG = /\b(?:dari|from)\s+((?:[A-Z0-9][\w&'’.-]*)(?:\s+(?:[A-Z0-9&][\w&'’.-]*))*)/g;

const PLACES = /^(instagram|ig|tiktok|google|maps|google maps|threads|facebook|fb|wa|whatsapp|website|web|temen|teman|twitter|x)\b/i;

/** The chat's other side and what they said; null when the text isn't a WhatsApp chat. */
export function readWaText(text: string): WaText | null {
  const lines = String(text || "").split(/\r?\n/);
  const msgs: { from: string; body: string }[] = [];
  for (const line of lines) {
    const m = line.match(HEAD);
    if (m) { msgs.push({ from: m[1].trim(), body: m[2].trim() }); continue; }
    // A message that runs over more lines carries on under its header.
    if (msgs.length && line.trim()) msgs[msgs.length - 1].body += `\n${line.trim()}`;
  }
  if (!msgs.length) return null;
  const them = msgs.find(m => !ME.test(m.from));
  if (!them) return null;
  const said = msgs.filter(m => m.from === them.from && m.body && !SYSTEM.test(m.body)).map(m => m.body).join("\n");
  // "tau dari Instagram" is where they found you, not who they are.
  const org = Array.from(said.matchAll(ORG)).map(m => m[1].replace(/[.,!?]+$/, "").trim()).find(o => o && !PLACES.test(o)) || "";
  return { from: them.from, said, org };
}
