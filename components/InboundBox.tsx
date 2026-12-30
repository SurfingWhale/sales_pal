"use client";

// Lead masuk dari situs: the newest leads every site sent (through
// AgenticWhale, docs/LEAD-INTAKE.md, or Visufavor's older direct path), with
// which site each came from. Only the owner may read inbound_leads
// (firestore.rules); for anyone else the listener is refused and this box
// never shows. A fixed-height box that scrolls inside, so the dashboard stays
// the same height however many arrive.
import { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { InboundLead, SITE_LABEL, leadIdFor } from "@/lib/inbound";
import { card, font } from "@/components/ui";

type Row = InboundLead & { id: string; status?: string; createdAt?: Timestamp | null };

const STATUS: Record<string, string> = { new: "Baru, lagi dimasukin", imported: "Udah di Leads", spam: "Spam" };

function when(t?: Timestamp | null): string {
  if (!t) return "barusan";
  const d = t.toDate();
  const today = new Date();
  const same = d.toDateString() === today.toDateString();
  const time = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  return same ? `hari ini ${time}` : `${d.toLocaleDateString("id-ID", { day: "numeric", month: "short" })} ${time}`;
}

export default function InboundBox({ onOpenLead }: { onOpenLead: (id: string) => void }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  useEffect(() => onSnapshot(
    query(collection(db, "inbound_leads"), orderBy("createdAt", "desc"), limit(30)),
    s => setRows(s.docs.map(d => ({ id: d.id, ...(d.data() as InboundLead & { status?: string; createdAt?: Timestamp | null }) }))),
    () => setRows(null),
  ), []);
  if (rows === null) return null;

  const fresh = rows.filter(r => r.status === "new").length;
  return (
    <section aria-label="Lead masuk dari situs" style={{ ...card, padding: 24, marginBottom: 24 }}>
      <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, fontFamily: font }}>Lead masuk dari situs</h2>
      <div style={{ fontSize: 12, color: "var(--app-muted)", margin: "4px 0 12px" }}>
        {rows.length ? `${rows.length} terbaru dari semua situs lo${fresh ? `, ${fresh} lagi dimasukin ke Leads` : ""}.` : "Form di situs lo yang udah nyambung ke Sales Pal ngirim ke sini."}
      </div>
      <div role="list" aria-label="Daftar lead dari situs" style={{ height: 320, overflowY: "auto", overscrollBehavior: "contain", border: "1px solid var(--app-inner)", borderRadius: 10 }}>
        {rows.length === 0 && <div role="listitem" style={{ padding: 16, fontSize: 13, color: "var(--app-muted)" }}>Belum ada lead dari situs.</div>}
        {rows.map(r => {
          const name = r.contact?.business || r.contact?.name || "Tanpa nama";
          const open = r.status === "imported";
          return (
            <div role="listitem" key={r.id} style={{ borderBottom: "1px solid var(--app-inner)" }}>
              <button type="button" disabled={!open} onClick={() => onOpenLead(leadIdFor(r, r.id))}
                aria-label={`${name}, dari ${SITE_LABEL[r.site] || r.site}, ${STATUS[r.status || "new"] || r.status}${open ? ", buka lead" : ""}`}
                style={{ display: "flex", width: "100%", minHeight: 56, alignItems: "center", justifyContent: "space-between", gap: 12, padding: "8px 14px", border: 0, background: "none", color: "var(--app-text)", font: "inherit", textAlign: "left", cursor: open ? "pointer" : "default" }}>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: "block", fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
                  <span style={{ display: "block", fontSize: 12, color: "var(--app-muted)" }}>{SITE_LABEL[r.site] || r.site} · {when(r.createdAt)}{r.answers?.need ? ` · ${r.answers.need}` : ""}</span>
                </span>
                <span style={{ flexShrink: 0, fontSize: 12, fontWeight: 600, color: r.status === "spam" ? "var(--app-muted)" : open ? "var(--ok)" : "var(--brand-text)" }}>{STATUS[r.status || "new"] || r.status}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
