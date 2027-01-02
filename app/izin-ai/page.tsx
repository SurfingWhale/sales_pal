"use client";

export const dynamic = "force-dynamic";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { authFetch } from "@/lib/authFetch";
import { btnMuted, btnPrimary, font } from "@/components/ui";

// Akses AI (docs/AKSES-AI.md). Dua kegunaan:
//  - Dibuka konektor AI (?client_id=…&redirect_uri=…): login, lalu pilih Boleh lihat & atur / Cuma boleh lihat / Batal.
//    Gak ada pilihan bawaan: user wajib pencet salah satu.
//  - Dibuka sendiri (/izin-ai): alamat konektor, izin yang aktif (Cabut), dan perubahan dari AI (Urungkan).

interface Grant { id: string; label: string; scope: "lihat" | "atur"; guild?: boolean; createdAt: number; usedAt: number }
interface Change { id: string; at: number; by: string; summary: string; count: number; undone: boolean }

const KEYS = ["client_id", "redirect_uri", "response_type", "code_challenge", "code_challenge_method", "state", "resource", "scope"];
const when = (ms: number) => (ms ? new Date(ms).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
const box: React.CSSProperties = { maxWidth: 440, width: "100%", background: "var(--app-card)", border: "1px solid var(--app-border)", borderRadius: 16, padding: 24 };
const big: React.CSSProperties = { ...btnPrimary, width: "100%", minHeight: 48, fontSize: 15, marginBottom: 10 };
const small: React.CSSProperties = { ...btnMuted, minHeight: 44, padding: "0 14px", fontSize: 14, flexShrink: 0 };
// Daftar yang bisa panjang: kotak setinggi tetap yang scroll di dalam, bukan halaman yang memanjang.
const list: React.CSSProperties = { height: 220, overflowY: "auto", border: "1px solid var(--app-border)", borderRadius: 12, background: "var(--app-inner)" };
const row: React.CSSProperties = { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderBottom: "1px solid var(--app-border)" };
const muted: React.CSSProperties = { fontSize: 13, color: "var(--app-muted)", lineHeight: 1.5 };

async function manage<T>(body: object): Promise<T> {
  const r = await authFetch("/api/ai/manage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j?.error || "Gagal. Coba lagi.");
  return j as T;
}

export default function IzinAiPage() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [here, setHere] = useState("/izin-ai");
  const [request, setRequest] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setHere(window.location.pathname + window.location.search);
    if (q.get("client_id")) setRequest(Object.fromEntries(KEYS.filter(k => q.has(k)).map(k => [k, q.get(k) || ""])));
    return onAuthStateChanged(auth, setUser);
  }, []);

  return (
    <main style={{ background: "var(--app-bg)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: font, color: "var(--app-text)" }}>
      <div style={box}>
        {user === undefined ? (
          <div role="status" style={muted}>Membuka…</div>
        ) : !user ? (
          <>
            <h1 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>{request ? "AI minta akses ke SalesPal kamu" : "Akses AI"}</h1>
            <p style={{ ...muted, margin: "0 0 20px" }}>Login dulu, nanti balik ke sini.</p>
            <a href={`/login?next=${encodeURIComponent(here)}`} style={{ ...big, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Login</a>
          </>
        ) : request ? <Consent user={user} request={request} /> : <Manage />}
      </div>
    </main>
  );
}

function Consent({ user, request }: { user: User; request: Record<string, string> }) {
  const [label, setLabel] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [guild, setGuild] = useState(false);
  useEffect(() => { manage<{ label: string }>({ action: "check", request }).then(j => setLabel(j.label), e => setError((e as Error).message)); }, [request]);
  async function answer(scope: "atur" | "lihat" | null) {
    setBusy(true); setError("");
    try {
      const j = await manage<{ redirect: string }>(scope ? { action: "approve", request, scope, guild } : { action: "deny", request });
      window.location.href = j.redirect;
    } catch (e) { setError((e as Error).message); setBusy(false); }
  }
  if (error && label === null) return (<><h1 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>Permintaannya gak bisa dipakai</h1><p role="alert" style={muted}>{error}</p><a href="/dashboard" style={{ color: "var(--brand-text)", fontWeight: 700, display: "inline-block", minHeight: 44, lineHeight: "44px" }}>Ke SalesPal →</a></>);
  if (label === null) return <div role="status" style={muted}>Ngecek permintaannya…</div>;
  return (
    <>
      <h1 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>{label} minta akses ke SalesPal kamu</h1>
      <p style={{ ...muted, margin: "0 0 6px" }}>Masuk sebagai <b>{user.email}</b>. Ruang kerja Pribadi, dan guild cuma kalau kamu centang di bawah.</p>
      <p style={{ ...muted, margin: "0 0 18px" }}>Isi lead, prospek, script, penawaran, invoice, dan paket kamu dikirim ke {label} waktu kamu nanya. Rekening & logo gak bisa diubah AI, dan AI gak ngirim apa pun ke klien.</p>
      <label style={{ display: "flex", gap: 12, alignItems: "center", minHeight: 44, marginBottom: 14, fontSize: 15, cursor: "pointer" }}>
        <input type="checkbox" checked={guild} onChange={e => setGuild(e.target.checked)} disabled={busy} style={{ width: 22, height: 22, flexShrink: 0 }} />
        <span>Ikutin guild<span style={{ ...muted, display: "block" }}>Dibaca sesuai peran kamu. Kalau kamu pilih Boleh lihat & atur, AI juga bisa nyiapin pesan buat lead kamu, dan kalau kamu Leader atau Officer: ubah paket, modal, dan profil bisnis guild.</span></span>
      </label>
      <button type="button" onClick={() => answer("atur")} disabled={busy} style={big}>Boleh lihat & atur</button>
      <p style={{ ...muted, margin: "-4px 0 12px" }}>Tambah & ubah lead, paket, draft penawaran & invoice, catat pembayaran, siapin pesan WhatsApp. Semua bisa diurungkan.</p>
      <button type="button" onClick={() => answer("lihat")} disabled={busy} style={{ ...big, background: "transparent", color: "var(--brand-text)", border: "1px solid var(--brand-text)" }}>Cuma boleh lihat</button>
      <button type="button" onClick={() => answer(null)} disabled={busy} style={{ ...big, ...btnMuted, width: "100%", minHeight: 48, fontSize: 15 }}>Batal</button>
      <div role="alert" style={{ fontSize: 13, color: "var(--hot)" }}>{error}</div>
    </>
  );
}

function Manage() {
  const [data, setData] = useState<{ grants: Grant[]; changes: Change[]; url: string } | null>(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState("");
  const load = useMemo(() => () => manage<{ grants: Grant[]; changes: Change[]; url: string }>({ action: "list" }).then(setData, e => setError((e as Error).message)), []);
  useEffect(() => { load(); }, [load]);
  async function act(id: string, body: object, done: string) {
    setBusy(id); setMsg(""); setError("");
    try { await manage(body); setMsg(done); await load(); } catch (e) { setError((e as Error).message); }
    setBusy("");
  }
  async function copy() {
    if (!data) return;
    try { await navigator.clipboard.writeText(data.url); setMsg("Alamat disalin."); } catch { setMsg("Gagal nyalin. Tahan alamatnya buat salin manual."); }
  }
  return (
    <>
      <h1 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>Akses AI</h1>
      <p style={{ ...muted, margin: "0 0 12px" }}>Sambungin Claude ke SalesPal: di Claude buka Settings → Connectors → Add custom connector, tempel alamat ini, lalu login & pilih izinnya.</p>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 20 }}>
        <code style={{ flex: 1, minWidth: 0, fontSize: 14, padding: "12px", borderRadius: 10, background: "var(--app-inner)", overflowWrap: "anywhere" }}>{data?.url || "…"}</code>
        <button type="button" onClick={copy} disabled={!data} style={small}>Salin</button>
      </div>

      <h2 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 8px" }}>Izin aktif</h2>
      <div role="list" aria-label="Izin aktif" style={{ ...list, height: 150, marginBottom: 20 }}>
        {!data ? <div role="listitem" style={{ ...row, ...muted }}>Memuat…</div> : !data.grants.length ? <div role="listitem" style={{ ...row, ...muted, borderBottom: 0 }}>Belum ada AI yang disambungin.</div> : data.grants.map(g => (
          <div role="listitem" key={g.id} style={row}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{g.label}</div>
              <div style={muted}>{g.scope === "atur" ? "Lihat & atur" : "Cuma lihat"}{g.guild ? (g.scope === "atur" ? " · guild ikut diatur" : " · guild dibaca") : ""} · terakhir dipakai {when(g.usedAt)}</div>
            </div>
            <button type="button" onClick={() => act(g.id, { action: "revoke", id: g.id }, "Izinnya dicabut.")} disabled={busy === g.id} aria-label={`Cabut izin ${g.label}`} style={small}>Cabut</button>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 8px" }}>Perubahan dari AI</h2>
      <div role="list" aria-label="Perubahan dari AI" style={list}>
        {!data ? <div role="listitem" style={{ ...row, ...muted }}>Memuat…</div> : !data.changes.length ? <div role="listitem" style={{ ...row, ...muted, borderBottom: 0 }}>Belum ada.</div> : data.changes.map(c => (
          <div role="listitem" key={c.id} style={row}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, overflowWrap: "anywhere" }}>{c.summary}</div>
              <div style={muted}>{when(c.at)} · {c.count} data{c.undone ? " · udah diurungkan" : ""}</div>
            </div>
            {!c.undone && <button type="button" onClick={() => act(c.id, { action: "undo", id: c.id }, "Diurungkan.")} disabled={busy === c.id} style={small}>Urungkan</button>}
          </div>
        ))}
      </div>
      <div role="status" style={{ ...muted, marginTop: 12, minHeight: 20 }}>{msg}</div>
      <div role="alert" style={{ fontSize: 13, color: "var(--hot)" }}>{error}</div>
      <a href="/dashboard" style={{ color: "var(--brand-text)", fontWeight: 700, display: "inline-block", minHeight: 44, lineHeight: "44px", marginTop: 8 }}>← Ke SalesPal</a>
    </>
  );
}
