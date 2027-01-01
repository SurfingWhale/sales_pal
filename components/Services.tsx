"use client";

import Icon from "@/components/Icon";
import { useState } from "react";
import { addDoc, deleteDoc, deleteField, increment, setDoc } from "firebase/firestore";
import { canEditCatalog, spaceCol, spaceDoc, useSpace } from "@/lib/space";
import { Business, Component, MARGIN_TARGET, PackagePart, PriceChange, QuoteTemplate, SITES, Service, partsCost, rupiah, serviceCost } from "@/lib/billing";
import SitePricing from "@/components/SitePricing";
import BusinessEditor from "@/components/BusinessEditor";
import ComponentCatalog, { marginColor, marginPct } from "@/components/ComponentCatalog";
import ConfirmSheet from "@/components/ConfirmSheet";
import QuoteTemplateList from "@/components/QuoteTemplateList";
import { categoriesFor, kindOf } from "@/lib/businessKind";
import { btnGhost, btnMuted, btnPrimary, card, chip, font, heading, inputStyle, label, modalBox, subheading } from "@/components/ui";

const UNITS = ["per project", "per sesi", "per foto", "per menu", "per bulan", "per jam"];

type Draft = Omit<Service, "price" | "cost"> & { price: string; cost: string };
const BLANK: Draft = { id: "", name: "", category: "", price: "", cost: "", unit: "per project", description: "" };
const num = (v: string) => parseInt(v.replace(/\D/g, ""), 10) || 0;

