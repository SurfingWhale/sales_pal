import { serve } from "@/lib/mcp/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Konektor MCP buat AI (docs/AKSES-AI.md). Tanpa sesi: POST JSON-RPC aja; GET/DELETE dijawab 405 (atau 401 kalau belum login).
export const POST = (req: Request) => serve("mcp", req);
export const GET = (req: Request) => serve("mcp", req);
export const DELETE = (req: Request) => serve("mcp", req);
