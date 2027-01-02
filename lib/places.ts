// Finding businesses to pitch (PRD-012): what a Google Maps search returns,
// the weak spots its reviews show, an opening message built from them, and
// the Excel template for lists gathered elsewhere. Shared by the server route
// (app/api/places) and the finder sheet, so it has no browser or server API.

export interface PlaceReview { rating: number; text: string; when?: string }

export interface Place {
  id: string;
  name: string;
  category: string;
  address: string;
  phone: string;
  website: string;
  rating: number | null;
  reviewCount: number;
  mapsUrl: string;
  email?: string;            // found on its website, not verified
  lat?: number; lng?: number; // where it is, for the street map
  photoCount?: number;        // photos Google returns for it, at most 10; absent when not asked
  reviews: PlaceReview[];    // what Google returns (up to 5)
}

export interface Weakness { label: string; detail?: string }

// Complaint themes in low-star reviews (≤ 3★). Generic on purpose: SalesPal
// is used by more than photographers; the seller decides what fits their offer.
const THEMES: { label: string; words: RegExp }[] = [
  { label: "pelayanan", words: /pelayan|layanan|ramah|jutek|judes|staff|staf|kasir|service|rude/i },
  { label: "lama nunggu", words: /lama|lambat|antri|antre|nunggu|menunggu|slow|wait/i },
  { label: "harga", words: /mahal|harga|kemahalan|pricey|expensive|overpriced/i },
  { label: "kebersihan", words: /kotor|jorok|bau|kebersihan|dirty|smell/i },
  { label: "kualitas", words: /rasa|hambar|keasinan|kualitas|basi|quality|taste|bland/i },
  { label: "foto/tampilan beda", words: /foto|gambar|picture|photo/i },
  // A wrong order isn't a photo problem (2 Jan: "ga sesuai pesanan" was read as one).
  { label: "pesanan ga sesuai", words: /(tidak|ga|gak|nggak|ngga) sesuai|salah pesan|beda dengan/i },
  { label: "info/kontak", words: /tutup|jam buka|ga bisa dihubungi|tidak bisa dihubungi|nomor|alamat salah|closed/i },
];

export function weaknesses(p: Pick<Place, "website" | "rating" | "reviewCount" | "reviews" | "photoCount">): Weakness[] {
  const out: Weakness[] = [];
  if (!p.website) out.push({ label: "Belum punya website" });
  // Google hands back at most 10 photos, so under 5 is a real gap, not a cut-off.
  if (typeof p.photoCount === "number") {
    if (p.photoCount === 0) out.push({ label: "Belum ada foto di Maps" });
    else if (p.photoCount < 5) out.push({ label: `Foto di Maps sedikit (${p.photoCount})` });
  }
  if (p.rating !== null && p.rating < 4.3 && p.reviewCount > 0) out.push({ label: `Rating ${p.rating.toLocaleString("id-ID")} dari ${p.reviewCount} ulasan` });
  if (p.reviewCount < 20) out.push({ label: p.reviewCount ? `Ulasan masih sedikit (${p.reviewCount})` : "Belum ada ulasan" });
  const low = p.reviews.filter(r => r.rating <= 3 && r.text.trim());
  for (const t of THEMES) {
    const hits = low.filter(r => t.words.test(r.text));
    if (hits.length) out.push({ label: `Keluhan soal ${t.label}`, detail: snippet(hits[0].text) });
  }
  return out;
}

// How much a place looks like it needs help, 0–100, from its weak spots. A
// ranking aid, not a verdict: the seller still reads the reviews. When the
// seller's own offer is visual (Jasa apa in Kop & logo says foto, video,
// konten…), photo gaps weigh more, since that's what they can fix.
export const isVisualOffer = (tagline?: string) => /foto|photo|video|visual|konten|content|desain|design/i.test(tagline || "");

const isPhoto = (w: Weakness) => /foto/i.test(w.label);

function weight(w: Weakness, visual: boolean): number {
  const photoBoost = visual ? 1.5 : 1;
  if (w.label === "Belum ada foto di Maps") return 30 * photoBoost;
  if (w.label.startsWith("Foto di Maps sedikit")) return 20 * photoBoost;
  if (w.label === "Keluhan soal foto/tampilan beda") return 20 * photoBoost;
  if (w.label === "Belum punya website") return 20;
  if (w.label.startsWith("Rating")) return 15;
  if (w.label.startsWith("Ulasan masih sedikit") || w.label === "Belum ada ulasan") return 15;
  return 10;   // any other complaint theme
}

export function needScore(w: Weakness[], visual = false): number {
  return Math.min(100, Math.round(w.reduce((n, x) => n + weight(x, visual), 0)));
}

// Strongest first, so the opening message names the gap that matters most.
export function rankWeak(w: Weakness[], visual = false): Weakness[] {
  return w.map((x, i) => ({ x, i, n: weight(x, visual) + (visual && isPhoto(x) ? 0.5 : 0) }))
    .sort((a, b) => b.n - a.n || a.i - b.i).map(r => r.x);
}

