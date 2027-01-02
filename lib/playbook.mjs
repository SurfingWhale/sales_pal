// Jurus jualan for a photo & video workspace: what to open with for this type
// of business, and what to answer when they push back. From what the lead
// already says (category, name, the Maps check), with plain words and no model,
// so the reason can be shown and every text stays editable.
//
// Low-star reviews are never quoted or hinted at: reading them by keyword gets
// them wrong, and opening with someone's complaint loses the chat.
// Pure; no Firestore.

const norm = s => ` ${String(s || "").toLowerCase().replace(/[^a-z0-9&]+/g, " ").trim()} `;
const has = (text, word) => norm(text).includes(norm(word));

/** First match wins, so the narrow ones come first ("pilates studio" before "studio"). */
export const ANGLES = [
  { id: "kelas", label: "Olahraga & kelas", focus: "foto kelas", help: "foto suasana kelas, instruktur, sampai event", use: "Instagram, jadwal kelas, atau promo member baru",
    words: ["yoga", "pilates", "zumba", "gym", "fitness", "crossfit", "muay thai", "boxing", "padel", "tenis", "futsal", "badminton", "dance", "sanggar", "olahraga", "kebugaran", "sport", "sports"] },
  { id: "menu", label: "Makanan & minuman", focus: "foto menu", help: "foto makanan, minuman, sampai suasana tempatnya", use: "menu, Instagram, atau Google Maps",
    words: ["f&b", "kopi", "coffee", "cafe", "kafe", "kedai", "resto", "restoran", "restaurant", "rumah makan", "warung", "makan", "makanan", "minuman", "kuliner", "bakery", "pastry", "toko roti", "toko kue", "kue", "cake", "brownies", "dessert", "catering", "katering", "bistro", "eatery", "food"] },
  { id: "acara", label: "Acara", focus: "dokumentasi acara", help: "foto acara dari persiapan sampai selesai", use: "portofolio dan promosi acara berikutnya",
    words: ["event", "organizer", "wedding", "pernikahan", "dekorasi", "venue", "ballroom"] },
  { id: "tempat", label: "Klinik & kecantikan", focus: "foto tempat", help: "foto tempat, tim, sampai produk perawatannya", use: "Instagram, website, atau Google Maps",
    words: ["klinik", "salon", "spa", "barbershop", "kecantikan", "beauty", "skincare", "health", "dokter", "gigi", "nail"] },
  { id: "ruangan", label: "Properti & penginapan", focus: "foto ruangan", help: "foto ruangan dan bangunannya", use: "listing, website, atau brosur",
    words: ["property", "properti", "villa", "hotel", "guest house", "penginapan", "apartemen", "kost", "perumahan", "interior", "arsitek"] },
  { id: "kegiatan", label: "Pendidikan", focus: "dokumentasi kegiatan", help: "foto kegiatan, wisuda, sampai profil sekolah", use: "brosur, website, atau media sosial",
    words: ["education", "sekolah", "kursus", "bimbel", "kampus", "universitas", "akademi", "tk", "paud"] },
  { id: "produk", label: "Toko & produk", focus: "foto produk", help: "foto katalog sampai foto produk yang dipakai", use: "toko online dan media sosial",
    words: ["retail", "toko", "butik", "fashion", "baju", "sepatu", "furniture", "produk", "brand", "store", "florist"] },
];

/** The angle for a lead: its category first, then its name. None when nothing says. */
export function angleOf({ category = "", name = "" } = {}) {
  for (const text of [category, name]) {
    for (const a of ANGLES) {
      const word = a.words.find(w => has(text, w));
      if (word) return { ...a, why: `${text === category ? "kategorinya" : "namanya"} nyebut "${word}"` };
    }
  }
  return null;
}

/** Few or no photos on Maps, from the check made when the lead was saved. */
export const fewPhotos = pain => /Belum ada foto di Maps|Foto di Maps sedikit/i.test(pain || "");

/** The site to invite them to: the first link in your own scripts, none made up. */
export function portfolioIn(bodies) {
  for (const b of bodies) {
    const m = /https?:\/\/[^\s)]+/.exec(b || "");
    if (m) return m[0].replace(/[.,!?]+$/, "");
  }
  return "";
}

