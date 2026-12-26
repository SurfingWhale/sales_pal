# SalesPal

Aplikasi jualan (PWA) buat studio foto kecil dan tim sales kecil di Indonesia: cari calon customer, ngobrol lewat WhatsApp, kirim penawaran dan invoice, sampai uang masuk dan report bulanan.

- **Live:** https://salespal-alpha.vercel.app (akses lewat undangan, PRD-015)
- **Stack:** Next.js 14 (app router) + React 18, Firebase Auth + Firestore (dibaca langsung dari browser, dijaga `firestore.rules`), Vercel. Satu server kecil Python (FastAPI, `api/`) buat Analisis Chat.
- **Prioritas & keputusan:** [docs/prd/ROADMAP.md](docs/prd/ROADMAP.md). Indeks semua PRD: [docs/prd/README.md](docs/prd/README.md).
- **Istilah:** [GLOSSARY.md](GLOSSARY.md). **Peta kode:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

Merge ke `main` langsung deploy ke production (Vercel) dan deploy `firestore.rules` (GitHub Actions).

## Yang udah jalan di production (per 26 Des 2026)

Layar app dibagi lima tempat: **Beranda · Hunting · Jualan · Tim & Report · Belajar**.

| Area | Yang bisa dipake | Di mana di kode | PRD |
|---|---|---|---|
| Tambah lead | Satu pintu, empat cara: Tempel (link/teks → kolom keisi), Manual, Excel/CSV, **Cari di Maps** (Google Places resmi). Cek dobel di semua jalur. Import kontak HP (.vcf) dan chat WhatsApp. | `components/AddLead.tsx`, `LeadFinder.tsx`, `ExcelImport.tsx`, `PasteFill.tsx`, `lib/leadDupes.ts` | 012, 018, 022 |
| Cari di Maps | Titik lemah dari ulasan, jumlah foto di Maps, **skor butuh 0–100** (foto kurang dihitung lebih berat kalau jasa lo visual), yang paling butuh di atas. **Kirim WA** dengan pesan pembuka; balik dari WA ditanya "udah kekirim?", kalau iya lead kesimpen, chat dicatat, follow-up 3 hari lagi. Butuh `GOOGLE_PLACES_API_KEY`, jatah 900 panggilan/bulan. | `LeadFinder.tsx`, `app/api/places`, `lib/places.ts` | 012 |
| Leads | Satu funnel: posisi dibaca dari kejadian nyata (Belum dikontak → Dikontak → Dibales → Penawaran → Deal / Gugur). Lembar lead penuh dengan Riwayat, script yang cocok sama jenis bisnis, Gugur wajib alasan (Rejection Log). | `SalesTracker.tsx`, `LeadDetail.tsx`, `lib/leadStand.ts`, `lib/scriptPick.ts` | 021 |
| Perlu Ditindak | Follow-up yang jatuh tempo, uang paling gede di atas, WA dari kartu dicatat setelah lo konfirmasi. Notifikasi pagi (Web Push). | `Beranda.tsx`, `FollowUpRun.tsx`, `lib/stalled.ts` | 007, 022 |
| Hunting | Prospek dari DM (Threads/IG): sesi hunting dengan target **12 chat per hari** (bisa diubah), kontak prospek, Percakapan, script per tahap (Intro, Follow-up, Gali kebutuhan, Penawaran, Closing, ETB), DNC, kampanye, performa hunter, kiriman tertunda ditanya ulang. | `Hunting.tsx`, `HuntBar.tsx`, `ProspectThread.tsx`, `lib/prospects.ts`, `lib/templates.ts` | 002, 009, 019, 022 |
| Script | Script per tahap, brand, workflow dan jenis bisnis; balasan cepat buat keberatan per tipe customer (4 hewan); Quick Pitch; kata kosong ga nongol di pesan; performa per script (terkirim, dibales). | `TemplateBoard.tsx`, `ScriptManager.tsx`, `lib/replies.ts`, `lib/salespal-data.ts`, `lib/scriptFit.ts`, `lib/hunting.ts` | 024 langkah 1–2, 025 fase A |
| Belajar | Script Library, **Analisis Chat** (tempel chat → tahap, keberatan, skor script, balasan yang disesuaiin; berbasis aturan, tanpa AI), **Simulator** latihan keberatan. | `ScriptLibrary.tsx`, `ChatAnalysis.tsx`, `SalesSimulator.tsx`, `api/_intel/` | 023 |
| Paket & penawaran | Pricelist pusat: komponen + biaya modal + margin, penyusutan alat, template penawaran, editor halaman penuh, harga situs dengan sync (`/api/pricelist`). Penawaran Terkirim dikunci, ubahnya lewat Revisi. | `Services.tsx`, `ComponentCatalog.tsx`, `Quotes.tsx`, `DocEditor.tsx`, `SitePricing.tsx` | 017 fase 1–4 |
| SPK & invoice | Kirim penawaran dengan SPK/NDA, snapshot kop & syarat, invoice DP (bawaan 50%), pembayaran sebagian, PDF. **Profil bisnis** di Profil & Pengaturan: beberapa rekening, jatuh tempo, catatan bawaan. Kop & rekening bisa diedit per invoice. | `Invoices.tsx`, `SendQuoteSheet.tsx`, `BusinessEditor.tsx`, `lib/billing.ts`, `lib/agreements.ts` | 011 tahap 1–2 |
| Ukur | **Insights** (funnel, sumber lead, performa pitch), **Dari mana uangnya?** (per sumber atau per **jenis bisnis**), Log aktivitas + heat map, Rekap jujur (satu angka terkirim). | `Insights.tsx`, `LeadSources.tsx`, `ActivityLog.tsx`, `lib/report.ts` | 005, 022 |
| Tim | **Guild**: peran Leader/Officer/Member/Viewer, ruang kerja Pribadi vs Guild, undangan, Dashboard tim, report tim PDF, target bulanan, bawa data Pribadi ke guild. | `GuildHub.tsx`, `TeamDashboard.tsx`, `lib/guild.ts`, `lib/space.ts` | 007, 014 A |
| Report Klien | Chat dengan sumber sampai lunas, konten, report bulanan PDF buat klien. | `ClientHub.tsx`, `lib/funnel.ts` | 005 fase 0 |
| Peta | Peta 3D (MapLibre + OpenFreeMap) dengan pin lead, lokasi dari alamat/GPS, "Lokasi saya". | `GeoMap.tsx`, `LeadMap.tsx` | 013 |
| Akses AI (MCP) | Claude atau AI lain bisa baca dan ngatur ruang kerja **Pribadi** lewat connector `https://salespal-alpha.vercel.app/api/mcp`. Izin dan Urungkan di `/izin-ai`. Rekening & logo ga bisa diubah AI. Guild belum ikut. | `lib/mcp/`, `app/api/mcp`, `app/izin-ai` | [docs/AKSES-AI.md](docs/AKSES-AI.md) |
| Akses & keamanan | Undangan + minta akses, izin alat berbayar per peran, batas bulanan Google/AI, login di semua API, brankas token. | `lib/access.ts`, `lib/serverAuth.ts`, `AccessAdmin.tsx` | 006, 015 |

