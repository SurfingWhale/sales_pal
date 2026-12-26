"use client";

import { useState } from "react";
import { Invoice, rupiah } from "@/lib/billing";
import { ReportMode, SourcedLead, sourceReport } from "@/lib/report";
import { card, chip, font } from "@/components/ui";

const MODES: [ReportMode, string][] = [["channel", "Sumber"], ["category", "Jenis bisnis"], ["campaign", "Kampanye"]];
const NOUN: Record<ReportMode, string> = { channel: "sumber", category: "jenis bisnis", campaign: "kampanye" };

export default function LeadSources({ leads, invoices }: { leads: SourcedLead[]; invoices: Invoice[] }) {
  const [mode, setMode] = useState<ReportMode>("channel");
  const [all, setAll] = useState(false);
  const rows = sourceReport(leads, invoices, mode);
  // A ranking, not a feed: the top three, the rest one tap away.
  const TOP = 3;
  const shown = all ? rows : rows.slice(0, TOP);
  const top = rows.reduce((m, r) => Math.max(m, r.collected || r.closedValue), 0);

  return (
    <section aria-label="Dari mana uangnya" className="sp-sources" style={{ ...card, padding: 24, marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 4 }}>
        <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, fontFamily: font }}>Dari mana uangnya?</h2>
        <div role="group" aria-label="Kelompokkan" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {MODES.map(([m, label]) => (
            <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m}
              style={{ ...chip, fontWeight: 700, ...(mode === m ? { background: "#005eb0", color: "#fff", border: "1px solid #005eb0" } : {}) }}>{label}</button>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 14 }}>
        {mode === "channel"
          ? "Lead per sumber, berapa yang closing, dan uang yang sudah masuk dari invoice-nya. Member = baru daftar di situs."
          : mode === "category"
          ? "Jenis bisnis mana yang paling sering closing dan bayar. Pakai buat milih yang dicari di Cari di Maps."
          : "Lead dari link ber-UTM (iklan, boost, bio). Pakai link bertag supaya kampanye kelihatan di sini."}
      </div>
      {rows.length === 0 && (
        <div style={{ fontSize: 12, color: "var(--app-muted)", padding: "8px 0" }}>
          {mode !== "campaign" ? "Belum ada lead. Tambah atau import lead dulu, nanti kelihatan sumber mana yang paling banyak closing." : "Belum ada lead dari link ber-UTM. Contoh: ?utm_source=instagram&utm_medium=paid&utm_campaign=2026-10-menu"}
        </div>
      )}
      {shown.map(r => {
        const money = r.collected || r.closedValue;
        return (
          <div key={r.key} style={{ padding: "12px 0", borderTop: "1px solid var(--app-inner)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
              <div style={{ fontSize: 13, fontWeight: 700, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.key}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: money ? "var(--ok)" : "var(--app-muted)", flexShrink: 0, fontVariantNumeric: "tabular-nums" }}>
                {money ? rupiah(money) : "Rp 0"}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 12, color: "var(--app-muted)", marginTop: 3 }}>
              <span>{r.leads} lead · {r.hot} panas · {r.closed} closing{r.leads ? ` (${Math.round((r.closed / r.leads) * 100)}%)` : ""}</span>
              <span style={{ flexShrink: 0 }}>{r.collected ? "sudah masuk" : r.closedValue ? "nilai closing" : ""}</span>
            </div>
            {top > 0 && (
              <div style={{ height: 4, background: "var(--app-inner)", borderRadius: 2, marginTop: 8, overflow: "hidden" }}>
                <div style={{ width: `${(money / top) * 100}%`, height: "100%", background: "var(--ok)" }} />
              </div>
            )}
          </div>
        );
      })}
      {rows.length > TOP && (
        <button onClick={() => setAll(!all)} aria-expanded={all} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, padding: 0, border: 0, background: "none", color: "var(--brand-text)", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          {all ? "Tampilkan 3 teratas" : `Lihat semua ${rows.length} ${NOUN[mode]}`}
        </button>
      )}
    </section>
  );
}
