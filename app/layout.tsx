import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

const DESC = "CRM jualan buat studio foto & video: catat lead, siapin DM, bikin penawaran dan invoice PDF, kirim lewat WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://salespal-alpha.vercel.app"),
  title: "SalesPal – Dari DM sampai lunas",
  description: DESC,
  // /favicon.ico comes from app/favicon.ico; these cover PNG-preferring browsers and iOS.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: "SalesPal",
    locale: "id_ID",
    title: "SalesPal – Dari DM sampai lunas",
    description: DESC,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SalesPal: dari DM sampai lunas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SalesPal – Dari DM sampai lunas",
    description: DESC,
    images: ["/og.png"],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "SalesPal",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0f2f5" },
    { media: "(prefers-color-scheme: dark)", color: "#010409" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
        {/* Prevent flash of wrong theme — runs before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('sp-theme')||'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}`,
          }}
        />
      </head>
      <body>{children}<SpeedInsights /></body>
    </html>
  );
}
