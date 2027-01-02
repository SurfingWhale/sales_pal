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

/** `need`: when they usually feel it (docs/CARA-JUALAN.md, the needs map).
 *  First match wins, so the narrow ones come first ("pilates studio" before "studio"). */
export const ANGLES = [
  { id: "kelas", label: "Yoga & kelas", focus: "foto kelas", need: "pas buka kelas baru, atau buat ngisi Instagram",
    words: ["yoga", "pilates", "zumba", "aerial", "wellness", "meditasi", "dance", "sanggar", "senam"] },
  { id: "lapangan", label: "Olahraga & lapangan", focus: "foto olahraga", need: "pas ada turnamen, atau buat ngisi Instagram",
    words: ["padel", "tenis", "tennis", "futsal", "badminton", "basket", "mini soccer", "lari", "running", "gym", "fitness", "crossfit", "muay thai", "boxing", "olahraga", "kebugaran", "sport", "sports"] },
  { id: "menu", label: "Makanan & minuman", focus: "foto menu", need: "pas ada menu baru, atau pas ngisi GoFood sama Instagram",
    words: ["f&b", "kopi", "coffee", "cafe", "kafe", "kedai", "resto", "restoran", "restaurant", "rumah makan", "warung", "makan", "makanan", "minuman", "kuliner", "bakery", "pastry", "toko roti", "toko kue", "kue", "cake", "brownies", "dessert", "catering", "katering", "bistro", "eatery", "food"] },
  { id: "acara", label: "Acara", focus: "dokumentasi acara", need: "pas ada acara besar, atau pas calon klien minta contoh",
    words: ["event", "organizer", "wedding", "pernikahan", "dekorasi", "venue", "ballroom"] },
  { id: "tempat", label: "Klinik & kecantikan", focus: "foto tempat", need: "pas ada layanan baru, atau pas ngerapiin Maps sama Instagram",
    words: ["klinik", "salon", "spa", "barbershop", "kecantikan", "beauty", "skincare", "health", "dokter", "gigi", "nail"] },
  { id: "ruangan", label: "Properti & penginapan", focus: "foto ruangan", need: "pas mau pasang iklan, atau habis ganti interior",
    words: ["property", "properti", "villa", "hotel", "guest house", "penginapan", "apartemen", "kost", "perumahan", "interior", "arsitek"] },
  { id: "kegiatan", label: "Pendidikan", focus: "dokumentasi kegiatan", need: "pas musim pendaftaran, atau pas ada acara",
    words: ["education", "sekolah", "kursus", "bimbel", "kampus", "universitas", "akademi", "tk", "paud"] },
  { id: "produk", label: "Toko & produk", focus: "foto produk", need: "pas ada produk baru, atau pas ngisi marketplace",
    words: ["retail", "toko", "butik", "fashion", "baju", "sepatu", "furniture", "produk", "brand", "store", "florist"] },
];

// The app's own broad types say little ("Health" is a yoga studio as often as a
// clinic), so a clearer word in the category or the name goes first.
const BROAD = ["f&b", "retail", "health", "property", "education", "sport", "sports", "olahraga", "kebugaran", "brand", "store"];

/** The angle for a lead: its category first, then its name, then what they
 *  said (a WhatsApp chat in the notes: "mau foto kelas yoga"), so an order
 *  from someone whose chat is under their own name still finds its business.
 *  None when nothing says. */
export function angleOf({ category = "", name = "", notes = "" } = {}) {
  const from = [["kategorinya", category], ["namanya", name], ["chatnya", notes]];
  for (const broad of [false, true]) for (const [where, text] of from) {
    for (const a of ANGLES) {
      const word = a.words.find(w => BROAD.includes(w) === broad && has(text, w));
      if (word) return { ...a, why: `${where} nyebut "${word}"` };
    }
  }
  return null;
}

