"use client";

// The job after the yes (lib/job.ts): when the results are due, where they
// are, sending them through your own WhatsApp, the client's "udah terima",
// revisions against what the SPK allows, the ask for a testimonial and the
// next job, and the session brief pulled from the quote. Shown on an accepted
// quote. Nothing here goes to the client by itself: every message opens in
// WhatsApp for you to send.

import { useEffect, useState } from "react";
import { arrayUnion, deleteField, updateDoc } from "firebase/firestore";
import { spaceDoc, useSpace } from "@/lib/space";
import { Quote, longDate } from "@/lib/billing";
import { mapsUrl, validGeo } from "@/lib/geo";
import { Job, deliveryText, dueOf, followUpDue, followUpText, jobColor, jobState, limitOf, revisionsUsed, sessionBrief, todayLocal } from "@/lib/job";
import WaSendSheet from "@/components/WaSendSheet";
import Sheet from "@/components/Sheet";
import { WA_INK, badge, btnMuted, btnPrimary, chip, inputStyle, label } from "@/components/ui";

const clean = (j: Job): Job => JSON.parse(JSON.stringify(j));
// A patch to the quote's job as dotted fields; undefined removes the field.
export const jobFields = (patch: Partial<Job>) =>
  Object.fromEntries(Object.entries(patch).map(([k, v]) => [`job.${k}`, v === undefined ? deleteField() : JSON.parse(JSON.stringify(v))]));
const okLink = (v: string) => /^https?:\/\/\S+$/i.test(v.trim());

