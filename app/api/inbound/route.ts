import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb, canStore } from "@/lib/serverAuth";
import { intake } from "@/lib/intake/intake.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

// Leads from every site, routed and signed by AgenticWhale
// (docs/LEAD-INTAKE.md). Env: AGENTICWHALE_INBOUND_SECRET.
export async function POST(req: Request) {
  if (!canStore()) return NextResponse.json({ error: "not set up" }, { status: 503 });
  const raw = await req.text();
  const out = await intake({
    raw,
    timestamp: req.headers.get("x-aw-timestamp"),
    signature: req.headers.get("x-aw-signature"),
    secret: process.env.AGENTICWHALE_INBOUND_SECRET || "",
    store: {
      async createIfAbsent(id: string, data: Record<string, unknown>) {
        try {
          await adminDb().collection("inbound_leads").doc(id).create({ ...data, createdAt: FieldValue.serverTimestamp() });
          return true;
        } catch (e) {
          if ((e as { code?: number }).code === 6) return false; // ALREADY_EXISTS
          throw e;
        }
      },
    },
  });
  return NextResponse.json(out.body, { status: out.status, headers: { "Cache-Control": "no-store" } });
}
