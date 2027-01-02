// lib/playbook.mjs: plain `node --test tests/playbook.test.mjs` (Node 22.18+ reads the .ts directly).
import { test } from "node:test";
import assert from "node:assert/strict";
import { ANSWERS, angleOf, answerText, brandFor, forOtherBrand, linkFor, lowestPrice, openers, portfolioIn, sampleFor } from "../lib/playbook.mjs";

test("the angle comes from the category, then the name", () => {
  const id = (category, name = "") => angleOf({ category, name })?.id;
  assert.equal(id("Kedai Kopi"), "menu");
  assert.equal(id("Studio Yoga"), "kelas");
  assert.equal(id("Studio Pilates"), "kelas");
  assert.equal(id("Toko Kue"), "menu");
  assert.equal(id("Toko Baju"), "produk");
  assert.equal(id("Klinik Gigi"), "tempat");
  assert.equal(id("Lainnya", "Contoh Yoga"), "kelas");
  assert.equal(id("Lainnya", "PT Contoh"), undefined);
  assert.equal(id("", "Spanduk Jaya"), undefined);   // "spa" is not in "spanduk"
});

test("an order under a person's name finds its type in what they wrote", () => {
  const brands = [
    { name: "Contoh Food", markets: ["menu"], link: "https://food.test" },
    { name: "Contoh Sport", markets: ["kelas", "lapangan"], link: "https://sport.test" },
    { name: "Studio Contoh", markets: ["acara"], link: "https://studio.test" },
  ];
  const chat = { name: "Sinta", category: "Health", notes: "Chat WhatsApp: “mau tanya foto kelas yoga”" };
  assert.equal(angleOf(chat).id, "kelas");
  assert.match(angleOf(chat).why, /chatnya/);
  assert.equal(brandFor(chat, brands, "Studio Contoh").name, "Contoh Sport");
  // The form's default category (F&B) loses to a clear word in the chat.
  assert.equal(brandFor({ ...chat, category: "F&B", notes: "foto latihan padel" }, brands).name, "Contoh Sport");
  // A clear category still comes first.
  assert.equal(angleOf({ category: "Kedai Kopi", name: "", notes: "acara yoga" }).id, "menu");
});

test("the opening gets to know them: one question, a link, no offer, price or complaint", () => {
  const lead = { name: "Kopi Contoh", category: "Kedai Kopi", pain: "Belum punya website; Keluhan soal foto/tampilan beda" };
  const [intro, again] = openers(lead, { business: "Studio Contoh", portfolio: "https://contoh.test" });
  assert.match(intro.body, /Studio Contoh/); assert.match(intro.body, /foto menu di Kopi Contoh/);
  assert.equal(intro.body.split("?").length - 1, 1);
  assert.doesNotMatch(intro.body, /Rp|harga|paket|promo|keluh|ulasan|Maps/i);
  assert.match(intro.body, /https:\/\/contoh\.test/);
  assert.match(again.body, /menu baru/); assert.doesNotMatch(again.body, /Rp|harga|https?:/i);
  assert.match(openers({ ...lead, pain: "Foto di Maps sedikit (3)" })[0].body, /Google Maps, dan fotonya masih sedikit/);
  assert.deepEqual(openers({ name: "PT Contoh", category: "Lainnya" }), []);
});

test("the link is one the seller wrote, or none", () => {
  assert.equal(portfolioIn(["Halo", "Cek https://contoh.test/a. Makasih"]), "https://contoh.test/a");
  assert.equal(portfolioIn([]), "");
});

test("every answer has a reply with nothing left to fill", () => {
  for (const a of ANSWERS) {
    const t = answerText(a.id, { name: "Yoga Contoh", category: "Studio Yoga" });
    assert.ok(t.length > 40, a.id); assert.doesNotMatch(t, /[{}[\]]|undefined|Rp/);
  }
});

test("a price is named only when they ask, from the seller's own packages", () => {
  const list = [{ price: 1500000, unit: "per project" }, { price: 700000, unit: "per project" }, { price: 20000, unit: "per foto" }, { price: 0, unit: "per sesi" }];
  assert.equal(lowestPrice(list), 700000);
  assert.equal(lowestPrice([]), 0);
  const lead = { name: "Kopi Contoh", category: "Kedai Kopi" }, may = "Rp 700.000";
  assert.match(answerText("harga", lead, may), /^Mulai dari Rp 700\.000 kak/);
  assert.match(answerText("harga", lead), /^Harganya ngikut/);
  for (const a of ANSWERS.filter(x => x.id !== "harga")) assert.doesNotMatch(answerText(a.id, lead, may), /Rp/, a.id);
  for (const id of ["sendiri", "tertarik"]) assert.match(answerText(id, lead, may), /menu baru/);
});

test("each lead gets the business that sells to its type, and only that link", () => {
  const brands = [
    { name: "Contoh Food", sells: "foto menu", markets: ["menu", "produk"], link: "https://food.test" },
    { name: "Contoh Sport", sells: "liputan olahraga", markets: ["lapangan"], link: "https://sport.test" },
    { name: "Studio Contoh", sells: "foto", markets: ["kelas"], link: "https://studio.test" },
  ], me = { brands, studio: "Studio Contoh", bodies: ["cek https://food.test ya"] };
  const yoga = { name: "Contoh YOGA, PILATES AND AERIAL Studio", category: "Health" };
  assert.equal(angleOf(yoga).id, "kelas");
  assert.equal(linkFor(yoga, me), "https://studio.test");
  assert.equal(linkFor({ name: "Contoh Padel", category: "Sport" }, me), "https://sport.test");
  assert.equal(linkFor({ name: "Kopi Contoh", category: "F&B" }, me), "https://food.test");
  assert.equal(linkFor({ name: "PT Contoh", category: "Lainnya" }, me), "https://studio.test");   // the studio's own
  assert.equal(linkFor(yoga, { ...me, brands: brands.slice(0, 2) }), "");                          // none beats a wrong one
  assert.equal(linkFor(yoga, { bodies: ["https://a.test", "https://b.test"] }), "");
  // Work for their own market beats the front page.
  const shown = [{ ...brands[2], samples: [{ title: "liputan klinik", link: "https://studio.test/klinik", markets: ["tempat"] }, { title: "acara yoga Contoh", link: "https://studio.test/yoga", markets: ["kelas"] }] }];
  const sample = sampleFor(yoga, shown, "Studio Contoh");
  assert.match(openers(yoga, { business: "Studio Contoh", portfolio: "https://studio.test", sample })[0].body, /kerjaan kami, acara yoga Contoh: https:\/\/studio\.test\/yoga$/);
  assert.equal(sampleFor(yoga, brands, "Studio Contoh"), null);
  const mine = brandFor(yoga, brands, "Studio Contoh");
  assert.ok(forOtherBrand("Halo, portfolio kami https://food.test", mine, brands));
  assert.ok(!forOtherBrand("Halo dari Studio Contoh", mine, brands));
  assert.ok(!forOtherBrand("Halo kak", mine, brands));
});
