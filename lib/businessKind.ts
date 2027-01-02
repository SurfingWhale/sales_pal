// Jenis bisnis (design doc "Rancangan setting bisnis per user", Fase 1): what
// kind of work a workspace sells. Each kind brings its starter pack (package
// categories, example packages without prices, the first DMs, quick replies,
// example placeholders and, where the event one doesn't fit, a work agreement).
// The pack is copied into the workspace once, when the kind is picked, and is
// the user's from then on. Picking another kind later only adds its examples;
// nothing already there is changed. No code here knows about any one studio.

import { getDoc, writeBatch } from "firebase/firestore";
import type { Business, DocDefaults } from "@/lib/billing";
import { spaceDoc, useSpace, type Space } from "@/lib/space";
import { useBusiness } from "@/lib/billing";
import { db } from "@/lib/firebase";

export const KIND_IDS = ["foto-video", "desain", "event", "kursus", "jasa-lain"] as const;
export type KindId = (typeof KIND_IDS)[number];
export const isKind = (v: unknown): v is KindId => typeof v === "string" && (KIND_IDS as readonly string[]).includes(v);

export interface StarterService { name: string; category: string; unit: string; description: string }
export interface StarterPitch { stage: "intro" | "followup"; title: string; body: string }
export interface KindReply { key: string; text: string; hint: string }

export interface BusinessKind {
  id: KindId;
  label: string;           // the chip: "Foto & video"
  note: string;            // under the chip: who it is for
  categories: string[];    // package categories to start from; the user can add their own
  services: StarterService[];
  pitches: StarterPitch[];
  // Balas cepat (lib/replies.ts) for a DM that got an answer, and for one that got none.
  next: { santai: KindReply[]; formal: KindReply[] };
  ghosted: { santai: KindReply[]; formal: KindReply[] };
  // Examples in empty fields, so nobody reads someone else's business there.
  ph: {
    tagline: string;       // Profil bisnis: Jasa apa
    packageItems: string;  // Paket: yang didapat klien
    packageExcludes: string;
    costLine: string;      // a job cost in a quote or invoice
    rejectNote: string;    // why a DM said no
    packageName: string;   // Paket: name
    itemDetail: string;    // a line in a quote: its details
    deliverables: string;  // a quote: what the client gets
    docExcludes: string;   // a quote: what isn't in it
    campaign: string;      // Kampanye: name
    dmSubject: string;     // a team DM: its subject
    scriptTitle: string;   // a script: its title
    needNote: string;      // what a lead needs, in a word
    chatSample: string;    // a client's line in a pasted chat
  };
  spk?: string;            // a work agreement of its own, when the event one (lib/agreements.ts) doesn't fit
}

// A work agreement without a shoot date and venue at its heart.
const SPK_PROJECT = `1. Ruang lingkup
{bisnis} mengerjakan {project} untuk {klien}, sesuai item dan deliverables di penawaran {nomor}.

2. Waktu pengerjaan
Dimulai setelah pembayaran pertama diterima. Jadwal dan tenggat mengikuti kesepakatan di penawaran.

3. Biaya dan pembayaran
Total biaya {total}. {pembayaran}

4. Revisi
{revisi}

5. Pembatalan
{pembatalan}

6. Hak pakai hasil
Hasil boleh dipakai {klien} untuk keperluan yang disebut di penawaran setelah lunas. {bisnis} boleh menampilkan hasil di portofolio, kecuali disepakati lain secara tertulis.

7. Lain-lain
Hal yang belum diatur di sini dibicarakan bersama dengan itikad baik.`;

const SPK_CLASS = `1. Ruang lingkup
{bisnis} memberikan {project} untuk {klien}, sesuai jumlah sesi dan materi di penawaran {nomor}.

2. Jadwal
Sesi mulai {tanggal_acara}{lokasi}. Jadwal sesi berikutnya disepakati bersama.

3. Biaya dan pembayaran
Total biaya {total}. {pembayaran}

4. Sesi yang terlewat
{revisi}

5. Pembatalan dan jadwal ulang
{pembatalan}

6. Materi
Materi kelas untuk dipakai {klien} sendiri dan tidak untuk dijual ulang, kecuali disepakati lain secara tertulis.

7. Lain-lain
Hal yang belum diatur di sini dibicarakan bersama dengan itikad baik.`;

