"use client";

import { useEffect, useState } from "react";
import { onSnapshot, setDoc } from "firebase/firestore";
import { canEditCatalog, spaceDoc, useSpace } from "@/lib/space";
import { BankAccount, Brand, BrandSample, Business, DocDefaults, EMPTY_BUSINESS, accountsOf } from "@/lib/billing";
import { DEFAULT_NDA, DEFAULT_SPK, DEFAULT_SPK_TITLE } from "@/lib/agreements";
import { logoImage } from "@/lib/image";
import { ANGLES } from "@/lib/playbook.mjs";
import { KINDS, KIND_IDS, KindId, addStarter, isKind, isLegacy } from "@/lib/businessKind";
import { btnMuted, btnPrimary, chip, font, inputStyle, label, modalBox } from "@/components/ui";

// Profil bisnis: the letterhead on every quote and invoice (logo, name, what
// you do, contacts), the accounts clients pay into, the rules new invoices
// and quotes start from, and the terms (QA 11 Okt: "embed logo as trusted dan
// kirim TNC"; QA 17 Des: "setting profile bisa masuk mode bisnis").
const NO_ACCOUNT: BankAccount = { bank: "", accountNo: "", accountName: "", label: "" };

// Saving writes the whole profile, so the form opens only on the saved one: a
// form opened before it loaded would put blanks over the logo and accounts.
export default function BusinessEditor({ onClose }: { onClose: () => void }) {
  const space = useSpace();
  const [saved, setSaved] = useState<Business | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => onSnapshot(spaceDoc(space, "settings", "business"), { includeMetadataChanges: true }, snap => {
    // Offline with nothing kept here: not the same as an empty profile.
    if (!snap.exists() && snap.metadata.fromCache) return;
    setSaved(cur => cur || { ...EMPTY_BUSINESS, ...(snap.data() as Partial<Business> | undefined) });
  }, () => setFailed(true)),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [space.kind, space.id]);
  if (saved) return <Form business={saved} onClose={onClose} />;
  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 160 }}>
      <div role="dialog" aria-modal="true" aria-label="Memuat profil bisnis" onClick={e => e.stopPropagation()} style={{ ...modalBox, display: "grid", gap: 16 }}>
        <p role={failed ? "alert" : "status"} style={{ margin: 0, fontSize: 14 }}>{failed ? "Profil bisnis gagal dibuka. Cek koneksi lalu coba lagi." : "Memuat profil bisnis…"}</p>
        <button type="button" onClick={onClose} style={btnMuted}>Tutup</button>
      </div>
    </div>
  );
}

