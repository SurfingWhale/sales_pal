"use client";

import { useState } from "react";
import { today, waLink } from "@/lib/billing";
import { WA_LABEL, openWa, useWaVia, waLinkTarget } from "@/lib/waVia";
import WaViaPicker from "@/components/WaViaPicker";
import type { DraftLead } from "@/lib/sendQueue";
import { btnMuted, btnPrimary, font } from "@/components/ui";

// Antrean kirim: one prepared message after another.
//
// Jan 2027, the seller's ask "by sistem ... supaya smooth": no more "udah
// kekirim?" after every message. Buka di WhatsApp opens the chat and records
// the message as sent right away (lead dikontak, Outreach), then the next lead
// is up. If it didn't go out after all, "Belum kekirim" on the note, or on its
// row in Daftar, takes the record back. WhatsApp never tells us, so this is
// the one place that knows, and it shows it: Daftar lists every lead of the
// run as Terkirim (with the time), Belum, Dilewati or Dihapus. A lead already
// recorded today, here or on another device, is not offered again.

type QueueLead = DraftLead & { name: string; category: string; contactedAt?: string };
export const QUEUE_SEND = "Pesan dari Antrean kirim";

type Undo = () => Promise<void>;
type Mark = { kind: "sent" | "dropped" | "skipped"; at: number; undo?: Undo };
type State = "sent" | "dropped" | "skipped" | "todo";
const STATE_WORD: Record<State, string> = { sent: "Terkirim", dropped: "Dihapus", skipped: "Dilewati", todo: "Belum" };
const STATE_TONE: Record<State, string> = { sent: "color-mix(in srgb, #0a8a55 60%, var(--app-text))", dropped: "var(--app-muted)", skipped: "var(--app-muted)", todo: "var(--app-sub)" };
const clock = (ms: number) => new Date(ms).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
const linkBtn: React.CSSProperties = { minHeight: 44, padding: "0 4px", border: 0, background: "none", color: "var(--brand-text)", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 };