const followUp = (body: string): StarterPitch => ({ stage: "followup", title: "Follow-up", body });
const intro = (body: string): StarterPitch => ({ stage: "intro", title: "Cold DM — Tawarin Jasa", body });

export const KINDS: Record<KindId, BusinessKind> = {
  "foto-video": {
    id: "foto-video",
    label: "Foto & video",
    note: "Fotografer, videografer, studio",
    categories: ["Foto", "Video", "Foto & video", "Lainnya"],
    services: [
      { name: "Sesi foto 2 jam", category: "Foto", unit: "per sesi", description: "Sesi foto 2 jam\n30 foto edit\nFile resolusi tinggi" },
      { name: "Liputan acara foto + video", category: "Foto & video", unit: "per project", description: "Foto dan video selama acara\n1 video highlight\nSemua foto edit" },
      { name: "Foto produk", category: "Foto", unit: "per foto", description: "Foto produk latar polos\nEdit warna dan bersih-bersih\nFile siap upload" },
    ],
    pitches: [
      intro("Halo {nama}! Aku fotografer & videografer 📸 Foto dan video yang rapi bikin orang lebih yakin sama bisnis atau acara kamu. Boleh aku kirim portfolio + daftar paketnya?"),
      followUp("Hai {nama}, mau follow up pesanku kemarin soal foto dan video. Kalau lagi ada rencana, aku bisa bantu cek jadwalnya 😊"),
    ],
    next: {
      santai: [
        { key: "n1", text: "Makasih udah bales, {nama}! Biar pas, fotonya buat apa: acara, produk, atau sosmed? Kira-kira kapan butuhnya?", hint: "Tanya kebutuhan dulu, jangan langsung harga." },
        { key: "n2", text: "Aku kirim contoh hasil + daftar paketnya ya, {nama}. Tinggal pilih yang paling cocok, nanti aku sesuaikan.", hint: "Kasih bukti + pilihan, biar gampang bilang iya." },
        { key: "n3", text: "Minggu ini aku masih ada slot. Mau aku bookin jadwalnya? Tinggal kabarin hari yang enak.", hint: "Ajak ke langkah konkret: jadwal." },
      ],
      formal: [
        { key: "n1", text: "Terima kasih atas balasannya, {nama}. Boleh saya tahu fotonya untuk keperluan apa, dan kapan dibutuhkan?", hint: "Pahami kebutuhan sebelum menawarkan paket." },
        { key: "n2", text: "Saya kirimkan contoh hasil dan daftar paket kami. Silakan dipilih, nanti saya sesuaikan dengan kebutuhan Anda.", hint: "Bukti karya + pilihan paket." },
        { key: "n3", text: "Minggu ini kami masih memiliki jadwal kosong. Apakah berkenan saya jadwalkan sesinya?", hint: "Tutup dengan ajakan jadwal." },
      ],
    },
    ghosted: {
      santai: [
        { key: "g1", text: "Halo {nama}! Biar kebayang, ini contoh hasil yang aku kerjain 👇 Kalau cocok, aku bisa bikinin yang serupa.", hint: "Lampirkan 1 foto terbaik. Ganti sudut, jangan tanya ulang." },
        { key: "g2", text: "{nama}, boleh tanya satu hal aja? Sekarang foto dan videonya dikerjain sendiri atau udah ada yang bantu?", hint: "Pertanyaan yang gampang dijawab, tanpa jualan." },
        { key: "g3", text: "Terakhir dari aku ya, {nama}. Kalau suatu saat butuh foto atau video, tinggal chat aja. Sukses terus!", hint: "Pesan penutup sering justru dibales. Setelah ini berhenti." },
      ],
      formal: [
        { key: "g1", text: "Halo {nama}, sebagai gambaran, berikut contoh hasil yang kami kerjakan. Jika berkenan, kami dapat membuat yang serupa.", hint: "Lampirkan satu foto terbaik." },
        { key: "g2", text: "Halo {nama}, boleh saya bertanya satu hal? Saat ini foto dan video dikerjakan sendiri atau sudah ada yang membantu?", hint: "Pertanyaan ringan yang mudah dijawab." },
        { key: "g3", text: "Ini pesan terakhir dari saya, {nama}. Jika suatu saat membutuhkan foto atau video, silakan hubungi saya kapan saja. Terima kasih.", hint: "Penutup sopan. Setelah ini berhenti." },
      ],
    },
    ph: {
      tagline: "mis. Fotografi & video acara",
      packageItems: "10 foto edit\n1x revisi\nFile resolusi tinggi",
      packageExcludes: "Props & styling\nTransport luar kota",
      costLine: "mis. Asisten fotografer",
      rejectNote: "mis. udah punya fotografer",
      packageName: "mis. Sesi foto — 2 jam",
      itemDetail: "Rincian, mis. 2 jam, 30 foto edit, 1 lokasi",
      deliverables: "Foto hasil edit\n1 video highlight\nFile resolusi tinggi",
      docExcludes: "Biaya transport luar kota\nCetak foto\nRevisi di luar jatah",
      campaign: "mis. Promo sesi foto akhir tahun",
      dmSubject: "mis. Halo kak, mau nawarin sesi foto",
      scriptTitle: "mis. Intro — foto acara",
      needNote: "mis. butuh foto acara, minggu depan",
      chatSample: "Dita: Halo kak, buat foto acara 3 jam berapa ya?",
    },
  },
  desain: {
    id: "desain",
    label: "Desain",
    note: "Desain grafis, branding, konten",
    categories: ["Branding", "Sosmed", "Cetak", "Lainnya"],
    services: [
      { name: "Logo + panduan brand", category: "Branding", unit: "per project", description: "3 konsep logo\n2x revisi\nPanduan warna dan huruf" },
      { name: "Konten sosmed 12 post", category: "Sosmed", unit: "per bulan", description: "12 desain post\nCaption singkat\nFile siap upload" },
      { name: "Desain kemasan", category: "Cetak", unit: "per project", description: "1 desain kemasan\n2x revisi\nFile siap cetak" },
    ],
    pitches: [
      intro("Halo {nama}! Aku desainer grafis 🎨 Tampilan yang rapi dan konsisten bikin bisnis kamu lebih gampang diingat. Boleh aku kirim portfolio + daftar paketnya?"),
      followUp("Hai {nama}, mau follow up pesanku kemarin soal desain. Kalau lagi ada yang mau dirapiin, aku bisa bantu mulai dari yang kecil dulu 😊"),
    ],
    next: {
      santai: [
        { key: "n1", text: "Makasih udah bales, {nama}! Biar pas, lagi butuh desain buat apa: logo, konten sosmed, atau cetakan? Tenggatnya kapan?", hint: "Tanya kebutuhan dulu, jangan langsung harga." },
        { key: "n2", text: "Aku kirim contoh hasil + daftar paketnya ya, {nama}. Tinggal pilih yang paling cocok, nanti aku sesuaikan.", hint: "Kasih bukti + pilihan, biar gampang bilang iya." },
        { key: "n3", text: "Kalau mau, kita ngobrol 15 menit dulu soal maunya kayak apa. Kapan yang enak?", hint: "Ajak ke langkah konkret: ngobrol singkat." },
      ],
      formal: [
        { key: "n1", text: "Terima kasih atas balasannya, {nama}. Boleh saya tahu desainnya untuk keperluan apa, dan kapan tenggatnya?", hint: "Pahami kebutuhan sebelum menawarkan paket." },
        { key: "n2", text: "Saya kirimkan contoh hasil dan daftar paket kami. Silakan dipilih, nanti saya sesuaikan dengan kebutuhan Anda.", hint: "Bukti karya + pilihan paket." },
        { key: "n3", text: "Apakah berkenan kita jadwalkan diskusi singkat untuk membahas konsepnya?", hint: "Tutup dengan ajakan diskusi." },
      ],
    },
    ghosted: {
      santai: [
        { key: "g1", text: "Halo {nama}! Biar kebayang, ini contoh desain yang aku kerjain 👇 Kalau cocok, aku bisa bikinin yang serupa.", hint: "Lampirkan 1 karya terbaik. Ganti sudut, jangan tanya ulang." },
        { key: "g2", text: "{nama}, boleh tanya satu hal aja? Sekarang desainnya dikerjain sendiri atau udah ada yang bantu?", hint: "Pertanyaan yang gampang dijawab, tanpa jualan." },
        { key: "g3", text: "Terakhir dari aku ya, {nama}. Kalau suatu saat butuh desain, tinggal chat aja. Sukses terus!", hint: "Pesan penutup sering justru dibales. Setelah ini berhenti." },
      ],
      formal: [
        { key: "g1", text: "Halo {nama}, sebagai gambaran, berikut contoh desain yang kami kerjakan. Jika berkenan, kami dapat membuat yang serupa.", hint: "Lampirkan satu karya terbaik." },
        { key: "g2", text: "Halo {nama}, boleh saya bertanya satu hal? Saat ini desain dikerjakan sendiri atau sudah ada yang membantu?", hint: "Pertanyaan ringan yang mudah dijawab." },
        { key: "g3", text: "Ini pesan terakhir dari saya, {nama}. Jika suatu saat membutuhkan desain, silakan hubungi saya kapan saja. Terima kasih.", hint: "Penutup sopan. Setelah ini berhenti." },
      ],
    },
    ph: {
      tagline: "mis. Desain logo & konten sosmed",
      packageItems: "3 konsep\n2x revisi\nFile siap pakai",
      packageExcludes: "Foto produk\nBiaya cetak",
      costLine: "mis. Ilustrator lepas",
      rejectNote: "mis. udah punya desainer",
      packageName: "mis. Logo — 3 konsep",
      itemDetail: "Rincian, mis. 3 konsep, 2x revisi, file siap pakai",
      deliverables: "File logo (PNG, SVG)\nPanduan warna dan huruf\nTemplate post sosmed",
      docExcludes: "Biaya cetak\nFoto produk\nRevisi di luar jatah",
      campaign: "mis. Promo desain logo bulan ini",
      dmSubject: "mis. Halo kak, mau nawarin desain logo",
      scriptTitle: "mis. Intro — desain logo",
      needNote: "mis. butuh logo baru, bulan depan",
      chatSample: "Dita: Halo kak, bikin logo sama kemasan berapa ya?",
    },
    spk: SPK_PROJECT,
  },
  event: {
    id: "event",
    label: "Event",
    note: "EO, WO, dekor, MC, vendor acara",
    categories: ["Acara pribadi", "Acara kantor", "Dekor & vendor", "Lainnya"],
    services: [
      { name: "Koordinasi hari-H", category: "Acara pribadi", unit: "per project", description: "Rundown acara\nKoordinasi vendor di hari-H\n2 kru" },
      { name: "Gathering kantor", category: "Acara kantor", unit: "per project", description: "Konsep dan rundown\nMC dan games\nKoordinasi tempat" },
      { name: "Dekor lamaran", category: "Dekor & vendor", unit: "per project", description: "Backdrop dan bunga\nPasang dan bongkar\nTema warna pilihan" },
    ],
    pitches: [
      intro("Halo {nama}! Aku bantu ngurus acara dari persiapan sampai hari-H 🎉 Biar kamu bisa nikmatin acaranya tanpa repot. Boleh aku kirim contoh acara + daftar paketnya?"),
      followUp("Hai {nama}, mau follow up pesanku kemarin soal acaranya. Kalau tanggalnya udah ada, aku bisa cek slot kami dulu 😊"),
    ],
    next: {
      santai: [
        { key: "n1", text: "Makasih udah bales, {nama}! Biar pas, acaranya apa, kapan, dan kira-kira berapa tamu?", hint: "Tanya kebutuhan dulu, jangan langsung harga." },
        { key: "n2", text: "Aku kirim contoh acara yang pernah kami pegang + daftar paketnya ya, {nama}. Tinggal pilih, nanti aku sesuaikan.", hint: "Kasih bukti + pilihan, biar gampang bilang iya." },
        { key: "n3", text: "Tanggal itu masih bisa kami pegang. Mau aku tahan dulu slotnya? Tinggal kabarin.", hint: "Ajak ke langkah konkret: tahan tanggal." },
      ],
      formal: [
        { key: "n1", text: "Terima kasih atas balasannya, {nama}. Boleh saya tahu jenis acaranya, tanggal, dan perkiraan jumlah tamu?", hint: "Pahami kebutuhan sebelum menawarkan paket." },
        { key: "n2", text: "Saya kirimkan contoh acara dan daftar paket kami. Silakan dipilih, nanti saya sesuaikan dengan kebutuhan Anda.", hint: "Bukti karya + pilihan paket." },
        { key: "n3", text: "Tanggal tersebut masih tersedia. Apakah berkenan saya tahan jadwalnya untuk Anda?", hint: "Tutup dengan ajakan menahan tanggal." },
      ],
    },
    ghosted: {
      santai: [
        { key: "g1", text: "Halo {nama}! Biar kebayang, ini contoh acara yang kami pegang 👇 Kalau cocok, kami bisa bikinin yang serupa.", hint: "Lampirkan 1 foto acara terbaik. Ganti sudut, jangan tanya ulang." },
        { key: "g2", text: "{nama}, boleh tanya satu hal aja? Acaranya udah ada yang bantu ngurus, atau masih dipegang sendiri?", hint: "Pertanyaan yang gampang dijawab, tanpa jualan." },
        { key: "g3", text: "Terakhir dari aku ya, {nama}. Kalau suatu saat butuh bantuan acara, tinggal chat aja. Semoga lancar!", hint: "Pesan penutup sering justru dibales. Setelah ini berhenti." },
      ],
      formal: [
        { key: "g1", text: "Halo {nama}, sebagai gambaran, berikut contoh acara yang kami tangani. Jika berkenan, kami dapat membuat yang serupa.", hint: "Lampirkan satu foto acara terbaik." },
        { key: "g2", text: "Halo {nama}, boleh saya bertanya satu hal? Saat ini acaranya sudah ada yang membantu, atau masih diurus sendiri?", hint: "Pertanyaan ringan yang mudah dijawab." },
        { key: "g3", text: "Ini pesan terakhir dari saya, {nama}. Jika suatu saat membutuhkan bantuan acara, silakan hubungi saya kapan saja. Terima kasih.", hint: "Penutup sopan. Setelah ini berhenti." },
      ],
    },
    ph: {
      tagline: "mis. Wedding & event organizer",
      packageItems: "Rundown acara\nKoordinasi vendor\n2 kru di hari-H",
      packageExcludes: "Sewa tempat\nKatering",
      costLine: "mis. Sewa sound system",
      rejectNote: "mis. udah pakai EO lain",
      packageName: "mis. Koordinasi hari-H",
      itemDetail: "Rincian, mis. 2 kru, rundown, koordinasi vendor",
      deliverables: "Rundown acara\nKoordinasi vendor di hari-H\nLaporan singkat setelah acara",
      docExcludes: "Sewa tempat\nKatering\nTambahan jam di luar jadwal",
      campaign: "mis. Promo paket lamaran",
      dmSubject: "mis. Halo kak, mau nawarin bantuan acara",
      scriptTitle: "mis. Intro — acara lamaran",
      needNote: "mis. acara lamaran 80 tamu, bulan depan",
      chatSample: "Dita: Halo kak, buat acara lamaran 80 tamu berapa ya?",
    },
  },
  kursus: {
    id: "kursus",
    label: "Kursus",
    note: "Kelas, les, pelatihan, workshop",
    categories: ["Kelas privat", "Kelas grup", "Online", "Lainnya"],
    services: [
      { name: "Kelas privat 4 sesi", category: "Kelas privat", unit: "per paket", description: "4 sesi @ 90 menit\nMateri dan latihan\nJadwal fleksibel" },
      { name: "Kelas grup akhir pekan", category: "Kelas grup", unit: "per orang", description: "2 hari, Sabtu dan Minggu\nMateri cetak\nSertifikat ikut kelas" },
      { name: "Kelas online rekaman", category: "Online", unit: "per orang", description: "Akses video kelas\nGrup tanya jawab\nFile latihan" },
    ],
    pitches: [
      intro("Halo {nama}! Aku buka kelas yang bisa langsung dipraktikin 📚 Cocok buat yang mau naik level tanpa ribet. Boleh aku kirim silabus + jadwal kelasnya?"),
      followUp("Hai {nama}, mau follow up pesanku kemarin soal kelasnya. Kalau mau, aku kabarin jadwal kelas terdekat 😊"),
    ],
    next: {
      santai: [
        { key: "n1", text: "Makasih udah bales, {nama}! Biar pas, lagi mau belajar apa dan udah sampai mana? Enaknya kelas privat atau grup?", hint: "Tanya kebutuhan dulu, jangan langsung harga." },
        { key: "n2", text: "Aku kirim silabus + pilihan kelasnya ya, {nama}. Tinggal pilih yang paling pas, nanti aku sesuaikan.", hint: "Kasih gambaran + pilihan, biar gampang bilang iya." },
        { key: "n3", text: "Kelas terdekat masih ada tempat. Mau aku daftarin dulu? Tinggal kabarin.", hint: "Ajak ke langkah konkret: daftar." },
      ],
      formal: [
        { key: "n1", text: "Terima kasih atas balasannya, {nama}. Boleh saya tahu materi yang ingin dipelajari, dan lebih nyaman kelas privat atau grup?", hint: "Pahami kebutuhan sebelum menawarkan kelas." },
        { key: "n2", text: "Saya kirimkan silabus dan pilihan kelas kami. Silakan dipilih, nanti saya sesuaikan dengan kebutuhan Anda.", hint: "Gambaran materi + pilihan kelas." },
        { key: "n3", text: "Kelas terdekat masih memiliki tempat. Apakah berkenan saya daftarkan?", hint: "Tutup dengan ajakan mendaftar." },
      ],
    },
    ghosted: {
      santai: [
        { key: "g1", text: "Halo {nama}! Biar kebayang, ini cuplikan materi dan hasil murid sebelumnya 👇 Kalau cocok, tinggal gabung.", hint: "Lampirkan 1 cuplikan terbaik. Ganti sudut, jangan tanya ulang." },
        { key: "g2", text: "{nama}, boleh tanya satu hal aja? Sekarang lagi belajar sendiri atau udah ikut kelas lain?", hint: "Pertanyaan yang gampang dijawab, tanpa jualan." },
        { key: "g3", text: "Terakhir dari aku ya, {nama}. Kalau suatu saat mau ikut kelas, tinggal chat aja. Semangat belajarnya!", hint: "Pesan penutup sering justru dibales. Setelah ini berhenti." },
      ],
      formal: [
        { key: "g1", text: "Halo {nama}, sebagai gambaran, berikut cuplikan materi dan hasil peserta sebelumnya. Jika berkenan, Anda dapat bergabung.", hint: "Lampirkan satu cuplikan terbaik." },
        { key: "g2", text: "Halo {nama}, boleh saya bertanya satu hal? Saat ini belajar secara mandiri atau sudah mengikuti kelas lain?", hint: "Pertanyaan ringan yang mudah dijawab." },
        { key: "g3", text: "Ini pesan terakhir dari saya, {nama}. Jika suatu saat ingin mengikuti kelas, silakan hubungi saya kapan saja. Terima kasih.", hint: "Penutup sopan. Setelah ini berhenti." },
      ],
    },
    ph: {
      tagline: "mis. Kelas Excel & data",
      packageItems: "4 sesi @ 90 menit\nMateri dan latihan\nSertifikat",
      packageExcludes: "Laptop peserta\nSewa ruangan",
      costLine: "mis. Sewa ruang kelas",
      rejectNote: "mis. udah ikut kelas lain",
      packageName: "mis. Kelas privat — 4 sesi",
      itemDetail: "Rincian, mis. 4 sesi, 90 menit, materi latihan",
      deliverables: "4 sesi kelas\nMateri dan file latihan\nSertifikat",
      docExcludes: "Laptop peserta\nSewa ruangan\nSesi tambahan",
      campaign: "mis. Promo kelas awal tahun",
      dmSubject: "mis. Halo kak, mau nawarin kelas",
      scriptTitle: "mis. Intro — kelas privat",
      needNote: "mis. mau kelas privat, mulai minggu depan",
      chatSample: "Dita: Halo kak, kelas privat 4 sesi berapa ya?",
    },
    spk: SPK_CLASS,
  },
  "jasa-lain": {
    id: "jasa-lain",
    label: "Jasa lain",
    note: "Semua jasa yang lain",
    categories: ["Jasa", "Paket bulanan", "Lainnya"],
    services: [
      { name: "Konsultasi awal", category: "Jasa", unit: "per sesi", description: "Ngobrol kebutuhan 60 menit\nRingkasan saran tertulis" },
      { name: "Pengerjaan per project", category: "Jasa", unit: "per project", description: "Sesuai kebutuhan yang disepakati\n1x revisi" },
      { name: "Pendampingan bulanan", category: "Paket bulanan", unit: "per bulan", description: "Dukungan rutin tiap minggu\nLaporan singkat tiap bulan" },
    ],
    pitches: [
      intro("Halo {nama}! Aku buka jasa yang bisa bantu kebutuhan kamu. Boleh aku kirim contoh hasil kerja + daftar paketnya?"),
      followUp("Hai {nama}, mau follow up pesanku kemarin. Kalau ada yang bisa aku bantu, tinggal kabarin ya 😊"),
    ],
    next: {
      santai: [
        { key: "n1", text: "Makasih udah bales, {nama}! Biar pas, lagi butuh bantuan apa, dan kapan butuhnya?", hint: "Tanya kebutuhan dulu, jangan langsung harga." },
        { key: "n2", text: "Aku kirim contoh hasil kerja + daftar paketnya ya, {nama}. Tinggal pilih yang paling cocok, nanti aku sesuaikan.", hint: "Kasih bukti + pilihan, biar gampang bilang iya." },
        { key: "n3", text: "Minggu ini aku masih bisa mulai. Mau aku jadwalin? Tinggal kabarin hari yang enak.", hint: "Ajak ke langkah konkret: jadwal." },
      ],
      formal: [
        { key: "n1", text: "Terima kasih atas balasannya, {nama}. Boleh saya tahu kebutuhannya, dan kapan dibutuhkan?", hint: "Pahami kebutuhan sebelum menawarkan paket." },
        { key: "n2", text: "Saya kirimkan contoh hasil kerja dan daftar paket kami. Silakan dipilih, nanti saya sesuaikan dengan kebutuhan Anda.", hint: "Bukti kerja + pilihan paket." },
        { key: "n3", text: "Minggu ini kami masih memiliki jadwal kosong. Apakah berkenan saya jadwalkan?", hint: "Tutup dengan ajakan jadwal." },
      ],
    },
    ghosted: {
      santai: [
        { key: "g1", text: "Halo {nama}! Biar kebayang, ini contoh hasil kerja aku 👇 Kalau cocok, aku bisa bantu yang serupa.", hint: "Lampirkan 1 contoh terbaik. Ganti sudut, jangan tanya ulang." },
        { key: "g2", text: "{nama}, boleh tanya satu hal aja? Sekarang dikerjain sendiri atau udah ada yang bantu?", hint: "Pertanyaan yang gampang dijawab, tanpa jualan." },
        { key: "g3", text: "Terakhir dari aku ya, {nama}. Kalau suatu saat butuh bantuan, tinggal chat aja. Sukses terus!", hint: "Pesan penutup sering justru dibales. Setelah ini berhenti." },
      ],
      formal: [
        { key: "g1", text: "Halo {nama}, sebagai gambaran, berikut contoh hasil kerja kami. Jika berkenan, kami dapat membantu hal serupa.", hint: "Lampirkan satu contoh terbaik." },
        { key: "g2", text: "Halo {nama}, boleh saya bertanya satu hal? Saat ini dikerjakan sendiri atau sudah ada yang membantu?", hint: "Pertanyaan ringan yang mudah dijawab." },
        { key: "g3", text: "Ini pesan terakhir dari saya, {nama}. Jika suatu saat membutuhkan bantuan, silakan hubungi saya kapan saja. Terima kasih.", hint: "Penutup sopan. Setelah ini berhenti." },
      ],
    },
    ph: {
      tagline: "mis. Jasa yang kamu tawarkan",
      packageItems: "Yang klien dapet\n1x revisi",
      packageExcludes: "Yang gak termasuk",
      costLine: "mis. Tenaga bantu",
      rejectNote: "mis. udah ada yang bantu",
      packageName: "mis. Paket dasar",
      itemDetail: "Rincian, mis. yang dikerjain dan berapa lama",
      deliverables: "Yang klien dapet\nKapan dikirim",
      docExcludes: "Yang gak termasuk\nRevisi di luar jatah",
      campaign: "mis. Promo bulan ini",
      dmSubject: "mis. Halo kak, mau nawarin jasa",
      scriptTitle: "mis. Intro — tawarin jasa",
      needNote: "mis. butuh bantuan, minggu depan",
      chatSample: "Dita: Halo kak, jasanya berapa ya?",
    },
    spk: SPK_PROJECT,
  },
};

