// Events SalesPal hands to Ops: a document in `opsOutbox`, pending until the
// owner accepts or rejects it. Fire-and-forget: a failed publish never blocks
// the action that caused it.
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export type OpsEventType = "invoice.paid" | "quote.accepted";

export async function publishOpsEvent(type: OpsEventType, ref: string, summary: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  const id = `${type}:${ref}`.replace(/\//g, "_");
  try {
    await setDoc(doc(db, "opsOutbox", id), {
      v: 1, type, uid, ref, summary: summary.slice(0, 200), createdAt: serverTimestamp(), status: "pending",
    });
  } catch { /* the owner's inbox is optional; the sale itself is saved */ }
}
