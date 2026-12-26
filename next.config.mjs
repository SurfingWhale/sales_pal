/** @type {import('next').NextConfig} */
// Version stamp baked into the client at build time. On Vercel this is the git
// commit SHA (unique per deploy); locally it falls back to "dev". The /api/version
// route reads the same source at runtime so the client can detect a newer deploy.
const APP_VERSION =
  (process.env.VERCEL_GIT_COMMIT_SHA && process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)) ||
  process.env.APP_VERSION ||
  "dev";

const nextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_APP_VERSION: APP_VERSION,
  },
  // Firebase's sign-in handler, served from this origin. An installed iPhone
  // app keeps its storage apart from firebaseapp.com, so a Google redirect that
  // finishes there never reaches the app. With the handler on our own host the
  // result lands where the app can read it. Takes effect once
  // NEXT_PUBLIC_AUTH_HOST names this host (see lib/firebase.ts).
  // Basic hardening (PRD-015): no MIME sniffing, no framing by other sites
  // (Firebase's sign-in iframe is same-origin), and no full URLs leaked as referrers.
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
  // Script Intelligence (PRD-023) is a Python Function (api/index.py, FastAPI).
  // On Vercel /api/ reaches it; in dev and in the flow tests a local uvicorn
  // does (SCRIPT_INTEL_ORIGIN, set by tests/flows/run.mjs).
  async rewrites() {
    const intel = process.env.SCRIPT_INTEL_ORIGIN || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000" : "");
    return [
      { source: "/api/script-intelligence/:path*", destination: intel ? `${intel}/api/script-intelligence/:path*` : "/api/" },
      // Akses AI (docs/AKSES-AI.md): metadata OAuth yang dicari klien MCP di alamat bakunya.
      { source: "/.well-known/oauth-protected-resource", destination: "/api/ai/resource" },
      { source: "/.well-known/oauth-protected-resource/api/mcp", destination: "/api/ai/resource" },
      { source: "/.well-known/oauth-authorization-server", destination: "/api/ai/server" },
      { source: "/.well-known/oauth-authorization-server/api/mcp", destination: "/api/ai/server" },
      { source: "/__/auth/:path*", destination: "https://sales-pal.firebaseapp.com/__/auth/:path*" },
      { source: "/__/firebase/:path*", destination: "https://sales-pal.firebaseapp.com/__/firebase/:path*" },
    ];
  },
};

export default nextConfig;
