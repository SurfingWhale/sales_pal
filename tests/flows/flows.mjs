// Every flow a person takes through SalesPal, step by step. Each flow gets a
// fresh browser and a fresh account; a failed step stops that flow only.
// Selectors are the labels a person reads, so a renamed button fails here
// the same way it would confuse someone using the app.

import { readFileSync } from "node:fs";
import { createHash, randomBytes } from "node:crypto";

// Emulator hosts, moved by FLOW_PORT_OFFSET (run.mjs sets these before any flow runs).
const AUTH = () => process.env.FLOW_AUTH_HOST || "127.0.0.1:9099";
const FS = () => process.env.FLOW_FS_HOST || "127.0.0.1:8089";

const OWNER_EMAIL = readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8").match(/email in \['([^']+)'\]/)?.[1];

// ---------- helpers ----------
// One DM in Hunting's log: the row that holds this target and its delete button.
// Hunting has two parts: Prospek (everyone, as cards; a person's page to write
// to them) and Performa. "Kirim" means that person's page; "Journey" and
// "Percakapan" mean the list.
// A tap that, when it can't land, says which one it was and what was on screen
// (CI keeps only this line; its artifacts aren't reachable from every machine).
const tap = (page, loc, what, o = {}) => loc.click(o).catch(async (e) => {
  const seen = await page.evaluate(() => ({
    dialogs: [...document.querySelectorAll("[role=dialog]")].map(d => d.getAttribute("aria-label") || d.id),
    reopening: !!document.querySelector("#journey-prospek[data-reopening]"),
    page: history.state && history.state.spPage, modal: history.state && history.state.spModal,
  })).catch(() => null);
  throw new Error(`${what}: ${e.message.split("\n")[0]} || ${JSON.stringify(seen)}`);
});

const pane = async (page, name) => {
  const tab = /^(Kirim|Journey|Percakapan)$/.test(name) ? "Prospek" : name;
  // A prospect's card opens as their own page; close it to reach the tabs.
  const contact = page.getByRole("button", { name: "Tutup kontak" });
  if (await contact.isVisible()) await contact.click({ timeout: 3000 }).catch(() => undefined);
  // Gone for real before the tabs are tapped (slow WebKit can still be drawing it).
  await page.locator(".sp-pcontact").waitFor({ state: "detached", timeout: 5000 }).catch(() => undefined);
  await tap(page, page.getByRole("tablist", { name: "Bagian Hunting" }).getByRole("tab", { name: new RegExp(`^${tab}`) }), `tab ${tab}`);
  if (name === "Kirim") {
    const resume = page.getByRole("button", { name: /^Lanjut ke / });
    if (await resume.isVisible()) await resume.click();
  } else if (tab === "Prospek") {
    const back = page.getByRole("button", { name: "Kembali ke daftar" });
    if (await back.isVisible()) await back.click();
  }
};
// The per-message log sits folded under Performa.
const openLog = async (page) => {
  await pane(page, "Performa");
  const log = page.locator("details").filter({ has: page.locator("summary", { hasText: /^Log kiriman/ }) });
  if (!(await log.evaluate(d => d.open))) await log.locator("summary").click();
};
const huntRow = (page, target) => page.locator("div").filter({ has: page.getByText(target, { exact: true }) }).filter({ has: page.getByRole("button", { name: /^Ubah DM ke / }) }).last();
// A log row shows one button; the rest opens under it.
const openRow = async (page, target) => {
  const b = page.getByRole("button", { name: `Ubah DM ke ${target}` });
  if ((await b.getAttribute("aria-expanded")) !== "true") await b.click();
  return huntRow(page, target);
};

// ---- Production-size account (PRD-010): written straight into the emulator
// as the owner, so a flow can open the app the way a busy seller sees it.
// Every name and number here is invented.
const fv = (v) =>
  v === null || v === undefined ? { nullValue: null }
  : typeof v === "boolean" ? { booleanValue: v }
  : typeof v === "number" ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v })
  : typeof v === "string" ? { stringValue: v }
  : Array.isArray(v) ? { arrayValue: { values: v.map(fv) } }
  : { mapValue: { fields: Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [k, fv(x)])) } };

export async function uidOf(project, email) {
  const r = await fetch(`http://${AUTH()}/identitytoolkit.googleapis.com/v1/projects/${project}/accounts:query`, {
    method: "POST", headers: { Authorization: "Bearer owner", "Content-Type": "application/json" }, body: "{}",
  });
  const j = await r.json();
  return (j.userInfo || []).find(u => u.email === email)?.localId;
}

export async function seedDocs(project, docs) {
  const root = `projects/${project}/databases/(default)/documents`;
  for (let i = 0; i < docs.length; i += 400) {
    const writes = docs.slice(i, i + 400).map(([path, data]) => ({ update: { name: `${root}/${path}`, fields: fv(data).mapValue.fields } }));
    const r = await fetch(`http://${FS()}/v1/${root}:commit`, {
      method: "POST", headers: { Authorization: "Bearer owner", "Content-Type": "application/json" }, body: JSON.stringify({ writes }),
    });
    if (!r.ok) throw new Error(`seed failed: ${r.status} ${(await r.text()).slice(0, 200)}`);
  }
}

const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };

// 200 leads, 40 quotes, 50 invoices, 60 prospects, 120 DMs, 3 clients.
export function bigAccount(uid) {
  const u = `users/${uid}`;
  const docs = [];
  const STATUS = ["Cold", "Warm", "Hot", "Closed", "Lost"];
  const CAT = ["F&B", "Retail", "Health", "Service"];
  for (let i = 1; i <= 200; i++) {
    const n = String(i).padStart(3, "0");
    docs.push([`${u}/leads/big_${n}`, {
      name: `Usaha Contoh ${n}`, contact: `Kontak ${n}`, source: ["GMaps", "Instagram", "Threads", "Referral"][i % 4], status: STATUS[i % 5],
      score: (i * 37) % 100, email: "", phone: i % 3 ? `0812000${n}${n.slice(1)}` : "", category: CAT[i % 4],
      notes: i % 7 ? "" : "Minta pricelist, follow-up minggu depan.", lastContact: daysAgo(i % 90), value: 1_000_000 + (i % 20) * 750_000,
      ...(i % 4 === 0 ? { nextActionDate: daysAgo((i % 9) - 4), nextAction: "Follow-up penawaran" } : {}),
      ...(i % 6 === 0 ? { lastReplyAt: daysAgo(i % 10) } : {}),
      // Half have a point around central Jakarta, for Peta 3D.
      ...(i % 2 === 0 ? { address: `Jl. Contoh No. ${i}, Jakarta`, geo: { lat: -6.17 - (i % 13) * 0.004, lng: 106.81 + (i % 11) * 0.005, by: "maps" } } : {}),
      // Two in three have a customer type from their chat: their pin wears the character.
      ...(i % 3 ? { profile: { archetype: ["owl", "lion", "dolphin", "rabbit"][Math.floor(i / 2) % 4], source: "wa-export" } } : {}),
    }]);
  }
  const item = (k) => ({ name: `Paket foto ${k}`, qty: 1, price: 750_000 + k * 250_000, description: "20 foto edit\n1x revisi" });
  for (let i = 1; i <= 40; i++) {
    const n = String(i).padStart(3, "0");
    docs.push([`${u}/quotes/big_q${n}`, {
      number: `Q-BIG-${n}`, leadId: `big_${n}`, leadName: `Usaha Contoh ${n}`, contact: `Kontak ${n}`, phone: "",
      items: [item(i % 4)], discount: 0, dpPercent: 50, notes: "", date: daysAgo(i * 2), validUntil: daysAgo(i * 2 - 14),
      status: ["Draft", "Terkirim", "Disetujui", "Ditolak"][i % 4], ...(i % 4 === 1 ? { sentAt: daysAgo(i * 2 - 1) } : {}),
    }]);
  }
  for (let i = 1; i <= 50; i++) {
    const n = String(i).padStart(3, "0");
    const total = 750_000 + (i % 4) * 250_000;
    const pays = i % 3 === 0 ? [] : i % 3 === 1 ? [{ date: daysAgo(i), amount: total / 2, note: "DP 50%" }] : [{ date: daysAgo(i + 3), amount: total / 2, note: "DP 50%" }, { date: daysAgo(i), amount: total / 2, note: "Pelunasan" }];
    docs.push([`${u}/invoices/big_i${n}`, {
      number: `INV-BIG-${n}`, quoteId: "", leadId: `big_${n}`, leadName: `Usaha Contoh ${n}`, contact: `Kontak ${n}`, phone: "",
      items: [item(i % 4)], discount: 0, dpPercent: 50, notes: "", date: daysAgo(i + 5), dueDate: daysAgo(i - 2), payments: pays,
      ...(i % 5 === 0 ? { project: `Foto katalog ${n}`, eventDate: daysAgo(-(i % 20)), eventTime: "10.00–12.00 WIB", venue: "Jl. Contoh No. 1" } : {}),
    }]);
  }
  for (let i = 1; i <= 60; i++) {
    const n = String(i).padStart(3, "0");
    const at = Date.now() - i * 86_400_000;
    docs.push([`${u}/prospects/Threads_contoh_${n}`, {
      platform: "Threads", handle: `@contoh_${n}`, segment: i % 10 === 0 ? "ETB" : "NTB", contact: ["baru", "intro", "terhubung"][i % 3], attempts: i % 3,
      firstSeenAt: daysAgo(i), source: { kind: "post", url: `https://www.threads.com/@contoh_${n}/post/X${n}`, text: "ada yang open jasa foto produk buat UMKM? budget ramah ya" },
      context: { need: "foto produk", budget: "budget ramah", kind: "rekomendasi" },
      history: [{ at, kind: "post", text: "ada yang open jasa foto produk buat UMKM?" }, ...(i % 3 ? [{ at: at + 3_600_000, kind: "sent", text: "Halo kak, aku fotografer produk…", channel: "dm" }] : [])],
      closed: false, createdAt: at, updatedAt: at, ...(i % 3 ? { firstSentAt: daysAgo(i), lastSentAt: daysAgo(i) } : {}),
    }]);
  }
  for (let i = 1; i <= 120; i++) {
    const n = String(i).padStart(3, "0");
    docs.push([`${u}/hunts/big_h${n}`, {
      target: `@contoh_${String((i % 60) + 1).padStart(3, "0")}`, platform: "Threads", templateId: "tpl_cold", templateTitle: "Cold DM — Tawarin Jasa",
      status: ["Terkirim", "Dibales", "Tertarik", "Ditolak", "Ghosting"][i % 5], note: "", date: daysAgo(i % 30), createdAt: Date.now() - (i % 30) * 86_400_000,
    }]);
  }
  for (const c of ["Toko Contoh A", "Toko Contoh B", "Toko Contoh C"]) {
    const id = c.toLowerCase().replace(/\W+/g, "_");
    docs.push([`${u}/clients/${id}`, { name: c, segmentThreshold: 5_000_000, createdAt: Date.now() }]);
    for (let k = 1; k <= 15; k++) docs.push([`${u}/clients/${id}/deals/d${k}`, {
      contactName: `Pembeli ${k}`, phone: "", firstTouch: { channel: ["Instagram", "TikTok", "WhatsApp"][k % 3], method: "self_report", at: daysAgo(k * 2) },
      stage: ["lead", "qualified", "quoted", "won", "paid"][k % 5], leadAt: daysAgo(k * 2), quoteValue: 500_000 + k * 100_000,
      ...(k % 5 === 4 ? { paidAt: daysAgo(k), paidAmount: 500_000 + k * 100_000, wonAt: daysAgo(k + 1) } : {}),
    }]);
  }
  return docs;
}

export async function signup(t) {
  const { page, base } = t;
  await page.goto(`${base}/login`);
  await page.getByRole("button", { name: "Daftar gratis" }).click();
  const email = `flow${Date.now()}${Math.floor(Math.random() * 1e4)}@contoh.id`;
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill("rahasia123");
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL("**/dashboard", { timeout: 20000 });
  await page.getByRole("heading", { name: /^Perlu ditindak/ }).waitFor();
  return email;
}

// Before Jenis bisnis every new account started with a food photographer's
// first DMs. Flows about fitting a script to a post or a chat still start from
// those, so they put them back over the neutral starters a new account gets.
async function foodStarters(t, email) {
  const { page, project } = t;
  await go(page, "Jualan", "Leads");
  await page.getByRole("button", { name: /Quick Pitch/ }).click();
  const qp = page.locator(".modal-overlay").last();
  await qp.getByText(/Aku buka jasa yang bisa bantu/).waitFor();
  await qp.getByRole("button", { name: "Tutup" }).click();
  const uid = await uidOf(project, email);
  await seedDocs(project, [
    [`users/${uid}/pitchTemplates/starter_jasa-lain_intro`, { stage: "intro", title: "Cold DM — Tawarin Jasa", body: "Halo {nama}! Aku fotografer makanan freelance 📸 Foto menu yang aesthetic bisa naikin order online. Boleh aku kirim portfolio + paket harga?" }],
    [`users/${uid}/pitchTemplates/starter_jasa-lain_followup`, { stage: "followup", title: "Follow-up", body: "Hai {nama}, mau follow up penawaran foto menu kemarin. Minggu ini ada slot promo kalau tertarik 😊" }],
  ]);
  await page.reload();
  await page.waitForURL("**/dashboard");
}

export async function go(page, place, tab) {
  await page.locator(".sp-nav-btn", { hasText: place }).click();
  if (tab) await page.locator(".sp-sub-btn", { hasText: new RegExp(`^${tab}$`) }).click();
  await page.waitForTimeout(300);
}

const modal = (page) => page.locator(".modal-overlay").last();
// Tambah lead is one door with four ways in (PRD-022 Q12): Tempel, Manual, Excel, Cari di Maps.
const way = (page, name) => modal(page).getByRole("tablist", { name: "Cara nambah lead" }).getByRole("tab", { name, exact: true }).click();

// The server opens Threads links (/api/hunt/unfurl); flows answer for it, so
// nothing here reaches threads.com.
async function mockUnfurl(page) {
  const known = {
    AbC123: { handle: "@tokokue", name: "Toko Kue", text: "ada yang open jasa foto katalog buat UMKM? budget ramah UMKM", postUrl: "https://www.threads.com/@tokokue/post/AbC123", postId: "AbC123" },
  };
  await page.route("**/api/hunt/unfurl", async route => {
    const url = JSON.parse(route.request().postData() || "{}").url || "";
    const hit = Object.entries(known).find(([k]) => url.includes(k))?.[1];
    const handle = url.match(/\/(@[A-Za-z0-9._]+)\/post\//)?.[1];
    const body = hit || (handle ? { handle, name: "", text: `post dari ${handle}`, postUrl: url, postId: "p1" } : null);
    await route.fulfill({ status: body ? 200 : 422, contentType: "application/json", body: JSON.stringify(body || { error: "Link-nya nggak kebaca." }) });
  });
}
const expectText = async (page, text, ms = 8000) => page.getByText(text).first().waitFor({ timeout: ms });

async function addLead(page, name, { value } = {}) {
  await go(page, "Jualan", "Leads");
  await page.getByRole("button", { name: /tambah lead/i }).click();
  await way(page, "Manual");
  await modal(page).locator("#nl-name").fill(name);
  if (value) await modal(page).locator("#nl-value").fill(value);
  await modal(page).getByRole("button", { name: "Simpan lead" }).click();
  // The dialog closes once the write is confirmed; the row can show up before that.
  await page.locator(".modal-overlay").waitFor({ state: "detached", timeout: 10000 });
  await expectText(page, name);
}

const isWide = (page) => (page.viewportSize()?.width || 0) >= 1024;

// The street map's tiles come from OpenFreeMap; tests draw a plain background
// instead, so a flow never waits on the internet.
export async function stubMap(page) {
  await page.route(/tiles\.openfreemap\.org/, route => route.fulfill({
    contentType: "application/json",
    body: JSON.stringify({ version: 8, sources: {}, layers: [{ id: "bg", type: "background", paint: { "background-color": "#e9e5dc" } }] }),
  }));
}
async function openLeadRow(page, name) {
  await closeAll(page);
  await go(page, "Jualan", "Leads");
  await page.locator(".lead-row", { hasText: name }).first().click();
  await page.getByRole("dialog", { name: new RegExp(`^Profil ${name}`) }).waitFor();
}
// A lead opens as one worksheet on every screen (PRD-021).
async function fullProfile(page) {
  await page.getByRole("dialog", { name: /^Profil / }).waitFor();
}
// The "Kenapa" list: always shown in the panel, folded on the phone profile.
async function showWhy(page) {
  const fold = page.getByRole("button", { name: /^\d+ Potensi .* Kenapa \d+/ });
  if (await fold.count()) await fold.first().click();
}
async function closeAll(page) {
  for (let i = 0; i < 4 && await page.locator(".modal-overlay").count(); i++) {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
  }
}

// Firestore REST against the emulator, as the websites write: public, server time.
async function sendInbound(project, lead) {
  const DB = `projects/${project}/databases/(default)/documents`;
  const v = (x) => typeof x === "number" ? { integerValue: String(x) } : typeof x === "string" ? { stringValue: x } : { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, y]) => [k, v(y)])) } };
  const id = Math.random().toString(36).slice(2, 14);
  const res = await fetch(`http://${FS()}/v1/${DB}:commit`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ writes: [{ update: { name: `${DB}/inbound_leads/${id}`, fields: Object.fromEntries(Object.entries(lead).map(([k, x]) => [k, v(x)])) }, updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }], currentDocument: { exists: false } }] }),
  });
  if (!res.ok) throw new Error(`inbound write refused: ${res.status} ${(await res.text()).slice(0, 120)}`);
}

async function ownerLogin(t) {
  const A = `http://${AUTH()}/identitytoolkit.googleapis.com/v1`;
  let r = await (await fetch(`${A}/accounts:signUp?key=fake`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: OWNER_EMAIL, password: "rahasia123" }) })).json();
  if (r.error?.message === "EMAIL_EXISTS") r = await (await fetch(`${A}/accounts:signInWithPassword?key=fake`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: OWNER_EMAIL, password: "rahasia123" }) })).json();
  await fetch(`${A}/accounts:update?key=fake`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer owner" }, body: JSON.stringify({ localId: r.localId, emailVerified: true }) });
  const { page, base } = t;
  await page.goto(`${base}/login`);
  await page.locator('input[type="email"]').fill(OWNER_EMAIL);
  await page.locator('input[type="password"]').fill("rahasia123");
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL("**/dashboard", { timeout: 20000 });
}