/** Which of the studio's businesses this lead belongs to (Profil bisnis → Lini
 *  bisnis): the one that sells to their type, else the one named like the studio.
 *  @type {(lead: any, brands?: any[], studio?: string) => any} */
export const brandFor = (lead, brands = [], studio = "") => {
  const a = angleOf(lead), same = s => String(s || "").trim().toLowerCase();
  return (a && brands.find(b => b.markets?.includes(a.id))) || brands.find(b => same(b.name) && same(b.name) === same(studio)) || null;
};

/** Work of that business for this lead's own market, to show instead of its front page.
 *  @type {(lead: any, brands?: any[], studio?: string) => any} */
export const sampleFor = (lead, brands = [], studio = "") => {
  const a = angleOf(lead);
  return (a && brandFor(lead, brands, studio)?.samples?.find(x => x.link && x.title && x.markets?.includes(a.id))) || null;
};

/** The link to show this lead: that business's own. Without Lini bisnis, the one
 *  link your scripts agree on. Never another business's: none beats a wrong one.
 *  @type {(lead: any, me?: { brands?: any[], studio?: string, bodies?: string[] }) => string} */
export const linkFor = (lead, { brands = [], studio = "", bodies = [] } = {}) => {
  if (brands.length) return brandFor(lead, brands, studio)?.link || "";
  const links = [...new Set(bodies.map(b => portfolioIn([b])).filter(Boolean))];
  return links.length === 1 ? links[0] : "";
};

/** A script written for another of your businesses than the one for this lead.
 *  @type {(text: string, brand: any, brands?: any[]) => boolean} */
export const forOtherBrand = (text, brand, brands = []) => {
  if (!brand) return false;
  const t = String(text || "").toLowerCase(), says = b => b.samples?.some(x => x.link && t.includes(x.link.toLowerCase())) || (b.link && t.includes(b.link.toLowerCase().replace(/\/$/, ""))) || (b.name && t.includes(b.name.toLowerCase()));
  return !says(brand) && brands.some(b => b !== brand && says(b));
};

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

/** Opening and follow-up for this lead, ready to check and send. Get to know
 *  them first (docs/CARA-JUALAN.md): who it is, one easy question, and a link so
 *  they can see who is writing. No offer and no price.
 *  @type {(lead: any, me?: { business?: string, portfolio?: string, sample?: any }) => any[]} */
export const openers = (lead, { business = "", portfolio = "", sample = null } = {}) => {
  const a = angleOf(lead);
  if (!a) return [];
  const gap = fewPhotos(lead.pain);
  const why = [`${a.label}: ${a.why}`, `biasanya butuh ${a.need}`, ...(gap ? ["foto di Maps masih sedikit"] : [])];
  return [
    { id: `jurus_${a.id}_intro`, stage: "intro", title: `Kenalan: ${a.focus}`, why,
      body: `Halo kak, salam kenal yaa. Aku${business ? ` dari ${business}` : ""}, studio foto.${gap ? ` Tadi aku lihat ${lead.name} di Google Maps, dan fotonya masih sedikit.` : ""}\n\nMau nanya dong, ${a.focus} di ${gap ? "sana" : lead.name} selama ini difoto sendiri atau udah ada yang bantu?${sample ? `\n\nBiar kakak kebayang, ini salah satu kerjaan kami, ${sample.title}: ${sample.link}` : portfolio ? `\n\nBiar kakak tahu juga aku siapa, ini kerjaan kami: ${portfolio}` : ""}` },
    { id: `jurus_${a.id}_followup`, stage: "followup", title: `Nyapa lagi: ${a.focus}`, why,
      body: `Halo kak, nyambung chat kemarin yaa, siapa tahu kelewat. Aku penasaran, di ${lead.name} biasanya butuh ${a.focus} kapan kak, ${a.need}?\n\nKalau lagi gak butuh juga gapapa, aku gak akan chat terus kok.` },
    // They wrote first (an order on WhatsApp, owner 2 Jan): thank them, then the
    // three things a quote needs. Still no price until they ask.
    ...(lead.source === "WhatsApp" ? [{ id: `jurus_${a.id}_gali`, stage: "gali", title: `Bales chat masuk: ${a.focus}`, why: [...why, "dia yang chat duluan"],
      body: `Halo kak${lead.contact ? ` ${lead.contact}` : ""}, makasih udah chat${business ? ` ${business}` : ""} yaa 🙏\n\nBiar aku siapin yang pas, ${a.focus}-nya buat apa kak, kira-kira berapa banyak, dan kapan butuhnya?${sample ? `\n\nSambil nunggu, ini salah satu kerjaan kami, ${sample.title}: ${sample.link}` : portfolio ? `\n\nSambil nunggu, ini contoh kerjaan kami: ${portfolio}` : ""}` }] : []),
  ];
};

