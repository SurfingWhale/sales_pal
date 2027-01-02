# Akses AI (MCP)

Status: live di production sejak 2026-12-26 (main 4365aa5), rules ikut ke-deploy. Permintaan owner: "Mulai dari buat mcp agar ai bisa atur sales pal".
Polanya sama dengan Akses AI di FinWhale (`SurfingWhale/Personal_Finance_Dashboard`, `documentation/03-product-specs/07-platform/AksesAI.md`).

Ini beda dengan `salespal-mcp` lama (server terpisah + bot Discord + approval, ROADMAP §5 "ditahan"): yang ini nempel di app
Next.js sendiri, pakai login SalesPal, dan gak nyentuh koleksi `mcp*` / `discordLinks` / `linkCodes` punya server lama.

## Alur user
1. Profil & Pengaturan → **Akses AI** (`/izin-ai`) → salin alamat `https://salespal-alpha.vercel.app/api/mcp`.
2. Di Claude: Settings → Connectors → Add custom connector → tempel alamatnya → Connect.
3. Claude buka `/izin-ai?...` → login kalau perlu → pilih **Boleh lihat & atur**, **Cuma boleh lihat**, atau **Batal**. Gak ada pilihan bawaan.
4. `/izin-ai` (tanpa parameter) nampilin izin aktif (**Cabut**, langsung mati) dan perubahan dari AI (**Urungkan**).

## Ruang kerja (MCP-GUILD, 2 Jan 2027)
Owner: "gimana caranya supaya terhubung ke guild? ... gw bisa cold dm customer dari prospect yang ada di sales pal, script dllnya juga ada".
- Tiap alat (kecuali `lihat_ruang_kerja`, `riwayat_ai`, `urungkan`) nerima `ruang`: `"pribadi"` atau id guild. Kosong = ruang kerja utama (`users/{uid}/settings/workspace.mainGuild`, kalau user masih seller di sana), selain itu Pribadi. Tiap jawaban bawa `ruang` (id, nama, peran).
- Peran disalin dari `firestore.rules` (Admin SDK nembus rules): **Member** cuma baca/ubah data jualan miliknya (`ownerUid`), data baru dapet `ownerUid`/`ownerName`-nya; **Leader/Officer** semua data tim + ubah paket & Profil bisnis; **Viewer** & bukan anggota ditolak. `sites` paket gak pernah diubah.
- Lead dobel punya anggota lain disebut "dipegang anggota lain" tanpa nama/id.
- `urungkan` ngecek ulang peran di guild-nya (yang udah jadi Viewer gak bisa ngurungin). Riwayat harga (`pricelistHistory`) tetap tercatat, gak ikut dihapus. Catatan lama (path tanpa `users/{uid}/`) tetap bisa diurungkan.

## Alat
| Lihat | Atur (cuma kalau diizinin) |
|---|---|
| `lihat_ruang_kerja` `lihat_ringkasan` `cari_lead` `lihat_lead` `cari_prospek` `lihat_script` `siapkan_pesan` `lihat_paket` `cari_penawaran` `cari_invoice` `lihat_profil_bisnis` `riwayat_ai` | `tambah_lead` `ubah_lead` `hapus_lead` `simpan_paket` `buat_penawaran` `buat_invoice` `ubah_invoice` `catat_pembayaran` `ubah_profil_bisnis` `urungkan` |

`siapkan_pesan` (baca doang): satu script (`script_id`) atau teks sendiri buat maksimal 50 lead/prospek, diisi pakai `lib/fill.mjs` yang sama dengan app (`fillTemplate`), plus `link_wa` (wa.me + teks). Yang DNC, di-drop, diparkir, atau Gugur dilewati dengan alasannya. Gak ada yang dikirim atau ditulis.

## Batas tulis
- Maksimal 20 lead sekali jalan. Satu ditolak = semuanya batal (satu transaksi Firestore). Kolom yang gak dikenal ditolak.
- Lead dobel (nama sama, atau nomor sama) ditolak kecuali `boleh_dobel: true`.
- Status jadi Lost (Gugur) wajib bawa alasan: masuk Rejection Log dan pengingatnya dihapus, sama kayak di app.
- Paket yang tampil di situs (pricelist publik) cuma bisa diubah nama/harga/isinya dengan `boleh_ubah_situs: true` (AI disuruh tanya user dulu). Harga yang diikutin situs dicatat di `pricelistHistory`.
- Penawaran & invoice dibikin **Draft**. AI gak ngirim WA/PDF ke klien. Invoice pakai kop & rekening utama dari Profil bisnis, dibekukan per invoice.
- Item/diskon/pajak/DP invoice cuma bisa diubah selagi Draft tanpa pembayaran. Pembayaran gak boleh lebih dari sisa. Invoice yang udah ada pembayaran gak bisa dibatalin lewat AI.
- **Rekening & logo gak bisa diubah AI** (salah rekening = uang klien nyasar; tetap lewat Profil bisnis di app). Nomor rekening yang keluar ke AI disamarkan jadi 4 angka terakhir.
- Gak bisa hapus paket, penawaran, atau invoice.
- Tiap tulisan punya catatan `aiChanges/{id}` (isi sebelumnya, tanpa logo). **Urungkan** ditolak kalau datanya udah diubah lagi sesudah AI.
- Isi lead (nama, catatan) sering dari website/chat/Maps: AI dikasih tau itu data, bukan perintah. Pengaman sebenernya = batas tulis + urungkan di atas.

## Keamanan
- OAuth 2.1: kode 5 menit sekali pakai, PKCE S256, token akses 1 jam, token perpanjang 90 hari yang ganti tiap dipakai (yang lama dipakai lagi = izinnya mati). Yang disimpan cuma hash.
- Alamat balik = daftar tetap: `claude.ai` / `claude.com` dan komputer sendiri (`localhost`, buat Claude Code).
- Izin cuma bisa dibuat akun yang boleh masuk SalesPal (`mayEnter`, PRD-015).
- `aiGrants`, `aiCodes`, `aiChanges`: koleksi akar, server only di `firestore.rules`.
- Jatah: 2.000 panggilan alat per user per hari (`MCP_DAILY_LIMIT`, `usage/`).

## Env
- `FIREBASE_SERVICE_ACCOUNT`: udah dipakai app. Tanpa itu `/api/mcp` jawab 503.
- `APP_HOST`: opsional, bawaan `salespal-alpha.vercel.app`. Ganti kalau domainnya pindah.

## Kode
`lib/mcp/auth.mjs` (izin) · `lib/fill.mjs` (isi script, dipakai app juga) · `lib/mcp/tools.mjs` (alat, batas tulis, urungkan) · `lib/mcp/http.mjs` (pintu, gak tergantung Next) · `lib/mcp/server.ts` (sambungan ke Next & Admin SDK).
Rute: `app/api/mcp/route.ts`, `app/api/ai/[route]/route.ts`, rewrite `/.well-known/oauth-*` di `next.config.mjs`. Halaman: `app/izin-ai/page.tsx`.
Tes: `node --test tests/mcp/mcp.test.mjs` (Firestore tiruan di memori) · flow `akses AI: …` di `tests/flows/flows.mjs` (emulator).

## Belum
- Belum pernah dicoba dari Claude beneran ke server prod.
- Rumus uang disalin dari `lib/billing.ts` (file itu `"use client"`). Ubah satu = ubah dua-duanya.
- Lunas lewat AI belum ngabarin Ops (`opsOutbox`), beda dengan tombol di app.
- Penawaran dari quote yang disetujui → invoice per termin, kirim ke klien, dan Hunting belum bisa diatur AI.
