// Antrean kirim: the day's first WhatsApp messages. Leads with one already written for them
// (`draft`, put there by the AI through siapkan_pesan, docs/AKSES-AI.md).
// Nothing here sends: the seller checks each one and presses send in WhatsApp.
// Pure; no Firestore.

import { waNumber } from "@/lib/billing";

export interface LeadDraft { text: string; at: number }
export interface DraftLead { id: string; status: string; phone: string; ownerUid?: string; draft?: LeadDraft }

/** Waiting to be sent by `uid`, oldest first. Another seller's leads in a guild are theirs to send. */
export function draftQueue<T extends DraftLead>(leads: T[], uid: string): T[] {
  return leads
    .filter(l => l.draft?.text?.trim() && l.status !== "Closed" && l.status !== "Lost"
      && waNumber(l.phone).length >= 10 && (!l.ownerUid || l.ownerUid === uid))
    .sort((a, b) => a.draft!.at - b.draft!.at || a.id.localeCompare(b.id));
}

/** What still fits in today's target: many new chats at once is what gets a number blocked. */
export const roomToday = (goal: number, sentToday: number) => Math.max(0, goal - sentToday);

export interface FreshLead extends DraftLead { name: string; lastContact: string; contactedAt?: string }

const brandWords = (name: string) => name.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").trim().split(/\s+/).slice(0, 2).join(" ");

/** The rest of the day's queue, filled by itself: leads nobody has written to
 *  yet, on a mobile number, each number once, with the opener `write` gives
 *  them ("" = none fits, left out). A name that comes up again and again is a
 *  chain, where the outlet rarely decides, so those go last. A message taken
 *  off (an empty draft) keeps its lead out. */
export function freshQueue<T extends FreshLead>(leads: T[], uid: string, room: number, write: (l: T) => string): T[] {
  if (room <= 0) return [];
  const names = new Map<string, number>();
  for (const l of leads) { const k = brandWords(l.name); names.set(k, (names.get(k) || 0) + 1); }
  const written = new Set(leads.filter(l => l.draft?.text || l.lastContact || l.contactedAt).map(l => waNumber(l.phone)));
  const out: T[] = [];
  const open = leads
    .filter(l => l.status === "Cold" && !l.draft && !l.lastContact && !l.contactedAt && (!l.ownerUid || l.ownerUid === uid) && /^628\d{7,}$/.test(waNumber(l.phone)))
    .sort((a, b) => Number((names.get(brandWords(a.name)) || 0) > 2) - Number((names.get(brandWords(b.name)) || 0) > 2) || a.id.localeCompare(b.id));
  for (const l of open) {
    if (out.length >= room) break;
    const phone = waNumber(l.phone);
    if (written.has(phone)) continue;
    const text = write(l);
    if (!text) continue;
    written.add(phone);
    out.push({ ...l, draft: { text, at: 0 } });
  }
  return out;
}
