# Lead dari semua situs, lewat AgenticWhale

Status: di branch `claude/leads-via-agenticwhale`, belum live.

Semua situs (UNTMD Sports, Visufavor, portofolio, nanti BeUntamed, Nobe Pawdel, Excelsio) ngirim lead ke satu pintu: AgenticWhale (`https://agentic-whale.vercel.app/api/leads`). AgenticWhale ngecek pengirim, waktu, bentuk, spam, sama seberapa sering, terus nerusin ke sini. Kerangka lengkapnya di repo AgenticWhale: `docs/03_ARCHITECTURE/LEAD_ROUTING.md` dan ADR-0003. Cara bikinnya buat app lain: skill `lead-intake` di Vibing Director.

## Yang ada di Sales Pal

- `POST /api/inbound` (`app/api/inbound/route.ts`, logika di `lib/intake/intake.mjs`): cuma nerima yang ditandatangani AgenticWhale. Lead disimpen ke `inbound_leads/aw_{site}_{id}` dengan bentuk v1 yang sama kayak jalur lama, `status: "new"`, `createdAt` waktu server. Id yang sama dua kali = satu lead.
- Impor ke Leads gak berubah (`components/SalesTracker.tsx`, `lib/inbound.ts`): owner buka app, lead baru masuk ke guild utama (atau Pribadi).
- Beranda: kotak **Lead masuk dari situs** (`components/InboundBox.tsx`), 30 terbaru, tinggi tetap 320px dan scroll di dalem. Tiap baris nyebut situsnya.
- Situs baru: `portfolio`, `nobe-pawdel`, `excelsio` (label di `SITE_LABEL`, `lib/inbound.ts`).

## Env

| Variabel | Isi |
|---|---|
| `AGENTICWHALE_INBOUND_SECRET` | sama persis kayak `SALESPAL_INBOUND_SECRET` di project AgenticWhale, 32+ karakter acak |

Tanpa itu `/api/inbound` jawab 503 dan gak ada yang kesimpen. `FIREBASE_SERVICE_ACCOUNT` (udah ada) juga perlu.

## Tes

- `node --test tests/intake/intake.test.mjs`: tanda tangan, bentuk, duplikat.
- Flow `website leads via AgenticWhale`: lead bertanda tangan masuk, yang palsu ditolak, muncul di kotak dan di Leads.

## Jalur lama

Visufavor masih nulis langsung dari browser ke `inbound_leads` sampai versi barunya live. Setelah itu `allow create` publik di `firestore.rules` bisa ditutup.

## Status buat dashboard AgenticWhale

- `GET /api/agentic/status` (`app/api/agentic/status/route.ts`, logika di `lib/intake/status.mjs`): cuma jawab permintaan yang ditandatangani AgenticWhale pakai secret yang sama dengan `/api/inbound` (`AGENTICWHALE_INBOUND_SECRET`), atas teks `GET /api/agentic/status`. Gak perlu env baru.
- Isinya angka doang: lead masuk 24 jam dan 7 hari, per situs, dan kapan lead terakhir masuk. Nama, kontak dan pesan gak keluar dari Sales Pal.

