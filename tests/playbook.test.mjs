// lib/playbook.mjs: plain `node --test tests/playbook.test.mjs` (Node 22.18+ reads the .ts directly).
import { test } from "node:test";
import assert from "node:assert/strict";
import { ANSWERS, angleOf, answerText, lowestPrice, openers, portfolioIn } from "../lib/playbook.mjs";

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

test("an opener names them, asks one question and never brings up a complaint", () => {
  const lead = { name: "Kopi Contoh", category: "Kedai Kopi", pain: "Belum punya website; Keluhan soal foto/tampilan beda" };
  const [intro] = openers(lead, { business: "Studio Contoh", portfolio: "https://contoh.test" });
  assert.match(intro.body, /Studio Contoh/); assert.match(intro.body, /foto menu di Kopi Contoh/); assert.match(intro.body, /https:\/\/contoh\.test/);
  assert.equal(intro.body.split("?").length - 1, 1);
  assert.doesNotMatch(intro.body, /keluh|ulasan|Maps, dan/i);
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

test("a price is named only from the seller's own packages", () => {
  const list = [{ price: 1500000, unit: "per project" }, { price: 700000, unit: "per project" }, { price: 20000, unit: "per foto" }, { price: 0, unit: "per sesi" }];
  assert.equal(lowestPrice(list), 700000);
  assert.equal(lowestPrice([]), 0);
  const lead = { name: "Kopi Contoh", category: "Kedai Kopi" };
  assert.match(answerText("harga", lead, "Rp 700.000"), /^Mulai dari Rp 700\.000 kak/);
  assert.match(answerText("price", lead, "Rp 700.000"), /paling kecilnya Rp 700\.000\./);
  assert.match(answerText("harga", lead), /^Harganya ngikut/);
});
