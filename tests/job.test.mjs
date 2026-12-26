// lib/job.ts: the days after the yes. Pure, so plain `node --test tests/job.test.mjs`
// (Node 22.18+ reads the .ts directly).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  deliveryDays, defaultDue, dueOf, revisionLimitOf, limitOf, jobState, followUpDue, jobTask,
  deliveryText, followUpText, sessionBrief, plusWorkdays,
} from "../lib/job.ts";

test("reads how long the edit takes", () => {
  assert.deepEqual(deliveryDays("File final 7 hari kerja setelah acara"), { days: 7, work: true });
  assert.deepEqual(deliveryDays("3 hari"), { days: 3, work: false });
  assert.deepEqual(deliveryDays("2 minggu setelah acara"), { days: 14, work: false });
  assert.deepEqual(deliveryDays("5 working days"), { days: 5, work: true });
  assert.equal(deliveryDays("secepatnya"), null);
  assert.equal(deliveryDays(""), null);
});

test("works the due date out from the shoot", () => {
  // Fri 4 Dec 2026 + 3 working days = Wed 9 Dec
  assert.equal(plusWorkdays("2026-12-04", 3), "2026-12-09");
  assert.equal(defaultDue({ eventDate: "2026-12-04", timeline: "3 hari kerja" }), "2026-12-09");
  assert.equal(defaultDue({ eventDate: "2026-12-04" }), "2026-12-11");
  assert.equal(defaultDue({ acceptedAt: "2026-12-01", timeline: "2 hari" }), "2026-12-03");
  assert.equal(defaultDue({}), null);
  assert.equal(dueOf({ eventDate: "2026-12-04", job: { dueDate: "2026-12-20" } }), "2026-12-20");
});

test("reads the revisions the terms allow", () => {
  assert.equal(revisionLimitOf("1x revisi minor"), 1);
  assert.equal(revisionLimitOf("2 kali revisi"), 2);
  assert.equal(revisionLimitOf("Revisi maksimal 3x"), 3);
  assert.equal(revisionLimitOf("Tanpa revisi"), 0);
  assert.equal(revisionLimitOf(""), null);
  assert.equal(revisionLimitOf("revisi sesuai kebutuhan"), null);
  assert.equal(limitOf({ terms: { revisions: "1x revisi" }, job: { revisionLimit: 2 } }), 2);
});

test("knows where the job stands", () => {
  const q = { status: "Disetujui", eventDate: "2026-12-10", timeline: "3 hari" };
  assert.equal(jobState(q, "2026-12-01"), "Belum acara");
  assert.equal(jobState(q, "2026-12-12"), "Editing");
  assert.equal(jobState(q, "2026-12-14"), "Telat kirim");
  assert.equal(jobState({ ...q, job: { deliveredAt: "2026-12-12" } }, "2026-12-20"), "Terkirim");
  assert.equal(jobState({ ...q, job: { deliveredAt: "2026-12-12", receivedAt: "2026-12-13" } }, "2026-12-20"), "Diterima");
});

test("puts the right job on Beranda", () => {
  const q = { status: "Disetujui", eventDate: "2026-12-10", timeline: "3 hari" }; // due 13 Dec
  assert.equal(jobTask(q, "2026-12-09"), null);                                     // before the shoot
  assert.equal(jobTask(q, "2026-12-10"), null);                                     // 3 days left
  assert.deepEqual(jobTask(q, "2026-12-11"), { kind: "Kirim hasil", when: "2026-12-13" });
  assert.deepEqual(jobTask(q, "2026-12-14"), { kind: "Hasil telat", when: "2026-12-13" });
  const sent = { ...q, job: { deliveredAt: "2026-12-12" } };
  assert.equal(followUpDue(sent), "2026-12-19");
  assert.equal(jobTask(sent, "2026-12-18"), null);
  assert.deepEqual(jobTask(sent, "2026-12-19"), { kind: "Follow-up klien", when: "2026-12-19" });
  assert.equal(jobTask({ ...sent, job: { ...sent.job, followedUpAt: "2026-12-19" } }, "2026-12-25"), null);
  assert.equal(jobTask({ ...q, status: "Terkirim" }, "2026-12-14"), null);
  // An old accepted quote with no job doesn't flood Beranda.
  assert.equal(jobTask({ status: "Disetujui", eventDate: "2026-10-01" }, "2026-12-14"), null);
});

test("writes the messages in the studio's voice", () => {
  const q = { contact: "Dina", project: "Foto katalog menu", terms: { revisions: "1x revisi minor" }, job: { link: "https://drive.example/x" } };
  const d = deliveryText(q);
  assert.match(d, /^Halo kak Dina, hasil Foto katalog menu udah jadi ya\./);
  assert.match(d, /https:\/\/drive\.example\/x/);
  assert.match(d, /masih ada 1x revisi/);
  assert.match(deliveryText({ ...q, job: { ...q.job, revisions: [{ at: "2026-12-01" }] } }), /kurang pas/);
  assert.match(followUpText(q), /kesan kakak/);
});

test("builds the session brief from the quote", () => {
  const b = sessionBrief({
    number: "Q-2612-001", project: "Wisuda", leadName: "Studio Contoh", contact: "Dina", phone: "0812000000",
    eventDate: "2026-12-12", eventTime: "09.00–12.00", venue: "Aula Kampus",
    deliverables: "- 50 foto edit\n- 1 video 30 detik", exclusions: "Cetak album",
    timeline: "5 hari kerja", terms: { revisions: "1x revisi" },
    production: [
      { name: "Penyusutan Kamera A", kind: "Alat", qty: 1, asset: true },
      { name: "Asisten", kind: "Vendor", qty: 2, unit: "orang" },
      { name: "Bensin", kind: "Transport & akomodasi", qty: 1 },
    ],
  }, { mapUrl: "https://maps.example/p" });
  assert.match(b, /^BRIEF SESI · Q-2612-001\nWisuda/);
  assert.match(b, /Klien: Studio Contoh \(Dina\) · 0812000000/);
  assert.match(b, /Lokasi: Aula Kampus\nPeta: https:\/\/maps\.example\/p/);
  assert.match(b, /- 50 foto edit/);
  assert.match(b, /Alat:\n- \[ \] Kamera A/);
  assert.match(b, /- Asisten × 2 orang/);
  assert.match(b, /Lainnya:\n- Bensin/);
  assert.match(b, /Revisi: 1x/);
  assert.doesNotMatch(b, /Rp/);
});
