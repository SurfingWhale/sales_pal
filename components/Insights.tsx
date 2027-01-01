"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { onSnapshot } from "firebase/firestore";
import { spaceQuery, useSpace } from "@/lib/space";
import { ink } from "@/components/ui";
import { StandId, StandLead, standId, withStand } from "@/lib/leadStand";

interface Lead { id: string; name?: string; source?: string; status?: string; value?: number; lastReplyAt?: string; lastContact?: string; contactedAt?: string; }
interface Quote { leadId?: string; leadName?: string; number?: string; status?: string; }
// A WhatsApp to a lead, confirmed sent; `script` says which message it was (Cari di Maps, a lead's page).
interface Out { id: string; leadId?: string; date?: string; script?: string; }
interface Hunt { id: string; templateTitle?: string; status?: string; leadId?: string; }

// The same stages a lead shows everywhere else in the app (lib/leadStand),
// not the old Cold/Warm/Hot temperature (robot-touch finding 6).
const FUNNEL: [StandId, string, string][] = [
  ["belum", "Belum dikontak", "#64748b"], ["dikontak", "Dikontak", "#b45309"], ["dibales", "Dibales", "#15803d"],
  ["penawaran", "Penawaran terkirim", "#005eb0"], ["deal", "Deal", "#00a862"],
];
// A hunt counts as "responded" if the DM got any answer (even a no).
const RESPONDED = new Set(["Dibales", "Tertarik", "Ditolak"]);
// Rp 355 jt, Rp 1,6 M: written the way the rest of the app writes money.
const rp = (v: number) => v >= 1_000_000_000
  ? `Rp ${(v / 1_000_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} M`
  : `Rp ${(v / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);

export default function Insights() {
  const space = useSpace();
  const spaceKey = `${space.kind}:${space.id}:${space.role || ""}`;
  const [leads, setLeads] = useState<Lead[]>([]);
  const [hunts, setHunts] = useState<Hunt[]>([]);
  const [outs, setOuts] = useState<Out[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [ready, setReady] = useState(false);
  // A refused read used to leave "Memuat data..." up for good. Now it says so
  // and offers one tap to try again.
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setFailed(false);
    const fail = () => setFailed(true);
    const u1 = onSnapshot(spaceQuery(space, "leads"), (s) => {
      setLeads(s.docs.map(d => ({ id: d.id, ...d.data() } as Lead))); setReady(true); setFailed(false);
    }, fail);
    const u2 = onSnapshot(spaceQuery(space, "hunts"), (s) => {
      setHunts(s.docs.map(d => ({ id: d.id, ...d.data() } as Hunt)));
    }, fail);
    // Outreach can be refused to a guild Viewer; the page still works without it.
    const u3 = onSnapshot(spaceQuery(space, "outreach"), (s) => {
      setOuts(s.docs.map(d => ({ id: d.id, ...d.data() } as Out)));
    }, () => setOuts([]));
    const u4 = onSnapshot(spaceQuery(space, "quotes"), (s) => {
      setQuotes(s.docs.map(d => d.data() as Quote));
    }, () => setQuotes([]));
    return () => { u1(); u2(); u3(); u4(); };
  }, [spaceKey, reloadKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const m = useMemo(() => {
    const val = (l: Lead) => Number(l.value) || 0;
    const total = leads.length;
    const pipeline = leads.reduce((a, l) => a + val(l), 0);
    const closed = leads.filter(l => l.status === "Closed");
    const closedValue = closed.reduce((a, l) => a + val(l), 0);

    const stood = withStand(leads.map(l => ({ name: "", status: "Cold", source: "", contact: "", phone: "", lastContact: "", ...l }) as StandLead & Lead), {
      outreach: outs.map(o => ({ leadId: o.leadId, leadName: "" })),
      hunts: hunts.map(h => ({ leadId: h.leadId })),
      quotes: quotes.filter(q => q.leadId || q.leadName).map(q => ({ leadId: q.leadId || "", leadName: q.leadName || "", number: q.number || "", status: q.status || "" })),
      invoices: [],
    });
    const funnel = FUNNEL.map(([id, label, color]) => {
      const rows = stood.filter(l => standId(l) === id);
      return { status: id, label, color, count: rows.length, value: rows.reduce((a, l) => a + val(l), 0) };
    });
    const gugur = stood.filter(l => standId(l) === "gugur").length;

    // Source ROI — where leads (and money) come from.
    const bySource: Record<string, { count: number; closed: number; value: number; closedValue: number }> = {};
    for (const l of leads) {
      const key = (l.source || "Lainnya").split(" · ").slice(0, 2).join(" · ");
      const e = bySource[key] || { count: 0, closed: 0, value: 0, closedValue: 0 };
      e.count += 1; e.value += val(l);
      if (l.status === "Closed") { e.closed += 1; e.closedValue += val(l); }
      bySource[key] = e;
    }
    const sources = Object.entries(bySource)
      .map(([key, v]) => ({ key, ...v }))
      .sort((a, b) => b.closedValue - a.closedValue || b.count - a.count)
      .slice(0, 8);

    // Pitch performance from Hunting.
    const byPitch: Record<string, { sent: number; responded: number; interested: number }> = {};
    for (const h of hunts) {
      const key = h.templateTitle || "(tanpa template)";
      const e = byPitch[key] || { sent: 0, responded: 0, interested: 0 };
      e.sent += 1;
      if (h.status && RESPONDED.has(h.status)) e.responded += 1;
      if (h.status === "Tertarik") e.interested += 1;
      byPitch[key] = e;
    }
    const pitches = Object.entries(byPitch)
      .map(([key, v]) => ({ key, ...v, resp: pct(v.responded, v.sent), win: pct(v.interested, v.sent) }))
      .sort((a, b) => b.win - a.win || b.sent - a.sent);

    // Scripts sent to leads over WhatsApp (robot-touch, 26 Des: a Maps send
    // didn't say which message went out). A send counts as answered when the
    // lead's last reply came on or after it.
    const replied = new Map(leads.map(l => [l.id, l.lastReplyAt || ""]));
    const byScript: Record<string, { sent: number; answered: number }> = {};
    for (const o of outs) {
      if (!o.script) continue;
      const e = byScript[o.script] || { sent: 0, answered: 0 };
      e.sent += 1;
      const r = o.leadId ? replied.get(o.leadId) : "";
      if (r && o.date && r >= o.date) e.answered += 1;
      byScript[o.script] = e;
    }
    const scripts = Object.entries(byScript)
      .map(([key, v]) => ({ key, ...v, resp: pct(v.answered, v.sent) }))
      .sort((a, b) => b.sent - a.sent);

    return {
      total, pipeline, scripts, closedValue, closedCount: closed.length,
      conv: pct(closed.length, total),
      funnel, gugur, sources, pitches,
      huntsSent: hunts.length,
    };
  }, [leads, hunts, outs, quotes]);

  const card: React.CSSProperties = { background: "var(--app-card)", border: "1px solid var(--app-border)", borderRadius: 14, padding: 20 };
  const maxFunnel = Math.max(1, ...m.funnel.map(f => f.count));

  return (
    <div style={{ background: "var(--app-bg)", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "var(--app-text)" }}>
      <div style={{ borderBottom: "1px solid var(--app-border)", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--app-nav)", position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(12px)" }}>
        <div style={{ fontSize: 20, fontWeight: 400, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "2px" }}>SALES<span style={{ color: "var(--brand-text)" }}>PAL</span> · INSIGHTS</div>
        <Link href="/dashboard" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 8px", fontSize: 13, color: "var(--brand-text)", textDecoration: "none", fontWeight: 700 }}>← Dashboard</Link>
      </div>

      <div style={{ padding: 20, maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>Insights{space.kind === "guild" ? ` · ${space.name}` : ""}</div>
          <div style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 4 }}>Evaluasi menyeluruh — funnel, sumber lead, dan performa pitch. Bukan cuma nyatet, tapi ngeliat apa yang works.</div>
        </div>

        {failed ? (
          <div role="alert" style={{ ...card, textAlign: "center", padding: "32px 20px" }}>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Data lead gagal dimuat</div>
            <div style={{ fontSize: 13, color: "var(--app-muted)", marginBottom: 16 }}>Angka di sini belum bisa dihitung. Cek sinyal, lalu coba lagi.</div>
            <button type="button" onClick={() => setReloadKey(k => k + 1)} style={{ minHeight: 44, padding: "0 16px", border: "1px solid var(--app-line-strong)", borderRadius: 999, background: "transparent", color: "var(--app-text)", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Coba lagi</button>
          </div>
        ) : !ready ? (
          <div style={{ ...card, textAlign: "center", color: "var(--app-muted)", fontSize: 13 }}>Memuat data...</div>
        ) : m.total === 0 ? (
          <div style={{ ...card, textAlign: "center", padding: "48px 20px" }}>
            <div style={{ fontSize: 34, marginBottom: 12 }}>📊</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Belum ada data buat dianalisa</div>
            <div style={{ fontSize: 12, color: "var(--app-muted)" }}>Mulai berburu atau import lead dulu, nanti angkanya muncul di sini.</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Summary */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              {[
                { label: "Total Lead", value: String(m.total), sub: `${m.closedCount} closed` },
                { label: "Pipeline", value: rp(m.pipeline), sub: "estimasi total", color: "var(--ok)" },
                { label: "Closed Value", value: rp(m.closedValue), sub: "udah menang", color: "var(--ok)" },
                { label: "Conversion", value: `${m.conv}%`, sub: "lead → closed" },
                { label: "DM Terkirim", value: String(m.huntsSent), sub: "dari Hunting" },
              ].map(s => (
                <div key={s.label} style={card}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: s.color || "var(--app-text)" }}>{s.value}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 2 }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Funnel */}
            <div style={card}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Sales Funnel</div>
              {m.funnel.map(f => (
                <div key={f.status} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                    <span style={{ color: ink(f.color), fontWeight: 700 }}>{f.label}</span>
                    <span style={{ color: "var(--app-muted)" }}>{f.count} lead · {rp(f.value)}</span>
                  </div>
                  <div style={{ background: "var(--app-inner)", borderRadius: 4, height: 8 }}>
                    <div style={{ width: `${pct(f.count, maxFunnel)}%`, height: "100%", background: f.color, borderRadius: 4, transition: "width 0.5s" }} />
                  </div>
                </div>
              ))}
              {m.gugur > 0 && <div style={{ fontSize: 12, color: "var(--app-muted)" }}>{m.gugur} lead gugur, gak dihitung di atas.</div>}
            </div>

            {/* Source ROI */}
            <div style={card}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Sumber Lead & Uang</div>
              <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 16 }}>Dari mana lead datang, dan mana yang benar-benar closing.</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {m.sources.map(s => (
                  <div key={s.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, paddingBottom: 10, borderBottom: "1px solid var(--app-inner)" }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.key}</div>
                      <div style={{ fontSize: 12, color: "var(--app-muted)" }}>{s.count} lead · {s.closed} closed ({pct(s.closed, s.count)}%)</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ok)" }}>{rp(s.closedValue)}</div>
                      <div style={{ fontSize: 12, color: "var(--app-muted)" }}>dari {rp(s.value)} pipeline</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scripts to leads over WhatsApp */}
            <div style={card} aria-labelledby="ins-scripts">
              <div id="ins-scripts" style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Script ke lead (WhatsApp)</div>
              <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 16 }}>Pesan dari Cari di Maps dan lembar lead: berapa kali dikirim, dan berapa yang dibales sesudahnya. Bandingin kalau udah 20 kirim ke atas.</div>
              {m.scripts.length === 0 ? (
                <div style={{ fontSize: 13, color: "var(--app-muted)" }}>Belum ada. Begitu kamu Kirim WA dari Cari di Maps atau lembar lead dan bilang udah kekirim, angkanya muncul di sini.</div>
              ) : (
                <div role="list" aria-label="Script ke lead" style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 360, overflowY: "auto", overscrollBehavior: "contain" }}>
                  {m.scripts.map(sc => (
                    <div role="listitem" key={sc.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, background: "var(--app-inner)", borderRadius: 10, padding: "10px 14px" }}>
                      <div style={{ minWidth: 0, fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sc.key}</div>
                      <div style={{ flexShrink: 0, textAlign: "right", fontSize: 12, color: "var(--app-muted)" }}>
                        <span style={{ fontSize: 16, fontWeight: 700, color: "var(--app-text)" }}>{sc.resp}%</span> dibales · {sc.answered}/{sc.sent}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pitch performance */}
            {m.pitches.length > 0 && (
              <div style={card}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Performa Pitch (Hunting)</div>
                <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 16 }}>Pesan mana yang paling sering dibales & bikin tertarik.</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
                  {m.pitches.map(p => (
                    <div key={p.key} style={{ background: "var(--app-inner)", borderRadius: 10, padding: 14 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.key}</div>
                      <div style={{ display: "flex", gap: 14 }}>
                        <div><div style={{ fontSize: 18, fontWeight: 700, color: ink(p.resp >= 25 ? "#00a862" : p.resp >= 10 ? "#f59e0b" : "#ff4444") }}>{p.resp}%</div><div style={{ fontSize: 12, color: "var(--app-muted)" }}>Response</div></div>
                        <div><div style={{ fontSize: 18, fontWeight: 700, color: "var(--brand-text)" }}>{p.win}%</div><div style={{ fontSize: 12, color: "var(--app-muted)" }}>Tertarik</div></div>
                        <div><div style={{ fontSize: 18, fontWeight: 700 }}>{p.sent}</div><div style={{ fontSize: 12, color: "var(--app-muted)" }}>Kirim</div></div>
                      </div>
                      {p.sent >= 5 && p.resp < 10 && <div style={{ fontSize: 12, color: ink("#ff4444"), marginTop: 8 }}>⚠️ Response rendah — revisi pesan ini.</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
