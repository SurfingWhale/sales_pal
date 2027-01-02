// Antrean kirim: leads with a WhatsApp message already written for them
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