## Yang belum ada (rencana atau ditahan)

| Apa | Status | Rujukan |
|---|---|---|
| Otak Pesan fase B–F (baca histori, kenali keberatan, satu pesan yang paling pas + alasannya) | Rencana, P0 | PRD-025, ROADMAP §2 |
| Script satu sistem langkah 3+ (brand sebagai entitas, satu editor, keberatan jadi koleksi) | Rencana, P0 | PRD-024 §10 |
| Funnel fase 2 (Terkualifikasi, Negosiasi, Lunas sebagai posisi) | Rencana | PRD-021, ROADMAP §8 |
| Paket & harga asli BeUntamed (override per brand) | Nunggu keputusan owner | PRD-017, ROADMAP §3 |
| Biaya alat dengan angka asli | Rumus ada, angka asli belum | PRD-022 fase 3, ROADMAP §3 |
| Status verifikasi lead, verifikasi email | Rencana | PRD-012 §7 |
| Radar Threads | Kode jadi, nunggu Meta App | PRD-003 |
| Outreach otomatis (kirim massal) | Ditahan: butuh budget + daftar opt-in | PRD-016 |
| Import Meta Ads | Ditunda, belum ada iklan | PRD-014 B |
| `salespal-mcp` lama (server terpisah + Discord + approval) | Ditahan | ROADMAP §5 |
| Akses AI ke ruang kerja guild | Belum | docs/AKSES-AI.md |

## Jalanin di lokal

```bash
npm ci
npm run dev            # http://localhost:3000
```

Env (isi di `.env.local`, jangan di-commit): konfigurasi Firebase web `NEXT_PUBLIC_FIREBASE_*`; `FIREBASE_SERVICE_ACCOUNT` (server: guild, kuota, Akses AI); `GOOGLE_PLACES_API_KEY` (Cari di Maps); `OWNER_EMAILS`; VAPID buat Web Push. Pakai emulator: `NEXT_PUBLIC_FIREBASE_EMULATORS=1`. Analisis Chat butuh server Python: `pip install -r requirements.txt`, lalu `uvicorn api.index:app --port 8000` (`next.config.mjs` nerusin ke situ).

## Tes

| Tes | Perintah | Isi |
|---|---|---|
| Flow (klik beneran lewat emulator Firebase) | `npm run test:flows`, `DESKTOP=1 npm run test:flows` | 37 flow, audit HIG + axe di tiap langkah, laporan di `tests/flows/out/report.md`. Butuh Java buat emulator. |
| WebKit iPhone 12 + Safari | CI `native` (`DEVICE=iphone12` atau `safari`) | Wajib hijau sebelum merge |
| Rules | `tests/firestore.rules.test.mjs` (CI sebelum deploy rules) | Akses per koleksi dan per peran guild |
| Akses AI | `node --test tests/mcp` | Alat MCP di atas Firestore palsu |
| Analisis Chat | `python -m pytest tests/intel` | Mesin aturan Python |

Aturan kerja buat yang ngoding (termasuk AI): [CLAUDE.md](CLAUDE.md). UI ikut [docs/standards/native.md](docs/standards/native.md) dan [docs/standards/design.md](docs/standards/design.md). Perilaku tiap layar: [docs/interaction/](docs/interaction/README.md).