export default function JobPanel({ q }: { q: Quote }) {
  const space = useSpace();
  const job = q.job || {};
  const on = todayLocal();
  const state = jobState(q, on);
  const due = dueOf(q);
  const limit = limitOf(q);
  const used = revisionsUsed(q);
  const follow = followUpDue(q);
  const [link, setLink] = useState(job.link || "");
  const [dueDraft, setDueDraft] = useState(due || "");
  const [err, setErr] = useState("");
  const [sending, setSending] = useState<"hasil" | "follow" | null>(null);
  const [brief, setBrief] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => { setLink(job.link || ""); }, [job.link]);
  useEffect(() => { setDueDraft(due || ""); }, [due]);

  async function save(patch: Partial<Job>): Promise<() => Promise<void>> {
    const before = q.job;
    setErr("");
    try {
      // Field by field, so two quick changes (a link, then a revision) never
      // write over each other.
      await updateDoc(spaceDoc(space, "quotes", q.id), jobFields(patch));
    } catch (e) {
      setErr("Gagal nyimpen. Cek koneksi lalu coba lagi.");
      throw e;
    }
    return async () => { await updateDoc(spaceDoc(space, "quotes", q.id), { job: clean(before || {}) }); };
  }
  const quiet = (patch: Partial<Job>) => { save(patch).catch(() => undefined); };

  function saveLink() {
    const v = link.trim();
    if (v === (job.link || "")) return;
    if (v && !okLink(v)) { setErr("Link hasilnya harus diawali https://"); return; }
    quiet({ link: v || undefined });
  }
  function saveDue(v: string) {
    setDueDraft(v);
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) quiet({ dueDate: v });
  }
  // Added, not rewritten, so two quick taps count twice.
  const addRevision = () => {
    setErr("");
    updateDoc(spaceDoc(space, "quotes", q.id), { "job.revisions": arrayUnion({ at: on, id: Date.now() }) })
      .catch(() => setErr("Gagal nyimpen. Cek koneksi lalu coba lagi."));
  };
  const dropRevision = () => quiet({ revisions: (job.revisions || []).slice(0, -1) });

  async function copyBrief() {
    try { await navigator.clipboard.writeText(briefText); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setErr("Gagal menyalin. Tahan teksnya lalu salin manual."); }
  }

  const briefText = sessionBrief(q, { mapUrl: validGeo(q.venueGeo) ? mapsUrl(q.venueGeo) : undefined, on });
  const over = limit !== null && used > limit;
  const late = state === "Telat kirim";

  return (
    <div role="group" aria-label={`Pengerjaan ${q.number}`} style={{ marginTop: 10, padding: "12px", borderRadius: 12, background: "var(--app-inner)", display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>Pengerjaan</span>
        <span style={badge(jobColor[state])}>
          {state}
          {state === "Terkirim" && job.deliveredAt ? ` ${longDate(job.deliveredAt)}` : ""}
          {state === "Diterima" && job.receivedAt ? ` ${longDate(job.receivedAt)}` : ""}
        </span>
      </div>

      {!job.deliveredAt && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 10 }}>
          <div>
            <label htmlFor={`job-due-${q.id}`} style={label}>Kirim hasil paling lambat</label>
            <input id={`job-due-${q.id}`} type="date" value={dueDraft} onChange={e => saveDue(e.target.value)} style={{ ...inputStyle, ...(late ? { borderColor: "#c62828" } : {}) }} />
            {!job.dueDate && due && <div style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 4 }}>Dihitung dari {q.eventDate ? "tanggal acara" : "tanggal disetujui"}{q.timeline ? " dan waktu pengerjaan" : " + 7 hari"}. Ganti kalau beda.</div>}
          </div>
          <div>
            <label htmlFor={`job-link-${q.id}`} style={label}>Link hasil (Drive, galeri)</label>
            <input id={`job-link-${q.id}`} type="url" inputMode="url" value={link} onChange={e => setLink(e.target.value)} onBlur={saveLink} placeholder="https://drive.google.com/…" style={inputStyle} />
          </div>
        </div>
      )}
      {job.deliveredAt && job.link && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <a href={job.link} target="_blank" rel="noreferrer" style={{ ...chip, minHeight: 44, display: "inline-flex", alignItems: "center", color: "var(--brand-text)", fontWeight: 600, textDecoration: "none" }}>Buka hasil</a>
          <span style={{ fontSize: 12, color: "var(--app-muted)", overflowWrap: "anywhere", minWidth: 0, flex: 1 }}>{job.link}</span>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 13 }}>
        <span className="tabnum">Revisi <b style={{ color: over ? "var(--hot)" : undefined }}>{used}{limit !== null ? ` dari ${limit}` : ""}</b>{limit === null ? " · jatah di SPK belum diisi" : over ? " · lewat dari jatah SPK" : ""}</span>
        <button onClick={addRevision} style={{ ...chip, color: "var(--app-text)", fontWeight: 600 }}>+ Revisi</button>
        {used > 0 && <button onClick={dropRevision} aria-label="Kurangi satu revisi" style={{ ...chip, color: "var(--app-text)" }}>Batal 1</button>}
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {!job.deliveredAt && (
          <button onClick={() => { if (link.trim() && !okLink(link)) { setErr("Link hasilnya harus diawali https://"); return; } setSending("hasil"); }}
            style={{ ...chip, background: "#25D366", color: WA_INK, border: "none", fontWeight: 700 }}>Kirim hasil via WA</button>
        )}
        {!job.deliveredAt && <button onClick={() => quiet({ deliveredAt: on, ...(link.trim() ? { link: link.trim() } : {}) })} style={{ ...chip, color: "var(--app-text)", fontWeight: 600 }}>Tandai hasil terkirim</button>}
        {job.deliveredAt && !job.receivedAt && <button onClick={() => quiet({ receivedAt: on })} style={{ ...chip, color: "var(--ok)", borderColor: "#00a86260", fontWeight: 700 }}>✓ Klien udah terima</button>}
        {job.deliveredAt && !job.followedUpAt && (
          <button onClick={() => setSending("follow")} style={{ ...chip, color: "var(--violet-text)", fontWeight: 700 }}>
            Minta testimoni{follow && follow > on ? ` (${longDate(follow)})` : ""}
          </button>
        )}
        {job.followedUpAt && <span style={{ ...chip, cursor: "default", color: "var(--app-muted)", display: "inline-flex", alignItems: "center" }}>Testimoni diminta {longDate(job.followedUpAt)}</span>}
        <button onClick={() => setBrief(true)} style={{ ...chip, color: "var(--app-text)" }}>Brief sesi</button>
      </div>

      {err && <div role="alert" style={{ fontSize: 13, color: "color-mix(in srgb, #ff4444 55%, var(--app-text))" }}>{err}</div>}

      {sending === "hasil" && (
        <WaSendSheet title="Kirim hasil" who={q.leadName || "klien"} phone={q.phone} text={deliveryText(q, link)}
          logged={`Hasil ${q.number} tercatat terkirim`} onSent={() => save({ deliveredAt: on, ...(link.trim() ? { link: link.trim() } : {}) })} onClose={() => setSending(null)} />
      )}
      {sending === "follow" && (
        <WaSendSheet title="Minta testimoni" who={q.leadName || "klien"} phone={q.phone} text={followUpText(q)}
          logged={`Follow-up ${q.number} tercatat`} onSent={() => save({ followedUpAt: on })} onClose={() => setSending(null)} />
      )}
      {brief && (
        <Sheet title={`Brief sesi ${q.number}`} onClose={() => setBrief(false)}>
          <p style={{ margin: "0 0 10px", fontSize: 13, color: "var(--app-muted)", lineHeight: 1.5 }}>Diambil dari penawaran yang disetujui, buat kamu dan tim di hari-H. Harga ga ikut.</p>
          <pre style={{ margin: 0, maxHeight: 360, overflowY: "auto", whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 14, lineHeight: 1.55, padding: 12, borderRadius: 12, background: "var(--app-inner)" }}>{briefText}</pre>
          <div className="sp-form-foot">
            <button onClick={() => setBrief(false)} style={btnMuted}>Selesai</button>
            <button onClick={copyBrief} style={btnPrimary}>{copied ? "✓ Tersalin" : "Salin brief"}</button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