// ---------- flows ----------
export const flows = [
  {
    // Cari bisnis (PRD-012): Google Maps results with their weak spots become
    // leads once; a list from elsewhere comes in through the Excel template.
    name: "cari bisnis: maps results to leads, template to import",
    async run(t) {
      const { page } = t;
      const place = (id, name, extra) => ({ id, name, category: "Coffee shop", address: `Jl. Contoh ${id}, Jakarta`, lat: -6.2, lng: 106.81, phone: `0812000000${id.slice(-2)}`, website: "", rating: 4.0, reviewCount: 12, mapsUrl: `https://maps.google.com/?cid=${id}`, reviews: [{ rating: 2, text: "Pelayanannya lama banget, nunggu 30 menit", when: "" }], ...extra });
      await page.route("**/api/places", r => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({
        places: [place("p01", "Kopi Uji Satu"), place("p02", "Kopi Uji Dua", { website: "https://kopiujidua.id", rating: 4.7, reviewCount: 320, reviews: [], photoCount: 2 })], nextPageToken: "" }) }));
      await page.context().route("https://wa.me/**", r => r.fulfill({ status: 200, contentType: "text/html", body: "<title>wa</title>" }));
      await t.step("sign up", () => signup(t));
      await t.step("Beranda opens Cari bisnis", async () => {
        await page.getByRole("region", { name: "Cari calon klien" }).getByRole("button", { name: "Cari di Maps" }).click();
        await page.getByRole("dialog", { name: "Tambah lead" }).getByRole("tab", { name: "Cari di Maps", selected: true }).waitFor();
      });
      const sheet = page.getByRole("dialog", { name: "Tambah lead" });
      await t.step("a search shows each business with its weak spots", async () => {
        await sheet.locator("#lf-q").fill("coffee shop Jakarta Selatan");
        await sheet.getByRole("button", { name: "Cari", exact: true }).click();
        const one = sheet.getByRole("article", { name: "Kopi Uji Satu" });
        for (const w of ["Belum punya website", "Rating 4 dari 12 ulasan", "Ulasan masih sedikit (12)", "Keluhan soal lama nunggu"]) await one.getByText(w).waitFor();
        // Nothing is ticked for you (PRD-022 Q13).
        await sheet.getByText("2 bisnis · 0 dipilih").waitFor();
        // Few photos on Maps is a weak spot too, and the neediest comes first.
        await sheet.getByRole("article", { name: "Kopi Uji Dua" }).getByText("Foto di Maps sedikit (2)").waitFor();
        const first = await sheet.locator(".lf-results article").first().getAttribute("aria-label");
        if (first !== "Kopi Uji Satu") throw new Error(`first result: ${first}`);
        await sheet.getByText(/Skor butuh \d+/).first().waitFor();
      });
      await t.step("the opening message names them and their weak spot", async () => {
        await sheet.getByRole("article", { name: "Kopi Uji Satu" }).getByRole("button", { name: "Salin pesan" }).click();
        const text = await page.evaluate(() => navigator.clipboard.readText());
        if (!text.includes("Kopi Uji Satu") || !text.includes("belum ada website")) throw new Error(`message: ${text}`);
      });
      await t.step("save as leads, once", async () => {
        await sheet.getByRole("button", { name: "Pilih semua yang belum ada (2)" }).click();
        await sheet.getByRole("button", { name: "Simpan 2 jadi lead" }).click();
        await sheet.getByText("2 bisnis masuk Leads.").waitFor();
        await sheet.getByRole("button", { name: "Cari", exact: true }).click();
        await sheet.getByText(/Kopi Uji Satu|udah ada di Leads/).first().waitFor();
        await sheet.getByRole("article", { name: "Kopi Uji Satu" }).getByText(/udah ada di Leads/).waitFor();
        await sheet.getByText("2 bisnis · 0 dipilih").waitFor();
        await sheet.getByRole("region", { name: "Udah ada di Leads" }).getByRole("article", { name: "Kopi Uji Dua" }).waitFor();
        if (await sheet.getByRole("button", { name: /pilih semua/i }).count()) throw new Error("Pilih semua offered with nothing new");
      });
      await t.step("back from Kirim WA, a yes logs the chat and sets a follow-up", async () => {
        const card = sheet.getByRole("article", { name: "Kopi Uji Satu" });
        const [pop] = await Promise.all([page.waitForEvent("popup"), card.getByRole("link", { name: "Kirim WA" }).click()]);
        await pop.close();
        await card.getByRole("button", { name: "Udah, ingetin 3 hari lagi" }).click();
        await card.getByText(/Chat dicatat\. Diingetin follow-up/).waitFor();
      });
      await t.step("the Excel template downloads with its columns", async () => {
        await way(page, "Excel");
        const [dl] = await Promise.all([page.waitForEvent("download"), sheet.getByRole("button", { name: "Download template Excel" }).click()]);
        if (dl.suggestedFilename() !== "SalesPal-template-leads.xlsx") throw new Error(dl.suggestedFilename());
        const XLSX = (await import("xlsx")).default;
        const wb = XLSX.readFile(await dl.path());
        const head = XLSX.utils.sheet_to_json(wb.Sheets.Leads, { header: 1 })[0];
        for (const c of ["Nama Bisnis", "No. HP", "Website", "Rating", "Link Google Maps", "Titik Lemah"]) if (!head.includes(c)) throw new Error(`template lacks ${c}`);
        await dl.saveAs(new URL("./out/template.xlsx", import.meta.url).pathname);
      });
      await t.step("the filled template imports itself", async () => {
        await page.locator('input[type="file"][accept*=".xlsx"]').setInputFiles(new URL("./out/template.xlsx", import.meta.url).pathname);
        await page.getByRole("button", { name: "Import 1 lead" }).click();
        await page.getByRole("button", { name: "Selesai" }).click();
        await go(page, "Jualan", "Leads");
        await page.locator(".lead-row", { hasText: "Kopi Contoh" }).first().waitFor();
        await page.locator(".lead-row", { hasText: "Kopi Uji Satu" }).first().waitFor();
      });
    },
  },
  {
    // The landing (TasteSkill v2): the hero is a quote you can fill in, and every way in leads to the login.
    name: "landing: fill the quote, then sign in",
    async run(t) {
      const { page, base } = t;
      await t.step("the landing opens on its headline", async () => { await page.goto(`${base}/`); await page.getByRole("heading", { level: 1, name: "Dari DM sampai lunas." }).waitFor(); });
      await t.step("the quote follows the name and the package", async () => {
        await page.locator("#lp-client").fill("Kedai Contoh");
        await page.getByRole("radiogroup", { name: "Paket" }).getByRole("radio", { name: /Liputan event sehari/ }).click();
        await page.getByText("DP 50% buat Kedai Contoh").waitFor();
        await page.getByText("Rp 3.000.000").first().waitFor();
        const href = await page.getByRole("link", { name: "Kirim contoh ini ke WhatsApp" }).getAttribute("href");
        if (!href || !decodeURIComponent(href).includes("Kedai Contoh")) throw new Error(`WhatsApp link: ${href}`);
      });
      await t.step("the showcase tabs switch", async () => {
        await page.getByRole("tablist", { name: "Bagian app" }).getByRole("tab", { name: "Guild" }).click();
        await page.getByRole("heading", { name: "Satu tim, satu angka." }).waitFor();
      });
      await t.step("Mulai gratis leads to the login", async () => {
        await page.getByRole("link", { name: "Mulai gratis" }).click();
        await page.waitForURL("**/login");
      });
    },
  },
  {
    name: "sign up and land on the dashboard",
    async run(t) {
      await t.step("login page loads with Google and email options", async () => {
        await t.page.goto(`${t.base}/login`);
        await t.page.getByRole("button", { name: "Lanjutkan dengan Google" }).waitFor();
      });
      await t.step("create an account with email", () => signup(t));
      await t.step("Beranda opens with the day's move, then the lead map, then the queue", async () => {
        await t.page.getByRole("heading", { level: 1, name: /perlu ditindak hari ini|mendesak hari ini/ }).waitFor();
        const order = await t.page.evaluate(() => [...document.querySelectorAll(".sp-main h2")].map(h => (h.textContent || "").trim()));
        const todo = order.findIndex(x => /^Perlu ditindak/.test(x)), map = order.findIndex(x => /^Peta lead/.test(x));
        if (todo < 0 || map < 0 || map > todo) throw new Error(`headings: ${order.join(" | ")}`);
      });
    },
  },
  {
    name: "navigation reaches every place and tab",
    async run(t) {
      await t.step("sign up", () => signup(t));
      const places = [["Beranda", null, "Perlu ditindak"], ["Hunting", null, "Kalender aktivitas"],
        ["Jualan", "Leads", "Belum ada lead"], ["Jualan", "Penawaran", "Susun dari paket"], ["Jualan", "Invoice", "Invoice & Pembayaran"], ["Jualan", "Paket", "Paket & Harga"],
        ["Tim", "Dashboard tim", "Belum ada yang bisa dihitung"], ["Tim", "Guild", "Belum ikut guild"], ["Tim", "Report Klien", "Report Klien"], ["Tim", "Log aktivitas", "Belum ada aktivitas"], ["Tim", "Outreach", "Outreach Tracker"], ["Tim", "Rejection Log", "Rejection"],
        ["Belajar", "Script Library", "Script Library"], ["Belajar", "Simulator", "Simulator"], ["Belajar", "AI Playbook", "Playbook"]];
      for (const [place, tab, heading] of places) {
        await t.step(`${place}${tab ? ` → ${tab}` : ""} shows "${heading}"`, async () => { await go(t.page, place, tab); await expectText(t.page, heading); });
      }
      await t.step("each tab says in one line what it's for, once", async () => {
        await go(t.page, "Tim", "Guild");
        await expectText(t.page, "Ruang tim: pipeline bersama");
        if (await t.page.locator(".sp-subhint").count()) throw new Error("Guild says what it's for twice");
        await go(t.page, "Belajar", "Simulator");
        await expectText(t.page, "Latihan jawab customer sebelum ketemu beneran");
        if (await t.page.locator(".sp-subhint").count()) throw new Error("Simulator says what it's for twice");
        await go(t.page, "Jualan", "Leads");
        await expectText(t.page, "Semua calon customer: siapa yang belum dikontak");
      });
      // WCAG 1.4.10: every place reflows at 320px (= 200% zoom) without sideways scroll.
      await t.step("no sideways scroll on any of them, also at 320px", async () => {
        const size = t.page.viewportSize();
        const wide = [];
        for (const width of [size.width, 320]) {
          await t.page.setViewportSize({ width, height: size.height });
          for (const [place, tab] of places) {
            await go(t.page, place, tab);
            const over = await t.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
            if (over > 0) wide.push(`${place}${tab ? `/${tab}` : ""} @${width}px +${over}px`);
          }
        }
        await t.page.setViewportSize(size);
        if (wide.length) throw new Error(`wider than the screen: ${wide.join(", ")}`);
      });
      await t.step("dark mode toggles", async () => {
        await t.page.getByRole("button", { name: "Profil dan pengaturan" }).click();
        await t.page.getByRole("button", { name: /Tampilan/ }).click();
        const theme = await t.page.evaluate(() => document.documentElement.getAttribute("data-theme"));
        if (theme !== "dark") throw new Error(`theme is ${theme}`);
        await t.page.getByRole("button", { name: /Tampilan/ }).click();
      });
      await t.step("pick a profile picture; the header shows it", async () => {
        await t.page.getByRole("button", { name: "Ganti foto profil" }).click();
        const pick = t.page.getByRole("dialog", { name: "Foto profil" });
        await pick.getByRole("radio", { name: "Singa" }).click();
        await pick.getByRole("button", { name: "Simpan" }).click();
        await pick.waitFor({ state: "detached" });
        await t.page.getByRole("dialog", { name: "Profil & Pengaturan" }).getByRole("button", { name: /Foto profil.*Singa/ }).waitFor();
        // Closing the picker leaves Profil open under it.
        await t.page.getByRole("button", { name: "Ganti foto profil" }).click();
        await pick.waitFor();
        await t.page.keyboard.press("Escape");
        await pick.waitFor({ state: "detached" });
        await t.page.waitForTimeout(300);
        if (!(await t.page.getByRole("dialog", { name: "Profil & Pengaturan" }).isVisible())) throw new Error("closing the picture picker closed Profil too");
        await t.page.keyboard.press("Escape");
        await t.page.getByRole("dialog", { name: "Profil & Pengaturan" }).waitFor({ state: "detached" });
        await t.page.getByRole("button", { name: "Profil dan pengaturan" }).locator('img[src*="animal-lion"]').waitFor();
      });
    },
  },
  {
    name: "leads: add, filter, follow-up, delete",
    async run(t) {
      await t.step("sign up", () => signup(t));
      await t.step("Simpan with no name says what is missing, Batal closes", async () => {
        await go(t.page, "Jualan", "Leads");
        await t.page.getByRole("button", { name: /tambah lead/i }).click();
        await way(t.page, "Manual");
        await modal(t.page).getByRole("button", { name: "Simpan lead" }).click();
        await modal(t.page).getByRole("alert").filter({ hasText: "Isi nama bisnisnya dulu." }).waitFor();
        await modal(t.page).getByRole("button", { name: "Batal" }).click();
        await t.page.locator(".modal-overlay").waitFor({ state: "detached" });
      });
      await t.step("add a lead worth 5jt", () => addLead(t.page, "Kopi Flow", { value: "5jt" }));
      await t.step("search finds it by status", async () => {
        await t.page.locator("#lead-search").fill("cold");
        await expectText(t.page, "Kopi Flow");
        await t.page.locator("#lead-search").fill("");
      });
      await t.step("a new Cold lead isn't contacted yet: Belum dikontak finds it", async () => {
        const views = t.page.getByRole("group", { name: "Tampilan cepat" });
        await views.getByRole("button", { name: /^Belum dikontak/ }).click();
        await expectText(t.page, "Kopi Flow");
        await views.getByRole("button", { name: /^Semua/ }).click();
      });
      await t.step("open it and schedule a follow-up tomorrow", async () => {
        await openLeadRow(t.page, "Kopi Flow");
        // Skor potensi (PRD-008 §2): never contacted, Rp 5 jt = 5, sangat rendah.
        await showWhy(t.page);
        await expectText(t.page, "Kenapa 5");
        await t.page.getByRole("button", { name: "Mereka bales hari ini" }).click();
        await expectText(t.page, "Kenapa 55");
        await t.page.getByRole("button", { name: /^Jadwal/ }).first().click();
        await t.page.getByPlaceholder(/Kirim portfolio/).fill("Kirim portfolio");
        await t.page.getByRole("button", { name: "Besok" }).click();
        await t.page.getByRole("button", { name: "Simpan jadwal" }).click();
        // Saved: the sheet closes by itself.
        await t.page.getByRole("button", { name: "Simpan jadwal" }).waitFor({ state: "detached" });
        await expectText(t.page, "Kenapa 75");
        await expectText(t.page, "Potensi tinggi");
        await closeAll(t.page);
      });
      await t.step("it sits on the lead map as Cepat closing, and opens from there", async () => {
        await go(t.page, "Beranda");
        await t.page.getByRole("heading", { name: "Peta lead" }).first().waitFor();
        if (!isWide(t.page)) return; // the phone map is a picture; the list below it opens leads
        await t.page.getByRole("button", { name: "Kopi Flow, skor 75, Rp 5 jt, Cepat closing" }).click();
        await t.page.getByRole("region", { name: "Lead terpilih" }).getByRole("button", { name: "Buka lead" }).click();
        await expectText(t.page, "Kenapa 75");
        await closeAll(t.page);
      });
      await t.step("fill the profile by hand and get the script for that customer", async () => {
        await openLeadRow(t.page, "Kopi Flow");
        await t.page.getByRole("button", { name: "Isi manual" }).first().click();
        await t.page.locator("#pf-need").fill("Foto menu baru buat 2 cabang");
        await t.page.locator("#pf-obj").fill("Harganya kemahalan");
        await t.page.getByRole("button", { name: "Singa", exact: true }).click();
        await t.page.getByRole("button", { name: "Simpan profil" }).click();
        await expectText(t.page, "Foto menu baru buat 2 cabang");
        await fullProfile(t.page);
        await t.page.getByRole("button", { name: "Buka script Singa" }).click();
        await expectText(t.page, "Script: 💸 Harga Mahal");
        await closeAll(t.page);
      });
      await t.step("pull a WhatsApp chat export into the profile, keep only the summary", async () => {
        const d = (n) => { const x = new Date(Date.now() - n * 86400000); return `${String(x.getDate()).padStart(2, "0")}/${String(x.getMonth() + 1).padStart(2, "0")}/${String(x.getFullYear()).slice(2)}`; };
        const chat = [
          `${d(12)} 10.01 - Aku: Halo kak, aku fotografer makanan. Boleh kirim portfolio?`,
          `${d(12)} 10.15 - Kopi Flow: Boleh. Berapa harganya? langsung aja`,
          `${d(12)} 10.20 - Aku: Paket mulai 1,5 jt kak`,
          `${d(2)} 11.40 - Kopi Flow: Bisa sekalian foto 2 cabang?`,
          `${d(1)} 09.00 - Kopi Flow: Boleh kirim pricelist-nya, Kak?`,
        ].join("\n");
        await openLeadRow(t.page, "Kopi Flow");
        await fullProfile(t.page);
        await t.page.getByRole("button", { name: /^Tarik( ulang| dari WhatsApp)$/ }).first().click();
        await t.page.getByLabel("File ekspor chat").setInputFiles({ name: "Chat WhatsApp dengan Kopi Flow.txt", mimeType: "text/plain", buffer: Buffer.from(chat) });
        await expectText(t.page, "Ketemu dari 5 pesan");
        await t.page.getByRole("switch", { name: /^Terakhir bales/ }).click();
        await t.page.getByRole("button", { name: /^Simpan \d bagian ke Kopi Flow$/ }).click();
        await expectText(t.page, "Pola chat");
        await expectText(t.page, "“Boleh kirim pricelist-nya, Kak?”");
        await expectText(t.page, "belum dijawab");
        await closeAll(t.page);
      });
      await t.step("the follow-up shows in Perlu Ditindak", async () => { await go(t.page, "Beranda"); await expectText(t.page, "Kirim portfolio"); });
      await t.step("a sheet closes on its own: Escape leaves the lead open", async () => {
        await openLeadRow(t.page, "Kopi Flow");
        await fullProfile(t.page);
        await t.page.getByRole("dialog", { name: /^Profil Kopi Flow/ }).getByRole("button", { name: /^Jadwal/ }).first().click();
        await t.page.getByRole("dialog", { name: "Langkah berikutnya" }).waitFor();
        await t.page.keyboard.press("Escape");
        await t.page.getByRole("dialog", { name: "Langkah berikutnya" }).waitFor({ state: "detached" });
        await t.page.getByRole("dialog", { name: /^Profil Kopi Flow/ }).waitFor({ timeout: 2000 });
        // The ⋯ menu closes on Escape without taking the page with it.
        await t.page.getByRole("dialog", { name: /^Profil Kopi Flow/ }).getByRole("button", { name: "Menu lead" }).click();
        await t.page.getByRole("menuitem", { name: "Ubah profil" }).waitFor();
        await t.page.keyboard.press("Escape");
        await t.page.getByRole("menuitem", { name: "Ubah profil" }).waitFor({ state: "detached" });
        await t.page.getByRole("dialog", { name: /^Profil Kopi Flow/ }).waitFor({ timeout: 2000 });
        await closeAll(t.page);
      });
      await t.step("delete asks first in a sheet, Batal keeps it, Hapus removes it", async () => {
        await openLeadRow(t.page, "Kopi Flow");
        await t.page.getByRole("button", { name: "Menu lead" }).first().click();
        await t.page.getByRole("menuitem", { name: "Hapus lead Kopi Flow" }).click();
        const ask = t.page.getByRole("dialog", { name: "Hapus lead?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        await t.page.locator(".lead-row", { hasText: "Kopi Flow" }).first().waitFor();
        await t.page.getByRole("button", { name: "Menu lead" }).first().click();
        await t.page.getByRole("menuitem", { name: "Hapus lead Kopi Flow" }).click();
        await ask.getByRole("button", { name: "Hapus", exact: true }).click();
        await t.page.locator(".lead-row", { hasText: "Kopi Flow" }).first().waitFor({ state: "detached", timeout: 8000 });
      });
    },
  },
  {
    name: "hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead",
    async run(t) {
      const { page } = t;
      const island = () => page.getByRole("region", { name: "Hari ini" });
      await t.step("sign up, add two leads", async () => {
        await signup(t);
        await addLead(page, "Warung Workspace");
        await addLead(page, "Warung Kedua");
        await page.locator("#lead-sort").getByRole("option", { name: "Perlu dikerjain", selected: true }).waitFor({ state: "attached" });
      });
      await t.step("the island: the target is 12, and it opens on the week, 17 weeks and the jobs", async () => {
        await go(page, "Hunting");
        await island().getByRole("button", { name: /^Hari ini 0 dari 12 pesan/ }).waitFor();
        const week = island().getByRole("group", { name: "Kalender minggu ini" });
        await week.getByRole("button", { name: /^(Sen|Sel|Rab|Kam|Jum|Sab|Min) \d+ \w+: 0 outreach/ }).first().waitFor();
        await week.locator('[aria-current="date"]').click();
        await island().getByRole("region", { name: /^Aktivitas / }).waitFor();
        await week.locator('[aria-current="date"]').click();
        await island().getByRole("button", { name: "Heat map dan jadwal job" }).click();
        await island().getByRole("img", { name: /outreach dan penawaran dalam 17 minggu/ }).waitFor();
        await island().getByRole("region", { name: "Kalender okupansi" }).waitFor();
        await t.audit("Hunting: island");
        await island().getByRole("button", { name: "Heat map dan jadwal job" }).click();
      });
      await t.step("Enter on a name with two leads keeps the list; one lead opens it", async () => {
        await page.locator("#hunt-search").fill("warung");
        const found = page.getByRole("group", { name: "Ada di Leads" });
        await found.getByRole("button", { name: /Warung Kedua/ }).waitFor();
        await found.getByRole("button", { name: /Warung Workspace/ }).waitFor();
        await page.locator("#hunt-search").press("Enter");
        await found.getByRole("button", { name: /Warung Kedua/ }).waitFor();
        await page.locator("#hunt-search").fill("warung kedua");
        await page.locator("#hunt-search").press("Enter");
        await page.getByRole("dialog", { name: "Profil Warung Kedua" }).waitFor();
        await closeAll(page);
      });
      await t.step("Kirim ke … still makes a new target from that name", async () => {
        await page.locator("#hunt-search").fill("warung baru");
        await page.getByRole("button", { name: /^Kirim ke “warung baru”/ }).click();
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "warung baru");
        await page.getByRole("button", { name: "Kembali ke daftar" }).click();
      });
      await t.step("the Leads tab holds the same cards, and a Pesan from it goes on to the next one", async () => {
        await pane(page, "Leads");
        await page.getByRole("group", { name: "Tampilan cepat" }).getByRole("button", { name: /^Belum ada nomor/ }).waitFor();
        await page.locator(".lead-row").filter({ hasText: "Warung Workspace" }).waitFor();
        await t.audit("Hunting: Leads");
      });
    },
  },
  {
    name: "script management: brand and use, default, archive, and marking a lead as contacted",
    async run(t) {
      const { page } = t;
      const manager = () => page.getByRole("dialog", { name: "Script pesan" });
      const editor = () => page.getByRole("dialog", { name: "Script baru" });
      const picker = () => page.getByRole("dialog", { name: /^Pesan ke / });
      const scripts = async () => { const b = picker().getByRole("button", { name: "Ganti script" }); if (await b.isVisible()) await b.click(); };
      const write = async (title, body, use) => {
        await manager().getByRole("button", { name: "Buat script" }).click();
        await page.locator("#tpl-title").fill(title);
        await page.locator("#tpl-body").fill(body);
        if (use) await page.locator("#tpl-use").selectOption({ label: use });
        await editor().getByRole("button", { name: "Simpan", exact: true }).click();
        await editor().waitFor({ state: "detached" });
        await manager().getByRole("listitem").filter({ hasText: title }).waitFor();
      };
      await t.step("sign up, add a lead, and write three scripts", async () => {
        await signup(t);
        await addLead(page, "Warung Kelola");
        await go(page, "Hunting");
        await page.getByRole("button", { name: "Menu tambah: target, template, script" }).click();
        await page.getByRole("dialog", { name: "Tambah" }).getByRole("button", { name: "Kelola script pesan" }).click();
        await manager().waitFor();
        await write("Intro biasa", "Halo {nama}, kenalan dulu ya.", "Leads");
        await write("Intro post", "Halo {nama}, aku liat postingan kamu.");
        await write("Intro andalan", "Halo {nama}, ini yang paling sering jalan.", "Leads");
        // Nothing said where it's used, and it talks about their post: a DM script.
        // Rows sit under their stage; a row says where it's used and for which brand.
        await manager().getByRole("region", { name: "1. Intro" }).getByRole("listitem").filter({ hasText: "Intro post" }).getByText("Hunting (DM) · Semua brand").waitFor();
        await manager().getByRole("listitem").filter({ hasText: "Intro biasa" }).getByText("Leads · Semua brand").waitFor();
        await t.audit("Script Management");
      });
      await t.step("Back in the editor goes to the list, and asks before dropping typing", async () => {
        await manager().getByRole("button", { name: "Ubah Intro biasa" }).click();
        const edit = page.getByRole("dialog", { name: "Ubah script" });
        await page.locator("#tpl-body").fill("Halo {nama}, ketikan yang belum disimpan.");
        await page.goBack();
        const sure = page.getByRole("dialog", { name: "Buang perubahan?" });
        await sure.waitFor();
        await t.audit("Script: buang perubahan?");
        await sure.getByRole("button", { name: "Batal" }).click();
        await sure.waitFor({ state: "detached" });
        if ((await page.locator("#tpl-body").inputValue()) !== "Halo {nama}, ketikan yang belum disimpan.") throw new Error("the typing was lost");
        await page.keyboard.press("Escape");
        await sure.waitFor();
        await sure.getByRole("button", { name: "Buang", exact: true }).click();
        // One step back: the list, not out of Script pesan.
        await edit.waitFor({ state: "detached" });
        await manager().getByRole("listitem").filter({ hasText: "Intro biasa" }).getByText("kenalan dulu ya").waitFor();
        // Untouched, Back goes straight to the list.
        await manager().getByRole("button", { name: "Ubah Intro biasa" }).click();
        await edit.waitFor();
        await page.goBack();
        await manager().getByRole("button", { name: "Buat script" }).waitFor();
      });
      await t.step("the default comes first, and it's what Pesan puts in", async () => {
        // ⋯ opens the script's actions in a sheet.
        await manager().getByRole("button", { name: "Lainnya: Intro andalan" }).click();
        await page.getByRole("dialog", { name: "Intro andalan" }).getByRole("button", { name: /^Jadikan default/ }).click();
        await page.getByRole("dialog", { name: "Intro andalan" }).waitFor({ state: "detached" });
        await manager().getByRole("listitem").filter({ hasText: "Intro andalan" }).getByText("Default", { exact: true }).waitFor();
        await manager().getByRole("button", { name: "Lainnya: Intro post" }).click();
        await page.getByRole("dialog", { name: "Intro post" }).getByRole("button", { name: "Duplikat" }).click();
        await manager().getByRole("listitem").filter({ hasText: "Intro post (salinan)" }).waitFor();
        // The list is longer than the screen: Tutup stays in view while it scrolls.
        await manager().evaluate(el => { el.scrollTop = el.scrollHeight; });
        const shut = await manager().getByRole("button", { name: "Tutup" }).boundingBox();
        if (!shut || shut.y < 0 || shut.y > page.viewportSize().height) throw new Error(`Tutup scrolled away (y=${shut?.y})`);
        await manager().getByRole("button", { name: "Tutup" }).click();
        await manager().waitFor({ state: "detached" });
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: "Tambah nomor: Warung Kelola" }).waitFor();
        await openLeadRow(page, "Warung Kelola");
        await t.audit("Lembar kerja");
        await page.getByRole("button", { name: "Tulis pesan" }).click();
        await page.waitForFunction(() => document.querySelector("#cp-text")?.value.includes("paling sering jalan"));
        await t.audit("Pesan: tulis");
        await scripts();
        await picker().getByRole("button", { name: /^Intro biasa/ }).waitFor();
        if (await picker().getByRole("button", { name: /^Intro post/ }).count()) throw new Error("a DM script was offered to a lead from the list");
        await t.audit("Pesan");
      });
      await t.step("archived from Pesan, it's gone from there, and comes back from Arsip", async () => {
        await picker().getByRole("button", { name: "Kelola", exact: true }).click();
        await manager().getByRole("button", { name: "Lainnya: Intro andalan" }).click();
        await page.getByRole("dialog", { name: "Intro andalan" }).getByRole("button", { name: /^Arsipkan/ }).click();
        await manager().getByRole("listitem").filter({ hasText: "Intro andalan" }).waitFor({ state: "detached" });
        // Archived, with Batal: it comes back, then goes again.
        await page.getByRole("status").filter({ hasText: "Diarsipkan: Intro andalan" }).getByRole("button", { name: "Batal" }).click();
        await manager().getByRole("listitem").filter({ hasText: "Intro andalan" }).waitFor();
        await manager().getByRole("button", { name: "Lainnya: Intro andalan" }).click();
        await page.getByRole("dialog", { name: "Intro andalan" }).getByRole("button", { name: /^Arsipkan/ }).click();
        await manager().getByRole("listitem").filter({ hasText: "Intro andalan" }).waitFor({ state: "detached" });
        // Arsip is a filter: shown as a chip that takes you back.
        await manager().getByRole("button", { name: /^Filter/ }).click();
        const filter = page.getByRole("dialog", { name: "Filter script" });
        await filter.getByRole("radio", { name: /^Arsip/ }).check();
        await filter.getByRole("button", { name: /^Lihat \d+ script$/ }).click();
        await filter.waitFor({ state: "detached" });
        await manager().getByRole("listitem").filter({ hasText: "Intro andalan" }).waitFor();
        await manager().getByRole("button", { name: "Hapus filter Arsip" }).waitFor();
        await manager().getByRole("button", { name: "Tutup" }).click();
        await manager().waitFor({ state: "detached" });
        await picker().getByRole("button", { name: /^Intro andalan/ }).waitFor({ state: "detached" });
        await page.waitForFunction(() => !document.querySelector("#cp-text")?.value.includes("paling sering jalan"));
      });
      await t.step("contacted outside the app: marked by hand, with Batal", async () => {
        await picker().getByRole("button", { name: "Tutup" }).click();
        await picker().waitFor({ state: "detached" });
        await expectText(page, "Belum dikontak");
        await page.getByRole("button", { name: "Menu lead" }).click();
        await page.getByRole("menuitem", { name: "Tandai udah dikontak" }).click();
        const note = page.getByRole("group", { name: "Catatan chat" });
        await note.getByText("✓ Ditandai udah dikontak").waitFor();
        await page.getByRole("dialog", { name: /^Profil / }).getByText("Dikontak hari ini", { exact: true }).waitFor();
        await note.getByRole("button", { name: "Batal", exact: true }).click();
        await page.getByRole("dialog", { name: /^Profil / }).getByText("Belum dikontak", { exact: true }).waitFor();
        await closeAll(page);
      });
    },
  },
  {
    name: "lead data: edit status and value, a chat counts as contact, gugur to the rejection log",
    async run(t) {
      const { page } = t;
      const chat = () => page.getByRole("button", { name: "Tulis pesan" }).first();
      // Pesan opens on the message, the script already in; WhatsApp can't tell us
      // it went out, so it counts once you say so.
      const picker = () => page.getByRole("dialog", { name: /^Pesan ke / });
      const scripts = async () => { const b = picker().getByRole("button", { name: "Ganti script" }); if (await b.isVisible()) await b.click(); };
      const sent = () => picker().getByRole("button", { name: /^Udah, (catat|selesai dulu)$/ }).click();
      const send = async () => { await chat().click(); return picker().getByRole("link", { name: "Kirim di WhatsApp" }); };
      const note = () => page.getByRole("group", { name: "Catatan chat" });
      await t.step("sign up and add a Cold lead", async () => {
        const email = await signup(t);
        // The workspace's own food script (the app's starters follow Jenis bisnis and say nothing about food).
        const uid = await uidOf(t.project, email);
        await seedDocs(t.project, [[`users/${uid}/pitchTemplates/fn_food`, { title: "Cold DM — Kuliner", stage: "intro",
          body: "Halo {nama}! Aku fotografer makanan freelance 📸 Foto menu yang aesthetic bisa naikin order online. Boleh aku kirim portfolio + paket harga?" }]]);
        await addLead(page, "Sate Flow", { value: "5jt" });
      });
      await t.step("a script can be tagged for a type of business", async () => {
        await go(page, "Hunting");
        await page.getByRole("button", { name: "Menu tambah: target, template, script" }).click();
        await page.getByRole("dialog", { name: "Tambah" }).getByRole("button", { name: "Script pesan baru" }).click();
        const dlg = page.getByRole("dialog", { name: "Script baru" });
        await page.locator("#tpl-title").fill("Intro klinik Flow");
        await dlg.getByRole("radio", { name: "1. Intro" }).click();
        await dlg.getByRole("group", { name: "Buat tipe bisnis" }).getByRole("button", { name: "Health" }).click();
        await dlg.getByText(/Dipilih otomatis duluan buat lead Health/).waitFor();
        await page.locator("#tpl-body").fill("Halo {nama}, foto klinik dan dokter yang rapi bikin pasien percaya.");
        await dlg.getByRole("button", { name: "Simpan", exact: true }).click();
        await dlg.waitFor({ state: "detached" });
        await go(page, "Jualan", "Leads");
      });
      await t.step("tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000", async () => {
        await openLeadRow(page, "Sate Flow");
        await page.getByRole("button", { name: "Status Cold. Ubah data lead" }).first().click();
        const sheet = page.getByRole("dialog", { name: "Ubah data lead" });
        await sheet.getByRole("button", { name: "Hot", exact: true }).click();
        await sheet.locator("#le-phone").fill("0812 3456 7890");
        await sheet.locator("#le-value").fill("7,5jt");
        await sheet.getByText("= Rp 7.500.000").waitFor();
        await sheet.getByRole("button", { name: "Simpan", exact: true }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("button", { name: "Status Hot. Ubah data lead" }).first().waitFor();
      });
      await t.step("Chat opens WhatsApp and counts as today's contact", async () => {
        await page.context().route("https://wa.me/**", r => r.fulfill({ status: 200, contentType: "text/html", body: "<title>wa</title>" }));
        // Rp 7,5 jt = 8, a number = 10, never contacted = 0.
        await showWhy(page);
        await expectText(page, "Kenapa 18");
        await chat().click();
        await scripts();
        // A Hot lead: the offer stage is picked for them; their scripts can be picked by stage.
        await picker().getByRole("radio", { name: "● Penawaran" , checked: true }).waitFor();
        await picker().getByRole("radio", { name: "Intro" }).click();
        // An F&B lead: the script that speaks food is put in for them, and the one tagged Health isn't offered.
        await picker().getByRole("status", { name: "Dipilih otomatis" }).getByText(/buat F&B: .*nyebut makanan/).waitFor();
        await picker().getByRole("button", { name: /^Cold DM — Kuliner.*Paling cocok/ }).waitFor();
        if (await picker().getByRole("button", { name: /^Intro klinik Flow/ }).count()) throw new Error("a script tagged for Health was offered to an F&B lead");
        await picker().getByRole("button", { name: /^Cold DM — Kuliner/ }).click();
        if (!(await picker().locator("#cp-text").inputValue()).startsWith("Halo Sate Flow! Aku fotografer")) throw new Error("the script did not fill in their name");
        await t.audit("Chat: pick a script");
        const [pop] = await Promise.all([page.waitForEvent("popup"), picker().getByRole("link", { name: "Kirim di WhatsApp" }).click()]);
        if (!pop.url().startsWith("https://wa.me/6281234567890")) throw new Error(`opened ${pop.url()}`);
        if (!decodeURIComponent(pop.url()).includes("Halo Sate Flow! Aku fotografer")) throw new Error(`WhatsApp did not get the script: ${pop.url()}`);
        await pop.close();
        await t.audit("Pesan: udah kekirim");
        // WhatsApp opened, nothing counted yet: the note only comes after "Udah".
        if (await note().count()) throw new Error("the chat counted before it was confirmed sent");
        await sent();
        await picker().waitFor({ state: "detached" });
        await note().getByText("✓ Dicatat: chat hari ini").waitFor();
        await expectText(page, "Kenapa 38");
        // On a phone the note floats over the page; scrolled to the end, the
        // last Kontak row still shows above it (owner, 29 Okt: "gamuncul kontaknya").
        const leadPage = page.getByRole("dialog", { name: /^Profil / });
        if (await leadPage.isVisible()) {
          // The room grows once the note is measured (a beat later on WebKit): wait for it, then scroll.
          await page.waitForFunction(() => {
            const d = document.querySelector('[role="dialog"][aria-label^="Profil "]');
            const pad = d && d.firstElementChild?.nextElementSibling;
            return !!pad && parseFloat(getComputedStyle(pad).paddingBottom) > 100;
          }, null, { timeout: 5000 });
          await leadPage.evaluate(el => { el.scrollTop = el.scrollHeight; });
          await page.waitForTimeout(300);
          const last = await page.getByRole("region", { name: "Kontak" }).locator("dl > div").last().boundingBox();
          const over = await note().boundingBox();
          if (!last || !over || last.y + last.height > over.y) throw new Error(`the chat note covers the last Kontak row (row ends ${last && last.y + last.height}, note starts ${over && over.y})`);
        }
      });
      await t.step("Batal takes it back; chat again, Besok sets the follow-up", async () => {
        await note().getByRole("button", { name: "Batal", exact: true }).click();
        await note().getByText("Dibatalin, ga dicatat.").waitFor();
        await expectText(page, "Kenapa 18");
        const link = await send();
        const [pop] = await Promise.all([page.waitForEvent("popup"), link.click()]);
        await pop.close();
        await sent();
        await note().getByText("✓ Dicatat: chat hari ini").waitFor();
        await note().getByRole("group", { name: "Follow-up berikutnya" }).getByRole("button", { name: "Besok" }).click();
        await note().getByText(/^Follow-up berikutnya /).waitFor();
        await expectText(page, "Kenapa 58");
      });
      await t.step("the chat is in Outreach", async () => {
        await closeAll(page);
        await go(page, "Tim", "Outreach");
        await expectText(page, "Sate Flow");
      });
      await t.step("Gugur asks why and when to retry, and goes to the Rejection Log", async () => {
        await openLeadRow(page, "Sate Flow");
        await page.getByRole("button", { name: "Status Hot. Ubah data lead" }).first().click();
        const sheet = page.getByRole("dialog", { name: "Ubah data lead" });
        await sheet.getByRole("button", { name: "Gugur", exact: true }).click();
        await sheet.locator("#le-why").fill("Budget dipotong");
        await sheet.getByRole("group", { name: "Coba lagi" }).getByRole("button", { name: "3 bulan lagi" }).click();
        await sheet.getByRole("button", { name: "Simpan", exact: true }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("button", { name: "Status Gugur. Ubah data lead" }).first().waitFor();
        await expectText(page, "Belum dijadwalkan");
        await closeAll(page);
        await go(page, "Jualan", "Leads");
        const views = page.getByRole("group", { name: "Tampilan cepat" });
        await views.getByRole("button", { name: /^Gugur/ }).click();
        await expectText(page, "Sate Flow");
        await views.getByRole("button", { name: /^Semua/ }).click();
        await go(page, "Tim", "Rejection Log");
        await expectText(page, "Budget dipotong");
      });
    },
  },
  {
    name: "whatsapp: a chat shared from Android becomes a new lead's profile",
    serviceWorker: true,
    async run(t) {
      const { page, base } = t;
      await t.step("sign up", () => signup(t));
      await t.step("share a chat export the way Android's share sheet does", async () => {
        await page.evaluate(async () => {
          await navigator.serviceWorker.ready;
          for (let i = 0; i < 50 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100));
        });
        const chat = ["01/10/26 10.01 - Aku: Halo kak, boleh kirim portfolio?", "01/10/26 10.30 - Kopi Share: Boleh, berapa harganya?", "02/10/26 09.00 - Kopi Share: Bisa minggu depan?"].join("\n");
        await page.evaluate(async (txt) => {
          const fd = new FormData();
          fd.append("file", new File([txt], "Chat WhatsApp dengan Kopi Share.txt", { type: "text/plain" }));
          await fetch("/share-target", { method: "POST", body: fd });
        }, chat);
        await page.goto(`${base}/dashboard?share`);
        await page.getByText("Chat ini buat lead mana?").waitFor({ timeout: 15000 });
      });
      await t.step("make it a new lead and keep the summary", async () => {
        await page.getByRole("button", { name: "+ Lead baru: Kopi Share" }).click();
        await expectText(page, "Ketemu dari 3 pesan");
        await page.getByRole("button", { name: /^Simpan \d bagian ke Kopi Share$/ }).click();
        await fullProfile(page);
        await expectText(page, "Pola chat");
        await expectText(page, "“Bisa minggu depan?”");
      });
    },
  },
  {
    name: "lokasi lead: from an address, then fine-tuned on the map",
    async run(t) {
      const { page } = t;
      await stubMap(page);
      await page.route("**/api/geocode", r => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({
        hits: [{ lat: -6.2001, lng: 106.8166, label: "Kopi Lokasi Flow", address: "Jl. Contoh No. 7, Jakarta" }] }) }));
      await t.step("sign up and add a lead", async () => { await signup(t); await addLead(page, "Lokasi Flow"); });
      await t.step("the lead has no location yet", async () => {
        await page.locator(".lead-row", { hasText: "Lokasi Flow" }).first().click();
        await page.getByText("Belum ada lokasi").first().waitFor();
      });
      await t.step("search the address and pick the result", async () => {
        await page.getByRole("button", { name: "Atur lokasi" }).first().click();
        const sheet = page.getByRole("dialog", { name: "Lokasi lead" });
        await sheet.locator("#geo-addr").fill("Kopi Lokasi Flow Jakarta");
        await sheet.getByRole("button", { name: "Cari", exact: true }).click();
        await t.audit("Lokasi lead sheet with a result");
        await sheet.getByRole("list", { name: "Hasil alamat" }).getByRole("button", { name: /Kopi Lokasi Flow/ }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByText("Jl. Contoh No. 7, Jakarta").first().waitFor();
        await page.getByText(/Muncul di Peta 3D · dari alamat/).first().waitFor();
      });
      await t.step("move the pin on the map", async () => {
        await page.getByRole("button", { name: "Ubah", exact: true }).first().click();
        const sheet = page.getByRole("dialog", { name: "Lokasi lead" });
        await sheet.getByRole("button", { name: "Pakai titik ini" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByText(/Muncul di Peta 3D · ditandai di peta/).first().waitFor();
      });
      await t.step("paste a Google Maps link: the point is read on the phone", async () => {
        await page.getByRole("button", { name: "Ubah", exact: true }).first().click();
        const sheet = page.getByRole("dialog", { name: "Lokasi lead" });
        const link = "https://www.google.com/maps/place/Kopi+Tempel+Flow/@-6.22,106.84,17z/data=!3m1!4b1!8m2!3d-6.2253771!4d106.8487123";
        await sheet.locator("#geo-addr").evaluate((el, text) => {
          const data = new DataTransfer();
          data.setData("text/plain", text);
          el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
        }, link);
        await sheet.getByRole("list", { name: "Hasil alamat" }).getByRole("button", { name: /Kopi Tempel Flow/ }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByText(/Muncul di Peta 3D · dari link peta/).first().waitFor();
      });
    },
  },
  {
    name: "tempel lead: a paste fills the form, a duplicate is offered",
    async run(t) {
      const { page } = t;
      await stubMap(page);
      // The server reads websites (/api/site); flows answer for it, so nothing here leaves the machine.
      await page.route("**/api/site", r => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({
        url: "https://kopisitus.id/", title: "Kopi Situs Flow", name: "Kopi Situs Flow", description: "Kopi susu dan roti di Bintaro",
        email: "halo@kopisitus.id", phone: "6281299990000", instagram: "@kopisitus" }) }));
      const paste = (text) => modal(page).locator("#nl-paste").evaluate((el, value) => {
        const data = new DataTransfer();
        data.setData("text/plain", value);
        el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
      }, text);
      const openForm = async () => { await go(page, "Jualan", "Leads"); await page.getByRole("button", { name: /tambah lead/i }).click(); };
      const saveForm = async () => {
        await modal(page).getByRole("button", { name: "Simpan lead" }).click();
        await page.locator(".modal-overlay").waitFor({ state: "detached", timeout: 10000 });
      };
      await t.step("sign up", () => signup(t));
      await t.step("a Maps share fills name, number, address and the point", async () => {
        await openForm();
        await paste("Kopi Tempel Flow\nJl. Tempel No. 3, Jakarta\nhttps://www.google.com/maps/place/Kopi+Tempel+Flow/@-6.22,106.84,17z/data=!3m1!4b1!8m2!3d-6.2253771!4d106.8487123\nWA 0812 1111 2222");
        await modal(page).getByRole("status").filter({ hasText: "Dari Maps" }).waitFor();
        if (await modal(page).locator("#nl-name").inputValue() !== "Kopi Tempel Flow") throw new Error("name not filled from the Maps share");
        if (await modal(page).locator("#nl-phone").inputValue() !== "081211112222") throw new Error("phone not filled from the Maps share");
        if (await modal(page).locator("#nl-source").inputValue() !== "GMaps") throw new Error("source not set to GMaps");
        await modal(page).getByText(/Jl\. Tempel No\. 3, Jakarta · titik peta ✓/).first().waitFor();
        await t.audit("Tambah lead filled from a pasted Maps share");
        await saveForm();
        await openLeadRow(page, "Kopi Tempel Flow");
        await page.getByText(/Muncul di Peta 3D · dari link peta/).first().waitFor();
      });
      await t.step("a website fills only what's empty; the typed name stays", async () => {
        await closeAll(page);
        await openForm();
        // Typed in Manual, then pasted in Tempel: one form, so the typing stays.
        await way(page, "Manual");
        await modal(page).locator("#nl-name").fill("Nama Ketik Sendiri");
        await way(page, "Tempel");
        await paste("kopisitus.id");
        await modal(page).getByRole("status").filter({ hasText: /Dari website: .*Email ✓/ }).waitFor();
        if (await modal(page).locator("#nl-name").inputValue() !== "Nama Ketik Sendiri") throw new Error("a typed name was overwritten");
        if (await modal(page).locator("#nl-email").inputValue() !== "halo@kopisitus.id") throw new Error("email not filled from the website");
        if (await modal(page).locator("#nl-phone").inputValue() !== "081299990000") throw new Error("phone not filled from the website");
        if (await modal(page).locator("#nl-contact").inputValue() !== "@kopisitus") throw new Error("@handle not filled from the website");
        await saveForm();
      });
      await t.step("the same WhatsApp number offers the lead that's already there", async () => {
        await openForm();
        await way(page, "Manual");
        await modal(page).locator("#nl-phone").fill("+62 812-1111-2222");
        await modal(page).getByText(/Mirip lead yang udah ada: Kopi Tempel Flow \(no HP sama\)/).waitFor();
        await modal(page).getByRole("button", { name: "Buka yang udah ada" }).click();
        await page.locator("#nl-paste").waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: /^Profil Kopi Tempel Flow/ }).waitFor();
      });
    },
  },
  {
    // PRD-022 Q12–Q13: one door with four ways in, at the owner's size
    // (185 leads, 20 Maps results), and nothing comes in twice.
    name: "tambah lead: one door, four ways, nothing twice",
    async run(t) {
      const { page, project } = t;
      const dialog = () => page.getByRole("dialog", { name: "Tambah lead" });
      const open = async () => { await go(page, "Jualan", "Leads"); await page.getByRole("button", { name: /tambah lead/i }).click(); await dialog().waitFor(); };
      const num = (i) => `0816${String(i).padStart(7, "0")}`;
      let searches = 0;
      const place = (i, name, phone) => ({ id: `door${i}`, name, category: "Cafe", address: `Jl. Contoh ${i}`, lat: -6.2, lng: 106.81, phone, website: "", rating: 4.5, reviewCount: 40, mapsUrl: "", reviews: [] });
      await page.route("**/api/places", r => {
        searches++;
        const more = JSON.parse(r.request().postData() || "{}").pageToken;
        const places = more
          ? [place(20, "Cafe Pintu 20", "081777000020"), place(21, "Cafe Pintu 21", "081777000021")]
          : Array.from({ length: 20 }, (_, i) => place(i, `Cafe Pintu ${i}`, `0817770000${String(i).padStart(2, "0")}`));
        if (!more) {
          places[18] = place(18, "USAHA PINTU 7 (cabang)", "+62 816-000-0007");   // a lead already, number spelled differently
          places[19] = place(19, "Kopi Cabang", "081777000019");                   // same name as a lead: maybe a branch
        }
        return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ places, nextPageToken: more ? "" : "next" }) });
      });
      await t.step("sign up with 185 leads", async () => {
        const email = await signup(t);
        const uid = await uidOf(project, email);
        const docs = Array.from({ length: 184 }, (_, i) => [`users/${uid}/leads/door_${i}`, { name: `Usaha Pintu ${i}`, contact: "", source: "Google Maps", status: "Cold", email: "", phone: num(i), category: "F&B", notes: "", lastContact: "", value: 0 }]);
        docs.push([`users/${uid}/leads/door_cabang`, { name: "Kopi Cabang", contact: "", source: "Instagram", status: "Cold", email: "", phone: "", category: "F&B", notes: "", lastContact: "", value: 0 }]);
        await seedDocs(project, docs);
        await page.reload();
        await page.waitForURL("**/dashboard");
      });
      await t.step("Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps", async () => {
        await open();
        const tabs = await dialog().getByRole("tablist", { name: "Cara nambah lead" }).getByRole("tab").allTextContents();
        if (tabs.join("|") !== "Tempel|Manual|Excel|Cari di Maps") throw new Error(`ways: ${tabs.join("|")}`);
        await dialog().getByRole("tab", { name: "Tempel", selected: true }).waitFor();
        await dialog().locator("#nl-paste").waitFor();
        if (await dialog().locator("#nl-name").count()) throw new Error("Tempel shows the empty form before anything is read");
        await t.audit("Tambah lead: Tempel");
      });
      await t.step("Manual: what's typed stays across the ways and a close", async () => {
        await way(page, "Manual");
        await dialog().locator("#nl-name").fill("Kopi Ketik Pintu");
        await way(page, "Excel");
        await way(page, "Manual");
        if (await dialog().locator("#nl-name").inputValue() !== "Kopi Ketik Pintu") throw new Error("lost the typing on a way change");
        await t.audit("Tambah lead: Manual");
        await page.keyboard.press("Escape");
        await dialog().waitFor({ state: "detached" });
        await open();
        if (await dialog().locator("#nl-name").inputValue() !== "Kopi Ketik Pintu") throw new Error("lost the typing on close");
        await dialog().locator("#nl-phone").fill("+62 816 0000 005");
        await dialog().getByText(/Mirip lead yang udah ada: Usaha Pintu 5 \(no HP sama\)/).waitFor();
        await dialog().locator("#nl-phone").fill("081899990001");
        await dialog().getByRole("button", { name: "Simpan lead" }).click();
        await dialog().waitFor({ state: "detached", timeout: 10000 });
        await page.locator("#lead-search").fill("Kopi Ketik Pintu");
        await page.locator(".lead-row", { hasText: "Kopi Ketik Pintu" }).first().waitFor();
        await page.locator("#lead-search").fill("");
      });
      await t.step("Excel: a number already in Leads and a row the file repeats are dobel and stay out", async () => {
        const XLSX = (await import("xlsx")).default;
        const rows = [["Nama Bisnis", "No. HP"], ["Resto Pintu A", "081900000001"], ["Resto Pintu B", "081900000002"], ["Pintu Tiga Lama", "+62 816-000-0003"], ["Resto Pintu A lagi", "0819 0000 0001"], ["Resto Pintu E", "081900000005"]];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), "Leads");
        const file = new URL("./out/door.xlsx", import.meta.url).pathname;
        XLSX.writeFile(wb, file);
        await open();
        await way(page, "Excel");
        await page.locator('input[type="file"][accept*=".xlsx"]').setInputFiles(file);
        const box = dialog().getByRole("region", { name: "Baris dobel" });
        await box.getByText("2 dari 5 baris dobel, jadi dilewati.").waitFor();
        await box.getByText("Pintu Tiga Lama: udah ada di Leads sebagai Usaha Pintu 3 (no HP sama)").waitFor();
        await box.getByText("Resto Pintu A lagi: muncul lagi di file ini (no HP sama)").waitFor();
        await dialog().getByRole("button", { name: "Import 3 lead" }).waitFor();
        await t.audit("Tambah lead: Excel with dobel rows");
        await box.getByRole("checkbox", { name: "Import juga yang dobel" }).check();
        await dialog().getByRole("button", { name: "Import 5 lead" }).waitFor();
        await box.getByRole("checkbox", { name: "Import juga yang dobel" }).uncheck();
        await dialog().getByRole("button", { name: "Import 3 lead" }).click();
        await dialog().getByText("2 baris dobel dilewati.", { exact: false }).waitFor();
        await dialog().getByRole("button", { name: "Selesai" }).click();
        await dialog().waitFor({ state: "detached" });
        await page.locator("#lead-search").fill("Resto Pintu");
        await page.locator(".lead-row", { hasText: "Resto Pintu E" }).first().waitFor();
        if (await page.locator(".lead-row", { hasText: "Resto Pintu A lagi" }).count()) throw new Error("a repeated row came in");
        await page.locator("#lead-search").fill("");
      });
      await t.step("Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest", async () => {
        await open();
        await way(page, "Cari di Maps");
        await dialog().locator("#lf-q").fill("cafe bintaro");
        await dialog().getByRole("button", { name: "Cari", exact: true }).click();
        await dialog().getByRole("article", { name: "Cafe Pintu 0" }).waitFor();
        await dialog().getByText("20 bisnis · 0 dipilih").waitFor();
        const apart = dialog().getByRole("region", { name: "Udah ada di Leads" });
        await apart.getByRole("heading", { name: "Udah ada di Leads · 2" }).waitFor();
        await apart.getByRole("article", { name: "USAHA PINTU 7 (cabang)" }).getByText("udah ada di Leads: Usaha Pintu 7 (no HP sama)").waitFor();
        if (!(await apart.getByRole("checkbox", { name: "Pilih USAHA PINTU 7 (cabang)" }).isDisabled())) throw new Error("a lead already there can be picked");
        await apart.getByRole("article", { name: "Kopi Cabang" }).getByText(/nama sama dengan Kopi Cabang di Leads/).waitFor();
        await t.audit("Tambah lead: Cari di Maps results");
        await dialog().getByRole("button", { name: "Pilih semua yang belum ada (18)" }).click();
        await dialog().getByText("20 bisnis · 18 dipilih").waitFor();
        await apart.getByRole("checkbox", { name: "Pilih Kopi Cabang" }).check();
        await dialog().getByText("20 bisnis · 19 dipilih").waitFor();
      });
      await t.step("results and picks survive a trip to another way; no second paid search", async () => {
        await way(page, "Excel");
        await way(page, "Cari di Maps");
        await dialog().getByText("20 bisnis · 19 dipilih").waitFor();
        await dialog().getByRole("button", { name: "Cari", exact: true }).click();
        await dialog().getByText("20 bisnis · 19 dipilih").waitFor();
        if (searches !== 1) throw new Error(`${searches} searches for one`);
      });
      await t.step("Muat 20 lagi adds unticked results; Pilih semua takes them too", async () => {
        await dialog().getByRole("button", { name: "Muat 20 lagi" }).click();
        await dialog().getByText("22 bisnis · 19 dipilih").waitFor();
        await dialog().getByRole("button", { name: "Pilih semua yang belum ada (20)" }).click();
        await dialog().getByText("22 bisnis · 21 dipilih").waitFor();
        await dialog().getByRole("button", { name: "Simpan 21 jadi lead" }).click();
        await dialog().getByText("21 bisnis masuk Leads.").waitFor();
        await dialog().getByRole("region", { name: "Udah ada di Leads" }).getByRole("heading", { name: "Udah ada di Leads · 22" }).waitFor();
        if (await dialog().getByRole("button", { name: /pilih semua/i }).count()) throw new Error("Pilih semua offered with nothing new");
        await t.audit("Tambah lead: Cari di Maps saved");
      });
      await t.step("at 320 px the four ways fit without sideways scroll", async () => {
        const size = page.viewportSize();
        await page.setViewportSize({ width: 320, height: 640 });
        await page.waitForTimeout(300);
        const bad = await page.evaluate(() => {
          const out = [];
          if (document.documentElement.scrollWidth > 321) out.push(`page ${document.documentElement.scrollWidth}px wide`);
          for (const s of document.querySelectorAll('[aria-label="Cara nambah lead"] [role=tab] > span')) if (s.scrollWidth > s.clientWidth + 1) out.push(`"${s.textContent}" cut off`);
          return out;
        });
        await page.setViewportSize(size);
        if (bad.length) throw new Error(bad.join("; "));
      });
    },
  },
  {
    name: "satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story",
    async run(t) {
      const { page, project } = t;
      const card = (name) => page.locator("article", { has: page.locator(".lead-row", { hasText: name }) });
      await t.step("sign up, with leads imported before 29 Okt and one offer out", async () => {
        const email = await signup(t);
        const uid = await uidOf(project, email);
        if (!uid) throw new Error(`no emulator user for ${email}`);
        const lead = (name, more) => ({ name, contact: "", source: "Google Maps", status: "Cold", email: "", phone: "081234560001", category: "Health", notes: "", lastContact: daysAgo(8), value: 0, ...more });
        await seedDocs(project, [
          [`users/${uid}/leads/fn_stamped`, lead("Yoga Stempel", { geo: { lat: -6.2, lng: 106.8, by: "maps" } })],
          [`users/${uid}/leads/fn_nonum`, lead("Yoga Tanpa Nomor", { phone: "" })],
          [`users/${uid}/leads/fn_offer`, lead("Yoga Ditawar", { phone: "081234560002", status: "Warm", lastContact: daysAgo(3) })],
          [`users/${uid}/quotes/fn_q1`, {
            number: "Q-FUNNEL-1", leadId: "fn_offer", leadName: "Yoga Ditawar", contact: "", phone: "", items: [{ name: "Paket foto", qty: 1, price: 1_500_000, description: "" }],
            discount: 0, dpPercent: 50, notes: "", date: daysAgo(2), validUntil: daysAgo(-12), status: "Terkirim", sentAt: daysAgo(2),
          }],
          [`users/${uid}/pitchTemplates/fn_intro`, { title: "Kenalan buat studio yoga", body: "Halo {nama}, aku fotografer di Bintaro.", stage: "intro" }],
        ]);
        await page.reload();
        await page.waitForURL("**/dashboard");
      });
      await t.step("a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro", async () => {
        await go(page, "Jualan", "Leads");
        await card("Yoga Stempel").getByText("Belum dikontak", { exact: true }).waitFor();
        await card("Yoga Stempel").getByRole("button", { name: "Kirim intro: Yoga Stempel" }).waitFor();
        await page.getByRole("group", { name: "Tampilan cepat" }).getByRole("button", { name: /^Belum dikontak 2/ }).waitFor();
        await t.audit("Leads: status, what's missing, one button");
      });
      await t.step("no number: the card says so and asks for it", async () => {
        await card("Yoga Tanpa Nomor").getByText("Kurang: No HP, Lokasi").waitFor();
        await card("Yoga Tanpa Nomor").getByRole("button", { name: "Tambah nomor: Yoga Tanpa Nomor" }).click();
        await page.getByRole("dialog", { name: "Profil", exact: true }).waitFor();
        await closeAll(page);
      });
      await t.step("Kirim intro opens the scripts on Intro, not Follow-up", async () => {
        await card("Yoga Stempel").getByRole("button", { name: "Kirim intro: Yoga Stempel" }).click();
        const picker = page.getByRole("dialog", { name: /^Pesan ke / });
        const change = picker.getByRole("button", { name: "Ganti script" });
        if (await change.isVisible()) await change.click();
        await picker.getByRole("radio", { name: /Intro/ }).and(page.locator('[aria-checked="true"]')).waitFor();
        await picker.getByRole("button", { name: /Kenalan buat studio yoga/ }).waitFor();
        await closeAll(page);
      });
      await t.step("the lead's page: where it stands, the next message, and Riwayat opens the offer", async () => {
        await openLeadRow(page, "Yoga Ditawar");
        const sheet = page.getByRole("dialog", { name: /^Profil Yoga Ditawar/ });
        await sheet.getByText("Penawaran terkirim").waitFor();
        await sheet.getByRole("heading", { name: /^Pesan berikutnya/ }).waitFor();
        await sheet.getByText("1 penawaran").waitFor();
        await t.audit("A lead's worksheet with its Riwayat");
        await sheet.getByRole("button", { name: /^Buka Penawaran Q-FUNNEL-1/ }).click();
        await page.locator(".sp-print-head").waitFor();
        await closeAll(page);
      });
      await t.step("search finds the customer by the offer's number", async () => {
        await go(page, "Jualan", "Leads");
        await page.locator("#lead-search").fill("Q-FUNNEL-1");
        await page.locator(".lead-row", { hasText: "Yoga Ditawar" }).waitFor();
        await page.locator(".lead-row", { hasText: "Yoga Stempel" }).waitFor({ state: "detached" });
      });
    },
  },
  {
    name: "sehari kerja: an owner's day, measured",
    async run(t) {
      const { page, project } = t;
      page.setDefaultTimeout(8000);
      const out = [];
      await page.addInitScript(() => { window.__tapN = 0; addEventListener("click", () => window.__tapN++, true); });
      await page.context().route(/wa\.me|api\.whatsapp\.com/, r => r.fulfill({ status: 200, contentType: "text/html", body: "ok" }));
      const taps = () => page.evaluate(() => window.__tapN || 0);
      // A job over `most` taps fails like a dead end does.
      const job = async (name, fn, most) => {
        const a = await taps(), t0 = Date.now();
        let note = "";
        try { note = (await fn()) || ""; } catch (e) { note = `BUNTU: ${e.message.split("\n")[0]}`; await closeAll(page); }
        const n = (await taps()) - a;
        if (most && n > most) note = `BUNTU: ${n} tap, batasnya ${most}`;
        out.push({ name, taps: n, sec: Math.round((Date.now() - t0) / 100) / 10, note });
      };
      const sendWa = async () => {
        const picker = page.getByRole("dialog", { name: /^Pesan ke / });
        const [pop] = await Promise.all([page.waitForEvent("popup"), picker.getByRole("link", { name: "Kirim di WhatsApp" }).click()]);
        await pop.close();
      };
      // WhatsApp sent, you say so, and it's logged.
      const sentWa = () => page.getByRole("dialog", { name: /^Pesan ke / }).getByRole("button", { name: /^Udah, (catat|selesai dulu)$/ }).click();
      // The close names where it goes back to: Beranda, Hunting or Leads (PRD-026).
      const closeLead = async () => { await page.getByRole("dialog", { name: /^Profil / }).getByRole("button", { name: /^Kembali ke / }).first().click(); await page.getByRole("dialog", { name: /^Profil / }).waitFor({ state: "detached" }); };
      const views = () => page.getByRole("group", { name: "Tampilan cepat" });
      await t.step("sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package", async () => {
        const email = await signup(t);
        const uid = await uidOf(project, email);
        const u = `users/${uid}`;
        const docs = [];
        for (let i = 0; i < 130; i++) docs.push([`${u}/leads/gm_${i}`, { name: `Studio Yoga ${i}`, contact: "", source: "Google Maps", status: "Cold", email: "", phone: i % 8 === 7 ? "" : `08120000${String(i).padStart(4, "0")}`, category: "Health", notes: "", lastContact: daysAgo(8), value: 0, ...(i % 2 ? { geo: { lat: -6.2, lng: 106.8, by: "maps" } } : {}) }]);
        for (let i = 0; i < 12; i++) docs.push([`${u}/leads/rp_${i}`, { name: `Kopi Bales ${i}`, contact: "", source: "Threads", status: "Warm", email: "", phone: `08130000${String(i).padStart(4, "0")}`, category: "F&B", notes: "", lastContact: daysAgo(2), lastReplyAt: daysAgo(1), value: 0 }]);
        for (const [id, stage, title] of [["intro", "intro", "Kenalan singkat"], ["fu", "followup", "Follow-up santai"], ["gali", "gali", "Tanya kebutuhan"], ["off", "offering", "Kirim paket"]]) docs.push([`${u}/pitchTemplates/${id}`, { title, body: "Halo {nama}, aku fotografer di Bintaro.", stage }]);
        docs.push([`${u}/services/pkg`, { name: "Foto 1 Jam", category: "F&B", price: 300000, unit: "per sesi", description: "40 foto edit" }]);
        await seedDocs(project, docs);
        await page.reload();
        await page.waitForURL("**/dashboard");
      });
      await t.step("walk the day", async () => {
        await job("1. Pagi: siapa yang bales", async () => {
          await go(page, "Hunting");
          await page.getByRole("button", { name: /^\d+ perlu dibales$/ }).click();
          return (await views().getByRole("button", { name: /^Dibales/ }).textContent()).trim();
        });
        await job("2. Balas satu orang", async () => {
          await page.getByRole("button", { name: /^Balas: / }).first().click();
          await sendWa();
          await sentWa();
          await closeLead();
        });
        // PRD-022 Fase 1: 12 in a row, 2 taps each, never back to the list.
        await job("3. Intro 12 lead dari Maps", async () => {
          await views().getByRole("button", { name: /^Belum dikontak/ }).click();
          const before = (await views().getByRole("button", { name: /^Belum dikontak/ }).textContent()).trim();
          await page.getByRole("button", { name: /^Kirim intro: / }).first().click();
          for (let i = 0; i < 12; i++) {
            await sendWa();
            await page.getByRole("dialog", { name: /^Pesan ke / }).getByRole("button", { name: /^Udah, lanjut ke / }).click();
            await page.getByText("Pesannya udah kekirim?").waitFor({ state: "detached" });
          }
          await closeAll(page);
          const after = (await views().getByRole("button", { name: /^Belum dikontak/ }).textContent()).trim();
          return `${before} → ${after}`;
        }, 27);
        // A DM counts once you say it went out (PRD-022 Fase 5), not on Copy.
        await job("3b. DM satu prospek dari Hunting", async () => {
          const count = async () => Number((await page.getByRole("button", { name: /^Hari ini \d+ dari \d+ pesan/ }).getAttribute("aria-label")).match(/^Hari ini (\d+)/)[1]);
          await go(page, "Hunting");
          await pane(page, "Prospek");
          await page.locator("#hunt-search").fill("@kopisore");
          await page.locator("#hunt-search").press("Enter");
          await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@kopisore");
          const before = await count();
          await page.getByRole("button", { name: "Copy", exact: true }).first().click();
          const ask = page.getByRole("group", { name: "Konfirmasi kiriman" });
          await ask.waitFor();
          if (await count() !== before) throw new Error("Copy counted before Udah");
          await ask.getByRole("button", { name: "Udah, catat" }).click();
          await page.waitForFunction((n) => /^Hari ini (\d+)/.exec(document.querySelector('[aria-label^="Hari ini "][aria-label*=" pesan"]')?.getAttribute("aria-label") || "")?.[1] === String(n), before + 1);
          await page.getByRole("button", { name: "Kembali ke daftar" }).click();
          return `${before} → ${before + 1}`;
        });
        await job("4. Cari lead di Hunting", async () => {
          await pane(page, "Prospek");
          await page.locator("#hunt-search").fill("Studio Yoga 120");
          await page.getByRole("group", { name: "Ada di Leads" }).getByRole("button", { name: /Studio Yoga 120/ }).waitFor();
          await page.locator("#hunt-search").press("Enter");
          await page.getByRole("dialog", { name: /^Profil Studio Yoga 120/ }).waitFor();
          if ((await page.locator("#hunt-target").count()) && (await page.locator("#hunt-target").inputValue())) throw new Error("a known lead became a new target");
          await closeLead();
        }, 3);
        await job("5. Import 20 dari Excel", async () => {
          const XLSX = (await import("xlsx")).default;
          // 20 new, and one already a lead under another name, its number spelled differently.
          const rows = [["Nama Bisnis", "No. HP", "Kategori"], ...Array.from({ length: 20 }, (_, i) => [`Resto Excel ${i}`, `08140000${String(i).padStart(4, "0")}`, "F&B"]), ["Yoga Dua Lama", "+62 812-0000-0002", "Health"]];
          const wb = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), "Leads");
          const file = new URL("./out/day.xlsx", import.meta.url).pathname;
          XLSX.writeFile(wb, file);
          await go(page, "Jualan", "Leads");
          await page.getByRole("button", { name: /tambah lead/i }).click();
          await way(page, "Excel");
          await page.locator('input[type="file"][accept*=".xlsx"]').setInputFiles(file);
          const flagged = modal(page).getByText(/Yoga Dua Lama: udah ada di Leads sebagai Studio Yoga 2 \(no HP sama\)/);
          await flagged.waitFor();
          await modal(page).getByRole("button", { name: "Import 20 lead" }).click();
          const said = (await modal(page).getByText(/baris dobel dilewati/).textContent()).trim();
          await page.getByRole("button", { name: "Selesai" }).click();
          return `nomor sama beda ejaan ditandai dobel: 1 · ${said}`;
        }, 6);
        await job("6. Cari di Maps, simpan 20", async () => {
          const place = (i, name, phone) => ({ id: `p${i}`, name, category: "Cafe", address: `Jl. Contoh ${i}`, lat: -6.2, lng: 106.81, phone, website: i % 2 ? `https://cafe${i}.id` : "", rating: 4.6, reviewCount: 200, mapsUrl: "", reviews: [] });
          const places = Array.from({ length: 20 }, (_, i) => place(i, `Cafe Maps ${i}`, `08150000${String(i).padStart(4, "0")}`));
          places[19] = place(19, "STUDIO YOGA 1 Bintaro", "0812 0000 0001");   // already a lead, spelled differently
          await page.route("**/api/places", r => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ places, nextPageToken: "" }) }));
          await go(page, "Beranda");
          await page.getByRole("region", { name: "Cari calon klien" }).getByRole("button", { name: "Cari di Maps" }).click();
          const sheet = page.getByRole("dialog", { name: "Tambah lead" });
          await sheet.locator("#lf-q").fill("cafe bintaro");
          await sheet.getByRole("button", { name: "Cari", exact: true }).click();
          await sheet.getByRole("article", { name: "Cafe Maps 0" }).waitFor();
          const boxes = sheet.getByRole("checkbox", { name: /^Pilih / });
          const n = await boxes.count();
          let ticked = 0;
          for (let i = 0; i < n; i++) if (await boxes.nth(i).isChecked()) ticked++;
          if (ticked) throw new Error(`${ticked} dicentang otomatis`);
          const selectAll = await sheet.getByRole("button", { name: /pilih semua/i }).count();
          if (!selectAll) throw new Error("tidak ada tombol pilih semua");
          const dupMarked = await sheet.getByRole("region", { name: "Udah ada di Leads" }).getByRole("article", { name: "STUDIO YOGA 1 Bintaro" }).getByText(/udah ada di Leads: Studio Yoga 1 \(no HP sama\)/).count();
          if (!dupMarked) throw new Error("nomor sama beda ejaan tidak ditandai dobel");
          await sheet.getByRole("button", { name: "Pilih semua yang belum ada (19)" }).click();
          await sheet.getByRole("button", { name: "Simpan 19 jadi lead" }).click();
          await sheet.getByText("19 bisnis masuk Leads.").waitFor();
          await closeAll(page);
          return `tombol pilih semua: ${selectAll} · centang manual: 0 · nomor sama beda ejaan ditandai dobel: ${dupMarked}`;
        }, 6);
        await job("7. Catat: dia bales", async () => {
          await go(page, "Jualan", "Leads");
          await views().getByRole("button", { name: /^Dikontak/ }).click();
          await page.locator(".lead-row").first().click();
          await page.getByRole("dialog", { name: /^Profil / }).waitFor();
          await page.getByRole("button", { name: "Mereka bales hari ini" }).click();
          await closeLead();
        });
        await job("8. Bikin penawaran dari lead", async () => {
          await views().getByRole("button", { name: /^Dibales/ }).click();
          await page.locator(".lead-row").first().click();
          await page.getByRole("dialog", { name: /^Profil / }).getByRole("button", { name: "Penawaran", exact: true }).click();
          await page.locator("#doc-client").waitFor();
          await page.getByLabel("Tambah dari paket").selectOption({ index: 1 });
          await page.getByRole("button", { name: "Simpan", exact: true }).click();
          await page.locator("#doc-client").waitFor({ state: "detached" });
        });
        await job("8b. Kirim penawaran", async () => {
          await page.getByRole("button", { name: "Kirim penawaran" }).click();
          const sheet = page.getByRole("dialog", { name: "Kirim penawaran" });
          await sheet.getByRole("button", { name: "Bagikan PDF" }).click();
          await sheet.getByText(/tercatat terkirim/).waitFor();
          await sheet.getByRole("button", { name: "Selesai" }).click();
          await sheet.waitFor({ state: "detached" });
        });
        await job("8c. Disetujui, bikin invoice DP", async () => {
          await page.getByRole("button", { name: "✓ Disetujui" }).click();
          await page.getByRole("button", { name: /^Buat invoice/ }).first().click();
          await go(page, "Jualan", "Invoice");
          await page.getByRole("button", { name: "Terbitkan" }).first().waitFor();
        });
        // After the yes (peta kreatif): the job on the accepted quote, from the
        // session brief to the client saying they have the results.
        await job("8d. Abis disetujui: brief sesi, revisi, kirim hasil", async () => {
          await go(page, "Jualan", "Penawaran");
          const panel = page.getByRole("group", { name: /^Pengerjaan / }).first();
          await panel.getByRole("button", { name: "Brief sesi" }).click();
          const sheet = page.getByRole("dialog", { name: /^Brief sesi / });
          await sheet.getByText(/^BRIEF SESI/).waitFor();
          await sheet.getByRole("button", { name: "Selesai" }).click();
          await sheet.waitFor({ state: "detached" });
          await panel.getByRole("button", { name: "+ Revisi" }).click();
          await panel.getByText(/^Revisi 1/).waitFor();
          await panel.getByRole("button", { name: "Tandai hasil terkirim" }).click();
          await panel.getByRole("button", { name: "✓ Klien udah terima" }).click();
          await panel.getByText(/^Diterima/).waitFor();
          return (await panel.getByRole("button", { name: /^Minta testimoni/ }).count()) ? "minta testimoni siap" : "tombol minta testimoni ga ada";
        });
        await job("9. Paket 300rb, kamera 15 juta", async () => {
          await go(page, "Jualan", "Paket");
          await page.getByRole("button", { name: "+ Paket" }).click();
          const ins = modal(page).locator("input");
          await ins.nth(0).fill("Paket Kamera"); await ins.nth(1).fill("300000");
          await page.locator("#svc-cost").fill("15000000");
          const warned = (await modal(page).getByText(/penyusutan|harga beli|per job|alat/i).count());
          await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
          const line = await page.getByText(/^Modal .* margin/).first().textContent();
          return `${line.trim()} · ada peringatan/arah ke penyusutan: ${warned}`;
        });
        await job("9b. Jalur penyusutan yang bener", async () => {
          await page.getByRole("button", { name: "+ Komponen" }).click();
          await page.locator("#cmp-kind").selectOption("Alat");
          await page.getByText("Alat punya sendiri: modal dari penyusutan").click();
          const per = await page.getByLabel(/Harga beli/).count();
          await page.keyboard.press("Escape");
          await closeAll(page);
          const canAttach = await page.locator("#svc-components, [aria-label*='Komponen paket']").count();
          return `form penyusutan ada: ${per} · paket bisa dipasangi komponen: ${canAttach}`;
        });
        // One honest number (PRD-022 Fase 5): 1 reply + 12 intros from Leads + 1 DM
        // from Hunting, the same on Beranda, on Hunting and in Log aktivitas,
        // and the WhatsApp intros read as Outreach, not Catatan.
        await job("10. Sore: berapa kekirim hari ini", async () => {
          const want = 14;
          await go(page, "Beranda");
          const beranda = Number((await page.getByRole("region", { name: "Hunting hari ini" }).innerText()).match(/(\d+)\/\d+ terkirim hari ini/)[1]);
          await go(page, "Hunting");
          const hunting = Number((await page.getByRole("button", { name: /^Hari ini \d+ dari \d+ pesan/ }).getAttribute("aria-label")).match(/^Hari ini (\d+)/)[1]);
          await go(page, "Tim", "Log aktivitas");
          const recap = Number((await page.getByLabel("Rekap hari ini").innerText()).match(/(\d+) terkirim/)[1]);
          const kinds = page.getByRole("group", { name: "Jenis kerjaan" });
          await kinds.getByRole("button", { name: /^Outreach/ }).click();
          const day = page.getByRole("region", { name: "Hari ini" });
          await day.getByText(/^WhatsApp ke Studio Yoga/).first().waitFor();
          const listed = await day.getByRole("listitem").count();
          await kinds.getByRole("button", { name: /^Outreach/ }).click();
          const notes = Number((await kinds.getByRole("button", { name: /^Catatan/ }).textContent()).match(/\d+/)?.[0] || 0);
          const got = `Beranda ${beranda} · Hunting ${hunting} · Log aktivitas ${recap}, daftar Outreach ${listed} · Catatan ${notes}`;
          if (![beranda, hunting, recap, listed].every(n => n === want) || notes) throw new Error(`${got}; mestinya ${want} semua dan Catatan 0`);
          return got;
        });
      });
      const { writeFileSync } = await import("node:fs");
      writeFileSync(new URL(`./out/day-${process.env.DESKTOP ? "desktop" : "phone"}.json`, import.meta.url).pathname, JSON.stringify(out, null, 1));
      const stuck = out.filter(j => j.note.startsWith("BUNTU"));
      if (stuck.length) throw new Error(stuck.map(j => `${j.name}: ${j.note}`).join(" · "));
    },
  },
  {
    name: "antrean kirim: prepared messages, one by one, capped by today's target",
    async run(t) {
      const { page } = t;
      await page.context().route(/wa\.me|api\.whatsapp\.com/, r => r.fulfill({ status: 200, contentType: "text/html", body: "ok" }));
      const lead = (name, n, extra = {}) => ({ name, contact: "", phone: `08120000010${n}`, email: "", category: "F&B", source: "GMaps", status: "Cold", notes: "", value: 0, lastContact: "", draft: { text: `Halo ${name}, lagi butuh foto?`, at: n }, ...extra });
      const sheet = page.getByRole("dialog", { name: "Antrean kirim" });
      await t.step("only leads with a message, a number and an open deal are queued", async () => {
        const u = `users/${await uidOf(t.project, await signup(t))}`;
        await seedDocs(t.project, [
          [`${u}/leads/q_1`, lead("Kopi Satu", 1)], [`${u}/leads/q_2`, lead("Kopi Dua", 2)], [`${u}/leads/q_3`, lead("Kopi Tiga", 3)],
          [`${u}/leads/q_4`, lead("Kopi Gugur", 4, { status: "Lost" })], [`${u}/leads/q_5`, lead("Tanpa Nomor", 5, { phone: "" })],
        ]);
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: /^Antrean kirim 3$/ }).click();
        await sheet.getByText("1 dari 3").waitFor();
        await t.audit("Antrean kirim: pesan");
      });
      await t.step("WhatsApp opens on their number with the edited text; Udah goes to the next lead", async () => {
        await sheet.getByLabel("Isi pesan, bisa diedit").fill("Halo Kopi Satu, versi edit");
        const link = sheet.getByRole("link", { name: "Buka di WhatsApp" });
        const href = decodeURIComponent(await link.getAttribute("href"));
        if (href !== "https://wa.me/6281200000101?text=Halo Kopi Satu, versi edit") throw new Error(`wrong link: ${href}`);
        const [pop] = await Promise.all([page.waitForEvent("popup"), link.click()]); await pop.close();
        await t.audit("Antrean kirim: udah kekirim?");
        await sheet.getByRole("button", { name: "Udah, lanjut ke Kopi Dua" }).click();
        await sheet.getByText("2 dari 3").waitFor();
      });
      await t.step("Belum records nothing; Hapus pesan and Lewati dulu move on", async () => {
        const [pop] = await Promise.all([page.waitForEvent("popup"), sheet.getByRole("link", { name: "Buka di WhatsApp" }).click()]); await pop.close();
        await sheet.getByRole("button", { name: "Belum, balik ke pesan" }).click();
        await sheet.getByRole("button", { name: "Hapus pesan" }).click();
        await sheet.getByText("3 dari 3").waitFor();
        await sheet.getByRole("button", { name: "Lewati dulu" }).click();
        await sheet.getByText("1 kekirim. Kalau ada yang bales, tandai di lead-nya.").waitFor();
        await sheet.getByRole("button", { name: "Selesai" }).click();
      });
      await t.step("one is left, and exactly one send was recorded", async () => {
        await page.getByRole("button", { name: /^Antrean kirim 1$/ }).waitFor();
        await page.getByRole("group", { name: "Tampilan cepat" }).getByRole("button", { name: /^Dikontak\s*1$/ }).waitFor();
      });
    },
  },
  {
    name: "jurus: an opener for their type of business, and a reply to their pushback",
    async run(t) {
      const { page } = t;
      let u;
      await t.step("the day fills its own queue: the studio says hello and asks about their kind of photos", async () => {
        u = `users/${await uidOf(t.project, await signup(t))}`;
        await seedDocs(t.project, [
          [`${u}/settings/business`, { name: "BeUntamed", kind: "foto-video", brands: [{ name: "Contoh Food", sells: "foto menu", markets: ["menu"], link: "https://menu.test" }] }],
          [`${u}/services/svc_j`, { name: "Paket Contoh", category: "Foto", unit: "per project", price: 700000, description: "" }],
          [`${u}/pitchTemplates/tpl_other`, { stage: "intro", title: "Intro olahraga", brand: "untmd-sports", body: "Halo {nama}, cek https://olahraga.test ya" }],
          [`${u}/pitchTemplates/tpl_own`, { stage: "intro", title: "Intro menu", brand: "visufavor", isDefault: true, body: "Halo {nama}, cek https://menu.test ya" }],
          [`${u}/leads/j_1`, { name: "Contoh Yoga", contact: "", phone: "081200000201", email: "", category: "Studio Yoga", source: "GMaps", status: "Cold", notes: "", value: 0, lastContact: "", profile: { pain: "Keluhan soal foto/tampilan beda" } }],
          ...[["j_2", "Kue Contoh", "081200000202", "Toko Kue"], ["j_3", "Kue Kembar", "0812-0000-0202", "Toko Kue"], ["j_4", "Kopi Kantor", "0217000001", "Kedai Kopi"], ["j_5", "PT Contoh", "081200000205", "Lainnya"]]
            .map(([id, name, phone, category]) => [`${u}/leads/${id}`, { name, contact: "", phone, email: "", category, source: "GMaps", status: "Cold", notes: "", value: 0, lastContact: "" }]),
        ]);
        // Lini bisnis: the studio's own business joins the one for food.
        await page.getByRole("button", { name: "Profil dan pengaturan" }).click();
        // The seed went in behind the app's back: open the form once the app has it.
        await page.getByRole("button", { name: /^Profil bisnis.*BeUntamed/ }).click();
        const biz = page.getByRole("dialog", { name: "Profil bisnis" });
        await biz.getByLabel("Nama lini 1").waitFor();
        await biz.getByRole("button", { name: "+ Tambah lini bisnis" }).click();
        await biz.getByLabel("Nama lini 2").fill("BeUntamed");
        await biz.getByLabel("Jualan jasa apa").nth(1).fill("foto kelas & event");
        await biz.getByLabel("Link situs").nth(1).fill("studio.test");
        await biz.getByRole("group", { name: "Pasar lini 2" }).getByRole("button", { name: "Yoga & kelas" }).click();
        await biz.getByRole("button", { name: "+ Contoh kerjaan" }).nth(1).click();
        const work = biz.getByRole("group", { name: "Contoh kerjaan 1, lini 2" });
        await work.getByLabel("Contoh kerjaan 1").fill("acara yoga Contoh");
        await work.getByLabel("Link contohnya").fill("studio.test/yoga");
        await t.audit("Profil bisnis: Lini bisnis");
        await biz.getByRole("button", { name: "Simpan profil bisnis" }).click();
        await biz.waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: "Profil & Pengaturan" }).getByRole("button", { name: "Tutup" }).click();
        await go(page, "Jualan", "Leads");
        // The day's queue fills itself: mobile numbers once each, types it has an opener for.
        await page.getByRole("button", { name: /^Antrean kirim 2$/ }).click();
        const queue = page.getByRole("dialog", { name: "Antrean kirim" });
        const first = await queue.getByLabel("Isi pesan, bisa diedit").inputValue();
        if (!/dari BeUntamed[\s\S]*Contoh Yoga/.test(first) || !first.includes("acara yoga Contoh: https://studio.test/yoga") || /Rp|harga/i.test(first)) throw new Error(`wrong message: ${first}`);
        await queue.getByRole("button", { name: "Lewati dulu" }).click();
        const second = await queue.getByLabel("Isi pesan, bisa diedit").inputValue();
        if (!/foto menu di Kue Contoh/.test(second) || !second.includes("https://menu.test") || /Rp|harga/i.test(second)) throw new Error(`wrong message: ${second}`);
        await queue.getByRole("button", { name: "Hapus pesan" }).click();
        await queue.getByRole("button", { name: "Selesai" }).click();
        // Taken off: that lead stays out; its twin number takes the place.
        await page.getByRole("button", { name: /^Antrean kirim 2$/ }).waitFor();
        await page.getByRole("button", { name: "Buka lead Contoh Yoga" }).click();
        const next = page.getByRole("region", { name: /^Pesan berikutnya: Intro/ });
        await next.getByText("Kenalan: foto kelas").waitFor();
        await next.getByRole("button", { name: "Tulis pesan" }).click();
        // The script goes in once the scripts and business have loaded.
        await page.waitForFunction(() => document.querySelector("#cp-text")?.value.length > 40);
        const text = await page.getByLabel("Isi pesan, bisa diedit").inputValue();
        if (!/dari BeUntamed[\s\S]*foto kelas di Contoh Yoga/.test(text) || !text.includes("acara yoga Contoh: https://studio.test/yoga") || /Rp|harga|keluh/i.test(text)) throw new Error(`wrong opener: ${text}`);
        await page.getByRole("dialog", { name: "Pesan ke Contoh Yoga" }).getByRole("button", { name: /^(Tutup|Selesai|Batal|×)/ }).first().click();
      });
      await t.step("they do it themselves: the reply asks when they need it; a price comes only when asked", async () => {
        await page.getByRole("button", { name: "Mereka bales hari ini" }).click();
        await page.getByRole("group", { name: "Jawaban mereka" }).waitFor();
        await t.audit("Mereka jawab apa?");
        await page.getByRole("button", { name: "Foto sendiri" }).click();
        const reply = () => page.getByLabel("Isi pesan, bisa diedit").inputValue();
        let text = await reply();
        if (!/kelas baru/.test(text) || /Rp|harga/i.test(text)) throw new Error(`wrong reply: ${text}`);
        await page.getByRole("dialog", { name: "Pesan ke Contoh Yoga" }).getByRole("button", { name: /^(Tutup|Selesai|Batal|×)/ }).first().click();
        await page.getByRole("button", { name: "Mereka bales hari ini" }).click();
        await page.getByRole("button", { name: "Nanya harga" }).click();
        text = await reply();
        if (!/Mulai dari Rp\s700\.000/.test(text)) throw new Error(`wrong reply: ${text}`);
      });
    },
  },
  {
    name: "rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first",
    async run(t) {
      const { page } = t;
      await page.context().route(/wa\.me|api\.whatsapp\.com/, r => r.fulfill({ status: 200, contentType: "text/html", body: "ok" }));
      const island = async () => Number((await page.getByRole("button", { name: /^Hari ini \d+ dari \d+ pesan/ }).getAttribute("aria-label")).match(/^Hari ini (\d+)/)[1]);
      await t.step("rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas", async () => {
        const email = await signup(t);
        const uid = await uidOf(t.project, email);
        const u = `users/${uid}`;
        await seedDocs(t.project, [
          [`${u}/hunts/hunt_old`, { target: "@kopilama", platform: "IG", templateId: "x", templateTitle: "Intro lama", status: "Terkirim", note: "", date: daysAgo(0), createdAt: Date.now() - 60000 }],
          [`${u}/outreach/out_old`, { leadName: "Warung Lama", type: "WhatsApp", date: daysAgo(0), subject: "Intro", status: "Replied", opens: 0, clicks: 0 }],
          [`${u}/leads/fu_rekap`, { name: "Bakso Rekap", contact: "", phone: "081200000009", email: "", category: "F&B", source: "Referral", status: "Warm", notes: "", value: 0, lastContact: daysAgo(4), nextAction: "Tanya jadwal", nextActionDate: daysAgo(0) }],
        ]);
        await go(page, "Hunting");
        await page.waitForFunction(() => document.querySelector('[aria-label^="Hari ini 2 dari"]'));
      });
      await t.step("Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it", async () => {
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: /Follow-up beruntun/ }).click();
        const sheet = page.getByRole("dialog", { name: "Follow-up beruntun" });
        const chat = async () => { const [pop] = await Promise.all([page.waitForEvent("popup"), sheet.getByRole("link", { name: "Chat WhatsApp" }).click()]); await pop.close(); };
        await chat();
        const ask = sheet.getByRole("group", { name: "Konfirmasi kiriman" });
        await ask.getByText("Pesannya udah kekirim?").waitFor();
        await t.audit("Follow-up beruntun: udah kekirim?");
        await ask.getByRole("button", { name: "Belum, balik" }).click();
        await chat();
        await ask.getByRole("button", { name: "Udah, catat" }).click();
        await sheet.getByText("✓ Kecatat kekirim hari ini").waitFor();
        // No answer yet: put off, and the chat still counts.
        await sheet.getByRole("button", { name: "Besok" }).click();
        await sheet.getByRole("button", { name: "Tutup" }).first().click();
        await sheet.waitFor({ state: "detached" });
        await go(page, "Beranda");
        await page.getByRole("region", { name: "Hunting hari ini" }).getByText(/^3\/12 terkirim hari ini/).waitFor();
      });
      await t.step("Log aktivitas: the same 3, the chats read as Outreach", async () => {
        await go(page, "Tim", "Log aktivitas");
        await page.getByLabel("Rekap hari ini").getByText("3", { exact: true }).waitFor();
        const kinds = page.getByRole("group", { name: "Jenis kerjaan" });
        await kinds.getByRole("button", { name: /^Outreach 3/ }).click();
        const day = page.getByRole("region", { name: "Hari ini" });
        await day.getByText("WhatsApp ke Bakso Rekap").waitFor();
        await day.getByText("DM ke @kopilama").waitFor();
        await t.audit("Log aktivitas: rekap");
      });
      await t.step("Performa answers first: the week's numbers, then which message works, then the tools", async () => {
        await go(page, "Hunting");
        if (await island() !== 3) throw new Error(`Hunting says ${await island()}`);
        await pane(page, "Performa");
        const strip = page.getByRole("definition").first();
        await page.getByLabel("7 hari terakhir").getByText("Terkirim, 7 hari").waitFor();
        const order = await page.evaluate(() => {
          const at = (el) => (el ? el.getBoundingClientRect().top + scrollY : -1);
          const byText = (re) => [...document.querySelectorAll("#hpane-performa div")].find(d => re.test(d.textContent || "") && d.children.length === 0);
          return [at(document.querySelector('[aria-label="7 hari terakhir"]')), at(byText(/^Pesan mana yang works\?$/)), at(document.querySelector("#kampanye"))];
        });
        if (!(order[0] >= 0 && order[0] < order[1] && order[1] < order[2])) throw new Error(`order ${order.join(" · ")}`);
        if ((await strip.textContent()).trim() !== "3") throw new Error(`Terkirim 7 hari: ${await strip.textContent()}`);
        await t.audit("Performa");
      });
    },
  },
  {
    name: "Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is",
    async run(t) {
      const { page, project } = t;
      const kinds = () => page.getByRole("radiogroup", { name: "Jenis bisnis" });
      const openProfile = async () => {
        await page.getByRole("button", { name: "Profil dan pengaturan" }).click();
        await page.getByRole("button", { name: /^Profil bisnis/ }).click();
        await kinds().waitFor();
      };
      const closeProfile = async (button) => {
        await page.getByRole("button", { name: button }).click();
        await page.locator("#biz-name").waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: "Profil & Pengaturan" }).getByRole("button", { name: "Tutup" }).click();
      };
      const pitch = () => page.locator(".modal-overlay").last();
      let uid;
      await t.step("a new account: no kind picked yet, no studio logos, neutral first DMs", async () => {
        const email = await signup(t);
        uid = await uidOf(project, email);
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: /Quick Pitch/ }).click();
        await pitch().getByText(/^Halo kak! Aku buka jasa yang bisa bantu kebutuhan kamu/).waitFor();
        if (await pitch().getByText(/foto menu|fotografer/).count()) throw new Error("a new account's first DM talks photography");
        await pitch().getByRole("button", { name: "Tutup" }).click();
        await openProfile();
        if (await kinds().getByRole("radio", { checked: true }).count()) throw new Error("a kind was picked for a new account");
        if (await page.getByRole("button", { name: /^Pakai logo/ }).count()) throw new Error("someone else's brand logo is offered");
        await t.audit("Profil bisnis: Jenis bisnis");
      });
      await t.step("pick Desain: its packages and first DMs come in on save", async () => {
        await kinds().getByRole("radio", { name: /^Desain/ }).click();
        await page.getByRole("status").filter({ hasText: "Paket dan script contoh Desain ditambahin waktu disimpan" }).waitFor();
        if ((await page.locator("#biz-tagline").getAttribute("placeholder")) !== "mis. Desain logo & konten sosmed") throw new Error("the tagline example is not Desain's");
        await t.audit("Profil bisnis: Desain dipilih");
        await closeProfile("Simpan profil bisnis");
        await go(page, "Jualan", "Paket");
        await page.getByText("Logo + panduan brand", { exact: true }).waitFor();
        await page.getByText("Konten sosmed 12 post", { exact: true }).waitFor();
        await page.getByText(/^Harga belum diisi/).first().waitFor();
        await t.audit("Paket: contoh Desain");
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: /Quick Pitch/ }).click();
        await pitch().getByText(/Aku desainer grafis/).waitFor();
        // The neutral starters, untouched, gave way; nothing else went.
        if (await pitch().getByText(/Aku buka jasa yang bisa bantu/).count()) throw new Error("the neutral first DM stayed next to Desain's");
        await pitch().getByRole("button", { name: "Tutup" }).click();
      });
      await t.step("a package: Desain's categories, and one of your own", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "+ Paket" }).click();
        const opts = await page.locator("#svc-cat option").allTextContents();
        if (!opts.includes("Branding") || opts.includes("F&B")) throw new Error(`categories: ${opts.join(", ")}`);
        if ((await page.locator("#svc-name").getAttribute("placeholder")) !== "mis. Logo — 3 konsep") throw new Error("the package name example is not Desain's");
        await page.locator("#svc-name").fill("Ilustrasi buku anak");
        await page.locator("#svc-price").fill("2500000");
        await page.locator("#svc-cat").selectOption("__new");
        await page.locator("input#svc-cat").fill("Ilustrasi");
        await page.getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#svc-name").waitFor({ state: "detached" });
        await page.getByText("ILUSTRASI", { exact: true }).waitFor();
      });
      await t.step("Desain again brings nothing twice; a changed mind without saving adds nothing", async () => {
        await openProfile();
        await kinds().getByRole("radio", { name: /^Desain/, checked: true }).waitFor();
        if (await page.getByRole("status").filter({ hasText: "ditambahin waktu disimpan" }).count()) throw new Error("the kind already picked offers its pack again");
        await kinds().getByRole("radio", { name: /^Kursus/ }).click();
        await page.getByRole("status").filter({ hasText: "Paket dan script contoh Kursus" }).waitFor();
        await closeProfile("Batal");
        await go(page, "Jualan", "Paket");
        if (await page.getByText("Kelas privat 4 sesi", { exact: true }).count()) throw new Error("Kursus came in without a save");
        if ((await page.getByText("Logo + panduan brand", { exact: true }).count()) !== 1) throw new Error("Desain's package is there twice");
      });
      await t.step("a workspace from before reads as Foto & video, and saving adds nothing to it", async () => {
        // As it was before Jenis bisnis: a kop, no kind.
        await seedDocs(project, [[`users/${uid}/settings/business`, { name: "Studio Lama", phone: "", email: "", bank: "", accountNo: "", accountName: "", footer: "", tagline: "Fotografi acara", logo: "", address: "" }]]);
        await page.reload();
        await page.waitForURL("**/dashboard");
        // Open the editor once the kop has loaded, as a person would see it.
        await page.getByRole("button", { name: "Profil dan pengaturan" }).click();
        await page.getByRole("dialog", { name: "Profil & Pengaturan" }).getByText(/Studio Lama/).waitFor();
        await page.getByRole("button", { name: /^Profil bisnis/ }).click();
        await kinds().getByRole("radio", { name: /^Foto & video/, checked: true }).waitFor();
        if (await page.getByRole("status").filter({ hasText: "ditambahin waktu disimpan" }).count()) throw new Error("an old workspace is offered a pack it didn't ask for");
        if ((await page.locator("#biz-name").inputValue()) !== "Studio Lama") throw new Error("the kop changed");
        await closeProfile("Simpan profil bisnis");
        await go(page, "Jualan", "Paket");
        await page.getByText("Ilustrasi buku anak", { exact: true }).waitFor();
        if (await page.getByText("Sesi foto 2 jam", { exact: true }).count()) throw new Error("Foto & video examples were added to an old workspace");
      });
    },
  },
  {
    name: "sell: package → quote → accepted → invoice → DP",
    async run(t) {
      const { page } = t;
      await t.step("sign up", () => signup(t));
      await t.step("add a lead", () => addLead(page, "Bakso Flow"));
      await t.step("fill in Info bisnis", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "Kop & logo" }).click();
        await modal(page).locator('input[type="file"]').setInputFiles(new URL("../../public/brand-logos/visufavor.png", import.meta.url).pathname);
        await modal(page).getByRole("img", { name: "Logo" }).waitFor();
        await page.locator("#biz-name").fill("Studio Flow");
        await page.locator("#biz-tagline").fill("Fotografi menu");
        await page.locator("#biz-phone").fill("08123456789");
        await page.locator("#biz-bank").fill("BCA");
        await page.locator("#biz-accountNo").fill("1234567");
        await page.locator("#biz-accountName").fill("Flow");
        await page.locator("#biz-footer").fill("DP mengunci jadwal.");
        await page.locator("#biz-doc-dpWhen").fill("saat booking");
        await page.locator("#biz-doc-finalWhen").fill("H-1 acara");
        await page.locator("#biz-doc-revisions").fill("1x revisi minor");
        await page.locator("#biz-doc-spkAuto").check();
        await page.getByRole("button", { name: "Simpan profil bisnis" }).click();
        await page.locator("#biz-name").waitFor({ state: "detached" });
      });
      await t.step("add a package", async () => {
        await page.getByRole("button", { name: "+ Paket" }).click();
        const ins = modal(page).locator("input");
        await ins.nth(0).fill("Foto Menu Flow"); await ins.nth(1).fill("1500000");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await expectText(page, "Foto Menu Flow");
      });
      await t.step("create a quote for the lead from the package", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "+ Penawaran" }).click();
        const sel = modal(page).locator("select").first();
        await sel.selectOption(await sel.locator("option", { hasText: "Bakso Flow" }).getAttribute("value"));
        await modal(page).locator("select", { has: page.locator('option:text("+ dari paket…")') }).selectOption({ index: 1 });
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await expectText(page, "Rp 1.500.000");
      });
      await t.step("send the quote with its SPK, filled from the quote and the defaults", async () => {
        await page.getByRole("button", { name: "Kirim penawaran" }).click();
        const sheet = page.getByRole("dialog", { name: "Kirim penawaran" });
        await sheet.getByRole("checkbox", { name: /Perjanjian Kerja/ }).waitFor();
        await sheet.getByText("Lihat & ubah isi Perjanjian Kerja").click();
        const body = await sheet.locator("#spk-body").inputValue();
        for (const want of ["Bakso Flow", "Studio Flow", "Rp 1.500.000", "saat booking", "H-1 acara", "1x revisi minor"]) if (!body.includes(want)) throw new Error(`SPK text is missing "${want}"`);
        const downloads = [];
        page.on("download", d => downloads.push(d));
        await sheet.getByText("Lampirkan PDF (2)").waitFor();
        await sheet.getByRole("button", { name: "Bagikan PDF" }).click();
        for (let i = 0; i < 100 && downloads.length < 2; i++) await page.waitForTimeout(100);
        if (downloads.length !== 2) throw new Error(`expected 2 PDFs (quote + SPK), got ${downloads.length}`);
        // Sending through your own WhatsApp is the send: logged at once, with Batal.
        await sheet.getByText(/Penawaran Q-\S+ tercatat terkirim/).waitFor();
        await sheet.getByRole("button", { name: "Batal", exact: true }).click();
        await sheet.getByText("Dibatalin, belum tercatat terkirim.").waitFor();
        await sheet.getByRole("button", { name: "Bagikan PDF" }).click();
        await sheet.getByText(/Penawaran Q-\S+ tercatat terkirim/).waitFor();
        await sheet.getByRole("button", { name: "Selesai" }).click();
        await sheet.waitFor({ state: "detached" });
        const spk = downloads.find(d => d.suggestedFilename().startsWith("SPK-"));
        if (!spk) throw new Error(`files: ${downloads.map(d => d.suggestedFilename()).join(", ")}`);
        const { readFileSync } = await import("node:fs");
        const pdf = readFileSync(await spk.path()).toString("latin1");
        for (const want of ["PERJANJIAN KERJA", "Bakso Flow", "PIHAK KEDUA", "Pihak Pertama"]) if (!pdf.includes(want)) throw new Error(`SPK PDF is missing "${want}"`);
        await page.getByText("Perjanjian Kerja · dikirim, belum ditandatangani").waitFor();
        await page.getByText("Terkirim").first().waitFor();
      });
      await t.step("signing is marked by hand, then the quote is accepted", async () => {
        await page.getByRole("button", { name: "Tandai SPK ditandatangani" }).click();
        await page.getByText(/Perjanjian Kerja · ditandatangani/).waitFor();
        await page.getByRole("button", { name: "✓ Disetujui" }).click();
        await page.getByRole("button", { name: "Buat invoice DP 50% →" }).waitFor();
      });
      // After the yes (creative map, gaps 2, 3, 4, 7): the job on the quote, from
      // the session brief to the client saying they have the results.
      await t.step("after the yes: due date, session brief, revisions against the SPK, results sent and received", async () => {
        const panel = page.getByRole("group", { name: /^Pengerjaan Q-/ }).first();
        await panel.getByText(/^Revisi 0 dari 1/).waitFor();
        const due = await panel.getByLabel("Kirim hasil paling lambat").inputValue();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) throw new Error(`no due date worked out: "${due}"`);
        await panel.getByRole("button", { name: "Brief sesi" }).click();
        const sheet = page.getByRole("dialog", { name: /^Brief sesi Q-/ });
        const brief = await sheet.locator("pre").innerText();
        for (const want of ["BRIEF SESI", "Klien: Bakso Flow", "Kirim hasil paling lambat", "Revisi: 1x"]) if (!brief.includes(want)) throw new Error(`the brief is missing "${want}"`);
        if (/Rp/.test(brief)) throw new Error("the brief carries a price");
        await t.audit("Brief sesi");
        await sheet.getByRole("button", { name: "Selesai" }).click();
        await sheet.waitFor({ state: "detached" });
        await panel.getByLabel("Link hasil (Drive, galeri)").fill("https://drive.example.com/hasil-flow");
        await panel.getByRole("button", { name: "+ Revisi" }).click();
        await panel.getByText(/^Revisi 1 dari 1/).waitFor();
        await panel.getByRole("button", { name: "Kirim hasil via WA" }).click();
        const wa = page.getByRole("dialog", { name: /Kirim hasil/ });
        await wa.waitFor();
        await t.audit("Kirim hasil");
        await page.keyboard.press("Escape");
        await wa.waitFor({ state: "detached" });
        await panel.getByRole("button", { name: "Tandai hasil terkirim" }).click();
        await panel.getByRole("link", { name: "Buka hasil" }).waitFor();
        await panel.getByRole("button", { name: "✓ Klien udah terima" }).click();
        await panel.getByText(/^Diterima/).waitFor();
        await panel.getByRole("button", { name: /^Minta testimoni/ }).waitFor();
        await t.audit("Pengerjaan, hasil diterima");
      });
      await t.step("a sent quote keeps the letterhead it went out with", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "Kop & logo" }).click();
        await page.locator("#biz-name").fill("Studio Baru");
        await page.getByRole("button", { name: "Simpan profil bisnis" }).click();
        await page.locator("#biz-name").waitFor({ state: "detached" });
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "PDF", exact: true }).first().click();
        await page.locator(".print-root").getByText("Studio Flow").first().waitFor();
        await page.getByText(/Kop dan syarat di dokumen ini dikunci/).waitFor();
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "Kop & logo" }).click();
        await page.locator("#biz-name").fill("Studio Flow");
        await page.getByRole("button", { name: "Simpan profil bisnis" }).click();
        await page.locator("#biz-name").waitFor({ state: "detached" });
        await go(page, "Jualan", "Penawaran");
      });
      await t.step("accepting closed the lead", async () => { await go(page, "Jualan", "Leads"); await page.locator(".lead-row", { hasText: "Bakso Flow" }).getByText("Deal", { exact: true }).first().waitFor(); });
      await t.step("raise the DP invoice: one term, as a draft", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "Buat invoice DP 50% →" }).click();
        // Raising it moves you to Invoice: the next term shows on the quote only
        // for a moment before that, so it's checked once you're back.
        await go(page, "Jualan", "Invoice");
        await expectText(page, "DP 50%");
        await page.getByRole("button", { name: "Terbitkan" }).waitFor();
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "Buat invoice Pelunasan 50% →" }).waitFor();
        await go(page, "Jualan", "Invoice");
        await page.getByRole("button", { name: "Terbitkan" }).waitFor();
      });
      await t.step("Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back", async () => {
        const downloads = [];
        const grab = d => downloads.push(d);
        page.on("download", grab);
        await page.getByRole("button", { name: "Tagih via WA" }).first().click();
        const sheet = page.getByRole("dialog", { name: /^Tagih INV-/ });
        await sheet.locator("#wa-text").waitFor();
        if (!(await sheet.locator("#wa-text").inputValue()).includes("INVOICE")) throw new Error("the bill's words are missing");
        await sheet.getByText("Lampirkan PDF (1)").waitFor();
        await sheet.getByRole("button", { name: "Bagikan PDF" }).click();
        await sheet.getByText(/diterbitkan dan tercatat terkirim/).waitFor();
        if (!downloads.some(d => d.suggestedFilename().startsWith("INV-"))) throw new Error(`files: ${downloads.map(d => d.suggestedFilename()).join(", ")}`);
        await sheet.getByRole("button", { name: "Batal", exact: true }).click();
        await sheet.getByText("Dibatalin, belum tercatat terkirim.").waitFor();
        await sheet.getByRole("button", { name: "Tutup" }).last().click();
        await sheet.waitFor({ state: "detached" });
        page.off("download", grab);
        await page.getByRole("button", { name: "Terbitkan" }).waitFor();
      });
      await t.step("money in issues the draft and settles the DP term", async () => {
        await page.getByRole("button", { name: "+ Catat pembayaran" }).click();
        await modal(page).locator("#pay-amount").fill("750000");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.getByText("Lunas").first().waitFor();
        await page.getByRole("button", { name: "Terbitkan" }).waitFor({ state: "detached" });
      });
      await t.step("the quote shows what's received and what's left", async () => {
        await go(page, "Jualan", "Penawaran");
        const m = page.getByRole("group", { name: "Uang penawaran ini" });
        await m.getByText("Rp 750.000").first().waitFor();
      });
      await t.step("an accepted quote changes by revision; the DP already billed carries over", async () => {
        await page.getByRole("button", { name: "Revisi", exact: true }).click();
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.getByText(/^Revisi dari /).waitFor();
        await page.getByText(/-r1 ·/).waitFor();
        await page.getByRole("button", { name: "Tandai terkirim" }).click();
        await page.getByRole("button", { name: "✓ Disetujui" }).click();
        await page.getByText(/^Digantikan .* \(yang berlaku\)/).waitFor();
        await page.getByRole("button", { name: "Buat invoice Pelunasan 50% →" }).waitFor();
        if (await page.getByRole("button", { name: "Buat invoice DP 50% →" }).count()) throw new Error("the revision offers the DP again");
        await go(page, "Jualan", "Invoice");
      });
      await t.step("money this month opens to the payments behind it", async () => {
        await page.getByRole("button", { name: /^Rp 750(\.000| rb) Masuk / }).click();
        await page.getByRole("region", { name: /^Uang masuk/ }).getByText("Bakso Flow").waitFor();
      });
      await t.step("the PDF carries the letterhead and the terms", async () => {
        await page.getByRole("button", { name: "PDF", exact: true }).first().click();
        await page.locator(".print-root").getByText("Fotografi menu").waitFor();
        await page.locator(".print-root").getByText("SYARAT & KETENTUAN").waitFor();
      });
      await t.step("Simpan / kirim PDF hands over a real PDF file", async () => {
        // No share sheet in the test browser, so it falls back to a download.
        const [dl] = await Promise.all([
          page.waitForEvent("download", { timeout: 15000 }),
          page.getByRole("button", { name: "Simpan / kirim PDF" }).click(),
        ]);
        if (!/^INV-.*Bakso_Flow\.pdf$/.test(dl.suggestedFilename())) throw new Error(`file name: ${dl.suggestedFilename()}`);
        const { readFileSync } = await import("node:fs");
        await dl.saveAs(new URL("./out/invoice-sample.pdf", import.meta.url).pathname);
        const bytes = readFileSync(await dl.path());
        if (bytes.subarray(0, 5).toString() !== "%PDF-" || bytes.length < 2000) throw new Error(`not a PDF (${bytes.length} bytes)`);
        const body = bytes.toString("latin1");
        for (const want of ["Studio Flow", "Fotografi menu", "SYARAT & KETENTUAN", "DP mengunci jadwal.", "/Subtype /Image"]) if (!body.includes(want)) throw new Error(`PDF is missing "${want}"`);
      });
      await t.step("a closing without a quote: + Invoice with the job's details", async () => {
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
        await page.getByRole("button", { name: "+ Invoice" }).click();
        await page.locator("#doc-client").fill("Kafe Flow");
        await page.locator("#doc-project").fill("Event photography — Flow Night");
        await page.locator("#doc-event").fill("2026-10-31");
        await page.locator("#doc-time").fill("13.30–15.00 WIB");
        await page.locator("#doc-venue").fill("Jl. Flow No. 1");
        await modal(page).getByRole("button", { name: "+ item manual" }).click();
        await modal(page).getByLabel("Nama item").fill("Event photography");
        await modal(page).getByLabel("Harga").fill("300000");
        await modal(page).getByLabel("Rincian item").fill("Workshop, candid, suasana acara");
        await page.locator("#doc-deliverables").fill("Foto event hasil edit\n1 reel recap");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#doc-client").waitFor({ state: "detached" });
        await expectText(page, "Event photography — Flow Night");
      });
      await t.step("its PDF has every part in place, named after the invoice", async () => {
        const card = page.locator("div").filter({ has: page.getByText("Kafe Flow", { exact: true }) }).filter({ has: page.getByRole("button", { name: "PDF", exact: true }) }).last();
        await card.getByRole("button", { name: "PDF", exact: true }).click();
        await page.locator(".print-root").getByText("DETAIL ACARA").waitFor();
        const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 15000 }), page.getByRole("button", { name: "Simpan / kirim PDF" }).click()]);
        if (!/^INV-\d{4}-\d{3}_Kafe_Flow\.pdf$/.test(dl.suggestedFilename())) throw new Error(`file name: ${dl.suggestedFilename()}`);
        await dl.saveAs(new URL("./out/invoice-brief-sample.pdf", import.meta.url).pathname);
        const { readFileSync } = await import("node:fs");
        const body = readFileSync(await dl.path()).toString("latin1");
        for (const want of ["Flow Night", "DETAIL ACARA", "Jl. Flow No. 1", "LAYANAN & SCOPE", "Workshop, candid", "DELIVERABLES", "1 reel recap"]) if (!body.includes(want)) throw new Error(`PDF is missing "${want}"`);
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
      });
      await t.step("one invoice's kop & rekening: new phone, account emptied, not printed", async () => {
        const card = page.locator("div").filter({ has: page.getByText("Kafe Flow", { exact: true }) }).filter({ has: page.getByRole("button", { name: "Edit", exact: true }) }).last();
        await card.getByRole("button", { name: "Edit", exact: true }).click();
        if ((await page.locator("#doc-pay-no").inputValue()) !== "1234567") throw new Error("the invoice does not show its account");
        await page.locator("#doc-pay-phone").fill("0899000111");
        await modal(page).getByRole("button", { name: "Kosongin rekening" }).click();
        if (await page.locator("#doc-pay-no").inputValue()) throw new Error("the account is still filled");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#doc-client").waitFor({ state: "detached" });
        await card.getByRole("button", { name: "PDF", exact: true }).click();
        await page.locator(".print-root").getByText("0899000111", { exact: false }).waitFor();
        if (await page.locator(".print-root").getByText("PEMBAYARAN", { exact: true }).count()) throw new Error("an emptied account is still printed");
        const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 15000 }), page.getByRole("button", { name: "Simpan / kirim PDF" }).click()]);
        const { readFileSync } = await import("node:fs");
        const body = readFileSync(await dl.path()).toString("latin1");
        if (!body.includes("0899000111")) throw new Error("PDF is missing the new phone");
        if (body.includes("PEMBAYARAN") || body.includes("1234567")) throw new Error("PDF still prints the account");
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
      });
      await t.step("Profil bisnis in Profil & Pengaturan: several accounts, kept in a box", async () => {
        await page.getByRole("button", { name: "Profil dan pengaturan" }).click();
        await page.getByRole("button", { name: /^Profil bisnis/ }).click();
        await page.getByRole("button", { name: "+ Tambah rekening" }).click();
        await page.locator("#biz-bank-1").fill("Mandiri");
        await page.locator("#biz-accountNo-1").fill("7654321");
        await page.locator("#biz-accountName-1").fill("Flow Dua");
        await page.locator("#biz-doc-dueDays").fill("14");
        const box = await page.getByRole("list", { name: "Rekening" }).boundingBox();
        if (!box || Math.round(box.height) !== 300) throw new Error(`account box is ${box?.height}px, not 300`);
        await page.getByRole("button", { name: "Simpan profil bisnis" }).click();
        await page.locator("#biz-bank-1").waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: "Profil & Pengaturan" }).getByRole("button", { name: "Tutup" }).click();
      });
      await t.step("Kop & logo over the PDF: back closes Kop, then the PDF", async () => {
        await page.getByRole("button", { name: "PDF", exact: true }).first().click();
        await page.getByRole("button", { name: "Kop & logo" }).click();
        await page.locator("#biz-name").waitFor();
        await page.goBack();
        await page.locator("#biz-name").waitFor({ state: "detached" });
        await page.locator(".print-root").waitFor();
        await page.goBack();
        await page.locator(".print-root").waitFor({ state: "detached" });
        if (!page.url().includes("/dashboard")) throw new Error(`left the app: ${page.url()}`);
      });
      await t.step("Report Klien shows this month's sales from invoices", async () => {
        await go(page, "Tim", "Report Klien");
        await page.getByRole("heading", { name: /^Penjualan / }).waitFor();
        await page.getByRole("table").getByText("Bakso Flow").first().waitFor();
      });
      await t.step("a changed form asks before throwing it away", async () => {
        await go(page, "Jualan", "Invoice");
        await page.getByRole("button", { name: "Edit", exact: true }).first().click();
        await page.locator("#doc-project").fill("Judul baru");
        await page.keyboard.press("Escape");
        const ask = page.getByRole("dialog", { name: "Buang perubahan?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        if (await page.locator("#doc-project").inputValue() !== "Judul baru") throw new Error("Batal lost what was typed");
        await page.keyboard.press("Escape");
        await ask.getByRole("button", { name: "Buang" }).click();
        await page.locator("#doc-project").waitFor({ state: "detached" });
      });
      await t.step("deleting asks in the app: Batal keeps, Hapus removes", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: /^Hapus Q-/ }).first().click();
        const ask = page.getByRole("dialog", { name: "Hapus penawaran?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        await page.getByRole("button", { name: /^Hapus Q-/ }).first().waitFor();
        await go(page, "Jualan", "Invoice");
        await page.getByRole("button", { name: /^Hapus pembayaran/ }).first().click();
        await page.getByRole("dialog", { name: "Hapus pembayaran?" }).getByRole("button", { name: "Hapus", exact: true }).click();
        await page.getByRole("dialog", { name: "Hapus pembayaran?" }).waitFor({ state: "detached" });
        await page.getByText("+Rp 750.000").first().waitFor({ state: "detached" });
      });
      await t.step("a payment's date changes with Simpan, and Batal leaves it", async () => {
        await page.getByRole("button", { name: "+ Catat pembayaran" }).first().click();
        await modal(page).locator("#pay-amount").fill("");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await modal(page).getByText("Isi jumlahnya dulu.").waitFor();
        await modal(page).locator("#pay-amount").fill("100000");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#pay-amount").waitFor({ state: "detached" });
        await page.getByRole("button", { name: /^Ganti tanggal pembayaran/ }).first().click();
        await page.getByRole("button", { name: "Batal", exact: true }).click();
        await page.getByRole("button", { name: /^Ganti tanggal pembayaran/ }).first().click();
        await page.getByLabel(/^Tanggal uang masuk/).first().fill("2026-01-02");
        await page.getByRole("button", { name: "Simpan", exact: true }).click();
        await page.getByRole("button", { name: /^Ganti tanggal pembayaran 2 Jan 2026/ }).waitFor();
      });
    },
  },
  {
    // Owner, 2 Jan: "kalo ada orderan wa bisnis, profile bisnis dll … pembantu
    // gw setup dari sisi product leadsnya". An order that comes in on WhatsApp,
    // in a guild with three businesses under one studio (Profil bisnis → Lini
    // bisnis), from the chat to the last payment.
    name: "orderan WA: a pasted chat to lead, the right business's reply and package, quote, invoice, lunas",
    async run(t) {
      const { page, project } = t;
      const g = `g_flowwa${Date.now()}`;
      const paste = (text) => modal(page).locator("#nl-paste").evaluate((el, value) => {
        const data = new DataTransfer();
        data.setData("text/plain", value);
        el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
      }, text);
      const picker = () => page.getByRole("dialog", { name: /^Pesan ke / });
      await t.step("a guild with two businesses: a sports site and a food site, each with its own package", async () => {
        const email = await signup(t);
        const uid = await uidOf(project, email);
        const now = Date.now();
        const site = (id, from) => ({ [id]: { shown: true, linked: true, from } });
        await seedDocs(project, [
          [`guilds/${g}`, { name: "Studio Tiga Lini", leaderUid: uid, titles: {}, createdAt: now }],
          [`guilds/${g}/members/${uid}`, { uid, name: "Pemilik", email, role: "leader", joinedAt: now }],
          [`users/${uid}/guilds/${g}`, { name: "Studio Tiga Lini", joinedAt: now }],
          [`guilds/${g}/settings/business`, {
            name: "Studio Tiga Lini", tagline: "Foto & video", phone: "08123456789", email: "", address: "Jl. Contoh No. 1",
            bank: "BCA", accountNo: "1234567", accountName: "Pemilik Studio", accounts: [{ bank: "BCA", accountNo: "1234567", accountName: "Pemilik Studio" }],
            footer: "DP 50% mengunci jadwal.\nFile dikirim maksimal 7 hari setelah sesi.", logo: "",
            docs: { dpPercent: 50, dpWhen: "saat booking", finalWhen: "H-1 sesi", revisions: "1x revisi minor", validDays: 14, dueDays: 7 },
            brands: [
              { name: "Untmd Sports", sells: "foto olahraga & kelas", markets: ["kelas", "lapangan"], link: "https://untmd-sports.example.test", area: "Bintaro" },
              { name: "Visufavor", sells: "foto makanan & produk", markets: ["menu", "produk"], link: "https://visufavor.example.test", area: "Bintaro" },
            ],
          }],
          [`guilds/${g}/services/svc_kelas`, { name: "Kelas Yoga Flow", category: "Foto", price: 800000, unit: "per sesi", description: "Liputan 1 kelas\n30 foto edit", sites: site("untmd-sports", 800000) }],
          [`guilds/${g}/services/svc_menu`, { name: "Foto Menu Flow", category: "Foto", price: 1500000, unit: "per project", description: "15 foto menu", sites: site("visufavor", 1500000) }],
        ]);
        await page.reload();
        await page.waitForURL("**/dashboard");
        await page.locator("#space-pick").selectOption({ label: "🛡️ Studio Tiga Lini" });
        await go(page, "Jualan", "Leads");
      });
      await t.step("the WhatsApp chat pasted into Tambah lead fills who, what they want, source WhatsApp, Warm", async () => {
        await page.getByRole("button", { name: /tambah lead/i }).click();
        await paste("[14.02, 2/1/2027] Sinta: Halo kak, tau dari Instagram. Aku dari Lentera Yoga Bintaro, mau tanya foto kelas yoga buat promo kelas baru\n[14.03, 2/1/2027] Sinta: kira2 minggu depan bisa?");
        await modal(page).getByRole("status").filter({ hasText: "Dari chat WhatsApp" }).waitFor();
        const want = { "#nl-name": "Lentera Yoga Bintaro", "#nl-contact": "Sinta", "#nl-source": "WhatsApp", "#nl-status": "Warm", "#nl-category": "Health" };
        for (const [sel, v] of Object.entries(want)) {
          const got = await modal(page).locator(sel).inputValue();
          if (got !== v) throw new Error(`${sel} is "${got}", not "${v}"`);
        }
        if (!(await modal(page).locator("#nl-notes").inputValue()).includes("foto kelas yoga")) throw new Error("what they asked for is not kept in the notes");
        await t.audit("Tambah lead dari chat WhatsApp");
        await modal(page).locator("#nl-phone").fill("081234500001");
        await modal(page).getByRole("button", { name: "Simpan lead" }).click();
        await page.locator(".modal-overlay").waitFor({ state: "detached", timeout: 10000 });
        await expectText(page, "Lentera Yoga Bintaro");
      });
      await t.step("the reply thanks them as Untmd Sports, asks what's needed, links the sports site, no price", async () => {
        await openLeadRow(page, "Lentera Yoga Bintaro");
        await page.getByRole("button", { name: "Tulis pesan" }).first().click();
        await picker().waitFor();
        await page.waitForFunction(() => (document.querySelector("#cp-text")?.value || "").includes("untmd-sports.example.test"), null, { timeout: 8000 })
          .catch(async () => { throw new Error(`the reply: ${(await page.locator("#cp-text").inputValue()).slice(0, 240)}`); });
        const text = await page.locator("#cp-text").inputValue();
        for (const want of ["Sinta", "makasih udah chat Untmd Sports", "foto kelas"]) if (!text.includes(want)) throw new Error(`the reply is missing "${want}": ${text.slice(0, 240)}`);
        if (/visufavor|Rp\s?\d/i.test(text)) throw new Error(`the reply names the food site or a price: ${text.slice(0, 240)}`);
        await t.audit("Bales chat masuk");
        await picker().getByRole("button", { name: "Tutup" }).click();
        await picker().waitFor({ state: "detached" });
        await closeAll(page);
      });
      await t.step("a food order on the same number of taps gets Visufavor instead", async () => {
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: /tambah lead/i }).click();
        await paste("[15.10, 2/1/2027] Dimas: Halo kak, aku dari Kopi Senja, mau foto menu baru buat GoFood");
        await modal(page).getByRole("status").filter({ hasText: "Dari chat WhatsApp" }).waitFor();
        if (await modal(page).locator("#nl-category").inputValue() !== "F&B") throw new Error("a food chat is not F&B");
        await modal(page).getByRole("button", { name: "Simpan lead" }).click();
        await page.locator(".modal-overlay").waitFor({ state: "detached", timeout: 10000 });
        await openLeadRow(page, "Kopi Senja");
        await page.getByRole("button", { name: "Tulis pesan" }).first().click();
        await page.waitForFunction(() => (document.querySelector("#cp-text")?.value || "").includes("visufavor.example.test"), null, { timeout: 8000 })
          .catch(async () => { throw new Error(`the reply: ${(await page.locator("#cp-text").inputValue()).slice(0, 240)}`); });
        await picker().getByRole("button", { name: "Tutup" }).click();
        await closeAll(page);
      });
      await t.step("the quote offers the sports site's package first, then the rest", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "+ Penawaran" }).click();
        const lead = modal(page).locator("#doc-lead");
        await lead.selectOption(await lead.locator("option", { hasText: "Lentera Yoga Bintaro" }).getAttribute("value"));
        const pkg = modal(page).getByRole("combobox", { name: "Tambah dari paket" });
        const groups = await pkg.locator("optgroup").evaluateAll(gs => gs.map(g => `${g.label}: ${[...g.children].map(o => o.textContent).join(", ")}`));
        if (groups.length !== 2 || !/^Buat Untmd Sports: Kelas Yoga Flow/.test(groups[0]) || !/^Paket lain: Foto Menu Flow/.test(groups[1])) throw new Error(`packages: ${groups.join(" | ")}`);
        await t.audit("Penawaran: paket buat lini bisnisnya");
        await pkg.selectOption("svc_kelas");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await expectText(page, "Rp 800.000");
      });
      await t.step("sent through your WhatsApp as a PDF, then they say yes", async () => {
        const downloads = [];
        const grab = d => downloads.push(d);
        page.on("download", grab);
        await page.getByRole("button", { name: "Kirim penawaran" }).click();
        const sheet = page.getByRole("dialog", { name: "Kirim penawaran" });
        await sheet.getByRole("button", { name: "Bagikan PDF" }).click();
        await sheet.getByText(/Penawaran Q-\S+ tercatat terkirim/).waitFor();
        await sheet.getByRole("button", { name: "Selesai" }).click();
        await sheet.waitFor({ state: "detached" });
        page.off("download", grab);
        if (!downloads.length) throw new Error("no quote PDF");
        await page.getByRole("button", { name: "✓ Disetujui" }).click();
        await page.getByRole("button", { name: "Buat invoice DP 50% →" }).waitFor();
      });
      await t.step("the DP invoice carries the guild's kop, account and terms", async () => {
        await page.getByRole("button", { name: "Buat invoice DP 50% →" }).click();
        await go(page, "Jualan", "Invoice");
        await expectText(page, "DP 50%");
        await page.getByRole("button", { name: "PDF", exact: true }).first().click();
        const paper = page.locator(".print-root");
        for (const want of ["Studio Tiga Lini", "SYARAT & KETENTUAN", "DP 50% mengunci jadwal.", "1234567", "Rp 400.000"]) await paper.getByText(want, { exact: false }).first().waitFor({ timeout: 8000 })
          .catch(() => { throw new Error(`the invoice PDF is missing "${want}"`); });
        await t.audit("Invoice DP: kop, rekening, syarat");
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
        await paper.waitFor({ state: "detached" });
      });
      await t.step("the DP comes in: lunas", async () => {
        await page.getByRole("button", { name: "+ Catat pembayaran" }).first().click();
        await modal(page).locator("#pay-amount").fill("400000");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#pay-amount").waitFor({ state: "detached" });
        await page.getByText("Lunas").first().waitFor();
      });
      await t.step("the final payment: raised from the quote, paid, and the quote shows all of it in", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "Buat invoice Pelunasan 50% →" }).click();
        await go(page, "Jualan", "Invoice");
        const card = page.locator("div").filter({ has: page.getByText(/Pelunasan 50%/) }).filter({ has: page.getByRole("button", { name: "+ Catat pembayaran" }) }).last();
        await card.getByRole("button", { name: "+ Catat pembayaran" }).click();
        await modal(page).locator("#pay-amount").fill("400000");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#pay-amount").waitFor({ state: "detached" });
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("group", { name: "Uang penawaran ini" }).getByText("Rp 800.000").first().waitFor();
        await t.audit("Penawaran lunas");
      });
      await t.step("the lead reads as a deal", async () => {
        await go(page, "Jualan", "Leads");
        await page.locator(".lead-row", { hasText: "Lentera Yoga Bintaro" }).getByText("Deal", { exact: true }).first().waitFor();
      });
    },
  },
  {
    // PRD-017 phase 1: what a price is built from, and what is left of it.
    name: "komponen: cost, margin, and a manual item saved to the catalog",
    async run(t) {
      const { page } = t;
      await t.step("sign up", () => signup(t));
      await t.step("add a lead", () => addLead(page, "Studio Flow Klien"));
      await t.step("a package with its cost shows its margin", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "+ Paket" }).click();
        await modal(page).locator("#svc-name").fill("Event 4 jam Flow");
        await modal(page).locator("#svc-price").fill("2000000");
        await modal(page).locator("#svc-cost").fill("1200000");
        await modal(page).getByText("Margin Rp 800.000 (40%)").waitFor();
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#svc-name").waitFor({ state: "detached" });
        await page.getByText("margin 40%").first().waitFor();
      });
      await t.step("a component goes into the catalog", async () => {
        await page.getByRole("button", { name: "+ Komponen" }).click();
        const dlg = page.getByRole("dialog", { name: "Komponen baru" });
        await dlg.locator("#cmp-name").fill("Sewa studio Flow");
        await dlg.locator("#cmp-kind").selectOption("Tempat/studio");
        await dlg.locator("#cmp-cost").fill("150000");
        await dlg.locator("#cmp-price").fill("250000");
        await dlg.getByText(/^Margin Rp 100\.000 per jam \(40%\)/).waitFor();
        await dlg.getByRole("button", { name: "Simpan", exact: true }).click();
        await dlg.waitFor({ state: "detached" });
        await page.getByRole("list", { name: "Daftar komponen" }).getByText("Sewa studio Flow").waitFor();
      });
      await t.step("a quote from the package, the component and a manual vendor item shows its margin", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "+ Penawaran" }).click();
        const sel = modal(page).locator("select").first();
        await sel.selectOption(await sel.locator("option", { hasText: "Studio Flow Klien" }).getAttribute("value"));
        await modal(page).getByLabel("Tambah dari paket").selectOption({ index: 1 });
        await modal(page).getByLabel("Tambah dari komponen").selectOption({ index: 1 });
        await modal(page).getByRole("button", { name: "+ item manual" }).click();
        await modal(page).getByLabel("Nama item", { exact: true }).nth(2).fill("MUA Flow");
        await modal(page).getByLabel("Harga", { exact: true }).nth(2).fill("500000");
        await modal(page).getByLabel("Biaya modal per satuan, item 3").fill("350000");
        await modal(page).getByLabel("Vendor, item 3").fill("Rina MUA Flow");
        // Only the manual item can be kept: the other two came from the catalog.
        await modal(page).getByRole("checkbox", { name: "Simpan ke katalog komponen" }).check();
        // 2.000.000 + 250.000 + 500.000 = 2.750.000; cost 1.200.000 + 150.000 + 350.000 = 1.700.000.
        await modal(page).getByRole("status", { name: "Margin, internal" }).getByText("Margin Rp 1.050.000 (38%)").waitFor();
        await t.audit("Penawaran with internal cost and margin");
        // Kept as a template for the next quote, without the client.
        await modal(page).getByRole("button", { name: "Simpan sebagai template" }).click();
        await modal(page).getByLabel("Nama template").fill("Event Flow Template");
        await modal(page).getByRole("button", { name: "Simpan template" }).click();
        await modal(page).getByText('Tersimpan jadi template "Event Flow Template".').waitFor();
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await expectText(page, "Rp 2.750.000");
      });
      // The clipboard is readable on Chromium only (run.mjs grants it there).
      if (!t.device) await t.step("the copied quote carries its items and no cost or vendor", async () => {
        await page.getByRole("button", { name: "Copy teks" }).first().click();
        const text = await page.evaluate(() => navigator.clipboard.readText());
        if (!text.includes("MUA Flow")) throw new Error("the copied quote misses its items");
        if (/Rina MUA|350\.000|1\.200\.000|modal|margin/i.test(text)) throw new Error("the copied quote leaks what it costs");
      });
      await t.step("a new quote starts from the template; Simpan without a client says so at the field", async () => {
        await page.getByRole("button", { name: "+ Penawaran" }).click();
        const tpl = modal(page).getByLabel("Mulai dari template");
        await tpl.selectOption({ index: 1 });
        await modal(page).getByText('Template "Event Flow Template" dipakai. Klien dan acara tetap.').waitFor();
        if ((await modal(page).getByLabel("Nama item", { exact: true }).count()) !== 3) throw new Error("the template did not bring its three items");
        await modal(page).getByRole("status", { name: "Margin, internal" }).getByText("Margin Rp 1.050.000 (38%)").waitFor();
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await modal(page).getByRole("alert").getByText("Isi nama klien dulu.").waitFor();
        if (!(await page.evaluate(() => document.activeElement?.id === "doc-client"))) throw new Error("Simpan did not take you to the missing client");
        await modal(page).locator("#doc-client").fill("Klien Template Flow");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.getByText("Klien Template Flow").first().waitFor();
      });
      await t.step("the manual item is now a component, with its vendor", async () => {
        await go(page, "Jualan", "Paket");
        const list = page.getByRole("list", { name: "Daftar komponen" });
        await list.getByText("MUA Flow", { exact: true }).waitFor();
        await list.getByText("Vendor: Rina MUA Flow").waitFor();
        await page.getByRole("list", { name: "Daftar template penawaran" }).getByText("Event Flow Template").waitFor();
      });
      await t.step("gear you own: its cost per job comes from depreciation", async () => {
        await page.getByRole("button", { name: "+ Komponen" }).click();
        const dlg = page.getByRole("dialog", { name: "Komponen baru" });
        await dlg.locator("#cmp-name").fill("Kamera Flow");
        await dlg.locator("#cmp-kind").selectOption("Alat");
        await dlg.getByRole("checkbox", { name: "Alat punya sendiri: modal dari penyusutan" }).check();
        await dlg.locator("#cmp-bought").fill("25000000");
        await dlg.locator("#cmp-salvage").fill("5000000");
        await dlg.locator("#cmp-jobs").fill("200");
        // (25.000.000 − 5.000.000) ÷ 200 jobs
        await dlg.getByText("Penyusutan Rp 100.000 per job").waitFor();
        await dlg.getByRole("button", { name: "Simpan", exact: true }).click();
        await dlg.waitFor({ state: "detached" });
        await page.getByRole("list", { name: "Daftar komponen" }).getByText("Penyusutan Rp 100.000/job").waitFor();
      });
      await t.step("a quote's production costs: crew and gear wear count in the margin, with the least to ask", async () => {
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "+ Penawaran" }).click();
        const ed = page.getByRole("dialog", { name: "Penawaran baru" });
        await ed.locator("#doc-client").fill("Klien Produksi Flow");
        const pkg = ed.getByLabel("Tambah dari paket");
        await pkg.selectOption(await pkg.locator("option", { hasText: "Event 4 jam Flow" }).getAttribute("value"));
        const cost = ed.getByLabel("Tambah biaya dari komponen");
        await cost.selectOption(await cost.locator("option", { hasText: "Penyusutan Kamera Flow" }).getAttribute("value"));
        await ed.getByRole("button", { name: "+ biaya manual" }).click();
        await ed.getByLabel("Nama biaya 2").fill("Asisten Flow");
        await ed.getByLabel("Biaya per satuan, biaya 2").fill("300000");
        await ed.getByRole("status", { name: "Biaya produksi, internal" }).getByText("Biaya produksi Rp 400.000 · penyusutan alat Rp 100.000").waitFor();
        // 2.000.000 − (1.200.000 + 400.000) = 400.000, 20%; 1.600.000 ÷ 0,7 → 2.286.000.
        await ed.getByRole("status", { name: "Biaya produksi, internal" }).getByText(/harga minimal buat margin 30%: Rp 2\.286\.000/).waitFor();
        await ed.getByRole("status", { name: "Margin, internal" }).getByText(/Margin Rp 400\.000 \(20%\)/).waitFor();
        await t.audit("Penawaran with production costs");
      });
      await t.step("where the job is: a point on the map, printed as a Maps link", async () => {
        const ed = page.getByRole("dialog", { name: "Penawaran baru" });
        await ed.locator("#doc-venue").fill("Studio Flow, Jakarta");
        await ed.getByRole("button", { name: "Atur di peta" }).click();
        const sheet = page.getByRole("dialog", { name: "Titik lokasi acara" });
        await sheet.locator("#geo-addr").fill("-6.175392, 106.827153");
        await sheet.getByRole("button", { name: "Cari", exact: true }).click();
        await sheet.getByRole("list", { name: "Hasil alamat" }).getByRole("button").first().click();
        await sheet.waitFor({ state: "detached" });
        await ed.getByText("-6.17539, 106.82715 · dicetak jadi link Maps").waitFor();
        if ((await ed.locator("#doc-venue").inputValue()) !== "Studio Flow, Jakarta") throw new Error("the point rewrote the typed venue");
        await t.audit("Penawaran with a point on the map");
        await ed.getByRole("button", { name: "Simpan", exact: true }).click();
        await ed.waitFor({ state: "detached" });
        await page.getByText("Klien Produksi Flow").first().waitFor();
      });
      if (!t.device) await t.step("the copied quote carries the Maps link and none of the production costs", async () => {
        await page.getByRole("button", { name: "Copy teks" }).first().click();
        const text = await page.evaluate(() => navigator.clipboard.readText());
        if (!text.includes("Peta: https://www.google.com/maps/search/?api=1&query=-6.175392,106.827153")) throw new Error(`the copied quote misses the Maps link: ${text}`);
        if (/Asisten Flow|Penyusutan|Kamera Flow|300\.000/.test(text)) throw new Error("the copied quote leaks its production costs");
      });
      await t.step("the PDF shows the point; reopened, the production costs are still there", async () => {
        await page.getByRole("button", { name: "PDF", exact: true }).first().click();
        await page.getByRole("link", { name: /-6\.17539, 106\.82715 · buka di Google Maps/ }).waitFor();
        await page.getByRole("button", { name: "Tutup", exact: true }).last().click();
        await page.getByRole("button", { name: "Edit", exact: true }).first().click();
        const ed = page.getByRole("dialog", { name: /^Edit Q-/ });
        if ((await ed.getByLabel("Nama biaya 2").inputValue()) !== "Asisten Flow") throw new Error("the production costs were not kept");
        await ed.getByRole("button", { name: "Batal" }).click();
        await ed.waitFor({ state: "detached" });
      });
      // Gap 1 of the creative map: a package carries the gear and crew it takes,
      // so its cost and a quote's production costs come from the catalog.
      await t.step("a package built from components takes its cost from them, and brings them into a quote", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "+ Paket" }).click();
        await modal(page).locator("#svc-name").fill("Paket alat Flow");
        await modal(page).locator("#svc-price").fill("500000");
        const parts = modal(page).locator("#svc-components");
        await parts.selectOption(await parts.locator("option", { hasText: "Penyusutan Kamera Flow" }).getAttribute("value"));
        await modal(page).getByRole("list", { name: "Komponen paket ini" }).getByText("Penyusutan Kamera Flow").waitFor();
        await modal(page).getByText(/^Margin Rp 400\.000 \(80%\) · dihitung dari komponen/).waitFor();
        await t.audit("Paket with its components");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#svc-name").waitFor({ state: "detached" });
        await page.getByText("Dari 1 komponen · penyusutan alat Rp 100.000").waitFor();
        await go(page, "Jualan", "Penawaran");
        await page.getByRole("button", { name: "+ Penawaran" }).click();
        const ed = page.getByRole("dialog", { name: "Penawaran baru" });
        await ed.locator("#doc-client").fill("Klien Paket Alat Flow");
        const pkg = ed.getByLabel("Tambah dari paket");
        await pkg.selectOption(await pkg.locator("option", { hasText: "Paket alat Flow" }).getAttribute("value"));
        await ed.getByRole("status", { name: "Biaya produksi, internal" }).getByText("Biaya produksi Rp 100.000 · penyusutan alat Rp 100.000").waitFor();
        await ed.getByRole("status", { name: "Margin, internal" }).getByText(/Margin Rp 400\.000 \(80%\)/).waitFor();
        await ed.getByRole("button", { name: "Simpan", exact: true }).click();
        await ed.waitFor({ state: "detached" });
      });
    },
  },
  {
    // PRD-017 §3a, §6: a "mulai dari" per site, linked to the SalesPal price or
    // on its own; the sites read it, and a site's admin changes it with its key.
    name: "pricelist: site prices with sync, read and written by a site",
    async run(t) {
      const { page, base } = t;
      const KEY = process.env.PRICELIST_KEY_VISUFAVOR || "";
      const api = page.context().request;
      const read = async () => (await api.get(`${base}/api/pricelist?site=visufavor`)).json();
      const cell = (state) => page.getByRole("button", { name: new RegExp(`^${state}, atur harga Paket Situs Flow di Visufavor`) });
      await t.step("the owner signs in", async () => {
        if (KEY.length < 16) throw new Error("set PRICELIST_KEY_VISUFAVOR (16+ chars) for this flow");
        await ownerLogin(t);
      });
      await t.step("a package with its cost, and this space feeds the sites", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "+ Paket" }).click();
        await modal(page).locator("#svc-name").fill("Paket Situs Flow");
        await modal(page).locator("#svc-price").fill("1500000");
        await modal(page).locator("#svc-cost").fill("900000");
        await modal(page).getByRole("button", { name: "Simpan", exact: true }).click();
        await page.locator("#svc-name").waitFor({ state: "detached" });
        await page.getByRole("button", { name: "Pakai ruang kerja ini buat situs" }).click();
        await page.getByText("✓ Situs membaca paket dari ruang kerja ini.").waitFor();
      });
      await t.step("on Visufavor, linked: the site reads the SalesPal price and nothing internal", async () => {
        await page.getByRole("button", { name: "Tampilkan Paket Situs Flow di Visufavor" }).click();
        const dlg = page.getByRole("dialog", { name: "Harga Paket Situs Flow di Visufavor" });
        await dlg.getByRole("button", { name: "Simpan", exact: true }).click();
        await dlg.waitFor({ state: "detached" });
        await cell("Terikat").waitFor();
        await t.audit("Paket → Harga di situs");
        const j = await read();
        if (j.packages?.length !== 1 || j.packages[0].from !== 1500000 || j.packages[0].name !== "Paket Situs Flow") throw new Error(`the site reads ${JSON.stringify(j).slice(0, 200)}`);
        if (/900000|"cost"|vendor/.test(JSON.stringify(j))) throw new Error("the pricelist leaks what it costs");
        if ((await (await api.get(`${base}/api/pricelist?site=untmd-sports`)).json()).packages.length !== 0) throw new Error("a site it is not shown on reads it");
      });
      await t.step("its own price on the site: the card says by how much", async () => {
        await cell("Terikat").click();
        const dlg = page.getByRole("dialog", { name: "Harga Paket Situs Flow di Visufavor" });
        await dlg.getByRole("radio", { name: /Harga sendiri/ }).check();
        await dlg.locator("#site-from").fill("1250000");
        await dlg.getByRole("button", { name: "Simpan", exact: true }).click();
        await dlg.waitFor({ state: "detached" });
        await cell("Lepas").getByText("beda Rp 250.000").waitFor();
        if ((await read()).packages[0].from !== 1250000) throw new Error("the site does not read its own price");
      });
      await t.step("the site's admin changes it through SalesPal; an old copy and a wrong key are refused", async () => {
        const p = (await read()).packages[0];
        const put = (body, key = KEY) => api.put(`${base}/api/pricelist/${p.id}?site=visufavor`, { headers: { Authorization: `Bearer ${key}` }, data: body });
        let r = await put({ version: p.version, from: 1300000 });
        if (r.status() !== 200) throw new Error(`the site's change was refused: ${r.status()} ${(await r.text()).slice(0, 120)}`);
        r = await put({ version: p.version, from: 1350000 });
        if (r.status() !== 409) throw new Error(`a change on an old copy was not refused: ${r.status()}`);
        if ((await put({ version: p.version + 1, from: 1 }, "wrong-key-wrong-key-wrong")).status() !== 401) throw new Error("a wrong key was let in");
        await cell("Lepas").getByText("beda Rp 200.000").waitFor();
        await page.getByRole("list", { name: "Riwayat harga" }).getByText(/dari Visufavor/).first().waitFor();
      });
      await t.step("sync: the site's price becomes the SalesPal price", async () => {
        await cell("Lepas").click();
        const dlg = page.getByRole("dialog", { name: "Harga Paket Situs Flow di Visufavor" });
        await dlg.getByRole("button", { name: "Pakai harga situs di SalesPal" }).click();
        await dlg.waitFor({ state: "detached" });
        await cell("Lepas").getByText("sama").waitFor();
        await page.getByRole("list", { name: "Harga paket di situs" }).getByText("Rp 1.300.000").first().waitFor();
      });
    },
  },
  {
    // PRD-010: a busy seller's account (200 leads, 50 invoices, 60 prospects…).
    // Every place must open, stay usable, and pass the HIG audit with real volume.
    name: "akun besar: every place with production-size data",
    async run(t) {
      const { page, project } = t;
      let email = "";
      await t.step("sign up", async () => { email = await signup(t); });
      await t.step("seed a production-size account", async () => {
        const uid = await uidOf(project, email);
        if (!uid) throw new Error(`no emulator user for ${email}`);
        await seedDocs(project, bigAccount(uid));
        await page.reload();
        await page.waitForURL("**/dashboard");
      });
      await t.step("Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up", async () => {
        await go(page, "Jualan", "Leads");
        // The funnel row shows once the leads are in; on WebKit that can take a couple of seconds.
        await page.locator(".sp-leads-bar").waitFor();
        await page.evaluate(() => window.scrollTo(0, 1800));
        await page.waitForTimeout(150);
        const { bg, gap } = await page.evaluate(() => ({
          bg: getComputedStyle(document.querySelector(".sp-top")).backgroundColor,
          gap: document.querySelector(".sp-leads-bar").getBoundingClientRect().top - document.querySelector(".sp-top").getBoundingClientRect().bottom,
        }));
        if (/rgba\(.*, 0\)|transparent/.test(bg)) throw new Error(`the header shows what's under it (${bg})`);
        if (Math.abs(gap) > 1) throw new Error(`the funnel row isn't under the header (off by ${gap}px)`);
        await page.locator(".sp-sub-btn", { hasText: /^Leads$/ }).click();
        await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 2000 });
      });
      await t.step("Peta 3D: leads with a point show as pins; a pin opens its card with Rute", async () => {
        await stubMap(page);
        await go(page, "Beranda");
        const map = page.locator(isWide(page) ? ".sp-only-desk" : "section.sp-only-phone").filter({ has: page.getByRole("group", { name: "Mode peta" }) }).first();
        await map.getByRole("button", { name: "Peta 3D" }).click();
        const pins = map.locator(".sp-pin");
        await pins.first().waitFor({ timeout: 15000 });
        // A lead typed from its chat wears its character, on the pin and on the card.
        await map.locator(".sp-pin.typed img").first().waitFor();
        // The rest show their category as a coloured icon.
        await map.locator(".sp-pin.cat svg").first().waitFor();
        await map.locator(".sp-pin.typed").last().click();
        const card = map.getByRole("region", { name: /^Lead / });
        await card.getByText(/^(Burung Hantu|Singa|Lumba-Lumba|Kelinci)$/).waitFor();
        await card.getByRole("link", { name: /Rute/ }).waitFor();
        await t.audit("Beranda → Peta 3D with a lead card (big account)");
        await card.getByRole("button", { name: "Tutup kartu lead" }).click();
        await map.getByRole("button", { name: /belum ada lokasinya/ }).waitFor();
        // Lokasi saya: a blue dot where the phone is, and how far each lead is.
        // Granted for this origin: run.mjs already grants the clipboard here, and an
        // origin's own list hides a grant made for every origin.
        await page.context().grantPermissions(["geolocation"], { origin: new URL(page.url()).origin });
        await page.context().setGeolocation({ latitude: -6.19, longitude: 106.83 });
        await map.getByRole("button", { name: "Tampilkan lokasi saya" }).click();
        await map.locator(".sp-me").waitFor();
        await map.locator(".sp-pin").first().dispatchEvent("click");
        await card.getByText(/dari kamu/).waitFor();
        await t.audit("Beranda → Peta 3D with my location (big account)");
        await card.getByRole("button", { name: "Tutup kartu lead" }).click();
        await map.getByRole("button", { name: "Potensi" }).click();
      });
      await t.step("a lead opened from Beranda: its delete sheet sits inside the screen", async () => {
        // The map's folder papers once shared the bottom sheets' class name and,
        // with Beranda behind the lead, dragged every sheet half off the screen (23 Okt).
        await stubMap(page);
        await go(page, "Beranda");
        const map = page.locator(isWide(page) ? ".sp-only-desk" : "section.sp-only-phone").filter({ has: page.getByRole("group", { name: "Mode peta" }) }).first();
        await map.getByRole("button", { name: "Peta 3D" }).click();
        await map.locator(".sp-pin").first().waitFor({ timeout: 15000 });
        await map.locator(".sp-pin").first().click();
        await map.getByRole("region", { name: /^Lead / }).getByRole("button", { name: "Buka lead" }).click();
        await page.getByRole("button", { name: "Menu lead" }).first().click();
        await page.getByRole("menuitem", { name: /Hapus lead/ }).click();
        const sheet = page.getByRole("dialog", { name: "Hapus lead?" });
        await sheet.waitFor();
        await page.waitForTimeout(300);
        const box = await sheet.boundingBox(), vw = page.viewportSize().width;
        if (!box || box.x < 0 || box.x + box.width > vw + 1) throw new Error(`sheet at x=${box?.x}, width ${box?.width}, screen ${vw}`);
        await sheet.getByRole("button", { name: "Batal" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.keyboard.press("Escape");
        await map.getByRole("button", { name: "Potensi" }).click().catch(() => {});
      });
      await t.step("a prospect's card on Beranda shows its journey and opens the chat so far", async () => {
        await go(page, "Beranda");
        const chatBtn = page.locator(".sp-todo").getByRole("button", { name: /^Chat terakhir dengan / }).first();
        await chatBtn.waitFor({ state: "attached", timeout: 15000 });
        await chatBtn.scrollIntoViewIfNeeded();
        await chatBtn.click();
        const sheet = page.getByRole("dialog").filter({ has: page.getByRole("list", { name: "Chat terakhir" }) });
        await sheet.getByRole("list", { name: "Chat terakhir" }).getByRole("listitem").first().waitFor();
        await sheet.getByRole("list", { name: /^Tahap sekarang: / }).waitFor();
        await t.audit("Beranda → a prospect's chat (big account)");
        await sheet.getByRole("button", { name: "Tutup" }).click();
        await sheet.waitFor({ state: "detached" });
      });
      await t.step("Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself", async () => {
        await go(page, "Beranda");
        const queue = page.locator(".sp-todo");
        await queue.locator(".sp-task").first().waitFor({ timeout: 15000 });
        const cards = await queue.locator("article.sp-task").count();
        if (cards > 10) throw new Error(`${cards} cards on Beranda`);
        if (!isWide(page)) {
          const { sw, cw } = await queue.evaluate(e => ({ sw: e.scrollWidth, cw: e.clientWidth }));
          if (sw <= cw) throw new Error("the queue does not swipe sideways");
          await queue.getByRole("button", { name: /Lihat semua \d+/ }).waitFor({ state: "attached" });
        }
        await page.getByRole("button", { name: "Lihat semua", exact: true }).first().click();
        const sheet = page.getByRole("dialog", { name: /^Perlu ditindak/ });
        const rows = await sheet.locator("li").count();
        if (rows <= cards) throw new Error(`the sheet lists ${rows}, the queue shows ${cards}`);
        const own = await sheet.locator(".sp-todo-list").evaluate(e => e.scrollHeight > e.clientHeight && getComputedStyle(e).overflowY === "auto");
        if (!own) throw new Error("the sheet's list does not scroll on its own");
        await t.audit("Beranda → Lihat semua sheet (big account)");
        await sheet.getByRole("button", { name: "Tutup" }).click();
        await sheet.waitFor({ state: "detached" });
      });
      const places = [
        ["Beranda", null, /Usaha Contoh|perlu ditindak/i],
        ["Hunting", null, /contoh_0/],
        ["Jualan", "Leads", /Usaha Contoh 1/],
        ["Jualan", "Penawaran", /Q-BIG-/],
        ["Jualan", "Invoice", /INV-BIG-/],
        ["Tim", "Report Klien", /Penjualan/],
      ];
      for (const [place, tab, want] of places) {
        await t.step(`${place}${tab ? ` → ${tab}` : ""} opens with its data`, async () => {
          const t0 = Date.now();
          await go(page, place, tab);
          if (place === "Hunting") await pane(page, "Journey");
          // Kirim's table names the same people; look in the pane that's showing.
          await (place === "Hunting" ? page.locator("#journey-prospek") : page).getByText(want).first().waitFor({ timeout: 15000 });
          const ms = Date.now() - t0;
          if (ms > 8000) throw new Error(`took ${ms} ms to show`);
        });
        await t.audit(`${place}${tab ? ` → ${tab}` : ""} (big account)`);
      }
      await t.step("search 200 leads", async () => {
        await go(page, "Jualan", "Leads");
        await page.locator("#lead-search").fill("Contoh 137");
        await page.locator(".lead-row", { hasText: "Usaha Contoh 137" }).first().waitFor();
        if (await page.locator(".lead-row").count() > 3) throw new Error("search did not narrow the list");
      });
      await t.step("find a prospect by ID among 60", async () => {
        await go(page, "Hunting");
        await pane(page, "Journey");
        await page.getByLabel("Cari prospek pakai ID atau @username").fill("contoh_042");
        await expectText(page, "1 ketemu");
      });
      await t.step("the month's occupancy opens from one toggle", async () => {
        await go(page, "Jualan", "Invoice");
        const cal = page.getByRole("region", { name: "Kalender okupansi" });
        const toggle = cal.getByRole("button", { name: /^Kalender .* hari terisi/ });
        await toggle.click();
        await cal.getByRole("grid", { name: /^Okupansi / }).waitFor();
        await cal.getByRole("gridcell").filter({ hasText: /job/ }).first().click();
        await cal.getByRole("status").getByText(/Usaha Contoh/).first().waitFor();
        await toggle.click();
        if ((await toggle.getAttribute("aria-expanded")) !== "false") throw new Error("the calendar did not close");
      });
      await t.step("search finds a lead by part of its phone number", async () => {
        await go(page, "Jualan", "Leads");
        await page.locator("#lead-search").fill("13737");
        await page.locator(".lead-row", { hasText: "Usaha Contoh 137" }).first().waitFor();
        if (await page.locator(".lead-row").count() !== 1) throw new Error("phone search did not find exactly one lead");
        await page.locator("#lead-search").fill("");
      });
      await t.step("quick views and sort answer the daily questions", async () => {
        await page.getByRole("group", { name: "Tampilan cepat" }).getByRole("button", { name: /^Telat \d+/ }).click();
        await page.locator(".lead-row").first().waitFor();
        await page.locator("#lead-sort").selectOption("nilai");
        await page.getByRole("group", { name: "Tampilan cepat" }).getByRole("button", { name: /^Semua/ }).click();
      });
      await t.step("follow-up one lead after another, without going back to the list", async () => {
        const run = page.getByRole("button", { name: /Follow-up beruntun/ });
        const total = Number((await run.textContent()).match(/\d+/)[0]);
        await run.click();
        const sheet = page.getByRole("dialog", { name: "Follow-up beruntun" });
        await sheet.getByText(`1 dari ${total}`).waitFor();
        await sheet.getByRole("button", { name: "Besok" }).click();
        await sheet.getByText(`2 dari ${total}`).waitFor();
        await sheet.getByRole("button", { name: "💬 Dibales" }).click();
        await sheet.getByText(`3 dari ${total}`).waitFor();
        await sheet.getByRole("button", { name: "Lewati →" }).click();
        await sheet.getByRole("button", { name: "Tutup" }).first().click();
        await sheet.waitFor({ state: "detached" });
        const left = Number((await run.textContent()).match(/\d+/)[0]);
        if (left !== total - 2) throw new Error(`queue ${total} → ${left}, expected ${total - 2}`);
      });
    },
  },
  {
    // QA 15 Okt: in the installed app there is no browser back button, and a
    // tall dialog on a small phone hid its way out. Every dialog here must show
    // a way out, reach its last button, and close on the phone's back.
    name: "dialogs: × visible, last button reachable, back closes (small phone)",
    async run(t) {
      const { page } = t;
      if (!isWide(page)) await page.setViewportSize({ width: 375, height: 667 });
      const top = () => page.locator(".modal-overlay").last();
      async function check(label, open, { last, layers = 1 } = {}) {
        await t.step(`${label}: open, × and last button in reach`, async () => {
          await open();
          await top().waitFor();
          const x = top().getByRole("button", { name: /^(Tutup|Kembali)/ }).first();
          await x.waitFor();
          const vh = page.viewportSize().height;
          const box = await x.boundingBox();
          if (!box || box.y < 0 || box.y + box.height > vh) throw new Error(`the way out is off screen (y=${box?.y})`);
          if (!isWide(page)) {
            // A phone form: the sheet fills the screen, and no field crowds another.
            const bad = await top().evaluate((ov) => {
              const box = ov.querySelector("[aria-modal]");
              // The sheet must fill the space it has (a desktop-Linux WebKit scrollbar can take 4px of it; iOS has none).
              const vw = ov.clientWidth || document.documentElement.clientWidth, out = [];
              const r0 = box.getBoundingClientRect();
              if (ov.matches(":not(.print-overlay):not(.sp-leadpage):not([style*='flex-end'])") && (r0.width < vw - 1 || r0.left > 1)) out.push(`sheet is ${Math.round(r0.width)}px of ${vw}`);
              const fields = [...box.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=file]), select, textarea")].filter(e => e.offsetParent);
              const rects = fields.map(e => [e, e.getBoundingClientRect()]);
              for (const [e, r] of rects) {
                const name = e.getAttribute("aria-label") || e.id || e.name || e.tagName;
                if (r.right > vw + 1 || r.left < -1) out.push(`${name} spills off screen`);
                if (parseFloat(getComputedStyle(e).fontSize) < 16) out.push(`${name} text under 16px`);
                if (e.tagName !== "TEXTAREA" && r.height < 44) out.push(`${name} only ${Math.round(r.height)}px tall`);
              }
              for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
                const [a, b] = [rects[i][1], rects[j][1]];
                if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push(`${rects[i][0].id || rects[i][0].getAttribute("aria-label")} overlaps ${rects[j][0].id || rects[j][0].getAttribute("aria-label")}`);
              }
              return out;
            });
            if (bad.length) throw new Error(bad.slice(0, 4).join("; "));
          }
          if (last) {
            const b = top().getByRole("button", { name: last, exact: true }).last();
            await b.scrollIntoViewIfNeeded();
            const r = await b.boundingBox();
            if (!r || r.y + r.height > vh + 1) throw new Error(`"${last}" can't be reached (y=${r?.y})`);
          }
        });
        await t.step(`${label}: back closes it and stays in the app`, async () => {
          const before = await page.locator(".modal-overlay").count();
          await page.goBack();
          await page.waitForFunction((n) => document.querySelectorAll(".modal-overlay").length === n, before - 1, { timeout: 5000 });
          if (!page.url().includes("/dashboard")) throw new Error(`left the app: ${page.url()}`);
          for (let i = 1; i < layers; i++) { await page.goBack(); await page.waitForFunction((n) => document.querySelectorAll(".modal-overlay").length === n, before - 1 - i, { timeout: 5000 }); }
        });
      }
      await t.step("sign up", () => signup(t));
      await check("Tambah lead", async () => { await go(page, "Jualan", "Leads"); await page.getByRole("button", { name: /tambah lead/i }).click(); await way(page, "Manual"); }, { last: "Simpan lead" });
      // A lead's sheets: above the lead page, each with its own way out.
      const leadDlg = () => page.getByRole("dialog", { name: /^Profil Kopi Dialog/ });
      await check("Jadwal lead", async () => { await addLead(page, "Kopi Dialog"); await openLeadRow(page, "Kopi Dialog"); await fullProfile(page); await leadDlg().getByRole("button", { name: /^Jadwal/ }).first().click(); }, { last: "Simpan jadwal" });
      await check("Profil lead", () => leadDlg().getByRole("button", { name: "Isi manual" }).click(), { last: "Simpan profil" });
      await check("Ubah data lead", () => leadDlg().getByRole("button", { name: /^Status .*Ubah data lead$/ }).first().click(), { last: "Simpan" });
      await check("Tarik dari WhatsApp", () => leadDlg().getByRole("button", { name: "Tarik dari WhatsApp" }).first().click());
      await t.step("close the lead", () => closeAll(page));
      await check("Profil", () => page.getByRole("button", { name: "Profil dan pengaturan" }).click());
      await check("Kop & logo", async () => { await go(page, "Jualan", "Paket"); await page.getByRole("button", { name: "Kop & logo" }).click(); }, { last: "Simpan profil bisnis" });
      await t.step("an uploaded logo fills the letterhead; no studio's logo is offered", async () => {
        await go(page, "Jualan", "Paket");
        await page.getByRole("button", { name: "Kop & logo" }).click();
        if (await page.getByRole("button", { name: /^Pakai logo/ }).count()) throw new Error("someone else's brand logo is offered");
        await top().locator('input[type="file"]').setInputFiles(new URL("../../public/brand-logos/visufavor.png", import.meta.url).pathname);
        await top().getByRole("img", { name: "Logo" }).waitFor();
        await top().getByRole("button", { name: "Tutup" }).first().click();
        await page.locator("#biz-name").waitFor({ state: "detached" });
      });
      await check("Paket baru", async () => { await go(page, "Jualan", "Paket"); await page.getByRole("button", { name: "+ Paket" }).click(); }, { last: "Batal" });
      await check("Penawaran baru", async () => { await go(page, "Jualan", "Penawaran"); await page.getByRole("button", { name: "+ Penawaran" }).first().click(); }, { last: "Batal" });
      await check("Invoice baru", async () => { await go(page, "Jualan", "Invoice"); await page.getByRole("button", { name: "+ Invoice" }).first().click(); }, { last: "Simpan" });
      await t.step("typing in the invoice form keeps the field focused", async () => {
        await go(page, "Jualan", "Invoice");
        await page.getByRole("button", { name: "+ Invoice" }).first().click();
        await page.locator("#doc-project").click();
        await page.keyboard.type("Wedding Dina");
        if (await page.locator("#doc-project").inputValue() !== "Wedding Dina") throw new Error("typing lost focus");
        await page.locator("#doc-event").fill("2026-11-07");
        await top().getByRole("button", { name: "Tutup" }).first().click();
        await page.getByRole("dialog", { name: "Buang perubahan?" }).getByRole("button", { name: "Buang" }).click();
        await page.locator("#doc-project").waitFor({ state: "detached" });
      });
      await check("Klien baru", async () => { await go(page, "Tim", "Report Klien"); await page.getByRole("button", { name: /^\+ (Tambah k|K)lien$/ }).first().click(); }, { last: "Simpan klien" });
      await check("Catat outreach", async () => { await go(page, "Tim", "Outreach"); await page.getByRole("button", { name: "+ Catat outreach" }).first().click(); }, { last: "Simpan" });
      await check("Catat penolakan", async () => { await go(page, "Tim", "Rejection Log"); await page.getByRole("button", { name: "+ Catat penolakan" }).first().click(); }, { last: "Simpan" });
      await check("Bikin guild", async () => { await go(page, "Tim", "Guild"); await page.getByRole("button", { name: "+ Bikin guild" }).click(); }, { last: "Bikin guild" });
      await check("Script baru", async () => {
        await go(page, "Hunting");
        // Messages and scripts live behind the + menu.
        const back = page.getByRole("button", { name: "Kembali ke daftar" });
        if (await back.isVisible()) await back.click();
        await page.getByRole("button", { name: "Menu tambah: target, template, script" }).click();
        await page.getByRole("dialog", { name: "Tambah" }).getByRole("button", { name: "Script pesan baru" }).click();
      }, { last: "Batal" });
      await check("Quick Pitch", async () => { await go(page, "Jualan", "Leads"); await page.getByRole("button", { name: /Quick Pitch/ }).click(); });
    },
  },
  {
    name: "hunting: paste a link, log DMs, statuses, lead, goal",
    async run(t) {
      const { page } = t;
      await t.step("sign up and open Hunting: Kirim is a table with a search box", async () => {
        await mockUnfurl(page); await signup(t); await go(page, "Hunting");
        await page.getByRole("region", { name: "Daftar prospek" }).getByRole("searchbox", { name: "Cari prospek pakai ID atau @username" }).waitFor();
        await page.getByRole("button", { name: "Target baru" }).waitFor();
      });
      await t.step("Radar shows as coming soon", () => expectText(page, "Segera hadir"));
      await t.step("paste a Threads link fills target and platform", async () => {
        const link = "https://www.threads.com/@kopiflow/post/abc";
        if (isWide(page)) {
          // Desktop: ⌘V straight into the field, no clipboard prompt and no button.
          if (await page.getByRole("button", { name: /Tempel link profil/ }).isVisible()) throw new Error("the touch-only paste button shows on desktop");
          await page.locator("#hunt-search").evaluate((el, text) => { const dt = new DataTransfer(); dt.setData("text", text); el.focus(); el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true })); }, link);
        } else {
          await page.evaluate((l) => navigator.clipboard.writeText(l), link);
          await page.getByRole("button", { name: /Tempel link/ }).click();
        }
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@kopiflow", null, { timeout: 5000 });
        await page.getByRole("radio", { name: "Threads", checked: true }).waitFor();
        // Their page opens over the table, with a way back.
        await page.getByRole("button", { name: "Kembali ke daftar" }).waitFor();
      });
      await t.step("nothing floats over the Kirim WA button", async () => {
        const hit = await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find(x => /^(Kirim WA|Copy & )/.test(x.textContent.trim())); b.scrollIntoView({ block: "center" }); const r = b.getBoundingClientRect(); const top = document.elementFromPoint(r.right - 8, r.top + r.height / 2); return b.contains(top) ? "" : (top?.getAttribute("aria-label") || top?.textContent || "?").slice(0, 40); });
        if (hit) throw new Error(`covered by "${hit}"`);
      });
      await t.step("copy a template: nothing is logged until you say it went out", async () => {
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByText("Pesan ke @kopiflow udah kekirim?").waitFor();
        if (await page.getByRole("button", { name: "Batal catat" }).count()) throw new Error("logged on the tap, before Udah");
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await page.getByRole("button", { name: "Batal catat" }).waitFor();
      });
      await t.step("the person stays on screen after the send, short, with an ID under Detail", async () => {
        if (await page.locator("#hunt-target").inputValue() !== "@kopiflow") throw new Error("target cleared after sending");
        const card = page.getByLabel("Prospek @kopiflow");
        await card.getByRole("button", { name: "Detail ▾" }).click();
        await card.getByRole("button", { name: /Salin ID prospek Threads_kopiflow/ }).waitFor();
        await card.getByRole("button", { name: "Ringkas ▴" }).click();
      });
      await t.step("the log row says when it went out and what to do next", async () => {
        await openLog(page);
        await huntRow(page, "@kopiflow").getByText(/(DM|balas di post) hari ini \d{2}\.\d{2}/).waitFor();
        await huntRow(page, "@kopiflow").getByText("Nunggu balasan. Begitu dia bales, tandai di bawah.").waitFor();
        await (await openRow(page, "@kopiflow")).getByRole("button", { name: "Tandai Ga dibales" }).waitFor();
        await page.getByRole("link", { name: "Profil ↗" }).first().waitFor();
      });
      await t.step("mark it Tertarik and make it a lead", async () => {
        await page.getByRole("button", { name: "Tandai Tertarik" }).first().click();
        await page.getByRole("button", { name: "Jadiin Lead →" }).click();
        await expectText(page, "✓ Sudah jadi lead");
      });
      await t.step("log a second DM, decline it with a reason", async () => {
        await pane(page, "Kirim");
        await page.locator("#hunt-target").fill("@rotiflow");
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await openLog(page);
        await openRow(page, "@rotiflow");
        await page.getByRole("button", { name: "Hapus DM ke @rotiflow" }).click();
        // Asked in the app, not the browser's confirm(): Batal keeps the row.
        const ask = page.getByRole("dialog", { name: "Hapus catatan DM?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        await (await openRow(page, "@rotiflow")).getByRole("button", { name: "Tandai Ditolak" }).click();
        await page.getByLabel("Alasan ditolak").fill("udah punya fotografer");
        await page.getByRole("button", { name: "Simpan", exact: true }).click();
        await expectText(page, "“udah punya fotografer”");
      });
      await t.step("Balas cepat picks 'Sudah Punya' from the reason and copies a reply", async () => {
        await (await openRow(page, "@rotiflow")).getByRole("button", { name: "💡 Balas" }).click();
        await page.getByRole("button", { name: "✋ Sudah Punya", pressed: true }).waitFor();
        const inView = await page.evaluate(() => {
          const b = document.querySelector('[role="region"][aria-label^="Saran balasan"] button[aria-pressed="true"]');
          const r = b.parentElement.getBoundingClientRect(), c = b.getBoundingClientRect();
          return c.left >= r.left - 1 && c.right <= r.right + 1;
        });
        if (!inView) throw new Error("the guessed topic is scrolled out of view");
        const panel = page.getByRole("region", { name: /Saran balasan/ });
        await panel.getByRole("button", { name: "Copy" }).first().click();
        const clip = await page.evaluate(() => navigator.clipboard.readText());
        if (clip.length < 20) throw new Error(`clipboard: "${clip}"`);
        await panel.getByRole("button", { name: "Formal" }).click();
        await panel.getByRole("button", { name: "👍 Lanjut ngobrol" }).click();
        await panel.getByText(/Terima kasih atas balasannya, rotiflow/).waitFor();
      });
      await t.step("back to Terkirim, Balas cepat closes with its button", async () => {
        await (await openRow(page, "@rotiflow")).getByRole("button", { name: "Tandai Belum dibales" }).click();
        await page.getByRole("region", { name: /Saran balasan/ }).waitFor({ state: "detached" });
      });
      await t.step("a Threads target: Copy & DM opens Instagram's DM to that username", async () => {
        await page.context().route("https://ig.me/**", r => r.fulfill({ status: 200, contentType: "text/html", body: "<title>ig</title>" }));
        await pane(page, "Kirim");
        await page.locator("#hunt-target").fill("@dmflow");
        await page.getByRole("radiogroup", { name: "Platform" }).getByRole("radio", { name: "Threads" }).click();
        const [pop] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Copy & DM (via IG)" }).first().click()]);
        if (!pop.url().startsWith("https://ig.me/m/dmflow")) throw new Error(`opened ${pop.url()}`);
        await pop.close();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await page.getByRole("button", { name: "Batal catat" }).waitFor();
      });
      await t.step("what you offer comes from the default; their need is never guessed", async () => {
        await page.getByRole("tablist", { name: "Tahap pesan" }).getByRole("tab", { name: /^1\. Intro/ }).click();
        await page.getByRole("button", { name: "+ Pakai contoh personal" }).click();
        const panel = page.getByRole("tabpanel", { name: /Tahap 1: Intro/ });
        await panel.getByText(/Halo dmflow! (Aku biasa pegang [^.]+\. )?Boleh aku kirim contoh/).waitFor();
        await page.getByRole("button", { name: "Template & script" }).click();
        await page.getByRole("dialog", { name: "Tambah" }).getByRole("button", { name: "Default kalau kosong" }).click();
        const sheet = page.getByRole("dialog", { name: "Default kalau kosong" });
        await sheet.locator("#def-kebutuhan").fill("dokumentasi acara");
        await sheet.getByRole("button", { name: "Simpan default" }).click();
        await sheet.waitFor({ state: "detached" });
        // PRD-024 (decided 5 Nov): the default is what you offer, {tawaran}.
        await panel.getByText(/Halo dmflow! Aku biasa pegang dokumentasi acara\. Boleh/).waitFor();
        if (await panel.getByText(/lagi nyari dokumentasi acara/).count()) throw new Error("the default was said to be their need");
      });
      await t.step("change the daily goal to 25 in a sheet with Batal", async () => {
        await page.getByRole("button", { name: /Ubah target harian/ }).click();
        const sheet = page.getByRole("dialog", { name: /Target pesan per hari/ });
        await sheet.getByRole("button", { name: "Batal" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("button", { name: /Ubah target harian/ }).click();
        await page.keyboard.press("Escape");
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("button", { name: /Ubah target harian/ }).click();
        await page.locator("#goal-n").fill("0");
        await sheet.getByRole("button", { name: "Simpan target" }).click();
        await sheet.getByRole("alert").getByText("minimal 1").waitFor();
        await page.locator("#goal-n").fill("25");
        await sheet.getByRole("button", { name: "Simpan target" }).click();
        await page.getByRole("button", { name: /dari 25 pesan/ }).waitFor();
      });
      await t.step("a name typed by hand drops the last person's link", async () => {
        await page.locator("#hunt-target").fill("@tehsenja");
        if (await page.getByText("🔗 https://www.threads.com/@kopiflow").count()) throw new Error("the old profile link stays with a new name");
        await page.locator("#hunt-target").fill("");
      });
      await t.step("the referral editor has Batal, and status buttons sit in a grid", async () => {
        await openLog(page);
        await (await openRow(page, "@rotiflow")).getByRole("button", { name: "↪ Rekomendasiin orang" }).click();
        await page.getByLabel("Akun yang direkomendasiin").waitFor();
        await huntRow(page, "@rotiflow").getByRole("button", { name: "Batal", exact: true }).click();
        await page.getByLabel("Akun yang direkomendasiin").waitFor({ state: "detached" });
        if (!isWide(page)) {
          const small = await page.evaluate(() => [...document.querySelectorAll(".sp-hunt button")].filter(b => b.offsetParent && b.getBoundingClientRect().height < 43.5).map(b => (b.getAttribute("aria-label") || b.textContent).trim().slice(0, 30)));
          if (small.length) throw new Error(`under 44px: ${small.slice(0, 5).join(", ")}`);
        }
      });
      await t.step("Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in", async () => {
        await pane(page, "Kirim");
        const back = page.getByRole("button", { name: "Kembali ke daftar" });
        if (await back.isVisible()) await back.click();
        const box = page.getByRole("searchbox", { name: "Cari prospek pakai ID atau @username" });
        await box.fill("kopi");
        await page.getByRole("button", { name: /^Journey .*kopiflow/i }).first().waitFor();
        await box.fill("@barucari");
        await box.press("Enter");
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@barucari");
        await page.getByRole("button", { name: "Kembali ke daftar" }).click();
        await page.getByRole("button", { name: "Menu tambah: target, template, script" }).click();
        const menu = page.getByRole("dialog", { name: "Tambah" });
        await menu.getByRole("button", { name: /Tempel link dari clipboard/ }).waitFor();
        await menu.getByRole("button", { name: "Kelola script pesan" }).waitFor();
        await t.audit("Prospek → + menu");
        await menu.getByRole("button", { name: "Tutup" }).click();
        await menu.waitFor({ state: "detached" });
      });
      await t.step("the new lead is in Leads", async () => { await go(page, "Jualan", "Leads"); await expectText(page, "@kopiflow"); });
    },
  },
  {
    name: "journey: shared post, intro, answer, data to ETB, DNC, session bar",
    async run(t) {
      const { page, base } = t;
      const row = (who) => page.getByRole("button", { name: `Journey ${who}`, exact: true });
      // Back from a person's page their card opens by itself once the step back
      // lands (the list is marked data-reopening till then); a tap would close it.
      const expand = async (who) => {
        await page.locator("#journey-prospek:not([data-reopening])").waitFor();
        const contact = page.getByRole("dialog", { name: `Kontak ${who}` });
        if (await contact.isVisible()) return;
        // It can still open on its own between that look and the tap (slow WebKit):
        // then the tap is blocked by it, which is as good.
        await tap(page, row(who), `card ${who}`, { timeout: 5000 }).catch(async (e) => { if (!(await contact.isVisible())) throw e; });
        await contact.waitFor();
      };
      // The list's view, picked from its title as in Notion.
      const pick = async (f) => { await pane(page, "Journey"); await page.getByLabel("Tampilan").selectOption(f); };
      let email = "";
      await t.step("sign up and open Hunting", async () => { await mockUnfurl(page); email = await signup(t); await foodStarters(t, email); await go(page, "Hunting"); await pane(page, "Journey"); await page.getByLabel("Tampilan").waitFor(); });
      await t.step("a post shared from Threads opens as a prospect with its words", async () => {
        // /share redirects to /dashboard, which then rewrites its own URL; waitForURL
        // reads that rewrite as an aborted navigation, so wait on the page instead.
        await page.goto(`${base}/share?text=${encodeURIComponent("liat deh https://www.threads.com/share/AbC123/")}`).catch(() => undefined);
        await page.waitForFunction(() => location.pathname === "/dashboard", null, { timeout: 15000 });
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@tokokue", null, { timeout: 10000 });
        await page.getByLabel("Prospek @tokokue").getByText("ada yang open jasa foto katalog buat UMKM?").waitFor();
        await page.getByRole("radio", { name: "Balas di post", checked: true }).waitFor();
      });
      await t.step("before the message: the post's context and the stage that fits", async () => {
        const card = page.getByLabel("Prospek @tokokue");
        await card.getByText("foto katalog", { exact: true }).waitFor();
        await card.getByText("budget ramah UMKM", { exact: true }).waitFor();
        await card.getByRole("button", { name: "Detail ▾" }).click();
        await card.getByText("Saran tahap:").waitFor();
        await card.getByRole("button", { name: "Ringkas ▴" }).click();
        await page.getByRole("tabpanel", { name: "Tahap 1: Intro, cocok sekarang" }).waitFor();
        await card.getByRole("button", { name: "✎ Ubah konteks" }).click();
        await page.locator("#ctx-when").fill("besok jam 1-5 sore");
        await page.getByRole("button", { name: "Simpan konteks" }).click();
        await card.getByText("besok jam 1-5 sore").waitFor();
      });
      await t.step("their date, as a day, checked against booked jobs", async () => {
        const card = page.getByLabel("Prospek @tokokue");
        await card.getByText(/kosong, belum ada job/).waitFor();
        await card.getByRole("button", { name: "Lihat kalender" }).click();
        await card.getByRole("grid", { name: "Kalender job" }).getByRole("gridcell", { name: /tanggal yang diminta/ }).waitFor();
        await card.getByRole("button", { name: "Tutup kalender" }).click();
      });
      await t.step("Saran: the script fitted to their post, every change said, still editable", async () => {
        const saran = page.getByRole("region", { name: /^Saran buat / });
        const read = saran.getByRole("list", { name: "Yang kebaca dari post-nya" });
        await read.getByText("foto katalog").waitFor();
        await read.getByText("besok jam 1-5 sore").waitFor();
        const text = await saran.locator("#saran-text").inputValue();
        // Their need and their date are in; the starter's food lines aren't, for a catalogue for UMKM.
        if (!text.includes("foto katalog") || !text.includes("besok jam 1-5 sore")) throw new Error(`the Saran misses their need or date: ${text}`);
        if (/makanan|menu/i.test(text)) throw new Error(`the Saran still talks about food: ${text}`);
        await saran.getByRole("list", { name: "Yang disesuaiin" }).getByText(/^Dibuang: /).first().waitFor();
        await t.audit("Saran fitted to the post");
        // What you edit is what goes out; Balikin saran puts the fitted text back.
        await saran.locator("#saran-text").fill(`${text} 🙏`);
        await saran.getByRole("button", { name: "Balikin saran" }).click();
        if ((await saran.locator("#saran-text").inputValue()) !== text) throw new Error("Balikin saran did not restore the fitted text");
      });
      await t.step("an empty stage takes an example, filled in with their need", async () => {
        await page.getByRole("tablist", { name: "Tahap pesan" }).getByRole("tab", { name: /^4\. Penawaran/ }).click();
        const offer = page.getByRole("tabpanel", { name: /Tahap 4: Penawaran/ });
        await offer.getByRole("button", { name: "+ Pakai contoh" }).click();
        await offer.getByText(/dua pilihan paket buat foto katalog besok jam 1-5 sore/).waitFor();
      });
      await t.step("a new template shows its stage, the words it can use, and a preview", async () => {
        await page.getByRole("tablist", { name: "Tahap pesan" }).getByRole("tab", { name: /^1\. Intro, .*cocok sekarang/ }).click();
        await page.getByRole("button", { name: "Template & script" }).click();
        await page.getByRole("dialog", { name: "Tambah" }).getByRole("button", { name: "Script pesan baru" }).click();
        const dlg = page.getByRole("dialog", { name: "Script baru" });
        await dlg.getByRole("radio", { name: "1. Intro", checked: true }).waitFor();
        await page.locator("#tpl-body").fill("Halo {nama}! Butuh ");
        await dlg.getByRole("button", { name: /Sisipkan \{kebutuhan\}/ }).click();
        await dlg.getByText("Halo Toko Kue! Butuh foto katalog").waitFor();
        await dlg.getByRole("button", { name: "Batal", exact: true }).click();
        // Typed and not saved: asked first (PRD-024 §7), then back to Hunting.
        const sure = page.getByRole("dialog", { name: "Buang perubahan?" });
        await sure.getByRole("button", { name: "Buang", exact: true }).click();
        await dlg.waitFor({ state: "detached" });
      });
      // After the share's page load: a write still in flight when a page reloads is lost.
      await t.step("start a session: the bar shows over the page", async () => {
        await page.getByRole("button", { name: "Mulai hunting" }).click();
        await page.getByRole("region", { name: "Sesi hunting" }).getByText(/0 intro/).waitFor();
      });
      await t.step("Copy, then Udah, logs the intro; Batal takes it back", async () => {
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await expectText(page, "Tercatat: balasan di post ke @tokokue");
        // The undo bar sits pinned on screen, wherever the page is scrolled.
        const bar = page.locator(".sp-toast");
        const r = await bar.boundingBox();
        if (!r || r.y + r.height > page.viewportSize().height) throw new Error("the undo bar is off screen");
        await page.getByRole("button", { name: "Batal catat" }).click();
        await openLog(page);
        await expectText(page, "Belum ada DM.");
        await pane(page, "Journey");
        await row("Toko Kue (@tokokue)").locator(".sp-pbadge").getByText("Baru").waitFor();
      });
      await t.step("send it for real from the journey; the bar counts it", async () => {
        await expand("Toko Kue (@tokokue)");
        await page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Kirim intro", exact: true }).click();
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@tokokue");
        await page.getByRole("button", { name: "✓ Tersalin" }).waitFor({ state: "detached" });
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        // Belum: still nothing counted; Udah counts it.
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Belum" }).click();
        await page.getByRole("region", { name: "Sesi hunting" }).getByText(/0 intro/).waitFor();
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await page.getByRole("region", { name: "Sesi hunting" }).getByText(/1 intro/).waitFor();
      });
      await t.step("they answer: the reply goes in the history, then Tertarik", async () => {
        await pick("Nunggu");
        await row("Toko Kue (@tokokue)").locator(".sp-pbadge").getByText("Intro terkirim").waitFor();
        await expand("Toko Kue (@tokokue)");
        // One way in for every answer: "Dia jawab…", a sheet with what each one does next.
        await tap(page, page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Dia jawab…" }), "Dia jawab");
        const answers = page.getByRole("dialog", { name: "Toko Kue jawab apa?" });
        await tap(page, answers.getByRole("button", { name: /^Cuma bales/ }), "Cuma bales");
        await page.getByLabel("Tempel balasannya (opsional)").fill("boleh kak, pricelist-nya berapa?");
        await tap(page, page.getByRole("dialog", { name: "Dia bales" }).getByRole("button", { name: "Simpan", exact: true }), "Simpan balasan");
        // It says so, with a way back.
        await page.locator(".sp-toast").getByText("Balasan Toko Kue dicatat").waitFor();
        await pick("Terhubung");
        // Their card says what they last said; opening it shows the whole chat.
        await row("Toko Kue (@tokokue)").getByText(/boleh kak, pricelist-nya berapa\?/).waitFor();
        await expand("Toko Kue (@tokokue)");
        await page.getByRole("region", { name: /Riwayat Toko Kue/ }).getByText("boleh kak, pricelist-nya berapa?").first().waitFor();
        await tap(page, page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Dia jawab…" }), "Dia jawab");
        await tap(page, page.getByRole("dialog", { name: "Toko Kue jawab apa?" }).getByRole("button", { name: /^Tertarik/ }), "Tertarik");
        await row("Toko Kue (@tokokue)").locator(".sp-pbadge").getByText("Tertarik").waitFor();
        // A wrong tap is taken back with Batal, then marked again.
        await page.locator(".sp-toast").getByRole("button", { name: "Batal" }).click();
        await page.locator(".sp-toast").getByText("Dibatalin").waitFor();
        await row("Toko Kue (@tokokue)").locator(".sp-pbadge").getByText("Tertarik").waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Dia jawab…" }).click();
        await page.getByRole("dialog", { name: "Toko Kue jawab apa?" }).getByRole("button", { name: /^Tertarik/ }).click();
        await row("Toko Kue (@tokokue)").locator(".sp-pbadge").getByText("Tertarik").waitFor();
      });
      await t.step("their page: the answer is marked there, Back returns to their card", async () => {
        // A follow-up opened for someone who had answered meanwhile (owner, 23 Okt).
        await page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Kirim pesan", exact: true }).click();
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@tokokue");
        const answers = page.getByRole("dialog", { name: "Toko Kue jawab apa?" });
        await page.getByRole("button", { name: "Dia jawab…" }).click();
        await answers.getByRole("button", { name: /^Pikir-pikir/ }).click();
        await answers.waitFor({ state: "detached" });
        await page.getByRole("button", { name: "Dia jawab…" }).click();
        await answers.getByRole("button", { name: /^Pikir-pikir/, pressed: true }).waitFor();
        await answers.getByRole("button", { name: /^Tertarik/ }).click();
        await answers.waitFor({ state: "detached" });
        // The browser's Back leaves their page for the list, not the app, with their card open.
        await page.goBack();
        await page.locator("#hunt-target").waitFor({ state: "detached" });
        if (!page.url().includes("/dashboard")) throw new Error(`left the app: ${page.url()}`);
        // Their card opens again, as their own page.
        await page.getByRole("dialog", { name: "Kontak Toko Kue (@tokokue)" }).waitFor({ timeout: 5000 }).catch(() => { throw new Error("back from their page left their card closed"); });
        await row("Toko Kue (@tokokue)").locator(".sp-pbadge").getByText("Tertarik").waitFor();
      });
      await t.step("this month's promo: a campaign made from their page and sent from it", async () => {
        await page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Kirim pesan", exact: true }).click();
        await page.getByText(/^Ada promo bulan ini\?/).waitFor();
        await page.getByRole("button", { name: "Bikin kampanye" }).click();
        await page.getByRole("button", { name: "+ Kampanye" }).click();
        await page.locator("#cmp-name").fill("Promo foto menu Oktober");
        await page.getByRole("dialog", { name: "Kampanye baru" }).getByRole("button", { name: "Simpan kampanye" }).click();
        // Back on Prospek, their page is still open, and the campaign is on it.
        await page.getByRole("tablist", { name: "Bagian Hunting" }).getByRole("tab", { name: /^Prospek/ }).click();
        const camp = page.getByRole("region", { name: "Kampanye buat dia" });
        await camp.getByText("Promo foto menu Oktober").waitFor();
        await camp.getByRole("button", { name: "Copy", exact: true }).click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await expectText(page, "Tercatat: DM ke @tokokue");
        await camp.waitFor({ state: "detached" });
        // Escape is a way back too.
        await page.locator("body").press("Escape");
        await page.locator("#hunt-target").waitFor({ state: "detached" });
        await page.getByRole("region", { name: /Riwayat Toko Kue/ }).getByText("Kampanye yang udah diterima: Promo foto menu Oktober").waitFor();
      });
      await t.step("Kasih data makes them ETB and a Hot lead", async () => {
        await page.getByRole("dialog", { name: /^Kontak / }).getByRole("button", { name: "Dia jawab…" }).click();
        await page.getByRole("dialog", { name: "Toko Kue jawab apa?" }).getByRole("button", { name: /Kasih data$/ }).click();
        await page.locator("#cv-phone").fill("081234567890");
        await page.getByRole("button", { name: "Simpan jadi Lead" }).click();
        // The sheet says what happened and offers the next step (AMB-15).
        const sheet = page.getByRole("dialog", { name: /^Kasih data: / });
        await sheet.getByText(/masuk Leads sebagai Hot/).waitFor();
        await sheet.getByRole("button", { name: "Buka lead" }).click();
        const leadPage = page.getByRole("dialog", { name: /^Profil Toko Kue/ });
        await leadPage.waitFor();
        await leadPage.getByRole("button", { name: /^Kembali ke / }).first().click();
        await leadPage.waitFor({ state: "detached" });
        // Back on their contact page, which the lead's page opened over.
        const contact = page.getByRole("dialog", { name: "Kontak Toko Kue (@tokokue)" });
        await contact.waitFor();
        await contact.getByRole("button", { name: /^Tutup kontak/ }).click();
        await contact.waitFor({ state: "detached" });
        await pick("ETB");
        await row("Toko Kue (@tokokue)").waitFor();
        await page.getByRole("region", { name: "Sesi hunting" }).getByText(/1 data/).waitFor();
      });
      await t.step("the DM log follows the journey", async () => {
        await openLog(page);
        await huntRow(page, "@tokokue").getByText("Tertarik").first().waitFor();
      });
      await t.step("percakapan: a person reads like a chat, and the next message goes from there", async () => {
        // One card per person: it shows how far along they are, and opens their chat.
        await pane(page, "Percakapan");
        // They gave their details by now: ETB, at the last step of the line.
        await pick("ETB");
        const card = row("Toko Kue (@tokokue)");
        await card.getByRole("list", { name: /^Tahap Data, 5 dari 5/ }).waitFor();
        await expand("Toko Kue (@tokokue)");
        await page.getByRole("button", { name: "Percakapan", exact: true }).first().click();
        // The chat opens over their contact page, which stays under it (PRD-026).
        const th = page.locator(".sp-thread");
        const chat = th.getByRole("log", { name: "Percakapan dengan Toko Kue (@tokokue)" });
        await chat.getByText("ada yang open jasa foto katalog buat UMKM?").first().waitFor();
        await chat.getByText("boleh kak, pricelist-nya berapa?").waitFor();
        // Like a chat app: the stage and its templates sit behind one picker over the box.
        await th.getByRole("button", { name: /^Template/ }).click();
        await th.getByRole("radiogroup", { name: "Tahap" }).getByRole("radio", { name: /Penawaran/ }).click();
        await th.locator("#th-text").fill("Halo kak, ini pricelist paket katalog ya");
        await th.getByRole("button", { name: "Copy", exact: true }).click();
        if (await th.getByText("Tercatat terkirim.").count()) throw new Error("logged on the tap, before Udah");
        await th.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await th.getByText("Tercatat terkirim.").waitFor();
        await chat.getByText("Halo kak, ini pricelist paket katalog ya").waitFor();
        // Logged once: the box empties, and someone who answered stays answered.
        if (await th.locator("#th-text").inputValue()) throw new Error("the message stayed in the box after it was logged");
        if (await th.locator("header").getByText(/Intro terkirim/).count()) throw new Error("a follow-up to someone who answered turned them back into an intro");
        // What happened with them sits behind ⋯ in the header; Jangan hubungi asks first, and Batal leaves them be.
        await th.getByRole("button", { name: "Status & aksi" }).click();
        await th.getByRole("button", { name: "🚫 Jangan hubungi" }).click();
        const ask = th.getByRole("group", { name: "Jangan hubungi lagi?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        await th.getByRole("button", { name: "Tutup", exact: true }).last().click();
        await th.waitFor({ state: "detached" });
        // Closing the chat lands back on their contact page, where it was opened from.
        const contact = page.getByRole("dialog", { name: "Kontak Toko Kue (@tokokue)" });
        await contact.waitFor();
        await contact.getByRole("button", { name: "Tutup kontak" }).click();
        await contact.waitFor({ state: "detached" });
      });
      await t.step("the next person comes from a queue; a quiet one is dropped to Arsip and brought back", async () => {
        const uid = await uidOf(t.project, email);
        const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
        await seedDocs(t.project, [
          [`users/${uid}/prospects/Threads_kopibaru`, { platform: "Threads", handle: "@kopibaru", segment: "NTB", contact: "baru", attempts: 0, firstSeenAt: day(0), source: { kind: "manual" }, history: [], closed: false, createdAt: Date.now(), updatedAt: Date.now() }],
          [`users/${uid}/prospects/Threads_diamlama`, { platform: "Threads", handle: "@diamlama", segment: "NTB", contact: "intro", attempts: 1, firstSeenAt: day(25), firstSentAt: day(20), lastSentAt: day(20), source: { kind: "manual" },
            history: [{ at: Date.now() - 20 * 864e5, kind: "sent", channel: "dm", text: "Halo kak, aku Studio Contoh" }], closed: false, createdAt: Date.now() - 25 * 864e5, updatedAt: Date.now() - 20 * 864e5 }],
        ]);
        // A card's Kirim intro opens their page; the rest of the list follows with Berikutnya.
        await pick("Baru");
        await expand("@kopibaru");
        await page.getByRole("dialog", { name: "Kontak @kopibaru" }).getByRole("button", { name: "Kirim intro", exact: true }).click();
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@kopibaru", null, { timeout: 10000 });
        await page.getByText(/^Dari antrian/).waitFor();
        await page.getByRole("button", { name: "Berhenti ambil dari antrian" }).click();
        await pick("Siap dibuang");
        await row("@diamlama").waitFor();
        await page.getByRole("button", { name: "🗑 Buang semua (1)" }).click();
        await page.getByRole("dialog", { name: "Buang 1 prospek?" }).getByRole("button", { name: "Buang", exact: true }).click();
        await expectText(page, "1 prospek dibuang ke Arsip.");
        await pick("Arsip");
        await expand("@diamlama");
        await page.getByRole("button", { name: "↩ Balikin" }).click();
        await expectText(page, "@diamlama dibalikin ke journey.");
      });
      await t.step("pasted from the bar; asking not to be contacted locks them", async () => {
        await page.evaluate(() => navigator.clipboard.writeText("https://www.threads.com/@rotikeju/post/XYZ9"));
        await page.getByRole("button", { name: "Tempel link dari clipboard" }).first().click();
        await page.waitForFunction(() => document.querySelector("#hunt-target")?.value === "@rotikeju");
        await page.getByLabel("Prospek @rotikeju").waitFor();
        await pick("Baru");
        await expand("@rotikeju");
        // Rare and final: in ⋯, red, and it says what goes before it locks.
        await page.getByRole("button", { name: "Lainnya untuk @rotikeju" }).click();
        await page.getByRole("dialog", { name: "Lainnya" }).getByRole("button", { name: /^Dia minta jangan dihubungi/ }).click();
        const dnc = page.getByRole("dialog", { name: "Menolak dihubungi?" });
        await dnc.getByText("Ini ga bisa dibatalin.").waitFor();
        await dnc.getByRole("button", { name: "Kunci" }).click();
        await row("@rotikeju").waitFor({ state: "detached" });
        await pane(page, "Kirim");
        await page.getByRole("alert").getByText("minta ga dihubungi").waitFor();
        if (!(await page.getByRole("button", { name: "Copy", exact: true }).first().isDisabled())) throw new Error("Copy still works for a DNC prospect");
        await pick("DNC");
        await row("@rotikeju").locator(".sp-pbadge").getByText("Jangan dihubungi").waitFor();
      });
      await t.step("find a journey by its ID, with its summary", async () => {
        await page.getByLabel("Cari prospek pakai ID atau @username").fill("Threads_tokokue");
        await expectText(page, "1 ketemu");
        await expand("Toko Kue (@tokokue)");
        await page.getByRole("region", { name: /Riwayat Toko Kue/ }).getByText(/ID Threads_tokokue · \d+ pesan/).waitFor();
        await page.getByRole("button", { name: "Tutup kontak" }).click();
        await page.getByLabel("Cari prospek pakai ID atau @username").fill("");
      });
      await t.step("ending the session leaves a summary", async () => {
        await page.getByRole("button", { name: "Akhiri sesi hunting" }).click();
        await page.getByRole("region", { name: "Sesi hunting" }).waitFor({ state: "detached" });
        await expectText(page, "Sesi terakhir:");
      });
      await t.step("performa hunter counts the conversion", async () => {
        await pane(page, "Performa");
        await page.getByRole("button", { name: /Performa hunter/ }).click();
        await page.getByText("Konversi NTB → ETB").waitFor();
      });
      await t.step("the Hot lead is in Leads", async () => { await go(page, "Jualan", "Leads"); await expectText(page, "Toko Kue"); });
      await t.step("log aktivitas: today on the heat map, that day's list, one kind", async () => {
        await go(page, "Tim", "Log aktivitas");
        const map = page.getByRole("region", { name: /Heat map aktivitas/ });
        await map.getByRole("button", { name: /: \d+ aktivitas$/ }).last().click();
        await page.getByRole("button", { name: /^Hapus filter/ }).waitFor();
        const todayList = page.getByRole("region", { name: "Hari ini" });
        await todayList.getByText("Simpan post Toko Kue (@tokokue)").waitFor();
        await todayList.getByText("Toko Kue (@tokokue) jadi lead (ETB)").waitFor();
        await todayList.getByText(/^Sesi hunting \d+ menit$/).first().waitFor();
        await map.getByRole("button", { name: /^Respon/ }).click();
        await todayList.getByText("Simpan post Toko Kue (@tokokue)").waitFor({ state: "detached" });
        await todayList.getByText("Toko Kue (@tokokue) jadi lead (ETB)").waitFor();
        await map.getByRole("button", { name: /^Semua/ }).click();
        await page.getByRole("button", { name: /^Hapus filter/ }).click();
        await page.getByRole("button", { name: /^Hapus filter/ }).waitFor({ state: "detached" });
      });
      await t.step("dashboard kamu: the month's numbers, trend and funnel", async () => {
        await go(page, "Tim", "Dashboard tim");
        await expectText(page, "Dashboard kamu");
        const tiles = page.getByRole("region", { name: "Angka utama" });
        await tiles.getByText("Jadi ETB").waitFor();
        await page.getByRole("img", { name: /^Aktivitas per hari: total \d+/ }).waitFor();
        await page.getByRole("region", { name: "Funnel periode ini" }).getByText("Closing").waitFor();
        await page.getByRole("radio", { name: "Bulan lalu" }).click();
        await page.getByRole("radio", { name: "Bulan lalu", checked: true }).waitFor();
      });
    },
  },
  {
    name: "perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal",
    async run(t) {
      const { page } = t;
      const card = (name) => page.locator(".sp-task", { hasText: name });
      const order = () => page.locator(".sp-task h3").allTextContents();
      const note = () => page.getByRole("group", { name: "Catatan kiriman" });
      await t.step("sign up, then two follow-ups and a late bill arrive", async () => {
        const email = await signup(t);
        const uid = await uidOf(t.project, email);
        const lead = (name, phone, value, nextActionDate) => ({ name, contact: "", phone, email: "", category: "F&B", source: "Referral", status: "Warm", notes: "", value, lastContact: daysAgo(5), nextAction: "Tanya keputusan", nextActionDate });
        await seedDocs(t.project, [
          // The older promise is worth less: it used to come first.
          [`users/${uid}/leads/fu_kecil`, lead("Kopi Kecil", "081200000001", 1_000_000, daysAgo(2))],
          [`users/${uid}/leads/fu_besar`, lead("Resto Besar", "081200000002", 20_000_000, daysAgo(0))],
          [`users/${uid}/invoices/inv_telat`, { number: "INV-TELAT-001", quoteId: "", leadId: "", leadName: "Toko Tagih", contact: "", phone: "081200000003",
            items: [{ name: "Foto produk", qty: 1, price: 5_000_000 }], discount: 0, dpPercent: 0, notes: "", date: daysAgo(10), dueDate: daysAgo(1), payments: [] }],
        ]);
        await card("Toko Tagih").first().waitFor();
      });
      await t.step("the most money due is Paling mendesak; the rest by date", async () => {
        const o = (await order()).slice(0, 3).join(" · ");
        if (o !== "Resto Besar · Kopi Kecil · Toko Tagih") throw new Error(`order: ${o}`);
        await card("Resto Besar").getByText("Paling mendesak").waitFor();
      });
      await t.step("Chat on a follow-up opens WhatsApp, is logged, and comes back in three days", async () => {
        await page.context().route("https://wa.me/**", r => r.fulfill({ status: 200, contentType: "text/html", body: "<title>wa</title>" }));
        // The lead is still a tap away beside it.
        await card("Resto Besar").getByRole("button", { name: "Buka", exact: true }).waitFor();
        const [pop] = await Promise.all([page.waitForEvent("popup"), card("Resto Besar").getByRole("link", { name: "Chat", exact: true }).click()]);
        if (!pop.url().startsWith("https://wa.me/6281200000002")) throw new Error(`opened ${pop.url()}`);
        await pop.close();
        // wa.me can't say it went out: the card asks, and Belum leaves it be.
        const ask = page.getByRole("group", { name: "Konfirmasi kiriman ke Resto Besar" });
        await ask.getByRole("button", { name: "Belum" }).click();
        await ask.waitFor({ state: "detached" });
        await page.getByRole("region", { name: "Hunting hari ini" }).getByText(/^0\/12 terkirim hari ini/).waitFor();
        const [pop2] = await Promise.all([page.waitForEvent("popup"), card("Resto Besar").getByRole("link", { name: "Chat", exact: true }).click()]);
        await pop2.close();
        await ask.getByRole("button", { name: "Udah, catat" }).click();
        await page.getByRole("region", { name: "Hunting hari ini" }).getByText(/^1\/12 terkirim hari ini/).waitFor();
        await note().getByText(/^✓ Follow-up ke Resto Besar dicatat · berikutnya /).waitFor();
        await page.waitForFunction(() => document.querySelector(".sp-task h3")?.textContent === "Toko Tagih", null, { timeout: 8000 });
      });
      await t.step("Batal puts it back on top", async () => {
        await note().getByRole("button", { name: "Batal", exact: true }).click();
        await note().getByText("Dibatalin, ga dicatat.").waitFor();
        await page.waitForFunction(() => document.querySelector(".sp-task h3")?.textContent === "Resto Besar", null, { timeout: 8000 });
      });
      await t.step("Kirim pengingat on a late bill rests it for two days", async () => {
        const [pop] = await Promise.all([page.waitForEvent("popup"), card("Toko Tagih").getByRole("link", { name: "Kirim pengingat" }).click()]);
        if (!pop.url().startsWith("https://wa.me/6281200000003")) throw new Error(`opened ${pop.url()}`);
        await pop.close();
        await page.getByRole("group", { name: "Konfirmasi kiriman ke Toko Tagih" }).getByRole("button", { name: "Udah, catat" }).click();
        await note().getByText(/^✓ Pengingat INV-TELAT-001 dicatat/).waitFor();
        await card("Toko Tagih").first().waitFor({ state: "detached", timeout: 8000 });
      });
    },
  },
  {
    name: "beranda: three modes — jualan, report & closing, belajar",
    async run(t) {
      const { page } = t;
      const tab = (name) => page.getByRole("tablist", { name: "Mode Beranda" }).getByRole("tab", { name });
      await t.step("sign up: Beranda opens on Jualan", async () => {
        await signup(t);
        await tab("Jualan").and(page.locator('[aria-selected="true"]')).waitFor();
        await page.getByRole("region", { name: "Hunting hari ini" }).getByText(/terkirim hari ini/).waitFor();
      });
      await t.step("Report & closing: the month, both funnels, and the full reports", async () => {
        await tab("Report & closing").click();
        await page.getByRole("heading", { level: 1, name: /closing/ }).waitFor();
        await page.getByRole("region", { name: "Hunting, 30 hari" }).waitFor();
        await page.getByRole("region", { name: "Pipeline lead, sekarang" }).waitFor();
        await page.getByRole("button", { name: /^Report Klien/ }).click();
        await page.locator(".sp-sub-btn.is-on", { hasText: "Report Klien" }).waitFor();
      });
      await t.step("Atur target: a sheet with Batal, a reason when empty, then saved", async () => {
        await go(page, "Beranda");
        await page.getByRole("button", { name: "Atur target closing" }).click();
        const sheet = page.getByRole("dialog", { name: /Target closing bulan ini/ });
        await sheet.getByRole("button", { name: "Batal" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("button", { name: "Atur target closing" }).click();
        await sheet.getByRole("button", { name: "Simpan target" }).click();
        await sheet.getByRole("alert").getByText(/minimal 1/).waitFor();
        await sheet.getByLabel("Jumlah deal").fill("8");
        await sheet.getByRole("button", { name: "Simpan target" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("heading", { level: 1, name: /dari target 8/ }).waitFor();
      });
      await t.step("the mode is remembered when coming back", async () => {
        await go(page, "Beranda");
        await tab("Report & closing").and(page.locator('[aria-selected="true"]')).waitFor();
      });
      await t.step("Belajar: what works, the no's, practice, tips per stage", async () => {
        await tab("Belajar").click();
        await page.getByRole("heading", { name: "Pesan yang paling dibales" }).waitFor();
        await page.getByRole("heading", { name: "Keberatan paling sering" }).waitFor();
        await page.getByRole("heading", { name: "Pesan yang pas per tahap" }).waitFor();
        await page.getByRole("button", { name: "Buka Simulator" }).click();
        await page.locator(".sp-sub-btn.is-on", { hasText: "Simulator" }).waitFor();
      });
      await t.step("the bell's popover closes with Escape and a tap outside", async () => {
        const pop = page.getByRole("dialog", { name: "Notifikasi" });
        await page.getByRole("button", { name: /^Notifikasi/ }).click();
        await pop.waitFor();
        await page.keyboard.press("Escape");
        await pop.waitFor({ state: "detached" });
        await page.getByRole("button", { name: /^Notifikasi/ }).click();
        await pop.waitFor();
        await page.mouse.click(10, (page.viewportSize()?.height || 800) - 160);
        await pop.waitFor({ state: "detached" });
      });
      await t.step("back to Jualan: start hunting from the strip", async () => {
        await go(page, "Beranda");
        await tab("Jualan").click();
        await page.getByRole("heading", { name: /^Perlu ditindak/ }).waitFor();
        await page.getByRole("region", { name: "Hunting hari ini" }).getByRole("button", { name: "Mulai hunting" }).click();
        await page.getByRole("region", { name: "Sesi hunting" }).waitFor();
        await expectText(page, "Kalender aktivitas");
      });
    },
  },
  {
    name: "guild: bring Pribadi data in under your name, and back",
    async run(t) {
      const { page } = t;
      await t.step("a lead and a client with a chat in Pribadi, then a new guild", async () => {
        await signup(t);
        await addLead(page, "Lead Pindah");
        await go(page, "Tim", "Report Klien");
        await page.getByRole("button", { name: "+ Tambah klien" }).click();
        await modal(page).locator("#cl-name").fill("Klien Pindah");
        await modal(page).getByRole("button", { name: "Simpan klien" }).click();
        await page.getByRole("button", { name: "+ Chat masuk" }).click();
        await modal(page).locator("#ch-name").fill("Bu Sari");
        await modal(page).getByRole("radio", { name: "TikTok" }).click();
        await modal(page).getByRole("button", { name: "Simpan chat" }).click();
        await expectText(page, "Bu Sari");
        await go(page, "Tim", "Guild");
        await page.getByRole("button", { name: "+ Bikin guild" }).click();
        await modal(page).locator("#gd-name").fill("Tim Pindah");
        await modal(page).getByRole("button", { name: "Bikin guild" }).click();
        await expectText(page, "Undang orang");
        // The guild page can show before its dialog has gone; the step ends at rest,
        // so the audit doesn't read a closing dialog (CI WebKit, 6 Nov).
        await page.locator("#gd-name").waitFor({ state: "detached" });
      });
      await t.step("with the workspace picker, the header still fits a 320px phone", async () => {
        const size = page.viewportSize();
        await page.setViewportSize({ width: 320, height: size.height });
        try {
          for (const name of ["Ruang kerja", /^Notifikasi/, "Profil dan pengaturan"]) {
            const el = name === "Ruang kerja" ? page.locator("#space-pick") : page.getByRole("button", { name });
            const box = await el.boundingBox();
            if (!box || box.x < 0 || box.x + box.width > 320) throw new Error(`${name} sits off screen: ${JSON.stringify(box)}`);
          }
        } finally { await page.setViewportSize(size); }
      });
      await t.step("in the guild, Leads says a lead is still in Pribadi", async () => {
        await page.locator("#space-pick").selectOption({ label: "🛡️ Tim Pindah" });
        await go(page, "Jualan", "Leads");
        await expectText(page, "di ruang Pribadi kamu");
        await page.getByRole("button", { name: "Bawa ke Tim Pindah →" }).click();
        await page.getByRole("region", { name: "Data pribadi kamu" }).getByText(/Masih di Pribadi: 1 lead & catatan, 1 klien/).waitFor();
      });
      await t.step("bring it in: it's in the guild and gone from Pribadi", async () => {
        await page.getByRole("region", { name: "Data pribadi kamu" }).getByRole("button", { name: "Bawa ke Tim Pindah" }).click();
        await page.getByRole("dialog", { name: "Bawa data ke Tim Pindah" }).getByRole("button", { name: "Pindahin" }).click();
        await expectText(page, "3 data pindah ke Tim Pindah, atas nama kamu.", 20000);
        await go(page, "Jualan", "Leads");
        await expectText(page, "Lead Pindah");
        await go(page, "Tim", "Report Klien");
        await expectText(page, "Bu Sari");
        await page.locator("#space-pick").selectOption({ label: "👤 Pribadi" });
        await go(page, "Jualan", "Leads");
        await expectText(page, "Belum ada lead");
      });
      await t.step("and back to Pribadi", async () => {
        await go(page, "Tim", "Guild");
        await page.getByRole("region", { name: "Data pribadi kamu" }).getByRole("button", { name: "Balikin ke Pribadi" }).click();
        await page.getByRole("dialog", { name: "Balikin ke Pribadi?" }).getByRole("button", { name: "Balikin", exact: true }).click();
        await expectText(page, "3 data balik ke Pribadi.", 20000);
        await go(page, "Jualan", "Leads");
        await expectText(page, "Lead Pindah");
        await go(page, "Tim", "Report Klien");
        await expectText(page, "Bu Sari");
      });
    },
  },
  {
    name: "website leads: member, then claim, become one lead",
    async run(t) {
      const { page, project } = t;
      const base = { v: 1, site: "visufavor", siteUrl: "https://visufavor.vercel.app/", status: "new" };
      const acct = { provider: "google.com", uid: `flow${Date.now()}`, project: "visufavor" };
      await t.step("a member signs up on the site", () => sendInbound(project, { ...base, contact: { name: "Rina Flow", email: "rina@contoh.id" }, attribution: { utm_source: "threads", utm_campaign: "flow" }, account: acct }));
      await t.step("the owner signs in", () => ownerLogin(t));
      await t.step("the member shows as a lead nobody has contacted yet", async () => { await go(page, "Jualan", "Leads"); await page.locator(".lead-row", { hasText: "Rina Flow" }).getByText("Belum dikontak").first().waitFor({ timeout: 15000 }); });
      await t.step("the same person claims the offer", () => sendInbound(project, { ...base, contact: { name: "Rina Flow", email: "rina@contoh.id", whatsapp: "0812 3456 789", business: "Kopi Rina Flow" }, offer: { code: "VISU10-FLOWX", kind: "discount", value: 10 }, answers: { need: "Menu photos", timing: "This month", budget: "Rp 300.000" }, account: acct }));
      await t.step("it becomes one lead that wrote in, not two", async () => {
        await page.locator(".lead-row", { hasText: "Kopi Rina Flow" }).getByText("Dibales hari ini").first().waitFor({ timeout: 15000 });
        const n = await page.locator(".lead-row", { hasText: "Rina Flow" }).count();
        if (n !== 1) throw new Error(`${n} rows for one person`);
      });
      await t.step("Dari mana uangnya lists the campaign", async () => {
        await go(page, "Beranda");
        await page.getByRole("button", { name: "Kampanye" }).click();
        await expectText(page, "threads/flow");
      });
    },
  },
  {
    // Every site's leads come through AgenticWhale (docs/LEAD-INTAKE.md): it
    // signs, /api/inbound checks and keeps, the owner's app imports.
    name: "website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused",
    async run(t) {
      const { page, base } = t;
      const { sign } = await import("../../lib/intake/sign.mjs");
      const secret = process.env.AGENTICWHALE_INBOUND_SECRET || "flow-agenticwhale-key-not-a-secret";
      const id = `flow${Date.now()}`;
      const lead = { v: 1, site: "portfolio", siteUrl: "https://surfing-whale.vercel.app/", contact: { name: "Dina Flow", email: "dina.flow@contoh.id", business: "Studio Dina Flow" }, answers: { need: "Project", message: "Butuh dashboard penjualan" } };
      const post = (body, key = secret) => { const raw = JSON.stringify(body); return fetch(`${base}/api/inbound`, { method: "POST", headers: { "Content-Type": "application/json", ...sign(key, raw) }, body: raw }); };
      await t.step("a lead signed by someone else is refused", async () => {
        const r = await post({ id, lead }, "not-the-agenticwhale-secret-000000");
        if (r.status !== 401) throw new Error(`expected 401, got ${r.status}`);
      });
      await t.step("AgenticWhale's signed lead is kept", async () => {
        const r = await post({ id, lead });
        if (r.status !== 201) throw new Error(`expected 201, got ${r.status} ${await r.text()}`);
        const again = await post({ id, lead });
        if (again.status !== 200) throw new Error(`a repeat should be one lead, got ${again.status}`);
      });
      await t.step("the owner signs in", () => ownerLogin(t));
      await t.step("Lead masuk dari situs shows it with its site", async () => {
        await go(page, "Beranda");
        const box = page.getByRole("region", { name: "Lead masuk dari situs" });
        await box.getByRole("button", { name: /^Studio Dina Flow, dari Portofolio, Udah di Leads/ }).waitFor({ timeout: 20000 });
        await t.audit("Beranda: Lead masuk dari situs");
      });
      await t.step("and it is one lead in Leads, opened from the box", async () => {
        await page.getByRole("region", { name: "Lead masuk dari situs" }).getByRole("button", { name: /^Studio Dina Flow/ }).click();
        await page.getByRole("dialog", { name: /^Profil Studio Dina Flow/ }).waitFor();
        await closeAll(page);
        await go(page, "Jualan", "Leads");
        const n = await page.locator(".lead-row", { hasText: "Studio Dina Flow" }).count();
        if (n !== 1) throw new Error(`${n} rows for one lead`);
      });
    },
  },
  {
    name: "access: invite-only, and who may spend the Google key",
    async run(t) {
      const { page, base, project } = t;
      const A = `http://${AUTH()}/identitytoolkit.googleapis.com/v1`;
      const tokenOf = async (email) => (await (await fetch(`${A}/accounts:signInWithPassword?key=fake`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: "rahasia123", returnSecureToken: true }) })).json()).idToken;
      // The search with no words: past the guard it stops at the missing key (503)
      // or the empty query (400), so no test ever spends a real Google call.
      const places = async (email) => (await fetch(`${base}/api/places`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await tokenOf(email)}` }, body: JSON.stringify({ query: "" }) })).status;
      const passed = (s) => s === 400 || s === 503;
      const stranger = `luar${Date.now()}@contoh.id`;
      let p2, link = "";
      await seedDocs(project, [["config/access", { open: false }]]);
      try {
        await t.step("someone who signs up on their own finds it closed", async () => {
          await page.goto(`${base}/login`);
          await page.getByRole("button", { name: "Daftar gratis" }).click();
          await page.locator('input[type="email"]').fill(stranger);
          await page.locator('input[type="password"]').fill("rahasia123");
          await page.locator('form button[type="submit"]').click();
          await page.getByRole("heading", { name: "SalesPal masih tertutup" }).waitFor({ timeout: 20000 });
          if (await page.getByRole("heading", { name: /^Perlu ditindak/ }).count()) throw new Error("the app opened for a stranger");
        });
        await t.step("and the server refuses them the Google key", async () => {
          const st = await places(stranger);
          if (st !== 403) throw new Error(`stranger got ${st}, not 403`);
          const scan = (await fetch(`${base}/api/scan`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await tokenOf(stranger)}` }, body: "{}" })).status;
          if (scan !== 403) throw new Error(`stranger's AI scan got ${scan}, not 403`);
        });
        await t.step("they ask an admin to let them in", async () => {
          await page.locator("#ask-note").fill("Sales freelance, mau coba buat follow-up klien");
          await page.getByRole("button", { name: "Minta akses" }).click();
          await page.getByText("Permintaan akses terkirim").waitFor();
        });
        await t.step("the owner comes in and may search", async () => {
          await page.getByRole("button", { name: "Keluar" }).click();
          await page.waitForURL("**/login");
          await ownerLogin(t);
          await page.getByRole("heading", { name: /^Perlu ditindak/ }).waitFor({ timeout: 20000 });
          const st = await places(OWNER_EMAIL);
          if (!passed(st)) throw new Error(`owner got ${st}`);
        });
        await t.step("the owner approves them for AI scan only, and makes them an admin", async () => {
          await page.getByRole("button", { name: "Profil dan pengaturan" }).click();
          await page.getByRole("button", { name: /^Akses & admin/ }).filter({ hasText: "1 orang minta akses" }).click();
          const sheet = page.getByRole("dialog", { name: "Akses & admin" });
          const req = sheet.getByRole("article", { name: `Permintaan ${stranger}` });
          await req.getByText("Sales freelance").waitFor();
          await req.getByRole("checkbox", { name: `Scan gambar (AI) buat ${stranger}` }).check();
          await req.getByRole("button", { name: `Setujui ${stranger}` }).click();
          await sheet.getByRole("heading", { name: "Udah disetujui (1)" }).waitFor();
          await sheet.getByText("Scan gambar (AI) · oleh").waitFor();
          await sheet.locator("#aa-email").fill(stranger);
          await sheet.getByRole("button", { name: "Jadikan admin" }).click();
          await sheet.getByRole("button", { name: `Cabut admin ${stranger}` }).waitFor();
          await sheet.getByRole("button", { name: "Tutup", exact: true }).last().click();
          await sheet.waitFor({ state: "detached" });
          await page.getByRole("dialog", { name: "Profil & Pengaturan" }).getByRole("button", { name: "Tutup", exact: true }).click();
          const scan = (await fetch(`${base}/api/scan`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await tokenOf(stranger)}` }, body: "{}" })).status;
          if (!passed(scan)) throw new Error(`approved scan got ${scan}`);
        });
        await t.step("the owner's guild lets the invited person in, Cari bisnis not yet", async () => {
          await go(page, "Tim", "Guild");
          if (await page.getByRole("button", { name: "+ Bikin guild" }).count()) {
            await page.getByRole("button", { name: "+ Bikin guild" }).click();
            await modal(page).locator("#gd-name").fill("Tim Akses");
            await modal(page).getByRole("button", { name: "Bikin guild" }).click();
          }
          await expectText(page, "Undang orang");
          await page.getByRole("radiogroup", { name: "Peran undangan" }).getByRole("radio", { name: /^Member/ }).click();
          await page.getByRole("button", { name: "Bikin link undangan" }).click();
          link = await page.locator("#inv-link").inputValue();
          const ctx2 = await page.context().browser().newContext(page.viewportSize() ? { viewport: page.viewportSize() } : {});
          p2 = await ctx2.newPage();
          await p2.goto(link);
          await p2.getByRole("link", { name: "Login buat gabung" }).click();
          await p2.locator('input[type="email"]').fill(stranger);
          await p2.locator('input[type="password"]').fill("rahasia123");
          await p2.locator('form button[type="submit"]').click();
          await p2.getByRole("button", { name: "Gabung guild" }).click({ timeout: 20000 });
          await p2.waitForURL("**/dashboard?guild", { timeout: 20000 });
          if (await p2.getByRole("heading", { name: "SalesPal masih tertutup" }).count()) throw new Error("still closed after joining");
          // An admin decides applications but can't name admins.
          await p2.getByRole("button", { name: "Profil dan pengaturan" }).click();
          await p2.getByRole("button", { name: /^Akses & admin/ }).click();
          await p2.getByRole("dialog", { name: "Akses & admin" }).getByRole("heading", { name: /^Permintaan masuk/ }).waitFor();
          if (await p2.getByRole("button", { name: "Jadikan admin" }).count()) throw new Error("an admin can name admins");
          await p2.getByRole("dialog", { name: "Akses & admin" }).getByRole("button", { name: "Tutup", exact: true }).last().click();
          await p2.getByRole("dialog", { name: "Profil & Pengaturan" }).getByRole("button", { name: "Tutup", exact: true }).click();
          const st = await places(stranger);
          if (st !== 403) throw new Error(`a member got ${st} before the Leader allowed it`);
        });
        await t.step("the Leader opens Cari bisnis to members, and the member may search", async () => {
          await page.getByRole("button", { name: "Atur lambang & nama guild" }).click();
          const sheet = modal(page);
          await sheet.getByRole("checkbox", { name: "Cari di Maps buat Member" }).check();
          await sheet.getByRole("button", { name: "Simpan" }).click();
          await sheet.waitFor({ state: "detached" });
          const st = await places(stranger);
          if (!passed(st)) throw new Error(`member got ${st} after the Leader allowed it`);
        });
      } finally {
        await seedDocs(project, [["config/access", { open: true }]]);
        await p2?.context().close().catch(() => {});
      }
    },
  },
  {
    name: "dialogs work from the keyboard",
    async run(t) {
      const { page } = t;
      await t.step("sign up", () => signup(t));
      await t.step("a lead opens with Enter", async () => {
        await addLead(page, "Keyboard Flow");
        await page.locator(".lead-row", { hasText: "Keyboard Flow" }).first().focus();
        await page.keyboard.press("Enter");
        await page.getByRole("dialog").waitFor();
      });
      await t.step("Escape closes it and focus returns to what opened it", async () => {
        await page.keyboard.press("Escape");
        await page.getByRole("dialog").waitFor({ state: "detached" });
        const back = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent?.trim());
        if (back !== "Buka lead Keyboard Flow") throw new Error(`focus went to "${back}"`);
      });
      await t.step("the add-lead dialog focuses its first field and keeps Tab inside", async () => {
        await page.getByRole("button", { name: /tambah lead/i }).click();
        // A field, not the close button: the Tempel box comes first (PRD-018), then Nama bisnis.
        const tag = await page.evaluate(() => document.activeElement?.tagName);
        if (tag !== "INPUT" && tag !== "TEXTAREA") throw new Error(`focus on ${tag}`);
        for (let i = 0; i < 25; i++) await page.keyboard.press("Tab");
        const inside = await page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"));
        if (!inside) throw new Error("Tab left the dialog");
        await page.keyboard.press("Escape");
      });
    },
  },
  {
    // PRD-023: paste a chat, see where it stands, the script that fits and why,
    // a reply adjusted to it; history private to the seller, deletable.
    name: "analisis chat: stage, script match and an adjusted reply, kept and deleted",
    async run(t) {
      const { page } = t;
      await t.step("sign up and open Analisis Chat", async () => { await foodStarters(t, await signup(t)); await go(page, "Belajar", "Analisis Chat"); await page.locator("#ca-text").waitFor(); });
      await t.step("two names and no seller: it asks who you are instead of guessing", async () => {
        await page.locator("#ca-text").fill("Raka: Halo kak, aku fotografer makanan. Boleh aku kirim portfolio?\nDita: Kami sudah punya fotografer langganan kak");
        await page.getByRole("button", { name: "Analisis", exact: true }).click();
        const who = page.getByRole("region", { name: "Siapa kamu" });
        await who.getByRole("button", { name: "Raka" }).click();
        await who.waitFor({ state: "detached" });
      });
      await t.step("an existing provider is an objection: acknowledge and ask, no pitch", async () => {
        await page.getByRole("region", { name: "Ringkasan" }).getByText("Posisinya: Objection handling").waitFor();
        const reply = await page.locator("#ca-reply").inputValue();
        if (!reply.startsWith("Wajar kalau udah ada yang biasa pegang.")) throw new Error(`the reply doesn't acknowledge first: ${reply}`);
        if (/paket|portfolio|harga/i.test(reply)) throw new Error(`the reply still pitches: ${reply}`);
        await page.getByRole("list", { name: "Dasar teori" }).getByText("Objections").waitFor();
        await page.getByText(/^Analisis lengkap/).click();
        await page.getByText(/gugur: keberatannya perlu diklarifikasi dulu/).first().waitFor();
        await t.audit("Analisis Chat result");
      });
      await t.step("a price question can't go out without a real price", async () => {
        await page.locator("#ca-seller").fill("");
        await page.locator("#ca-text").fill("Aku: Halo kak Dita!\nDita: Halo, buat foto menu 20 item berapa ya harganya?");
        await page.getByRole("button", { name: "Analisis", exact: true }).click();
        await page.getByRole("region", { name: "Ringkasan" }).getByText("Posisinya: Proposal").waitFor();
        // From a script or a new reply, the price is the seller's to fill in, never made up.
        await page.getByRole("list", { name: "Wajib kamu isi" }).getByText(/harga/i).first().waitFor();
      });
      await t.step("history: both kept, one opened again, all deleted", async () => {
        const hist = page.getByRole("region", { name: "Riwayat analisis" });
        await hist.getByText("Riwayat (2)").waitFor();
        await hist.getByRole("button", { name: /^Objection handling/ }).click();
        await page.getByRole("region", { name: "Ringkasan" }).getByText("Posisinya: Objection handling").waitFor();
        await hist.getByRole("button", { name: "Hapus semua" }).click();
        await page.getByRole("dialog", { name: "Hapus semua riwayat analisis?" }).getByRole("button", { name: "Hapus", exact: true }).click();
        await hist.getByText("Riwayat (0)").waitFor();
      });
    },
  },
  {
    name: "script library and quick pitch",
    async run(t) {
      const { page } = t;
      await t.step("sign up", () => signup(t));
      await t.step("Script Library shows 8, then more", async () => {
        await go(page, "Belajar", "Script Library");
        const before = await page.getByRole("button", { name: "Copy" }).count();
        await page.getByRole("button", { name: /Tampilkan \d+ lagi/ }).click();
        const after = await page.getByRole("button", { name: "Copy" }).count();
        if (!(before === 8 && after > before)) throw new Error(`copy buttons ${before} → ${after}`);
      });
      await t.step("no match says so and Reset saringan brings every script back", async () => {
        await page.getByRole("searchbox", { name: "Cari script" }).fill("zzzz");
        await expectText(page, "Ga ada script yang cocok");
        await page.getByRole("button", { name: "Reset saringan" }).click();
        await page.getByRole("button", { name: "Copy", exact: true }).first().waitFor();
        if (await page.getByRole("searchbox", { name: "Cari script" }).inputValue()) throw new Error("search not cleared");
      });
      await t.step("Simulator: pick a type and a scenario, copy a script, start over", async () => {
        await go(page, "Belajar", "Simulator");
        await page.getByRole("button", { name: /Burung Hantu/ }).first().click();
        await page.getByRole("button", { name: /Belum Yakin/ }).first().click();
        await page.getByRole("button", { name: "Ganti skenario (sekarang Belum Yakin)" }).waitFor();
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("button", { name: "✓ Tersalin" }).waitFor();
        await page.getByRole("button", { name: /Simulasi baru/ }).click();
        await expectText(page, "Customer kamu lebih mirip yang mana?");
      });
      await t.step("Quick Pitch steps aside while scrolling down, and the page ends clear of it", async () => {
        if (isWide(page)) return;
        const fab = page.getByRole("button", { name: /Quick Pitch/ });
        await page.evaluate(() => window.scrollTo(0, 400));
        await page.waitForTimeout(150);
        await page.evaluate(() => window.scrollTo(0, 900));
        await page.waitForTimeout(400);
        const tucked = await fab.evaluate(b => b.classList.contains("is-tucked"));
        const atEnd = await page.evaluate(() => window.scrollY + innerHeight >= document.documentElement.scrollHeight - 8);
        if (!tucked && !atEnd) throw new Error("the button stays over the page while scrolling down");
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(400);
        const covered = await page.evaluate(() => {
          const f = document.querySelector(".sp-fab").getBoundingClientRect();
          return [...document.querySelectorAll(".sp-main button, .sp-main a")].filter(e => e.offsetParent).some(e => { const r = e.getBoundingClientRect(); return r.right > f.left && r.left < f.right && r.bottom > f.top && r.top < f.bottom; });
        });
        if (covered) throw new Error("the floating button covers the last buttons of the page");
      });
      await t.step("Quick Pitch opens from the floating button", async () => {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.getByRole("button", { name: /Quick Pitch/ }).click();
        await expectText(page, "💬 Quick Pitch");
      });
    },
  },
  {
    name: "guild: found, invite, join by link, sell, team report with target",
    async run(t) {
      const { page, base } = t;
      const month = new Date().toISOString().slice(0, 7);
      const memberEmail = `anggota${Date.now()}@contoh.id`;
      const memberName = memberEmail.split("@")[0];
      let link = "";
      let p2;
      await t.step("leader signs up and founds a guild", async () => {
        await signup(t);
        await go(page, "Tim", "Guild");
        await page.getByRole("button", { name: "+ Bikin guild" }).click();
        await modal(page).locator("#gd-name").fill("Tim Uji");
        await modal(page).getByRole("button", { name: "Bikin guild" }).click();
        await expectText(page, "Undang orang");
        // The guild page can show before its dialog has gone; the step ends at rest,
        // so the audit doesn't read a closing dialog (CI WebKit, 6 Nov).
        await page.locator("#gd-name").waitFor({ state: "detached" });
      });
      await t.step("the crest: colour and symbol, then a PNG logo, from the banner", async () => {
        await page.getByRole("button", { name: "Atur lambang & nama guild" }).click();
        const sheet = page.getByRole("dialog", { name: "Atur guild" });
        await sheet.getByRole("radiogroup", { name: "Warna lambang" }).getByRole("radio").nth(2).click();
        await sheet.getByRole("radio", { name: "Simbol 🦁" }).click();
        await sheet.getByRole("button", { name: "Simpan" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("region", { name: "Guild Tim Uji" }).getByRole("img", { name: "Lambang Tim Uji" }).getByText("🦁").waitFor();
        await page.getByRole("button", { name: "Atur lambang & nama guild" }).click();
        await sheet.locator('input[type="file"]').setInputFiles(new URL("../../public/brand-logos/visufavor.png", import.meta.url).pathname);
        await sheet.getByRole("img", { name: "Logo Tim Uji" }).waitFor();
        await sheet.getByRole("button", { name: "Simpan" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.getByRole("region", { name: "Guild Tim Uji" }).getByRole("img", { name: "Logo Tim Uji" }).waitFor();
      });
      await t.step("each member picks their own character", async () => {
        await page.getByRole("button", { name: "Ganti karakter kamu" }).click();
        const sheet = page.getByRole("dialog", { name: "Karakter kamu" });
        await sheet.getByRole("radio", { name: "Singa" }).click();
        await sheet.getByRole("button", { name: "Simpan karakter" }).click();
        await sheet.waitFor({ state: "detached" });
        await page.locator('.sp-member img[src*="animal-lion"]').first().waitFor();
        await page.getByRole("region", { name: "Guild Tim Uji" }).locator('img[src*="animal-lion"]').waitFor();
      });
      await t.step("leader makes a member invite link", async () => {
        await page.getByRole("radiogroup", { name: "Peran undangan" }).getByRole("radio", { name: /^Member/ }).click();
        await page.getByRole("button", { name: "Bikin link undangan" }).click();
        link = await page.locator("#inv-link").inputValue();
        if (!link.includes("/join?g=")) throw new Error(`link ${link}`);
      });
      await t.step("someone else opens the link, signs up, and joins", async () => {
        const ctx2 = await page.context().browser().newContext(page.viewportSize() ? { viewport: page.viewportSize() } : {});
        p2 = await ctx2.newPage();
        await p2.goto(link);
        await p2.getByRole("link", { name: "Login buat gabung" }).click();
        await p2.getByRole("button", { name: "Daftar gratis" }).click();
        await p2.locator('input[type="email"]').fill(memberEmail);
        await p2.locator('input[type="password"]').fill("rahasia123");
        await p2.locator('form button[type="submit"]').click();
        await p2.getByText("Tim Uji").first().waitFor({ timeout: 20000 });
        await p2.getByRole("button", { name: "Gabung guild" }).click();
        await p2.waitForURL("**/dashboard?guild", { timeout: 20000 });
        await p2.getByText("Deal milik kamu").waitFor({ timeout: 15000 });
      });
      await t.step("the member logs a chat and closes it", async () => {
        await p2.getByRole("button", { name: "+ Chat masuk" }).click();
        await p2.locator("#ch-name").fill("Pak Budi");
        await p2.getByRole("radio", { name: "TikTok" }).click();
        await p2.getByRole("button", { name: "Simpan chat" }).click();
        await p2.getByRole("button", { name: "Langsung lunas" }).click();
        await p2.locator("#mv-amt").fill("10.000.000");
        await p2.locator(".modal-overlay").last().getByRole("button", { name: "Simpan" }).click();
        await p2.getByRole("button", { name: "lunas", exact: true }).click();
        await p2.getByText("Lunas Rp 10 Jt").first().waitFor();
      });
      await t.step("the member sees only their own row in the team report", async () => {
        await p2.getByRole("tab", { name: "Report Tim" }).click();
        await p2.locator("#tr-month").selectOption(month);
        await p2.getByText(`${memberName} (kamu)`).waitFor();
        const rows = await p2.locator("tbody tr").count();
        if (rows !== 1) throw new Error(`member sees ${rows} rows`);
      });
      await t.step("the leader sees the member's deal in the team pipeline", async () => {
        await page.getByRole("tab", { name: "Pipeline" }).click();
        await page.getByRole("button", { name: "semua", exact: true }).click();
        await expectText(page, "Pak Budi");
        await expectText(page, memberName);
      });
      await t.step("the leader sets a target and sees progress", async () => {
        await page.getByRole("tab", { name: "Report Tim" }).click();
        await page.locator("#tr-month").selectOption(month);
        await page.getByRole("button", { name: `Atur target ${memberName}` }).click();
        await modal(page).locator("#tg-rev").fill("20.000.000");
        await modal(page).getByRole("button", { name: "Simpan target" }).click();
        await expectText(page, "50%");
      });
      await t.step("the leader freezes the team report", async () => {
        await page.getByRole("button", { name: "Bekukan report tim" }).click();
        await expectText(page, "Dibekukan");
      });
      await t.step("the leader saves the team report as a named PDF file", async () => {
        await page.getByRole("button", { name: "Cetak / PDF" }).click();
        await expectText(page, "REPORT SALES TIM");
        const [dl] = await Promise.all([page.waitForEvent("download"), modal(page).getByRole("button", { name: "Simpan / kirim PDF" }).click()]);
        if (dl.suggestedFilename() !== `Report_Tim_Uji_${month}.pdf`) throw new Error(`file ${dl.suggestedFilename()}`);
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
        await page.locator(".print-root").waitFor({ state: "detached" });
      });
      await t.step("reopening a frozen team report asks first", async () => {
        await page.getByRole("button", { name: "Buka lagi" }).click();
        const ask = page.getByRole("dialog", { name: "Buka lagi report ini?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        await expectText(page, "Dibekukan");
      });
      await t.step("the activity log shows who did what", async () => {
        await page.getByRole("tab", { name: "Aktivitas", exact: true }).click();
        await page.getByText("gabung guild").first().waitFor({ timeout: 10000 });
        await page.getByText("closing lunas").first().waitFor();
        await p2.getByRole("tab", { name: "Aktivitas", exact: true }).click();
        await p2.getByText("nyatet chat").first().waitFor({ timeout: 10000 });
        await p2.getByText("Yang kamu lakuin").waitFor();
      });
      await t.step("the leader hands the member's deal to themself", async () => {
        await page.getByRole("tab", { name: "Pipeline" }).click();
        await page.getByRole("button", { name: "semua", exact: true }).click();
        await page.getByRole("button", { name: "Pindah pemilik" }).first().click();
        const sel = modal(page).locator("#ra-to");
        const now = await sel.inputValue();
        const other = await sel.locator("option").evaluateAll((os, v) => os.map(o => o.value).find(x => x !== v), now);
        await sel.selectOption(other);
        await modal(page).getByRole("button", { name: "Pindahin" }).click();
        await page.getByRole("tab", { name: "Aktivitas", exact: true }).click();
        await page.getByText("pindah pemilik deal").first().waitFor({ timeout: 10000 });
      });
      await t.step("the guild as a workspace: a member's lead reaches the leader, not Pribadi", async () => {
        await p2.locator("#space-pick").selectOption({ label: "🛡️ Tim Uji" });
        await addLead(p2, "Warung Tim");
        await go(p2, "Jualan", "Paket");
        if (await p2.getByRole("button", { name: "+ Paket" }).count()) throw new Error("a member can edit the team's packages");
        await p2.locator("#space-pick").selectOption({ label: "👤 Pribadi" });
        await go(p2, "Jualan", "Leads");
        await p2.getByText("Belum ada lead").waitFor({ timeout: 8000 });
        await page.locator("#space-pick").selectOption({ label: "🛡️ Tim Uji" });
        await go(page, "Jualan", "Leads");
        await expectText(page, "Warung Tim");
        await expectText(page, `👤 ${memberName}`);
        await page.locator("#space-pick").selectOption({ label: "👤 Pribadi" });
        await go(page, "Tim", "Guild");
        await go(p2, "Tim", "Guild");
      });
      await t.step("dashboard tim: a member sees their own, the leader sees each seller and opens one", async () => {
        await p2.locator("#space-pick").selectOption({ label: "🛡️ Tim Uji" });
        await go(p2, "Tim", "Outreach");
        await p2.getByRole("button", { name: "+ Catat outreach" }).first().click();
        await p2.locator("#ou-name").fill("Kopi Tim");
        await modal(p2).getByRole("button", { name: "Simpan", exact: true }).click();
        await expectText(p2, "Kopi Tim");
        await go(p2, "Tim", "Dashboard tim");
        await expectText(p2, "Dashboard kamu");
        await p2.getByText("Log aktivitas kamu").waitFor();
        if (await p2.getByRole("heading", { name: "Per sales" }).count()) throw new Error("a member sees every seller");
        await page.locator("#space-pick").selectOption({ label: "🛡️ Tim Uji" });
        await go(page, "Tim", "Dashboard tim");
        await page.getByRole("heading", { name: "Per sales" }).waitFor();
        await page.getByRole("radio", { name: "30 hari" }).click();
        await page.getByRole("button", { name: new RegExp(`^${memberName}: 1 aktivitas`) }).click();
        await expectText(page, `Dashboard ${memberName}`);
        await page.getByText(`Log aktivitas ${memberName}`).waitFor();
        await page.getByText("Email ke Kopi Tim").first().waitFor();
        await page.getByLabel("Lihat dashboard siapa").selectOption("");
        await page.getByRole("button", { name: "PDF laporan" }).click();
        await expectText(page, "LAPORAN SALES TIM");
        // The report's per-seller section; its heading shows in more than one paper.
        await page.locator(".print-root").getByText("PER SALES", { exact: true }).first().waitFor();
        await page.locator(".print-root").getByText(memberName).first().waitFor();
        const [dl] = await Promise.all([page.waitForEvent("download"), modal(page).getByRole("button", { name: "Simpan / kirim PDF" }).click()]);
        if (!/^Report_Dashboard_Tim_Uji_\d{4}-\d{2}-\d{2}_\d{4}-\d{2}-\d{2}\.pdf$/.test(dl.suggestedFilename())) throw new Error(`file ${dl.suggestedFilename()}`);
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
        await page.locator(".print-root").waitFor({ state: "detached" });
        await page.locator("#space-pick").selectOption({ label: "👤 Pribadi" });
        await p2.locator("#space-pick").selectOption({ label: "👤 Pribadi" });
        await go(page, "Tim", "Guild");
        await go(p2, "Tim", "Guild");
      });
      await t.step("the leader promotes the member to officer", async () => {
        await page.getByRole("tab", { name: /^Anggota/ }).click();
        await page.locator("select[id^='role-']").first().selectOption("officer");
        await p2.getByRole("tab", { name: "Pipeline" }).click();
        await p2.getByText("Semua deal tim").waitFor({ timeout: 10000 });
        await p2.context().close();
      });
      await t.step("removing a member asks first, with Batal", async () => {
        await page.getByRole("button", { name: `Keluarkan ${memberName}` }).click();
        const ask = page.getByRole("dialog", { name: `Keluarkan ${memberName}?` });
        await ask.getByRole("button", { name: "Batal" }).click();
        await ask.waitFor({ state: "detached" });
        await expectText(page, memberEmail);
      });
    },
  },
  {
    name: "server: API needs sign-in, a new account starts empty",
    async run(t) {
      const { page, base } = t;
      const post = (path, token) => fetch(`${base}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ image: "data:image/png;base64,AAAA" }),
      });
      await t.step("scan and Threads refuse a caller who isn't signed in", async () => {
        for (const path of ["/api/scan", "/api/threads/radar", "/api/threads/refresh", "/api/push"]) {
          const r = await post(path);
          if (r.status !== 401) throw new Error(`${path} answered ${r.status} without sign-in`);
        }
        const forged = await post("/api/scan", "not-a-real-token");
        if (forged.status !== 401) throw new Error(`forged token answered ${forged.status}`);
        const cron = await fetch(`${base}/api/cron/digest`, { headers: { Authorization: "Bearer guess" } });
        if (cron.status !== 401) throw new Error(`cron answered ${cron.status} to a stranger`);
      });
      await t.step("a signed-in caller gets past the gate", async () => {
        const A = `http://${AUTH()}/identitytoolkit.googleapis.com/v1`;
        const { idToken } = await (await fetch(`${A}/accounts:signUp?key=fake`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: `api${Date.now()}@contoh.id`, password: "rahasia123", returnSecureToken: true }) })).json();
        const scan = await post("/api/scan", idToken);
        if (scan.status === 401) throw new Error("scan refused a signed-in user");
        const radar = await post("/api/threads/radar", idToken);
        if (radar.status !== 404) throw new Error(`radar with no stored connection answered ${radar.status}`);
      });
      await t.step("sign up: no example leads are written into the account", async () => {
        await signup(t);
        await go(page, "Jualan", "Leads");
        await expectText(page, "Belum ada lead");
        if (await page.getByText("PT Maju Jaya").count()) throw new Error("example lead found");
      });
    },
  },
  {
    name: "report klien: chat with source to lunas, content, frozen report",
    async run(t) {
      const { page } = t;
      const month = new Date().toISOString().slice(0, 7);
      await t.step("sign up", () => signup(t));
      await t.step("add a client", async () => {
        await go(page, "Tim", "Report Klien");
        await page.getByRole("button", { name: "+ Tambah klien" }).click();
        await modal(page).locator("#cl-name").fill("Toko Aksesoris Uji");
        await modal(page).getByRole("button", { name: "Simpan klien" }).click();
        await expectText(page, "Belum ada chat");
      });
      await t.step("log a chat from TikTok with what the customer said", async () => {
        await page.getByRole("button", { name: "+ Chat masuk" }).click();
        await modal(page).locator("#ch-name").fill("Pak Andri");
        await modal(page).getByRole("radio", { name: "TikTok" }).click();
        await modal(page).locator("#ch-heard").fill("liat video pasang lampu");
        await modal(page).getByRole("button", { name: "Simpan chat" }).click();
        await expectText(page, "Pak Andri");
      });
      await t.step("move it qualified → penawaran → won → lunas", async () => {
        await page.getByRole("button", { name: "→ Qualified" }).click();
        await modal(page).getByRole("button", { name: "Simpan" }).click();
        await page.getByRole("button", { name: "→ Kirim penawaran" }).click();
        await modal(page).locator("#mv-amt").fill("17.000.000");
        await modal(page).getByRole("button", { name: "Simpan" }).click();
        await page.getByRole("button", { name: "→ Won" }).click();
        await modal(page).getByRole("button", { name: "Simpan" }).click();
        await page.getByRole("button", { name: "→ Lunas" }).click();
        await modal(page).getByRole("button", { name: "Simpan" }).click();
        await page.getByRole("button", { name: "lunas", exact: true }).click();
        await expectText(page, "Lunas Rp 17 Jt");
      });
      await t.step("a lunas deal with an unknown source asks for it", async () => {
        await page.getByRole("button", { name: "aktif", exact: true }).click();
        await page.getByRole("button", { name: "+ Chat masuk" }).click();
        await modal(page).locator("#ch-name").fill("Bu Rina");
        await modal(page).getByRole("button", { name: "Simpan chat" }).click();
        await page.getByRole("button", { name: "Langsung lunas" }).click();
        await expectText(page, "Sumber customer ini belum ketahuan");
        await modal(page).locator("#mv-amt").fill("1.500.000");
        await modal(page).getByRole("button", { name: "Simpan" }).click();
      });
      await t.step("add this month's content numbers", async () => {
        await page.getByRole("tab", { name: "Konten", exact: true }).click();
        await page.getByRole("button", { name: "+ Post" }).click();
        await modal(page).locator("#po-pl").selectOption("TikTok");
        await modal(page).locator("#po-title").fill("Video pasang lampu");
        await modal(page).locator("#po-views").fill("2000");
        await modal(page).locator("#po-likes").fill("50");
        await modal(page).getByRole("button", { name: "Simpan post" }).click();
        await expectText(page, "Video pasang lampu");
      });
      await t.step("the report joins them: baseline month, source, unknown row", async () => {
        await page.getByRole("tab", { name: "Report", exact: true }).click();
        // In a month's first week the report opens on last month. Pick this one,
        // and again if the report re-mounted under the pick (data arriving).
        await page.locator("#rp-month").selectOption(month);
        await page.waitForFunction((m) => { const el = document.querySelector("#rp-month"); if (el && el.value !== m) { el.value = m; el.dispatchEvent(new Event("change", { bubbles: true })); } return el?.value === m; }, month);
        await expectText(page, "Rp 18,5 Jt");
        await expectText(page, "— bulan dasar");
        await expectText(page, "Belum ketahuan sumbernya · 1 deal");
        // The narrative is written once the month's numbers are in.
        await page.waitForFunction(() => /Sumber omzet terbesar: TikTok/.test(document.querySelector("#rp-text")?.value || ""), null, { timeout: 8000 })
          .catch(async () => { throw new Error(`narrative: ${(await page.locator("#rp-text").inputValue()).slice(0, 160)}`); });
      });
      await t.step("freeze it and get a WhatsApp link", async () => {
        await page.getByRole("button", { name: "Bekukan report" }).click();
        await expectText(page, "Dibekukan");
        const href = await page.getByRole("link", { name: "Kirim via WA" }).getAttribute("href");
        if (!href || !href.startsWith("https://wa.me/?text=")) throw new Error(`href ${href}`);
      });
      await t.step("the monthly report saves as a PDF named after it", async () => {
        await page.getByRole("button", { name: "Cetak / PDF" }).click();
        await expectText(page, "LAPORAN BULANAN");
        await expectText(page, "OMZET PER SUMBER");
        const [dl] = await Promise.all([page.waitForEvent("download"), modal(page).getByRole("button", { name: "Simpan / kirim PDF" }).click()]);
        if (dl.suggestedFilename() !== `Report_Toko_Aksesoris_Uji_${month}.pdf`) throw new Error(`file ${dl.suggestedFilename()}`);
        await modal(page).getByRole("button", { name: "Tutup", exact: true }).click();
        await page.locator(".print-root").waitFor({ state: "detached" });
      });
      await t.step("reopening a frozen report asks first", async () => {
        await page.getByRole("button", { name: "Buka lagi" }).click();
        await page.getByRole("dialog", { name: "Buka lagi report ini?" }).getByRole("button", { name: "Batal" }).click();
        await expectText(page, "Dibekukan");
      });
      await t.step("a typed-in chat asks before it's thrown away; a deal delete asks too", async () => {
        await page.getByRole("tab", { name: "Chat & Deal" }).click();
        await page.getByRole("button", { name: "+ Chat masuk" }).click();
        await modal(page).locator("#ch-name").fill("Bu Batal");
        await page.keyboard.press("Escape");
        const ask = page.getByRole("dialog", { name: "Buang perubahan?" });
        await ask.getByRole("button", { name: "Batal" }).click();
        if (await page.locator("#ch-name").inputValue() !== "Bu Batal") throw new Error("the form lost what was typed");
        await page.keyboard.press("Escape");
        await ask.getByRole("button", { name: "Buang" }).click();
        await page.locator("#ch-name").waitFor({ state: "detached" });
        await page.getByRole("button", { name: "semua", exact: true }).click();
        await page.getByRole("button", { name: "Hapus Bu Rina" }).click();
        await page.getByRole("dialog", { name: "Hapus Bu Rina?" }).getByRole("button", { name: "Hapus", exact: true }).click();
        await page.getByRole("button", { name: "Hapus Bu Rina" }).waitFor({ state: "detached" });
        await page.getByRole("button", { name: "aktif", exact: true }).click();
      });
      await t.step("a chat untouched for 10 days shows up in Perlu Ditindak", async () => {
        await page.getByRole("tab", { name: "Chat & Deal" }).click();
        await page.getByRole("button", { name: "+ Chat masuk" }).click();
        const d = new Date(Date.now() - 10 * 86400000);
        const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        await modal(page).locator("#ch-name").fill("Bu Lama");
        await modal(page).locator("#ch-date").fill(ymd);
        await modal(page).getByRole("button", { name: "Simpan chat" }).click();
        await page.locator(".modal-overlay").waitFor({ state: "detached" });
        await go(page, "Beranda");
        await expectText(page, "Bu Lama");
        await expectText(page, "10 hari ga gerak");
      });
    },
  },
  {
    name: "script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes",
    async run(t) {
      const { page, project } = t;
      await t.step("seeded scripts sit under their stage, at 390, 375 and 1440 wide", async () => {
        const email = await signup(t);
        const uid = await uidOf(project, email);
        const u = `users/${uid}`;
        const rows = [
          ["intro", "Cold DM — Kuliner", "Halo {nama}! Aku liat postingan kamu \"{kebutuhan}\". Aku biasa foto menu buat kedai dan kafe. Boleh aku kirim contoh hasil + kisaran harganya?", "visufavor", "hunting", true],
          ["intro", "Cold DM — Olahraga", "Halo {nama}! Aku fotografer olahraga di Jakarta Selatan. Aku liat kamu lagi cari {kebutuhan}. Mau aku kirim contoh hasil turnamen sebelumnya?", "untmd", "hunting"],
          ["intro", "Intro WA lead Maps", "Halo kak {nama}, aku dari {bisnis}. Kami bantu foto produk dan menu biar jualan online lebih menarik. Boleh aku kirim portofolionya?", "", "leads"],
          ["followup", "Follow-up ringan", "Hai {nama}, nyambung soal pesanku kemarin. Masih nyari? Kalau udah dapet juga gapapa ya.", "", "semua", true],
          ["followup", "Follow-up kedua", "Hai {nama}, aku kirim satu contoh lagi yang mirip kebutuhan kamu. Kalau belum sekarang, kabarin aja ya.", "", "semua"],
          ["gali", "Tanya kebutuhan", "Makasih udah bales, {nama}! Biar aku siapin yang pas: buat apa, kira-kira berapa foto, dan tanggalnya kapan?", "", "semua", true],
          ["offering", "Dua pilihan paket", "Siap {nama}! Aku ada dua pilihan paket, aku kirim detail + contoh hasilnya ya. Tinggal pilih yang paling cocok.", "", "semua", true],
          ["closing", "Konfirmasi DP", "Hai {nama}, buat ngunci jadwalnya cukup DP 50% ya. Habis itu aku kirim konfirmasi tanggalnya.", "", "semua"],
          ["etb", "Pelanggan lama", "Halo {nama}! Makasih udah order kemarin. Bulan ini ada harga khusus buat pelanggan lama, mau aku kirim detailnya?", "", "semua"],
        ];
        await seedDocs(project, rows.map(([stage, title, body, brand, workflow, isDefault], i) => [`${u}/pitchTemplates/tpl_s${i}`, { stage, title, body, brand, workflow, ...(isDefault ? { isDefault: true } : {}) }]));
        await go(page, "Hunting");
        await page.getByRole("button", { name: "Menu tambah: target, template, script" }).click();
        await page.getByRole("dialog", { name: "Tambah" }).getByRole("button", { name: "Kelola script pesan" }).click();
        const m = page.getByRole("dialog", { name: "Script pesan" });
        await m.getByText("Pelanggan lama").first().waitFor();
        const tag = process.env.SHOT_TAG || "after", dir = process.env.SHOT_DIR;
        for (const [w, h] of [[390, 844], [375, 667], [1440, 900]]) {
          await page.setViewportSize({ width: w, height: h });
          await page.waitForTimeout(300);
          const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
          if (ov.sw > ov.cw) throw new Error(`${w}x${h}: scrolls sideways (${ov.sw} > ${ov.cw})`);
          // Every row's ⋯ is on screen horizontally; nothing is clipped at the edge.
          const out = await m.evaluate(el => [...el.querySelectorAll(".sp-sm-more, .sp-sm-new, .sp-sm-tool")].filter(b => { const r = b.getBoundingClientRect(); return r.width && (r.left < 0 || r.right > innerWidth); }).length);
          if (out) throw new Error(`${w}x${h}: ${out} actions sit off screen`);
          await t.audit(`Script pesan ${w}×${h}`);
          if (dir) await page.screenshot({ path: `${dir}/${tag}-${w}.png` });
          if (dir && w === 390) { const was = await page.evaluate(() => { const v = document.documentElement.dataset.theme; document.documentElement.dataset.theme = "dark"; return v || ""; }); await page.waitForTimeout(200); await page.screenshot({ path: `${dir}/${tag}-${w}-dark.png` }); await page.evaluate(v => { document.documentElement.dataset.theme = v; }, was); }
        }
        {
          await page.setViewportSize({ width: 390, height: 844 });
          await m.getByRole("button", { name: "Lainnya: Cold DM — Kuliner" }).click();
          await page.getByRole("dialog", { name: "Cold DM — Kuliner" }).waitFor();
          await page.waitForTimeout(300);
          if (dir) await page.screenshot({ path: `${dir}/after-menu.png` });
          await page.keyboard.press("Escape");
          await m.getByRole("button", { name: /^Filter/ }).click();
          await page.getByRole("dialog", { name: "Filter script" }).waitFor();
          await page.waitForTimeout(300);
          if (dir) await page.screenshot({ path: `${dir}/after-filter.png` });
          await page.getByRole("dialog", { name: "Filter script" }).getByText("Visufavor").click();
          await page.getByRole("dialog", { name: "Filter script" }).getByRole("button", { name: /^Lihat/ }).click();
          await m.getByRole("listitem").filter({ hasText: "Cold DM — Olahraga" }).waitFor({ state: "detached" });
          await page.waitForTimeout(300);
          if (dir) await page.screenshot({ path: `${dir}/after-filtered.png` });
          await m.getByRole("button", { name: "Hapus filter Visufavor" }).click();
          await m.getByRole("button", { name: /^2\. Follow-up/ }).click();
          await m.getByText("Udah di-intro, belum bales.").waitFor();
          if (await m.getByRole("listitem").filter({ hasText: "Pelanggan lama" }).count()) throw new Error("another stage shows under Follow-up");
          if (dir) await page.screenshot({ path: `${dir}/after-stage.png` });
          await page.setViewportSize({ width: 1440, height: 900 });
          await m.getByRole("button", { name: "Semua" }).click();
          // Keyboard: a row opens with Enter, Escape steps back to the list.
          await m.getByRole("button", { name: "Ubah Konfirmasi DP" }).focus();
          await page.keyboard.press("Enter");
          await page.getByRole("dialog", { name: "Ubah script" }).waitFor();
          await page.keyboard.press("Escape");
          await page.getByRole("dialog", { name: "Script pesan" }).waitFor();
          await m.getByRole("button", { name: "Ubah Tanya kebutuhan" }).click();
          await page.getByRole("dialog", { name: "Ubah script" }).waitFor();
          // Laptop: the list stays beside the editor, the open one marked.
          await page.locator(".sp-sm-row.is-on").filter({ hasText: "Tanya kebutuhan" }).waitFor();
          await page.waitForTimeout(300);
          if (dir) await page.screenshot({ path: `${dir}/after-1440-edit.png` });
          await page.setViewportSize({ width: 375, height: 667 });
          await page.waitForTimeout(300);
          if (dir) await page.screenshot({ path: `${dir}/after-375-edit.png` });
          // A phone shows the editor alone; Batal goes back to the list.
          if (await page.locator(".sp-sm-list").isVisible()) throw new Error("the list shows beside the editor on a phone");
          await page.getByRole("button", { name: "Batal", exact: true }).click();
          await page.getByRole("dialog", { name: "Script pesan" }).getByRole("button", { name: "Ubah Tanya kebutuhan" }).waitFor();
        }
      });
    },
  },
  {
    name: "navigasi balik: closing lands where you came from",
    async run(t) {
      const { page, project } = t;
      const contact = () => page.getByRole("dialog", { name: /^Kontak / });
      const lead = () => page.getByRole("dialog", { name: /^Profil / });
      await t.step("a production-size account", async () => {
        const email = await signup(t);
        await seedDocs(project, bigAccount(await uidOf(project, email)));
        await page.reload(); await page.waitForURL("**/dashboard");
      });
      await t.step("their contact page → Percakapan → close: back on their contact page", async () => {
        await go(page, "Hunting");
        await page.getByRole("button", { name: "Journey @contoh_060", exact: true }).click();
        await page.getByRole("dialog", { name: "Kontak @contoh_060" }).waitFor();
        await contact().getByRole("button", { name: "Percakapan", exact: true }).click();
        const chat = page.locator(".sp-thread");
        await chat.waitFor();
        await t.audit("Percakapan over the contact page");
        await chat.getByRole("button", { name: "Tutup" }).first().click();
        await chat.waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: "Kontak @contoh_060" }).waitFor();
        // And with the phone's Back.
        await contact().getByRole("button", { name: "Percakapan", exact: true }).click();
        await chat.waitFor();
        await page.goBack();
        await chat.waitFor({ state: "detached" });
        await page.getByRole("dialog", { name: "Kontak @contoh_060" }).waitFor();
        await contact().getByRole("button", { name: "Tutup kontak" }).click();
        await contact().waitFor({ state: "detached" });
      });
      await t.step("a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open", async () => {
        await go(page, "Jualan", "Leads");
        await page.getByRole("button", { name: /^(Balas|Kirim intro|Follow-up): / }).first().click();
        const pesan = page.getByRole("dialog", { name: /^Pesan ke / });
        await pesan.waitFor();
        await pesan.getByRole("button", { name: "Tutup" }).first().click();
        await pesan.waitFor({ state: "detached" });
        await page.waitForTimeout(300);
        if (await lead().count()) throw new Error("closing Pesan left the lead's page open");
      });
      await t.step("Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda", async () => {
        await go(page, "Beranda");
        const card = page.locator("article.sp-task").filter({ has: page.getByRole("button", { name: /^(Kirim intro|Follow-up)$/ }) }).first();
        await card.waitFor();
        await card.getByRole("button", { name: /^(Kirim intro|Follow-up)$/ }).click();
        await contact().waitFor();
        const back = contact().getByRole("button", { name: /^Tutup kontak, kembali ke Beranda/ });
        await back.waitFor();
        await back.click();
        await page.getByRole("heading", { name: /^Perlu ditindak/ }).waitFor();
      });
      await t.step("Perlu ditindak → a lead → close: the list is still open", async () => {
        await page.getByRole("button", { name: "Lihat semua", exact: true }).first().click();
        const sheet = page.getByRole("dialog", { name: /^Perlu ditindak/ });
        await sheet.waitFor();
        await sheet.locator("li", { hasText: "Follow-up ·" }).first().getByRole("button").click();
        await lead().waitFor();
        await lead().getByRole("button", { name: "Kembali ke Beranda" }).click();
        await lead().waitFor({ state: "detached" });
        await sheet.waitFor();
        await sheet.getByRole("button", { name: "Tutup" }).click();
        await sheet.waitFor({ state: "detached" });
      });
      await t.step("a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from", async () => {
        await go(page, "Jualan", "Leads");
        // A lead with a quote in its history.
        await page.locator(".lead-row", { hasText: "Usaha Contoh 012" }).first().click();
        await lead().waitFor();
        await lead().getByRole("button", { name: /Q-BIG-012/ }).first().click();
        const ret = page.getByRole("button", { name: /^Kembali ke Usaha Contoh 012/ });
        await ret.waitFor();
        await page.keyboard.press("Escape");
        await ret.click();
        await lead().waitFor();
        await page.locator(".sp-sub-btn.is-on", { hasText: "Leads" }).waitFor();
      });
    },
  },
  {
    name: "kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload",
    async run(t) {
      const { page, project } = t;
      const count = async () => Number((await page.getByRole("button", { name: /^Hari ini \d+ dari \d+ pesan/ }).getAttribute("aria-label")).match(/^Hari ini (\d+)/)[1]);
      const ask = () => page.getByRole("dialog", { name: /^(Pesannya udah kekirim\?|\d+ pesan belum dikonfirmasi)$/ });
      const openTarget = async (who) => {
        await go(page, "Hunting");
        await page.locator("#hunt-search").fill(who);
        await page.locator("#hunt-search").press("Enter");
        await page.waitForFunction((w) => document.querySelector("#hunt-target")?.value === w, who);
      };
      let before = 0;
      await t.step("a script to send", async () => {
        const email = await signup(t);
        const uid = await uidOf(project, email);
        await seedDocs(project, [[`users/${uid}/pitchTemplates/tpl_t1`, { title: "Intro tertunda", body: "Halo {nama}, aku liat postingan kamu.", stage: "intro", workflow: "hunting" }]]);
        await page.reload(); await page.waitForURL("**/dashboard");
        await go(page, "Hunting");
        before = await count();
      });
      await t.step("copied, then left Hunting before answering: the app asks, and Udah records it", async () => {
        await openTarget("@tertunda");
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByText("Pesan ke @tertunda udah kekirim?").waitFor();
        await go(page, "Beranda");
        await ask().waitFor();
        await ask().getByText("Pesan ke @tertunda").waitFor();
        await t.audit("Kiriman tertunda");
        await ask().getByRole("button", { name: "Udah, catat" }).click();
        await ask().waitFor({ state: "detached" });
        await page.getByRole("status").getByText(/Tercatat: pesan ke @tertunda/).waitFor();
        await go(page, "Hunting");
        await page.waitForFunction((n) => /^Hari ini (\d+)/.exec(document.querySelector('[aria-label^="Hari ini "][aria-label*=" pesan"]')?.getAttribute("aria-label") || "")?.[1] === String(n), before + 1);
      });
      await t.step("copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing", async () => {
        await openTarget("@reload");
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).waitFor();
        await page.reload(); await page.waitForURL("**/dashboard");
        await ask().getByText("Pesan ke @reload").waitFor();
        await ask().getByRole("button", { name: "Belum" }).click();
        await ask().waitFor({ state: "detached" });
        await go(page, "Hunting");
        if (await count() !== before + 1) throw new Error("Belum recorded a send");
      });
      await t.step("answered on its own screen: never asked twice", async () => {
        await openTarget("@langsung");
        await page.getByRole("button", { name: "Copy", exact: true }).first().click();
        await page.getByRole("group", { name: "Konfirmasi kiriman" }).getByRole("button", { name: "Udah, catat" }).click();
        await go(page, "Beranda");
        await page.waitForTimeout(800);
        if (await ask().count()) throw new Error("an answered send was asked again");
      });
    },
  },
  {
    // Akses AI (docs/AKSES-AI.md): a connector asks, the seller says "Cuma boleh lihat",
    // the token reads SalesPal and can't write, and Cabut ends it at once.
    name: "akses AI: connect a connector read-only, use it, revoke it",
    async run(t) {
      const { page, base } = t;
      await signup(t);
      const CB = "http://127.0.0.1:65531/callback";
      let code = "";
      await page.route(`${CB}**`, route => { code = new URL(route.request().url()).searchParams.get("code") || ""; return route.fulfill({ status: 200, contentType: "text/html", body: '<!doctype html><html lang="id"><head><title>Connector</title></head><body><main>Tersambung</main></body></html>' }); });
      const verifier = randomBytes(32).toString("base64url");
      const challenge = createHash("sha256").update(verifier).digest("base64url");
      let clientId = "";
      await t.step("Akses AI opens with nothing connected", async () => {
        await page.goto(`${base}/izin-ai`);
        await page.getByRole("heading", { name: "Akses AI" }).waitFor();
        await page.getByText("/api/mcp").waitFor();
        await page.getByText("Belum ada AI yang disambungin.").waitFor();
        await t.audit("Akses AI");
      });
      await t.step("a connector registers and asks; the page names it and offers three answers", async () => {
        const reg = await (await fetch(`${base}/api/ai/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ redirect_uris: [CB] }) })).json();
        clientId = reg.client_id;
        const q = new URLSearchParams({ client_id: clientId, redirect_uri: CB, response_type: "code", code_challenge: challenge, code_challenge_method: "S256", state: "s1" });
        await page.goto(`${base}/izin-ai?${q}`);
        await page.getByRole("heading", { name: "Claude di komputer kamu minta akses ke SalesPal kamu" }).waitFor();
        await page.getByRole("button", { name: "Boleh lihat & atur" }).waitFor();
        if (await page.getByRole("checkbox", { name: /Ikutin guild/ }).isChecked()) throw new Error("the guild tick must start off");
        await page.getByRole("checkbox", { name: /Ikutin guild/ }).check();
        await t.audit("Izin AI");
        await page.getByRole("button", { name: "Cuma boleh lihat" }).click();
        await page.waitForURL(`${CB}**`);
        if (!code) throw new Error("no code came back");
      });
      let access = "";
      const rpc = async (method, params) => (await fetch(`${base}/api/mcp`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${access}` }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) }));
      await t.step("the code becomes a token that reads, and is refused a write", async () => {
        const tok = await (await fetch(`${base}/api/ai/token`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ grant_type: "authorization_code", code, code_verifier: verifier, client_id: clientId, redirect_uri: CB }) })).json();
        access = tok.access_token;
        if (!access || tok.scope !== "lihat") throw new Error(`token: ${JSON.stringify(tok)}`);
        const tools = (await (await rpc("tools/list")).json()).result.tools.map(x => x.name);
        if (!tools.includes("cari_lead") || tools.includes("tambah_lead")) throw new Error(`tools: ${tools}`);
        const sum = JSON.parse((await (await rpc("tools/call", { name: "lihat_ringkasan", arguments: {} })).json()).result.content[0].text);
        if (sum.lead.jumlah !== 0) throw new Error(`ringkasan: ${JSON.stringify(sum)}`);
        const w = (await (await rpc("tools/call", { name: "tambah_lead", arguments: { lead: [{ nama: "X" }], alasan: "x" } })).json()).result;
        if (!w.isError) throw new Error("a read-only grant wrote");
      });
      await t.step("Cabut on Akses AI ends the token at once", async () => {
        await page.goto(`${base}/izin-ai`);
        await page.getByText("Cuma lihat · guild dibaca").waitFor();
        await page.getByRole("button", { name: "Cabut izin Claude di komputer kamu" }).click();
        await page.getByText("Izinnya dicabut.").waitFor();
        await page.getByText("Belum ada AI yang disambungin.").waitFor();
        if ((await rpc("tools/list")).status !== 401) throw new Error("a revoked token still works");
      });
    },
  },
  {
    // Robot-touch findings (26 Des): the numbers a seller decides on agree.
    // Perlu ditindak says the same count in the queue and its sheet, a lead
    // that just answered is offered "Gali kebutuhan" (not a follow-up), and a
    // WhatsApp sent with a script shows up per script in Insights.
    name: "angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights",
    async run(t) {
      const { page, project, base } = t;
      let email = "";
      await t.step("sign up and seed: a lead who answered today, one sent with a script, a follow-up coming", async () => {
        email = await signup(t);
        const uid = await uidOf(project, email);
        if (!uid) throw new Error(`no emulator user for ${email}`);
        const u = `users/${uid}`;
        const today = daysAgo(0);
        await seedDocs(project, [
          [`${u}/leads/jujur_bales`, { name: "Kopi Jujur", contact: "Rani", source: "GMaps", status: "Cold", score: 40, phone: "081200000001", category: "F&B",
            lastContact: today, contactedAt: daysAgo(3), lastReplyAt: today, value: 1_500_000, nextActionDate: daysAgo(-2), nextAction: "Follow-up pesan pembuka" }],
          [`${u}/leads/jujur_diam`, { name: "Bakso Jujur", contact: "Dedi", source: "GMaps", status: "Cold", score: 30, phone: "081200000002", category: "F&B",
            lastContact: daysAgo(4), contactedAt: daysAgo(4), value: 900_000, nextActionDate: daysAgo(1), nextAction: "Follow-up pesan pembuka" }],
          [`${u}/outreach/jujur_o1`, { leadName: "Kopi Jujur", leadId: "jujur_bales", type: "WhatsApp", date: daysAgo(3), subject: "Pesan pembuka dari Cari di Maps", script: "Pembuka Maps · Halo Kak, betul ini {nama}?", status: "Sent", opens: 0, clicks: 0 }],
          [`${u}/outreach/jujur_o2`, { leadName: "Bakso Jujur", leadId: "jujur_diam", type: "WhatsApp", date: daysAgo(4), subject: "Pesan pembuka dari Cari di Maps", script: "Pembuka Maps · Halo Kak, betul ini {nama}?", status: "Sent", opens: 0, clicks: 0 }],
        ]);
        await page.reload();
        await page.waitForURL("**/dashboard");
      });
      await t.step("Perlu ditindak: the sheet says the same as the queue", async () => {
        await go(page, "Beranda");
        const head = page.getByRole("heading", { name: /^Perlu ditindak/ }).first();
        // Wait for the seeded rows: one due (Bakso), one coming (Kopi).
        await page.getByRole("heading", { name: /^Perlu ditindak 1 hari ini · 1 nanti/ }).first().waitFor({ timeout: 15000 });
        const queueSays = (await head.innerText()).replace(/^Perlu ditindak\s*/, "").trim();
        await page.getByRole("button", { name: "Lihat semua", exact: true }).first().click();
        const sheet = page.getByRole("dialog", { name: /^Perlu ditindak/ });
        const sheetSays = (await sheet.getByRole("heading", { name: /^Perlu ditindak/ }).innerText()).replace(/^Perlu ditindak\s*/, "").trim();
        if (queueSays !== sheetSays) throw new Error(`queue says "${queueSays}", sheet says "${sheetSays}"`);
        await t.audit("Perlu ditindak sheet, numbers agree");
        await page.keyboard.press("Escape");
      });
      await t.step("a lead who answered today is offered Gali kebutuhan", async () => {
        await openLeadRow(page, "Kopi Jujur");
        await page.getByRole("heading", { name: /^Pesan berikutnya: Gali kebutuhan/ }).waitFor();
        await closeAll(page);
        await openLeadRow(page, "Bakso Jujur");
        await page.getByRole("heading", { name: /^Pesan berikutnya: Follow-up/ }).waitFor();
        await closeAll(page);
      });
      await t.step("Insights counts the opener: 2 sent, 1 answered", async () => {
        await page.goto(`${base}/insights`);
        const list = page.getByRole("list", { name: "Script ke lead" });
        const row = list.getByRole("listitem").filter({ hasText: "Pembuka Maps" });
        await row.waitFor({ timeout: 15000 });
        await row.getByText(/50% dibales · 1\/2/).waitFor();
        await page.getByRole("link", { name: "← Dashboard" }).waitFor();
        await t.audit("Insights with Script ke lead");
      });
    },
  },
];
