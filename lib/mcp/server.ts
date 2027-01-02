// Akses AI (MCP): sambungan lib/mcp/http.mjs ke Next.js dan Firebase Admin. Spec: docs/AKSES-AI.md
//
// Env (Vercel → Settings → Environment Variables):
//   FIREBASE_SERVICE_ACCOUNT  wajib (udah dipakai app): tanpa itu server gak bisa nyimpen izin, jadi /api/mcp jawab 503.
//   APP_HOST                  host produksi, bawaan salespal-alpha.vercel.app. Alamat konektor = https://<APP_HOST>/api/mcp.
//   MCP_DAILY_LIMIT           panggilan alat per user per hari (bawaan 2000).
import { NextResponse } from "next/server";
import { adminAuth, adminDb, canStore, takeQuota } from "@/lib/serverAuth";
import { isOwner, mayEnter } from "@/lib/access";
import { handle } from "@/lib/mcp/http.mjs";

const host = () => process.env.APP_HOST || "salespal-alpha.vercel.app";
const limit = () => parseInt(process.env.MCP_DAILY_LIMIT || "", 10) || 2000;

export async function serve(route: string, req: Request): Promise<Response> {
  if (!canStore()) return NextResponse.json({ error: "Akses AI belum aktif di server ini (FIREBASE_SERVICE_ACCOUNT belum diisi)." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  // register & token are open to anyone: a cap per address keeps them from being hammered.
  if (route === "register" || route === "token") {
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
    if (!(await takeQuota(`ip_${ip.replace(/[^0-9A-Za-z.:]/g, "")}`, "aiauth", 300)).ok) return NextResponse.json({ error: "slow_down" }, { status: 429, headers: { "Cache-Control": "no-store" } });
  }
  const body = req.method === "POST" ? await req.text().catch(() => "") : "";
  const out = await handle({
    db: adminDb(),
    host: host(),
    verifyIdToken: async (t: string) => {
      const d = await adminAuth().verifyIdToken(t);
      return { uid: d.uid, email: d.email, emailVerified: d.email_verified === true };
    },
    mayEnter,
    isOwner: async (uid: string) => {
      const u = await adminAuth().getUser(uid);
      return isOwner({ uid, email: u.email, emailVerified: u.emailVerified });
    },
    // /izin-ai calls /api/ai/manage from wherever the app itself is served (production, a preview, the flow tests).
    allowOrigin: (o: string) => o === new URL(req.url).origin,
    quota: async (uid: string) => (await takeQuota(uid, "mcp", limit())).ok,
  }, route, { method: req.method, headers: req.headers, body });
  return out.json === null
    ? new NextResponse(null, { status: out.status, headers: out.headers })
    : NextResponse.json(out.json, { status: out.status, headers: out.headers });
}