export default function SendQueue<T extends QueueLead>({ queue, onSent, onDrop, onClose }: {
  queue: T[];                                  // fixed when the run starts (kept live by the caller)
  space?: string;
  onSent: (id: string) => Promise<Undo | void>;  // it went out: log it, take the message off; returns the undo
  onDrop: (id: string) => Promise<void>;       // not this one: take the message off, log nothing
  onClose: () => void;
}) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(queue[0]?.draft?.text || "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [marks, setMarks] = useState<Record<string, Mark>>({});
  const [last, setLast] = useState<string | null>(null);   // the lead the note under the header is about
  const [list, setList] = useState(false);
  const via = useWaVia();   // re-render the link when the pick changes
  const [picking, setPicking] = useState(false);

  const on = today();
  const stateOf = (q: T, m = marks): State => {
    const k = m[q.id];
    if (k) return k.kind;
    return q.contactedAt === on ? "sent" : "todo";
  };
  const sent = queue.filter(q => stateOf(q) === "sent").length;
  const l = queue[i];
  const st = l ? stateOf(l) : "todo";
  const lastLead = last ? queue.find(q => q.id === last) : undefined;

  // The next one still to do after k; past the end, the summary.
  const nextAfter = (k: number, m = marks) => {
    const n = queue.findIndex((q, j) => j > k && stateOf(q, m) === "todo");
    return n < 0 ? queue.length : n;
  };
  function goTo(k: number) {
    setI(k); setText(queue[k]?.draft?.text || ""); setErr(""); setList(false);
  }
  async function record(kind: Mark["kind"], run?: () => Promise<Undo | void>) {
    setBusy(true); setErr("");
    try {
      const undo = (await run?.()) || undefined;
      const m = { ...marks, [l.id]: { kind, at: Date.now(), undo } };
      setMarks(m);
      setLast(kind === "sent" ? l.id : null);
      goTo(nextAfter(i, m));
    } catch {
      setErr(kind === "sent" ? "WhatsApp kebuka, tapi belum kecatat. Cek koneksi lalu pencet Udah kekirim, catat aja." : "Gagal nyimpen. Cek koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }
  // The chat opens from the click itself (a popup opened later is blocked);
  // the link's href isn't followed, since the screen moves on to the next lead.
  function send(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    if (busy) return;
    openWa(e.currentTarget.href);
    record("sent", () => onSent(l.id));
  }
  async function takeBack(q: T) {
    const m = marks[q.id];
    if (!m?.undo) return;
    setBusy(true); setErr("");
    try {
      await m.undo();
      setMarks(ms => { const rest = { ...ms }; delete rest[q.id]; return rest; });
      if (last === q.id) setLast(null);
      goTo(queue.indexOf(q));
    } catch {
      setErr("Gagal dibatalin. Cek koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  const daftar = (
    <ul aria-label="Daftar antrean" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid" }}>
      {queue.map((q, k) => {
        const s = stateOf(q);
        const m = marks[q.id];
        const when = s === "sent" ? (m?.at ? ` ${clock(m.at)}` : " hari ini") : "";
        return (
          <li key={q.id} style={{ display: "flex", alignItems: "center", gap: 8, borderTop: k ? "1px solid var(--app-border)" : undefined }}>
            <button type="button" onClick={() => goTo(k)} aria-label={`${q.name}: ${STATE_WORD[s]}${when}`}
              style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0, minHeight: 52, padding: "8px 0", border: 0, background: "transparent", color: "var(--app-text)", textAlign: "start", cursor: "pointer", fontFamily: "inherit" }}>
              <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: "50%", flexShrink: 0, background: STATE_TONE[s] }} />
              <span style={{ flex: 1, minWidth: 0, fontSize: 15, fontWeight: k === i ? 700 : 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.name}</span>
              <span className="tabnum" style={{ fontSize: 13, color: STATE_TONE[s], fontWeight: 600, flexShrink: 0 }}>{STATE_WORD[s]}{when}</span>
            </button>
            {s === "sent" && m?.undo && <button type="button" disabled={busy} onClick={() => takeBack(q)} aria-label={`Belum kekirim ke ${q.name}`} style={linkBtn}>Belum kekirim</button>}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} aria-label="Antrean kirim" data-own-layout=""
        style={{ background: "var(--app-card)", border: "1px solid var(--app-border)", borderRadius: 16, width: "100%", maxWidth: 520, maxHeight: "min(88vh, calc(100dvh - 48px))", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "calc(env(safe-area-inset-top, 0px) + 14px) 16px 12px 20px", borderBottom: "1px solid var(--app-border)" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 700, fontFamily: font }}>Antrean kirim</div>
            <div className="tabnum" style={{ fontSize: 13, color: "var(--app-muted)" }}>{l ? `${i + 1} dari ${queue.length} · ${sent} terkirim` : `${sent} pesan kekirim`}</div>
          </div>
          {l && (
            <button type="button" onClick={() => setList(v => !v)} aria-pressed={list}
              style={{ minHeight: 44, padding: "0 14px", borderRadius: 999, border: "1px solid var(--app-border)", background: list ? "var(--app-inner)" : "var(--app-card)", color: "var(--app-text)", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{list ? "Pesan" : "Daftar"}</button>
          )}
          <button type="button" onClick={onClose} aria-label="Tutup" style={{ width: 44, height: 44, borderRadius: "50%", border: "1px solid var(--app-border)", background: "var(--app-card)", color: "var(--app-text)", fontSize: 22, cursor: "pointer", fontFamily: "inherit" }}>×</button>
        </div>

        {lastLead && marks[lastLead.id]?.kind === "sent" && (
          <div role="status" aria-label="Kiriman terakhir" style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 16px 4px 20px", background: "color-mix(in srgb, #087347 10%, var(--app-card))", borderBottom: "1px solid var(--app-border)" }}>
            <span style={{ flex: 1, minWidth: 0, fontSize: 14, color: "var(--app-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>✓ {lastLead.name} dicatat terkirim {clock(marks[lastLead.id].at)}</span>
            {marks[lastLead.id].undo && <button type="button" disabled={busy} onClick={() => takeBack(lastLead)} style={linkBtn}>Belum kekirim</button>}
          </div>
        )}

        <div style={{ padding: 20, overflowY: "auto", flex: 1, minHeight: 0 }}>
          {!l ? (
            <>
              <div role="status" style={{ textAlign: "center", padding: "12px 0 16px" }}>
                <div style={{ fontSize: 18, fontWeight: 700 }}>Antrean hari ini beres</div>
                <p style={{ fontSize: 14, color: "var(--app-sub)", margin: "8px 0 0" }}>{sent} kekirim. Kalau ada yang bales, tandai di lead-nya.</p>
              </div>
              {daftar}
            </>
          ) : list ? daftar : (
            <>
              <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25 }}>{l.name}</div>
              <div className="tabnum" style={{ fontSize: 14, color: "var(--app-sub)", margin: "4px 0 14px" }}>{[l.category, l.phone].filter(Boolean).join(" · ")}</div>
              {st === "sent" ? (
                <div role="group" aria-label="Udah terkirim" style={{ display: "grid", gap: 8 }}>
                  <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: STATE_TONE.sent }}>✓ Udah terkirim{marks[l.id]?.at ? ` jam ${clock(marks[l.id].at)}` : " hari ini"}</p>
                  <p style={{ margin: 0, fontSize: 14, color: "var(--app-muted)" }}>Udah kecatat, jadi ga ditawarin lagi biar ga dobel.</p>
                </div>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  <label htmlFor="sq-text" style={{ fontSize: 13, fontWeight: 600, color: "var(--app-muted)" }}>Isi pesan, bisa diedit</label>
                  <textarea id="sq-text" value={text} onChange={e => setText(e.target.value)} rows={9}
                    style={{ width: "100%", boxSizing: "border-box", padding: 12, borderRadius: 12, border: "1px solid var(--app-line-strong)", background: "var(--app-card)", color: "var(--app-text)", fontSize: 16, lineHeight: 1.5, fontFamily: "inherit", resize: "vertical" }} />
                  {text.trim()
                    ? <a href={waLink(l.phone, text.trim())} target={waLinkTarget()} rel="noreferrer" onClick={send} aria-disabled={busy} style={{ ...btnPrimary, minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Buka di WhatsApp</a>
                    : <p role="status" style={{ margin: 0, fontSize: 14, color: "var(--app-muted)" }}>Isi dulu pesannya.</p>}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--app-muted)" }}>
                    <span style={{ flex: 1, minWidth: 0 }}>Kebuka di {WA_LABEL[via]}, langsung dicatat terkirim</span>
                    <button type="button" onClick={() => setPicking(true)} aria-label={`Ganti, kirim lewat ${WA_LABEL[via]}`} style={linkBtn}>Ganti</button>
                  </div>
                  <button type="button" disabled={busy} onClick={() => record("sent", () => onSent(l.id))} style={{ ...linkBtn, textAlign: "start", padding: 0 }}>Udah kekirim dari WhatsApp? Catat aja</button>
                </div>
              )}
              <div role="alert" style={{ fontSize: 13, color: "color-mix(in srgb, #ff4444 55%, var(--app-text))", marginTop: err ? 10 : 0 }}>{err}</div>
            </>
          )}
          {list && l && err && <div role="alert" style={{ fontSize: 13, color: "color-mix(in srgb, #ff4444 55%, var(--app-text))", marginTop: 10 }}>{err}</div>}
        </div>

        <div style={{ display: "flex", gap: 8, padding: "12px 16px calc(env(safe-area-inset-bottom, 0px) + 12px)", borderTop: "1px solid var(--app-border)" }}>
          {!l ? <button type="button" onClick={onClose} style={{ ...btnPrimary, flex: 1, minHeight: 48 }}>Selesai</button>
          : st === "sent" ? <button type="button" disabled={busy} onClick={() => goTo(nextAfter(i))} style={{ ...btnPrimary, flex: 1, minHeight: 48 }}>{nextAfter(i) < queue.length ? `Lanjut ke ${queue[nextAfter(i)].name}` : "Lihat ringkasan"}</button>
          : <>
            <button type="button" disabled={busy} onClick={() => record("dropped", () => onDrop(l.id))} style={{ ...btnMuted, minHeight: 48 }}>Hapus pesan</button>
            <button type="button" disabled={busy} onClick={() => record("skipped")} style={{ ...btnMuted, flex: 1, minHeight: 48 }}>Lewati dulu</button>
          </>}
        </div>
      </div>
      <div style={{ display: "contents" }} onClick={e => e.stopPropagation()}>
        {picking && <WaViaPicker onClose={() => setPicking(false)} />}
      </div>
    </div>
  );
}