/** Opening and follow-up for this lead, ready to check and send. */
export function openers(lead, { business = "", portfolio = "" } = {}) {
  const a = angleOf(lead);
  if (!a) return [];
  const gap = fewPhotos(lead.pain);
  const see = portfolio ? `Contoh hasilnya bisa dilihat di sini yaa: ${portfolio}` : "Kalau mau, aku bisa kirim contoh hasilnya dulu.";
  const why = [`${a.label}: ${a.why}`, ...(gap ? ["foto di Maps masih sedikit"] : [])];
  return [
    { id: `jurus_${a.id}_intro`, stage: "intro", title: `Jurus ${a.focus}`, why,
      body: `Halo kak, aku${business ? ` dari ${business}` : ""}, jasa foto.${gap ? ` Tadi aku lihat ${lead.name} di Google Maps, dan fotonya masih sedikit.` : ""} Aku mau nanya, ${a.focus} di ${gap ? "sana" : lead.name} selama ini difoto sendiri atau udah ada yang bantu?\n\nKami bisa bantu ${a.help}, jadi bisa langsung dipakai buat ${a.use}. ${see}\n\nKalau belum butuh juga gapapa kak 🙏` },
    { id: `jurus_${a.id}_followup`, stage: "followup", title: `Follow-up ${a.focus}`, why,
      body: `Halo kak, nyambung chat aku kemarin soal ${a.focus}. Kalau mau coba, bisa mulai dari yang paling sering dipakai dulu, gak harus langsung banyak.\n\nKira-kira ada rencana foto dalam waktu dekat gak kak? Kalau belum, gapapa, aku gak akan chat terus kok.` },
  ];
}

/** What they answered, and the reply. `objection` is the id kept on the lead (lib/salespal-data). */
export const ANSWERS = [
  { id: "tertarik", label: "Tertarik", text: f => `Siap kak, makasih yaa! Biar aku siapin yang pas, ${f}-nya mau dipakai buat apa, kira-kira berapa foto, dan butuhnya kapan?` },
  { id: "harga", label: "Nanya harga", text: (f, from) => `${from ? `Mulai dari ${from} kak, ngikut jumlah foto sama konsepnya.` : "Harganya ngikut jumlah foto sama konsepnya kak."} Buat ${f}, kira-kira butuh berapa foto dan kapan? Nanti aku kirim dua pilihan, jadi kakak tinggal bandingin.` },
  { id: "price", objection: "price", label: "Kemahalan", text: (f, from) => `Paham kak. Gak harus langsung banyak kok, kita bisa mulai dari ${f} yang paling sering dipakai dulu${from ? `, paket paling kecilnya ${from}` : ""}. Budget yang nyaman di kisaran berapa kak? Nanti aku susun yang masuk.` },
  { id: "already_own", objection: "already_own", label: "Udah punya fotografer", text: f => `Wah bagus kak, berarti udah ada yang pegang. Aku gak mau gantiin kok. Kalau suatu saat jadwalnya penuh atau butuh tambahan buat ${f}, aku boleh jadi cadangannya?` },
  { id: "timing", objection: "timing", label: "Nanti dulu", text: () => "Siap kak, gapapa. Enaknya aku kabarin lagi kapan? Nanti aku chat sekali aja di waktu itu, biar gak ganggu." },
  { id: "not_confident", objection: "not_confident", label: "Masih mikir", text: () => "Wajar kak, santai aja. Biar gampang mutusinnya, yang masih bikin ragu bagian mana kak: hasilnya, harganya, atau waktunya?" },
  { id: "busy", objection: "busy", label: "Lagi sibuk", text: f => `Siap kak, gak usah dibales sekarang. Kalau udah longgar, bales "mau" aja, nanti aku kirim contoh ${f} yang cocok buat kakak.` },
  { id: "tolak", label: "Gak minat", text: () => "Siap kak, makasih udah bales yaa. Aku gak akan chat soal ini lagi. Semoga usahanya lancar terus kak 🙏" },
];

/** `from`: your lowest package price as written ("Rp 500.000"), or "" to name none. */
export const answerText = (id, lead, from = "") => ANSWERS.find(x => x.id === id)?.text(angleOf(lead)?.focus || "foto", from) || "";

/** The lowest price of a whole job; a price per photo or hour isn't a starting price. */
export function lowestPrice(services) {
  const prices = services.filter(s => s.price > 0 && /project|sesi|paket|acara/i.test(s.unit || "")).map(s => s.price);
  return prices.length ? Math.min(...prices) : 0;
}
