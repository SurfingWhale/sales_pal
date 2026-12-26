import { NextResponse } from "next/server";
import { serve } from "@/lib/mcp/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// OAuth buat konektor AI (docs/AKSES-AI.md): resource & server (metadata, lewat rewrite dari /.well-known),
// register & token (dipanggil klien MCP), manage (dipanggil halaman /izin-ai dengan token login).
const ROUTES = new Set(["resource", "server", "register", "token", "manage"]);
async function go(req: Request, { params }: { params: { route: string } }) {
  if (!ROUTES.has(params.route)) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return serve(params.route, req);
}
export const GET = go;
export const POST = go;