/** What they answered, and the reply: first the two answers the opening asks
 *  for, then interest, then the pushbacks. `objection` is the id kept on the
 *  lead (lib/salespal-data). Each text gets their angle and `from`, the lowest
 *  package price, named only when they ask for it. */
const ANY = { focus: "foto", need: "buat promosi, atau buat ngisi Instagram" };
export const ANSWERS = [
  { id: "sendiri", label: "Foto sendiri", text: a => `Oh keren kak, berarti udah jalan yaa. Kalau ngerjain sendiri, paling kerasa repotnya kapan kak, ${a.need}?` },
  { id: "already_own", objection: "already_own", label: "Udah punya fotografer", text: a => `Wah bagus kak, berarti udah ada yang pegang. Aku gak mau gantiin kok. Sejauh ini udah pas, atau ada yang masih pengen dibenerin dari ${a.focus}-nya?` },
  { id: "tertarik", label: "Tertarik", text: a => `Siap kak, makasih yaa! Boleh cerita dulu, lagi butuh ${a.focus} buat apa kak? Yang sering sih ${a.need}.` },
  { id: "harga", label: "Nanya harga", text: (a, from) => `${from ? `Mulai dari ${from} kak, ngikut jumlah foto sama konsepnya.` : "Harganya ngikut jumlah foto sama konsepnya kak."} Biar gak salah kasih, boleh cerita dulu ${a.focus}-nya mau dipakai buat apa dan kira-kira berapa foto?` },
  { id: "price", objection: "price", label: "Kemahalan", text: a => `Paham kak. Gak harus langsung banyak kok, bisa mulai dari ${a.focus} yang paling sering dipakai dulu. Budget yang nyaman di kisaran berapa kak? Nanti aku susun yang masuk.` },
  { id: "timing", objection: "timing", label: "Nanti dulu", text: () => "Siap kak, gapapa. Enaknya aku kabarin lagi kapan? Nanti aku chat sekali aja di waktu itu, biar gak ganggu." },
  { id: "not_confident", objection: "not_confident", label: "Masih mikir", text: () => "Wajar kak, santai aja. Yang masih bikin ragu bagian mana kak, hasilnya, harganya, atau waktunya?" },
  { id: "busy", objection: "busy", label: "Lagi sibuk", text: () => "Siap kak, gak usah dibales sekarang. Nanti kalau udah longgar, kabarin aja yaa." },
  { id: "tolak", label: "Gak minat", text: () => "Siap kak, makasih udah bales yaa. Aku gak akan chat soal ini lagi. Semoga usahanya lancar terus kak 🙏" },
];

export const answerText = (id, lead, from = "") => ANSWERS.find(x => x.id === id)?.text(angleOf(lead) || ANY, from) || "";

/** The lowest price of a whole job; a price per photo or hour isn't a starting price. */
export function lowestPrice(services) {
  const prices = services.filter(s => s.price > 0 && /project|sesi|paket|acara/i.test(s.unit || "")).map(s => s.price);
  return prices.length ? Math.min(...prices) : 0;
}