export default function Services({ services, components, templates, history, business }: { services: Service[]; components: Component[]; templates: QuoteTemplate[]; history: PriceChange[]; business: Business }) {
  const space = useSpace();
  // In a guild the catalog is the team's: Leader and Officer keep it.
  const canEdit = canEditCatalog(space);
  const [editing, setEditing] = useState<Draft | null>(null);
  const [profile, setProfile] = useState<Business | null>(null);
  const [filter, setFilter] = useState("All");
  const [deleting, setDeleting] = useState<Service | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  // Categories come from the Jenis bisnis, plus any the catalog already uses
  // and any typed in (lib/businessKind.ts).
  const kind = kindOf(business, services.length > 0);
  const CATEGORIES = categoriesFor(kind, services.map(s => s.category));
  const [newCat, setNewCat] = useState(false);

  const shown = (filter === "All" ? services : services.filter(s => s.category === filter))
    .slice().sort((a, b) => a.category.localeCompare(b.category) || a.price - b.price);
  const used = ["All", ...CATEGORIES.filter(c => services.some(s => s.category === c))];

  async function save() {
    if (!editing || !editing.name.trim()) return;
    const id = editing.id || `svc_${Date.now()}`;
    const before = services.find(x => x.id === id);
    const price = num(editing.price);
    const parts = (editing.parts || []).filter(p => p.qty > 0 && components.some(c => c.id === p.componentId));
    // With parts, the cost is theirs (at today's catalog cost); without, what was typed.
    const fromParts = partsCost(parts, components);
    const cost = fromParts ?? (editing.cost.trim() ? num(editing.cost) : undefined);
    setBusy(true); setErr("");
    try {
      // Merged, so what the sites show of it (`sites`) stays as it is (PRD-017 §6).
      await setDoc(spaceDoc(space, "services", id), {
        name: editing.name.trim(),
        category: editing.category.trim() || CATEGORIES[0],
        price,
        unit: editing.unit,
        description: editing.description.trim(),
        excludes: (editing.excludes || "").trim() || deleteField(),
        // Internal: what one unit costs you. Left out until it is known.
        cost: typeof cost === "number" ? cost : deleteField(),
        parts: parts.length ? parts : deleteField(),
        version: increment(1), updatedAt: Date.now(), updatedFrom: "salespal",
      }, { merge: true });
      // A price a site follows is logged, like a change from that site.
      if (before && before.price !== price && SITES.some(x => before.sites?.[x.id]?.shown && before.sites?.[x.id]?.linked)) {
        const low = typeof cost === "number" && price > 0 && ((price - cost) / price) * 100 < MARGIN_TARGET;
        await addDoc(spaceCol(space, "pricelistHistory"), {
          serviceId: id, name: editing.name.trim(), field: "price", from: "salespal", by: space.me.name || "SalesPal",
          old: before.price, new: price, at: Date.now(), ...(low ? { belowTarget: true } : {}),
        });
      }
      setEditing(null);
    } catch { setErr("Gagal nyimpen. Cek koneksi lalu coba lagi."); }
    finally { setBusy(false); }
  }
  function edit(d: Draft) { setErr(""); setNewCat(false); setEditing(d.category ? d : { ...d, category: CATEGORIES[0] }); }
  // The package's parts (gear, crew, transport from Komponen), while editing.
  const parts = editing?.parts || [];
  const setParts = (next: PackagePart[]) => editing && setEditing({ ...editing, parts: next });
  const draftCost = editing ? (partsCost(parts, components) ?? (editing.cost.trim() ? num(editing.cost) : null)) : null;
  const compOf = (id: string) => components.find(c => c.id === id);

  async function remove(id: string) {
    await deleteDoc(spaceDoc(space, "services", id));
  }

  const profileReady = business.name && business.bank && business.accountNo;

  return (
    <div className="sp-sell">
      <div className="sp-page-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={heading}>Paket & Harga</div>
          <div style={subheading}>Daftar jasa yang kamu jual. Dipakai buat nyusun penawaran.</div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {canEdit && <button onClick={() => setProfile(business)} style={btnGhost}>Kop & logo</button>}
          {canEdit && <button onClick={() => edit(BLANK)} style={btnPrimary}>+ Paket</button>}
        </div>
      </div>

      {!profileReady && (
        <div style={{ background: "#ff99000d", border: "1px solid #ff990040", borderRadius: 10, padding: 14, marginBottom: 20, fontSize: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span><b>Lengkapi info bisnis</b> — nama, WA, dan rekening muncul di penawaran & invoice.</span>
          {canEdit && <button onClick={() => setProfile(business)} style={{ ...chip, color: "color-mix(in srgb, #ff9900 55%, var(--app-text))", borderColor: "#ff990060" }}>Isi sekarang</button>}
        </div>
      )}

      {services.length > 0 && (
        <div className="sp-chiprow" role="group" aria-label="Saring kategori" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {used.map(c => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
              style={{ ...chip, background: filter === c ? "#005eb0" : "var(--app-card)", color: filter === c ? "#fff" : "var(--app-muted)", fontWeight: 600 }}>
              {c === "All" ? "Semua" : c}
            </button>
          ))}
        </div>
      )}

      {services.length === 0 ? (
        <div style={{ ...card, padding: "56px 24px", textAlign: "center" }}>
          <div aria-hidden="true" style={{ width: 52, height: 52, margin: "0 auto 12px", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: "color-mix(in srgb, #005eb0 10%, transparent)", color: "var(--brand-text)" }}><Icon name="receipt" size={26} /></div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Belum ada paket</div>
          <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 20 }}>{canEdit ? "Tulis paket jasa kamu sekali, pakai terus di tiap penawaran." : "Paket tim diatur Leader atau Officer guild."}</div>
          {canEdit && <button onClick={() => edit(BLANK)} style={btnPrimary}>+ Tambah paket pertama</button>}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
          {shown.map(s => (
            <div key={s.id} style={{ ...card, padding: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: "var(--app-muted)", letterSpacing: "1px", fontWeight: 600 }}>{s.category.toUpperCase()}</span>
                {canEdit && <div style={{ display: "flex", gap: 6 }}>
                  <button onClick={() => edit({ ...s, price: String(s.price), cost: typeof s.cost === "number" ? String(s.cost) : "" })} aria-label={`Edit ${s.name}`} style={{ ...chip, color: "var(--app-text)", display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="pencil" size={14} />Edit</button>
                  <button onClick={() => setDeleting(s)} aria-label={`Hapus ${s.name}`} title="Hapus" style={{ ...chip, minWidth: 44, borderColor: "#ff444440", color: "color-mix(in srgb, #ff4444 55%, var(--app-text))", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name="trash" size={16} /></button>
                </div>}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, fontFamily: font }}>{s.name}</div>
              <div>
                {s.price > 0
                  ? <><span style={{ fontSize: 18, fontWeight: 700, color: "var(--ok)" }}>{rupiah(s.price)}</span><span style={{ fontSize: 12, color: "var(--app-muted)" }}> {s.unit}</span></>
                  : <span style={{ fontSize: 13, color: "var(--app-muted)" }}>Harga belum diisi · {s.unit}</span>}
              </div>
              {(() => {
                const c = serviceCost(s, components);
                if (typeof c !== "number") return null;
                const wear = (s.parts || []).reduce((a, p) => { const k = compOf(p.componentId); return a + (k?.asset ? (p.qty || 0) * k.cost : 0); }, 0);
                return (
                  <div className="tabnum" style={{ fontSize: 12, color: "var(--app-muted)" }}>
                    Modal {rupiah(c)} · <b style={{ color: marginColor(marginPct(c, s.price)) }}>margin {marginPct(c, s.price) ?? 0}%</b>
                    {s.parts?.length ? <span style={{ display: "block" }}>Dari {s.parts.length} komponen{wear ? ` · penyusutan alat ${rupiah(wear)}` : ""}</span> : null}
                  </div>
                );
              })()}
              {s.description && <div style={{ fontSize: 12, color: "var(--app-sub)", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{s.description}</div>}
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="modal-overlay" onClick={() => { if (!busy) setEditing(null); }}>
          <div onClick={e => e.stopPropagation()} style={{ ...modalBox, maxWidth: 480 }}>
            <div style={{ fontSize: 16, fontWeight: 700, fontFamily: font, marginBottom: 20 }}>{editing.id ? "Edit paket" : "+ Paket baru"}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ gridColumn: "1/-1" }}>
                <label htmlFor="svc-name" style={label}>Nama paket</label>
                <input id="svc-name" value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} style={inputStyle} placeholder={kind.ph.packageName} />
              </div>
              <div>
                <label htmlFor="svc-price" style={label}>Harga (Rp)</label>
                <input id="svc-price" inputMode="numeric" value={editing.price} onChange={e => setEditing({ ...editing, price: e.target.value })} style={inputStyle} placeholder="1500000" />
              </div>
              <div>
                <label htmlFor="svc-unit" style={label}>Satuan</label>
                <select id="svc-unit" value={editing.unit} onChange={e => setEditing({ ...editing, unit: e.target.value })} style={inputStyle}>
                  {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="svc-cost" style={label}>Biaya modal (Rp)</label>
                {parts.length
                  ? <input id="svc-cost" readOnly value={(draftCost || 0).toLocaleString("id-ID")} style={{ ...inputStyle, background: "var(--app-inner)" }} aria-describedby="svc-cost-hint" />
                  : <input id="svc-cost" inputMode="numeric" value={editing.cost} onChange={e => setEditing({ ...editing, cost: e.target.value })} style={inputStyle} placeholder="mis. 900000" aria-describedby="svc-cost-hint" />}
              </div>
              <div id="svc-cost-hint" role="status" className="tabnum" style={{ alignSelf: "end", fontSize: 12, lineHeight: 1.4, paddingBottom: 10, color: draftCost !== null ? marginColor(marginPct(draftCost, num(editing.price))) : "var(--app-muted)" }}>
                {draftCost !== null && num(editing.price)
                  ? `Margin ${rupiah(num(editing.price) - draftCost)} (${marginPct(draftCost, num(editing.price))}%)${(marginPct(draftCost, num(editing.price)) ?? 0) < MARGIN_TARGET ? ` · di bawah ${MARGIN_TARGET}%` : ""}${parts.length ? " · dihitung dari komponen" : ""}`
                  : "Internal, ga dicetak. Kosongin kalau belum tahu."}
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label htmlFor="svc-components" style={label}>Komponen paket (opsional)</label>
                <div style={{ fontSize: 12, color: "var(--app-muted)", lineHeight: 1.5, marginBottom: 8 }}>
                  Alat, tim, dan transport yang kepakai tiap kali paket ini dijual. Modal paket dihitung dari sini, dan ikut masuk ke biaya produksi penawaran.
                </div>
                {parts.length > 0 && (
                  <ul aria-label="Komponen paket ini" style={{ listStyle: "none", margin: "0 0 8px", maxHeight: 220, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6, border: "1px solid var(--app-border)", borderRadius: 12, padding: 8 }}>
                    {parts.map((p, i) => {
                      const c = compOf(p.componentId);
                      return (
                        <li key={p.componentId} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ flex: 1, minWidth: 0, fontSize: 14 }}>
                            {c ? (c.asset ? `Penyusutan ${c.name}` : c.name) : "Komponen udah dihapus"}
                            <span className="tabnum" style={{ display: "block", fontSize: 12, color: "var(--app-muted)" }}>{c ? `${rupiah(c.cost)}/${c.unit} · ${rupiah((p.qty || 0) * c.cost)}` : "dihitung Rp 0"}</span>
                          </span>
                          <input aria-label={`Jumlah ${c?.name || "komponen"}`} inputMode="numeric" value={p.qty ? String(p.qty) : ""}
                            onChange={e => setParts(parts.map((x, n) => (n === i ? { ...x, qty: num(e.target.value) } : x)))}
                            style={{ ...inputStyle, width: 64, textAlign: "center" }} />
                          <button type="button" onClick={() => setParts(parts.filter((_, n) => n !== i))} aria-label={`Lepas ${c?.name || "komponen"}`}
                            style={{ ...chip, minWidth: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--app-text)" }}><Icon name="close" size={13} /></button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {components.length
                  ? <select id="svc-components" value="" onChange={e => { const id = e.target.value; if (id && !parts.some(p => p.componentId === id)) setParts([...parts, { componentId: id, qty: 1 }]); }} style={inputStyle}>
                      <option value="">+ Tambah komponen…</option>
                      {components.filter(c => !parts.some(p => p.componentId === c.id)).slice().sort((a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name))
                        .map(c => <option key={c.id} value={c.id}>{c.asset ? `Penyusutan ${c.name}` : c.name} · {rupiah(c.cost)}/{c.unit}</option>)}
                    </select>
                  : <div id="svc-components" style={{ fontSize: 13, color: "var(--app-muted)" }}>Belum ada komponen. Tambah alat dan tim kamu dulu di bagian Komponen di bawah.</div>}
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label htmlFor="svc-cat" style={label}>Kategori</label>
                {newCat
                  ? <input id="svc-cat" autoFocus value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })} style={inputStyle} placeholder="Nama kategori baru" />
                  : <select id="svc-cat" value={editing.category} onChange={e => { if (e.target.value === "__new") { setNewCat(true); setEditing({ ...editing, category: "" }); } else setEditing({ ...editing, category: e.target.value }); }} style={inputStyle}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      <option value="__new">+ Kategori lain…</option>
                    </select>}
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label htmlFor="svc-desc" style={label}>Yang didapat klien</label>
                <textarea id="svc-desc" value={editing.description} onChange={e => setEditing({ ...editing, description: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 90 }} placeholder={kind.ph.packageItems} />
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label htmlFor="svc-excl" style={label}>Di luar scope (opsional)</label>
                <textarea id="svc-excl" value={editing.excludes || ""} onChange={e => setEditing({ ...editing, excludes: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 72 }} placeholder={kind.ph.packageExcludes} />
              </div>
            </div>
            {(err || !editing.name.trim()) && <div role="status" style={{ fontSize: 12, marginTop: 12, color: err ? "color-mix(in srgb, #ff4444 55%, var(--app-text))" : "var(--app-muted)" }}>{err || "Isi nama paketnya dulu."}</div>}
            <div className="sp-form-foot">
              <button onClick={() => setEditing(null)} disabled={busy} style={btnMuted}>Batal</button>
              <button onClick={save} disabled={!editing.name.trim() || busy} style={{ ...btnPrimary, opacity: editing.name.trim() && !busy ? 1 : 0.5 }}>{busy ? "Menyimpan…" : "Simpan"}</button>
            </div>
          </div>
        </div>
      )}

      <SitePricing services={services} history={history} space={space} />
      <ComponentCatalog components={components} space={space} canEdit={canEdit} />
      <QuoteTemplateList templates={templates} space={space} canEdit={canEdit} />

      {profile && <BusinessEditor business={profile} onClose={() => setProfile(null)} />}

      {deleting && (
        <ConfirmSheet title="Hapus paket?" onConfirm={() => remove(deleting.id)} onClose={() => setDeleting(null)}>
          <b>{deleting.name}</b> hilang dari daftar paket. Penawaran dan invoice yang udah dibuat ga ikut berubah.
          {deleting.sites && Object.keys(deleting.sites).length > 0 && <p style={{ margin: "8px 0 0", fontSize: 14, color: "var(--app-muted)" }}>Paket ini terhubung ke situs. Cuma owner yang bisa hapus, dan paketnya ikut hilang dari situs.</p>}
        </ConfirmSheet>
      )}
    </div>
  );
}