// A workspace that was in use before kinds existed has photography examples
// in it (every starter was a photographer's), so it reads as Foto & video.
// Nothing is written for that: the kind is only stored when someone saves
// Profil bisnis.
export function isLegacy(b: Partial<Business> | undefined, hasCatalog = false): boolean {
  return hasCatalog || !!(b?.name || b?.logo || b?.tagline || b?.bank || b?.accounts?.length);
}

// The kind stored, or the one to read it as: Foto & video for a workspace
// from before, else the neutral Jasa lain (nothing picked yet).
export function kindIdOf(b: Partial<Business> | undefined, hasCatalog = false): KindId {
  if (isKind(b?.kind)) return b!.kind as KindId;
  return isLegacy(b, hasCatalog) ? "foto-video" : "jasa-lain";
}
export const kindOf = (b: Partial<Business> | undefined, hasCatalog = false): BusinessKind => KINDS[kindIdOf(b, hasCatalog)];

// Package categories to choose from: the kind's, then any the workspace already uses.
export function categoriesFor(kind: BusinessKind, used: string[] = []): string[] {
  const out = [...kind.categories];
  for (const c of used) if (c && !out.includes(c)) out.push(c);
  return out;
}

export const starterServiceId = (kind: KindId, i: number) => `starter_${kind}_${i + 1}`;
export const starterPitchId = (kind: KindId, stage: string) => `starter_${kind}_${stage}`;