function Form({ business, onClose }: { business: Business; onClose: () => void }) {
  const space = useSpace();
  const [b, setB] = useState<Business>({ ...EMPTY_BUSINESS, ...business });
  const [accounts, setAccounts] = useState<BankAccount[]>(() => { const a = accountsOf(business); return a.length ? a.map(x => ({ ...NO_ACCOUNT, ...x })) : [{ ...NO_ACCOUNT }]; });
  const setAccount = (i: number, p: Partial<BankAccount>) => setAccounts(cur => cur.map((a, n) => (n === i ? { ...a, ...p } : a)));
  const brands = b.brands || [];
  const setBrand = (i: number, p: Partial<Brand>) => setB({ ...b, brands: brands.map((x, n) => (n === i ? { ...x, ...p } : x)) });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  // Jenis bisnis: what it was (a workspace from before reads as Foto & video,
  // a new one has none yet) and what is picked now. A new pick brings its
  // starter pack on save, added next to what is there (lib/businessKind.ts).
  const [was] = useState<KindId | undefined>(() => (isKind(business.kind) ? business.kind : isLegacy(business) ? "foto-video" : undefined));
  const [kind, setKind] = useState<KindId | undefined>(was);
  const brings = !!kind && kind !== was && canEditCatalog(space);
  const ph = KINDS[kind || "jasa-lain"].ph;

  async function pickLogo(file: File | undefined) {
    if (!file) return;
    setMsg("");
    try { setB({ ...b, logo: await logoImage(file) }); } catch (e) { setMsg((e as Error).message); }
  }

  async function save() {
    const url = (v: string) => (v.trim() && !/^https?:\/\//i.test(v.trim()) ? `https://${v.trim()}` : v.trim());
    const lines = brands.map(x => ({ name: x.name.trim(), sells: x.sells.trim(), markets: x.markets, link: url(x.link), area: x.area?.trim() || "", edge: x.edge?.trim() || "",
      samples: (x.samples || []).map(s => ({ title: s.title.trim(), link: url(s.link), markets: s.markets })).filter(s => s.title && s.link) }))
      .filter(x => x.name || x.sells || x.link);
    if (lines.some(x => !x.name)) { setMsg("Isi nama tiap lini bisnis dulu."); return; }
    setBusy(true);
    try {
      // The first account is the main one, kept in the old single fields too
      // so every older reader (PDF, WA text) prints it.
      const list = accounts.map(a => ({ bank: a.bank.trim(), accountNo: a.accountNo.trim(), accountName: a.accountName.trim(), ...(a.label?.trim() ? { label: a.label.trim() } : {}) }))
        .filter(a => a.bank || a.accountNo);
      const main = list[0] || { bank: "", accountNo: "", accountName: "" };
      const out: Business = { ...b, accounts: list, bank: main.bank, accountNo: main.accountNo, accountName: main.accountName, brands: lines, ...(kind ? { kind } : {}) };
      if (brings && kind) {
        const { spk } = await addStarter(space, kind, b.docs);
        if (spk) out.docs = { ...(out.docs || {}), spkTemplate: spk };
      }
      // Emptied defaults come out as undefined, which Firestore refuses.
      await setDoc(spaceDoc(space, "settings", "business"), JSON.parse(JSON.stringify(out)));
      onClose();
    } catch {
      setMsg("Gagal nyimpen. Cek koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  // Defaults copied into each new quote and its papers (PRD-011).
  const docs = b.docs || {};
  const setDocs = (p: Partial<DocDefaults>) => setB({ ...b, docs: { ...docs, ...p } });
  const dfield = (k: keyof DocDefaults, l: string, ph: string, col = "auto", numeric = false) => (
    <div style={{ gridColumn: col, minWidth: 0 }}>
      <label htmlFor={`biz-doc-${k}`} style={label}>{l}</label>
      <input id={`biz-doc-${k}`} inputMode={numeric ? "numeric" : undefined} value={docs[k] === undefined ? "" : String(docs[k])} placeholder={ph} style={inputStyle}
        onChange={e => setDocs({ [k]: numeric ? (e.target.value.trim() === "" ? undefined : Math.max(0, Math.min(numeric && (k === "dpPercent" || k === "taxPercent") ? 100 : 365, parseInt(e.target.value.replace(/\D/g, ""), 10) || 0))) : e.target.value })} />
    </div>
  );

  const field = (k: keyof Business, l: string, ph: string, col = "auto", type = "text") => (
    <div style={{ gridColumn: col, minWidth: 0 }}>
      <label htmlFor={`biz-${k}`} style={label}>{l}</label>
      <input id={`biz-${k}`} type={type} value={(b[k] as string) || ""} onChange={e => setB({ ...b, [k]: e.target.value })} style={inputStyle} placeholder={ph} />
    </div>
  );

  return (
    <div className="modal-overlay" onClick={() => { if (!busy) onClose(); }} style={{ zIndex: 160 }}>
      <div onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Profil bisnis" className="sp-sell" style={{ ...modalBox, maxWidth: 520 }}>
        <div style={{ fontSize: 16, fontWeight: 700, fontFamily: font, marginBottom: 6 }}>Profil bisnis</div>
        <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 20 }}>Kop, rekening, dan aturan yang dipakai tiap invoice & penawaran baru. Invoice lama bisa ikut diperbarui dari Edit invoice → Kop & rekening.</div>

        <div role="radiogroup" aria-label="Jenis bisnis" style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Jenis bisnis</div>
          <div style={{ fontSize: 12, color: "var(--app-muted)", marginBottom: 8 }}>Nentuin paket contoh, script DM awal, dan balas cepat yang kamu liat.</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {KIND_IDS.map(id => {
              const on = kind === id;
              return (
                <button key={id} type="button" role="radio" aria-checked={on} onClick={() => setKind(id)}
                  style={{ ...chip, minHeight: 52, padding: "6px 12px", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", textAlign: "left", gap: 2,
                    background: on ? "#005eb0" : "var(--app-card)", color: on ? "#fff" : "var(--app-text)", borderColor: on ? "#005eb0" : "var(--app-border)" }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{KINDS[id].label}</span>
                  <span style={{ fontSize: 12, color: on ? "#fff" : "var(--app-muted)" }}>{KINDS[id].note}</span>
                </button>
              );
            })}
          </div>
          {brings && <div role="status" style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 8 }}>Paket dan script contoh {KINDS[kind!].label} ditambahin waktu disimpan. Yang udah ada gak diubah.</div>}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <div style={{ width: 72, height: 72, borderRadius: 12, background: "#fff", border: "1px solid var(--app-border)", display: "grid", placeItems: "center", overflow: "hidden", flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {b.logo ? <img src={b.logo} alt="Logo" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} /> : <span style={{ fontSize: 12, color: "#57606a" }}>Logo</span>}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <label className="sp-tap" style={{ ...chip, minHeight: 36, display: "inline-flex", alignItems: "center", cursor: "pointer", fontWeight: 700, color: "var(--app-text)", position: "relative" }}>
              {b.logo ? "Ganti logo" : "+ Logo (PNG)"}
              <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={e => pickLogo(e.target.files?.[0])} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />
            </label>
            {b.logo && <button onClick={() => setB({ ...b, logo: "" })} style={{ ...chip, minHeight: 36, color: "var(--app-text)" }}>Hapus logo</button>}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {field("name", "Nama brand / bisnis", "mis. Studio Contoh", "1/-1")}
          {field("tagline", "Jasa apa", ph.tagline, "1/-1")}
          {field("phone", "WhatsApp", "0812…", "auto", "tel")}
          {field("email", "Email", "halo@contoh.id", "auto", "email")}
          {field("address", "Alamat di kop", "mis. Jl. Contoh No. 1, Jakarta Selatan", "1/-1")}

          <div style={{ gridColumn: "1/-1", marginTop: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Lini bisnis</div>
            <div style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 2 }}>Bisnis di bawah nama ini: jualan apa, ke siapa, link-nya. Dipakai buat milih script dan link yang pas per lead. Ga dicetak.</div>
          </div>
          {brands.length > 0 && <div role="list" aria-label="Lini bisnis" style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: 10 }}>
            {brands.map((x, i) => (
              <div key={i} role="listitem" style={{ display: "grid", gap: 8, padding: 12, borderRadius: 12, background: "var(--app-inner)" }}>
                <div>
                  <label htmlFor={`biz-line-name-${i}`} style={label}>Nama lini {i + 1}</label>
                  <input id={`biz-line-name-${i}`} value={x.name} onChange={e => setBrand(i, { name: e.target.value })} style={inputStyle} placeholder="mis. Studio Contoh Food" />
                </div>
                <div>
                  <label htmlFor={`biz-line-sells-${i}`} style={label}>Jualan jasa apa</label>
                  <input id={`biz-line-sells-${i}`} value={x.sells} onChange={e => setBrand(i, { sells: e.target.value })} style={inputStyle} placeholder="mis. foto menu & produk" />
                </div>
                <div>
                  <label htmlFor={`biz-line-link-${i}`} style={label}>Link situs</label>
                  <input id={`biz-line-link-${i}`} type="url" inputMode="url" autoCapitalize="none" value={x.link} onChange={e => setBrand(i, { link: e.target.value })} style={inputStyle} placeholder="https://contoh.id" />
                </div>
                <div role="group" aria-label={`Pasar lini ${i + 1}`}>
                  <div style={label}>Pasarnya siapa</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {ANGLES.map(a => {
                      const on = x.markets.includes(a.id);
                      return <button key={a.id} type="button" aria-pressed={on} onClick={() => setBrand(i, { markets: on ? x.markets.filter(m => m !== a.id) : [...x.markets, a.id] })}
                        style={{ ...chip, minHeight: 44, background: on ? "#005eb0" : "var(--app-card)", color: on ? "#fff" : "var(--app-text)", borderColor: on ? "#005eb0" : "var(--app-border)" }}>{a.label}</button>;
                    })}
                  </div>
                </div>
                <div>
                  <label htmlFor={`biz-line-area-${i}`} style={label}>Area kerja</label>
                  <input id={`biz-line-area-${i}`} value={x.area || ""} onChange={e => setBrand(i, { area: e.target.value })} style={inputStyle} placeholder="mis. Bintaro & Jakarta Selatan" />
                </div>
                <div>
                  <label htmlFor={`biz-line-edge-${i}`} style={label}>Kenapa milih kamu</label>
                  <input id={`biz-line-edge-${i}`} value={x.edge || ""} onChange={e => setBrand(i, { edge: e.target.value })} style={inputStyle} placeholder="mis. standby sepanjang sesi, edit manual" />
                </div>
                {(x.samples || []).map((s, k) => {
                  const setSample = (p: Partial<BrandSample>) => setBrand(i, { samples: x.samples!.map((y, n) => (n === k ? { ...y, ...p } : y)) });
                  return (
                    <div key={k} role="group" aria-label={`Contoh kerjaan ${k + 1}, lini ${i + 1}`} style={{ display: "grid", gap: 8, paddingTop: 10, borderTop: "1px solid var(--app-border)" }}>
                      <div>
                        <label htmlFor={`biz-line-${i}-sample-${k}`} style={label}>Contoh kerjaan {k + 1}</label>
                        <input id={`biz-line-${i}-sample-${k}`} value={s.title} onChange={e => setSample({ title: e.target.value })} style={inputStyle} placeholder="mis. acara yoga Studio Contoh" />
                      </div>
                      <div>
                        <label htmlFor={`biz-line-${i}-sample-link-${k}`} style={label}>Link contohnya</label>
                        <input id={`biz-line-${i}-sample-link-${k}`} type="url" inputMode="url" autoCapitalize="none" value={s.link} onChange={e => setSample({ link: e.target.value })} style={inputStyle} placeholder="https://contoh.id/kerjaan" />
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {ANGLES.filter(a => x.markets.includes(a.id)).map(a => {
                          const on = s.markets.includes(a.id);
                          return <button key={a.id} type="button" aria-pressed={on} onClick={() => setSample({ markets: on ? s.markets.filter(m => m !== a.id) : [...s.markets, a.id] })}
                            style={{ ...chip, minHeight: 44, background: on ? "#005eb0" : "var(--app-card)", color: on ? "#fff" : "var(--app-text)", borderColor: on ? "#005eb0" : "var(--app-border)" }}>{a.label}</button>;
                        })}
                        <button type="button" onClick={() => setBrand(i, { samples: x.samples!.filter((_, n) => n !== k) })} aria-label={`Hapus contoh ${k + 1}, lini ${i + 1}`} style={{ ...chip, minHeight: 44, color: "var(--app-text)" }}>Hapus contoh</button>
                      </div>
                    </div>
                  );
                })}
                <button type="button" onClick={() => setBrand(i, { samples: [...(x.samples || []), { title: "", link: "", markets: x.markets.slice(0, 1) }] })} style={{ ...chip, justifySelf: "start", minHeight: 44, fontWeight: 700, color: "var(--brand-text)" }}>+ Contoh kerjaan</button>
                <button type="button" onClick={() => setB({ ...b, brands: brands.filter((_, n) => n !== i) })} aria-label={`Hapus lini ${i + 1}`} style={{ ...chip, justifySelf: "start", minHeight: 44, color: "var(--app-text)" }}>Hapus</button>
              </div>
            ))}
          </div>}
          <button type="button" onClick={() => setB({ ...b, brands: [...brands, { name: "", sells: "", markets: [], link: "" }] })} style={{ ...chip, gridColumn: "1/-1", justifySelf: "start", minHeight: 44, fontWeight: 700, color: "var(--brand-text)" }}>+ Tambah lini bisnis</button>

          <div style={{ gridColumn: "1/-1", marginTop: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Rekening</div>
            <div style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 2 }}>Yang paling atas jadi rekening utama di invoice baru. Tiap invoice bisa pilih rekening lain.</div>
          </div>
          <div role="list" aria-label="Rekening" style={{ gridColumn: "1/-1", height: 300, overflowY: "auto", overscrollBehavior: "contain", display: "flex", flexDirection: "column", gap: 10, padding: 2 }}>
            {accounts.map((a, i) => {
              const sfx = i ? `-${i}` : "";
              return (
                <div key={i} role="listitem" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "8px 12px 12px", borderRadius: 12, background: "var(--app-inner)", flexShrink: 0 }}>
                  <div style={{ gridColumn: "1/-1", display: "flex", alignItems: "center", gap: 8, minHeight: 32 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "var(--app-muted)" }}>{i === 0 ? "Utama" : `Rekening ${i + 1}`}</span>
                    {i > 0 && <button type="button" onClick={() => setAccounts(cur => [cur[i], ...cur.filter((_, n) => n !== i)])} style={{ ...chip, marginLeft: "auto", minHeight: 32, color: "var(--brand-text)", fontWeight: 700 }}>Jadikan utama</button>}
                    {accounts.length > 1 && <button type="button" onClick={() => setAccounts(cur => cur.filter((_, n) => n !== i))} aria-label={`Hapus rekening ${i + 1}`} style={{ ...chip, marginLeft: i ? 0 : "auto", minHeight: 32, color: "var(--app-text)" }}>Hapus</button>}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <label htmlFor={`biz-bank${sfx}`} style={label}>Bank</label>
                    <input id={`biz-bank${sfx}`} value={a.bank} onChange={e => setAccount(i, { bank: e.target.value })} style={inputStyle} placeholder="BCA" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <label htmlFor={`biz-accountNo${sfx}`} style={label}>No. rekening</label>
                    <input id={`biz-accountNo${sfx}`} inputMode="numeric" value={a.accountNo} onChange={e => setAccount(i, { accountNo: e.target.value })} style={inputStyle} placeholder="123…" />
                  </div>
                  <div style={{ gridColumn: "1/-1", minWidth: 0 }}>
                    <label htmlFor={`biz-accountName${sfx}`} style={label}>Atas nama</label>
                    <input id={`biz-accountName${sfx}`} value={a.accountName} onChange={e => setAccount(i, { accountName: e.target.value })} style={inputStyle} placeholder="Nama di rekening" />
                  </div>
                  <div style={{ gridColumn: "1/-1", minWidth: 0 }}>
                    <label htmlFor={`biz-accountLabel${sfx}`} style={label}>Nama pengingat (ga dicetak)</label>
                    <input id={`biz-accountLabel${sfx}`} value={a.label || ""} onChange={e => setAccount(i, { label: e.target.value })} style={inputStyle} placeholder="mis. Rekening bisnis" />
                  </div>
                </div>
              );
            })}
          </div>
          <button type="button" onClick={() => setAccounts(cur => [...cur, { ...NO_ACCOUNT }])} style={{ ...chip, gridColumn: "1/-1", justifySelf: "start", minHeight: 44, fontWeight: 700, color: "var(--brand-text)" }}>+ Tambah rekening</button>
          <div style={{ gridColumn: "1/-1" }}>
            <label htmlFor="biz-footer" style={label}>Syarat & ketentuan</label>
            <textarea id="biz-footer" value={b.footer} onChange={e => setB({ ...b, footer: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 96 }}
              placeholder={"DP 50% mengunci jadwal dan tidak dapat dikembalikan.\nFile dikirim maks. 7 hari setelah acara.\n1x revisi minor."} />
          </div>

          <div style={{ gridColumn: "1/-1", marginTop: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Aturan invoice & penawaran</div>
            <div style={{ fontSize: 12, color: "var(--app-muted)", marginTop: 2 }}>Disalin ke tiap penawaran dan invoice baru (dan SPK-nya). Ubah di sini ga mengubah dokumen yang udah dikirim.</div>
          </div>
          {dfield("validDays", "Penawaran berlaku (hari)", "14", "auto", true)}
          {dfield("dpPercent", "DP (%)", "50 · kosongin kalau bayar penuh", "auto", true)}
          {dfield("dpWhen", "DP dibayar kapan", "mis. saat booking")}
          {dfield("finalWhen", "Pelunasan kapan", "mis. H-1 acara")}
          {dfield("taxPercent", "Pajak (%)", "kosongin kalau ga ada, mis. 11", "auto", true)}
          {dfield("dueDays", "Jatuh tempo invoice (hari)", "7", "auto", true)}
          <div style={{ gridColumn: "1/-1" }}>
            <label htmlFor="biz-doc-invoiceNote" style={label}>Catatan bawaan di invoice</label>
            <textarea id="biz-doc-invoiceNote" value={docs.invoiceNote || ""} onChange={e => setDocs({ invoiceNote: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 72 }}
              placeholder="mis. Mohon kirim bukti transfer ke WhatsApp setelah membayar." />
          </div>
          <label style={{ gridColumn: "1/-1", display: "flex", alignItems: "center", gap: 12, minHeight: 44, cursor: "pointer" }}>
            <input id="biz-doc-spkAuto" type="checkbox" checked={!!docs.spkAuto} onChange={e => setDocs({ spkAuto: e.target.checked || undefined })}
              style={{ width: 22, height: 22, accentColor: "#005eb0", flexShrink: 0 }} />
            <span style={{ fontSize: 14 }}>Sertakan SPK otomatis saat kirim penawaran</span>
          </label>
          {dfield("revisions", "Revisi", "mis. 1x revisi minor, maks. 7 hari setelah file dikirim", "1/-1")}
          <div style={{ gridColumn: "1/-1" }}>
            <label htmlFor="biz-doc-cancellation" style={label}>Pembatalan & jadwal ulang</label>
            <textarea id="biz-doc-cancellation" value={docs.cancellation || ""} onChange={e => setDocs({ cancellation: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 72 }}
              placeholder="mis. Jadwal ulang maks. 1x tanpa biaya bila dikabari H-7. Pembatalan: DP mengikuti kesepakatan." />
          </div>
          <details style={{ gridColumn: "1/-1" }}>
            <summary style={{ cursor: "pointer", minHeight: 44, display: "flex", alignItems: "center", fontWeight: 700 }}>Template SPK & NDA</summary>
            <p style={{ fontSize: 12, color: "var(--app-muted)", margin: "0 0 10px" }}>
              Kata dalam kurung kurawal diisi otomatis: {"{bisnis} {klien} {project} {nomor} {tanggal_acara} {lokasi} {total} {pembayaran} {revisi} {pembatalan}"}.
              Template bukan nasihat hukum; sesuaikan dengan kesepakatan kamu.
            </p>
            <label htmlFor="biz-doc-spkTitle" style={label}>Judul SPK</label>
            <input id="biz-doc-spkTitle" value={docs.spkTitle ?? ""} placeholder={DEFAULT_SPK_TITLE} onChange={e => setDocs({ spkTitle: e.target.value })} style={{ ...inputStyle, marginBottom: 10 }} />
            <label htmlFor="biz-doc-spkTemplate" style={label}>Isi SPK</label>
            <textarea id="biz-doc-spkTemplate" value={docs.spkTemplate ?? ((brings && KINDS[kind!].spk) || DEFAULT_SPK)} onChange={e => setDocs({ spkTemplate: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 200, lineHeight: 1.5, marginBottom: 10 }} />
            <label htmlFor="biz-doc-ndaTemplate" style={label}>Isi NDA</label>
            <textarea id="biz-doc-ndaTemplate" value={docs.ndaTemplate ?? DEFAULT_NDA} onChange={e => setDocs({ ndaTemplate: e.target.value })} style={{ ...inputStyle, resize: "vertical", height: 160, lineHeight: 1.5 }} />
          </details>
        </div>
        <div role="status" style={{ fontSize: 12, color: "color-mix(in srgb, #ff4444 55%, var(--app-text))", marginTop: msg ? 10 : 0 }}>{msg}</div>
        <div className="sp-form-foot">
          <button onClick={onClose} disabled={busy} style={btnMuted}>Batal</button>
          <button onClick={save} disabled={busy} style={{ ...btnPrimary, opacity: busy ? 0.6 : 1 }}>{busy ? "Menyimpan…" : "Simpan profil bisnis"}</button>
        </div>
      </div>
    </div>
  );
}
