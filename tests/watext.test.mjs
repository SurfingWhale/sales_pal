// lib/waText.ts: plain `node --test tests/watext.test.mjs` (Node 22.18+ reads the .ts directly).
// A WhatsApp order pasted into Tambah lead (owner, 2 Jan).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readWaText } from "../lib/waText.ts";

test("a copied WhatsApp message gives who wrote it and what they asked", () => {
  const r = readWaText("[14.02, 2/1/2027] Sinta: Halo kak, tau dari Instagram. Aku dari Lentera Yoga, mau tanya foto kelas yoga\n[14.03, 2/1/2027] Sinta: buat minggu depan");
  assert.equal(r.from, "Sinta");
  assert.equal(r.org, "Lentera Yoga");   // not "Instagram": that's where they found you
  assert.equal(r.said, "Halo kak, tau dari Instagram. Aku dari Lentera Yoga, mau tanya foto kelas yoga\nbuat minggu depan");
});

test("iPhone and exported-chat lines, and your own lines left out", () => {
  assert.equal(readWaText("[02/01/27 14.02.11] Sinta Dewi: Halo kak\nlanjut baris").said, "Halo kak\nlanjut baris");
  const r = readWaText("02/01/27 14.02 - Aku: Halo\n02/01/27 14.05 - Kopi Share: berapa?\n02/01/27 14.06 - Kopi Share: <Media tidak disertakan>");
  assert.equal(r.from, "Kopi Share"); assert.equal(r.said, "berapa?"); assert.equal(r.org, "");
  assert.equal(readWaText("[2:05 PM, 1/2/2027] Budi: hi").from, "Budi");
});

test("text that isn't a chat is not read as one", () => {
  assert.equal(readWaText("Halo kak mau tanya"), null);
  assert.equal(readWaText("Kopi Tempel Flow\nJl. Tempel No. 3, Jakarta\nWA 0812 1111 2222"), null);
  assert.equal(readWaText("02/01/27 14.02 - Aku: cuma aku"), null);
});

test("each business under the studio finds its own site, by name or by link", async () => {
  const { siteOfBrand } = await import("../lib/sites.ts");
  assert.equal(siteOfBrand({ name: "Untmd Sports", link: "https://untmd-sports.vercel.app/" }), "untmd-sports");
  assert.equal(siteOfBrand({ name: "BeUntamed", link: "" }), "beuntamed");
  assert.equal(siteOfBrand({ name: "Lini Acara", link: "https://beuntamed-photo.vercel.app/" }), "beuntamed");
  assert.equal(siteOfBrand({ name: "Lini Lain", link: "https://contoh.test" }), null);
  assert.equal(siteOfBrand(null), null);
});