// Copies a kind's starter pack into the workspace: packages (no price yet) and
// the first DMs, each only if it isn't there already, and its work agreement
// only when the workspace has none of its own. Returns how many were added.
// Catalog rules: the user's own space, or a guild's Leader/Officer.
export async function addStarter(space: Space, kind: KindId, docs: DocDefaults | undefined): Promise<{ added: number; spk?: string }> {
  const k = KINDS[kind];
  const refs = [
    ...k.services.map((s, i) => ({ ref: spaceDoc(space, "services", starterServiceId(kind, i)), data: { ...s, price: 0, version: 1, updatedAt: Date.now(), updatedFrom: "salespal", starter: kind } as Record<string, unknown> })),
    ...k.pitches.map(p => ({ ref: spaceDoc(space, "pitchTemplates", starterPitchId(kind, p.stage)), data: { ...p, starter: kind } as Record<string, unknown> })),
  ];
  const there = await Promise.all(refs.map(r => getDoc(r.ref).then(s => s.exists(), () => true)));
  const batch = writeBatch(db);
  let added = 0;
  refs.forEach((r, i) => { if (!there[i]) { batch.set(r.ref, r.data); added++; } });
  // Quick Pitch puts the neutral first DMs in a new account before any kind is
  // picked. The ones still word for word as they came give way to the new
  // kind's; an edited one is the user's and stays.
  if (kind !== "jasa-lain") {
    for (const p of KINDS["jasa-lain"].pitches) {
      const ref = spaceDoc(space, "pitchTemplates", starterPitchId("jasa-lain", p.stage));
      const cur = await getDoc(ref).catch(() => null);
      const d = cur?.exists() ? cur.data() : null;
      if (d && d.body === p.body && d.title === p.title && k.pitches.some(x => x.stage === p.stage)) { batch.delete(ref); added++; }
    }
  }
  if (added) await batch.commit();
  return { added, spk: !docs?.spkTemplate && k.spk ? k.spk : undefined };
}


// The current workspace's kind, for a screen that only needs its examples.
export function useKind(hasCatalog = false): BusinessKind {
  return kindOf(useBusiness(useSpace()), hasCatalog);
}
