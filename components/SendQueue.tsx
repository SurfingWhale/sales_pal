"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/billing";
import type { DraftLead } from "@/lib/sendQueue";
import { addPending, release, removePending } from "@/lib/pendingSend";
import { btnMuted, btnPrimary, font } from "@/components/ui";

// Antrean kirim: one prepared message after another. Open WhatsApp with the
// text filled in, send it there, say so here, and the next lead is up. The
// question is kept app-wide until answered (AMB-06), like Pesan does.

type QueueLead = DraftLead & { name: string; category: string };
export const QUEUE_SEND = "Pesan dari Antrean kirim";

export default function SendQueue<T extends QueueLead>({ queue, space, onSent, onDrop, onClose }: {
  queue: T[];                                  // fixed when the run starts
  space: string;                               // workspace key, for the kept question
  onSent: (id: string) => Promise<void>;       // they said it went out: log it, take the message off
  onDrop: (id: string) => Promise<void>;       // not this one: take the message off, log nothing
  onClose: () => void;
}) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(queue[0]?.draft?.text || "");
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(0);
  const pending = useRef<string | undefined>(undefined);
  useEffect(() => () => release(pending.current), []);

  const l = queue[i], after = queue[i + 1];
  const answered = () => { removePending(pending.current); pending.current = undefined; };

  function opened() {
    pending.current = addPending({ kind: "lead", label: `Pesan ke ${l.name}`, space, leadId: l.id, what: QUEUE_SEND });
    setAsking(true);
  }
  async function step(run?: () => Promise<void>, counts = false) {
    setBusy(true); setErr("");
    try {
      await run?.();
      answered();
      if (counts) setSent(n => n + 1);
      setAsking(false);
      setText(after?.draft?.text || "");
      setI(i + 1);
    } catch {
      setErr("Gagal nyimpen. Cek koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} aria-label="Antrean kirim" data-own-layout=""
        style={{ background: "var(--app-card)", border: "1px solid var(--app-border)", borderRadius: 16, width: "100%", maxWidth: 520, maxHeight: "min(88vh, calc(100dvh - 48px))", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "calc(env(safe-area-inset-top, 0px) + 14px) 16px 12px 20px", borderBottom: "1px solid var(--app-border)" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 700, fontFamily: font }}>Antrean kirim</div>
            <div className="tabnum" style={{ fontSize: 13, color: "var(--app-muted)" }}>{l ? `${i + 1} dari ${queue.length}` : `${sent} pesan kekirim`}</div>
          </div>
          <button type="button" onClick={onClose} aria-label="Tutup" style={{ width: 44, height: 44, borderRadius: "50%", border: "1px solid var(--app-border)", background: "var(--app-card)", color: "var(--app-text)", fontSize: 22, cursor: "pointer", fontFamily: "inherit" }}>×</button>
        </div>

        <div style={{ padding: 20, overflowY: "auto", flex: 1, minHeight: 0 }}>
          {!l ? (
            <div role="status" style={{ textAlign: "center", padding: "24px 0" }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Antrean hari ini beres</div>
              <p style={{ fontSize: 14, color: "var(--app-sub)", margin: "8px 0 0" }}>{sent} kekirim. Kalau ada yang bales, tandai di lead-nya.</p>
            </div>
          ) : (
            <>
              <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25 }}>{l.name}</div>
              <div className="tabnum" style={{ fontSize: 14, color: "var(--app-sub)", margin: "4px 0 14px" }}>{[l.category, l.phone].filter(Boolean).join(" · ")}</div>
              {asking ? (
                <div role="group" aria-label="Konfirmasi kiriman" style={{ display: "grid", gap: 8 }}>
                  <p role="status" style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Pesannya udah kekirim?</p>
                  <p style={{ margin: 0, fontSize: 14, color: "var(--app-muted)" }}>Pencet Udah cuma kalau pesannya udah muncul di chat WhatsApp.</p>
                  <button type="button" disabled={busy} onClick={() => step(() => onSent(l.id), true)} style={{ ...btnPrimary, minHeight: 48 }}>{after ? `Udah, lanjut ke ${after.name}` : "Udah, selesai"}</button>
                  <button type="button" disabled={busy} onClick={() => { answered(); setAsking(false); }} style={{ ...btnMuted, minHeight: 48 }}>Belum, balik ke pesan</button>
                </div>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  <label htmlFor="sq-text" style={{ fontSize: 13, fontWeight: 600, color: "var(--app-muted)" }}>Isi pesan, bisa diedit</label>
                  <textarea id="sq-text" value={text} onChange={e => setText(e.target.value)} rows={9}
                    style={{ width: "100%", boxSizing: "border-box", padding: 12, borderRadius: 12, border: "1px solid var(--app-line-strong)", background: "var(--app-card)", color: "var(--app-text)", fontSize: 16, lineHeight: 1.5, fontFamily: "inherit", resize: "vertical" }} />
                  {text.trim()
                    ? <a href={waLink(l.phone, text.trim())} target="_blank" rel="noreferrer" onClick={opened} style={{ ...btnPrimary, minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Buka di WhatsApp</a>
                    : <p role="status" style={{ margin: 0, fontSize: 14, color: "var(--app-muted)" }}>Isi dulu pesannya.</p>}
                </div>
              )}
              <div role="alert" style={{ fontSize: 13, color: "color-mix(in srgb, #ff4444 55%, var(--app-text))", marginTop: err ? 10 : 0 }}>{err}</div>
            </>
          )}
        </div>

        <div style={{ display: "flex", gap: 8, padding: "12px 16px calc(env(safe-area-inset-bottom, 0px) + 12px)", borderTop: "1px solid var(--app-border)" }}>
          {!l ? <button type="button" onClick={onClose} style={{ ...btnPrimary, flex: 1, minHeight: 48 }}>Selesai</button> : <>
            <button type="button" disabled={busy || asking} onClick={() => step(() => onDrop(l.id))} style={{ ...btnMuted, minHeight: 48 }}>Hapus pesan</button>
            <button type="button" disabled={busy || asking} onClick={() => step()} style={{ ...btnMuted, flex: 1, minHeight: 48 }}>Lewati dulu</button>
          </>}
        </div>
      </div>
    </div>
  );
}
