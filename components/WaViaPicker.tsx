"use client";

import { WA_IPHONE_NOTE, WA_LABEL, setWaVia, useWaVia, waChoices, waDevice } from "@/lib/waVia";
import { btnPrimary, font } from "@/components/ui";

// Kirim WhatsApp lewat: pick which WhatsApp the send buttons open on this device.
export default function WaViaPicker({ onClose }: { onClose: () => void }) {
  const via = useWaVia();
  const device = waDevice();
  const choices = waChoices(device);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="wavia-h" onClick={e => e.stopPropagation()}
        style={{ background: "var(--app-card)", border: "1px solid var(--app-border)", borderRadius: 16, padding: 20, width: "100%", maxWidth: 440 }}>
        <div id="wavia-h" style={{ fontSize: 17, fontWeight: 700, fontFamily: font, marginBottom: 4 }}>Kirim WhatsApp lewat</div>
        <div style={{ fontSize: 13, color: "var(--app-muted)", marginBottom: 16 }}>Berlaku di perangkat ini aja. Tiap HP atau laptop bisa beda.</div>
        <div role="radiogroup" aria-label="Kirim WhatsApp lewat" style={{ display: "grid", gap: 8 }}>
          {choices.map(c => (
            <button key={c.via} type="button" role="radio" aria-checked={via === c.via} onClick={() => setWaVia(c.via)}
              style={{ display: "block", width: "100%", textAlign: "start", padding: "12px 14px", minHeight: 52, borderRadius: 12, cursor: "pointer", fontFamily: "inherit", color: "var(--app-text)",
                background: via === c.via ? "color-mix(in srgb, #087347 10%, var(--app-card))" : "var(--app-card)", border: `${via === c.via ? 2 : 1}px solid ${via === c.via ? "#087347" : "var(--app-border)"}` }}>
              <span style={{ display: "block", fontSize: 15, fontWeight: 600 }}>{WA_LABEL[c.via]}</span>
              <span style={{ display: "block", fontSize: 13, color: "var(--app-muted)", marginTop: 2, lineHeight: 1.4 }}>{c.hint}</span>
            </button>
          ))}
        </div>
        {device === "iphone" && <p style={{ fontSize: 13, color: "var(--app-sub)", lineHeight: 1.5, margin: "12px 0 0" }}>{WA_IPHONE_NOTE}</p>}
        <div className="sp-form-foot">
          <button type="button" onClick={onClose} style={{ ...btnPrimary, flex: 1 }}>Selesai</button>
        </div>
      </div>
    </div>
  );
}