// A Maps place's lead id: one lead per place, so saving it again never makes a
// second lead, and Cari di Maps can tell it's already there.
export const placeLeadId = (placeId: string) => `gm_${placeId.replace(/[^A-Za-z0-9_-]/g, "")}`;

export const snippet = (s: string, n = 160) => { const t = s.replace(/\s+/g, " ").trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };

// Which opening message went out, for Insights: the template's first words,
// placeholders kept, so every send of one version shares one name.
export function openerLabel(template: string): string {
  const words = template.replace(/\s+/g, " ").trim().split(" ");
  return `Pembuka Maps · ${words.slice(0, 8).join(" ")}${words.length > 8 ? "…" : ""}`;
}

export const DEFAULT_OPENER = "Halo {nama}! Aku dari {bisnis}. Tadi lihat {nama} di Google Maps, {kelemahan}. Aku biasa bantu bisnis kayak gini lewat {jasa}. Boleh aku kirim contoh hasilnya?";

// {nama} {kelemahan} {rating} {bisnis} {jasa}; an empty weakness drops its clause.
export function opener(template: string, p: Place, w: Weakness[], me: { name?: string; tagline?: string }): string {
  const first = w[0];
  const weak = first ? phrase(first) : "";
  const map: Record<string, string> = {
    nama: p.name, kelemahan: weak, rating: p.rating === null ? "" : p.rating.toLocaleString("id-ID"),
    bisnis: me.name || "kami", jasa: (me.tagline || "jasa kami").toLowerCase(),
  };
  return template
    .replace(/,?\s*\{kelemahan\}/g, weak ? `, ${weak}` : "")
    .replace(/\{(\w+)\}/g, (m, k: string) => (k in map ? map[k] : m))
    .replace(/\s+([,.!?])/g, "$1").replace(/,\s*,/g, ",").trim();
}

function phrase(w: Weakness): string {
  if (w.label === "Belum punya website") return "kayaknya belum ada website-nya";
  if (w.label === "Belum ada foto di Maps") return "belum ada fotonya di Maps";
  if (w.label.startsWith("Foto di Maps sedikit")) return "fotonya di Maps masih sedikit";
  if (w.label.startsWith("Rating")) return `ratingnya ${w.label.replace(/^Rating /, "").replace(/ dari .*/, "")}`;
  if (w.label.startsWith("Ulasan masih sedikit") || w.label === "Belum ada ulasan") return "ulasannya masih sedikit";
  if (w.label.startsWith("Keluhan soal")) return `ada yang ngeluh soal ${w.label.replace("Keluhan soal ", "")}`;
  return w.label.toLowerCase();
}

// ---- Excel template ------------------------------------------------------
// One row per business. Column names match the importer's auto-mapping
// (components/SalesTracker.tsx IMPORT_FIELDS), so a filled template maps itself.

export const TEMPLATE_COLUMNS = [
  "Nama Bisnis", "Kategori", "Alamat", "No. HP", "Email", "Website",
  "Rating", "Jumlah Ulasan", "Link Google Maps", "Titik Lemah", "Kontak", "Catatan", "Status", "Value (Rp)",
] as const;

export const TEMPLATE_EXAMPLE: Record<(typeof TEMPLATE_COLUMNS)[number], string | number> = {
  "Nama Bisnis": "Kopi Contoh", "Kategori": "Coffee shop", "Alamat": "Jl. Contoh No. 1, Jakarta",
  "No. HP": "0812-0000-0000", "Email": "halo@kopicontoh.id", "Website": "",
  "Rating": 4.1, "Jumlah Ulasan": 86, "Link Google Maps": "https://maps.google.com/?cid=0",
  "Titik Lemah": "Belum punya website; foto menu kurang jelas", "Kontak": "", "Catatan": "Contoh baris, hapus sebelum import", "Status": "Cold", "Value (Rp)": 0,
};

export const TEMPLATE_GUIDE = [
  ["Kolom", "Wajib?", "Isi"],
  ["Nama Bisnis", "Ya", "Nama tempat/usaha seperti di Google Maps"],
  ["Kategori", "", "mis. Coffee shop, Klinik gigi, Butik"],
  ["Alamat", "", "Alamat lengkap atau kota"],
  ["No. HP", "", "Nomor WA/telepon; format bebas (0812…, +62…)"],
  ["Email", "", "Email bisnis yang terlihat publik"],
  ["Website", "", "Kosongkan kalau belum punya (jadi titik lemah)"],
  ["Rating", "", "Angka 1–5, mis. 4,3"],
  ["Jumlah Ulasan", "", "Angka"],
  ["Link Google Maps", "", "Link tempatnya"],
  ["Titik Lemah", "", "Pisahkan dengan ; — mis. Belum punya website; foto menu kurang"],
  ["Kontak", "", "Nama orang yang bisa dihubungi"],
  ["Catatan", "", "Bebas"],
  ["Status", "", "Cold / Warm / Hot / Closed (kosong = Cold)"],
  ["Value (Rp)", "", "Perkiraan nilai deal, angka"],
];
