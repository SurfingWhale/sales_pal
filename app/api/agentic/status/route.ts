import { NextResponse } from "next/server";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb, canStore } from "@/lib/serverAuth";
import { status } from "@/lib/intake/status.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 10;

// Counts for AgenticWhale's owner dashboard (lib/intake/status.mjs).
// Signed by AgenticWhale with AGENTICWHALE_INBOUND_SECRET; read-only.
export async function GET(req: Request) {
  if (!canStore()) return NextResponse.json({ error: "not set up" }, { status: 503 });
  const out = await status({
    timestamp: req.headers.get("x-aw-timestamp"),
    signature: req.headers.get("x-aw-signature"),
    secret: process.env.AGENTICWHALE_INBOUND_SECRET || "",
    version: (process.env.VERCEL_GIT_COMMIT_SHA || "dev").slice(0, 7),
    store: {
      async since(from: Date) {
        const snap = await adminDb().collection("inbound_leads")
          .where("createdAt", ">=", Timestamp.fromDate(from))
          .select("site", "createdAt").limit(2000).get();
        return snap.docs.map((d) => {
          const x = d.data();
          return { site: x.site, createdAt: x.createdAt?.toDate?.() ?? null };
        });
      },
    },
  });
  return NextResponse.json(out.body, { status: out.status, headers: { "Cache-Control": "no-store" } });
}
