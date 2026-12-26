# SalesPal

Aplikasi jualan buat studio foto kecil: dari nyari orang sampai uang masuk.
Istilah di sini dipakai di layar, di PRD, dan di kode.

## Funnel

**Prospek**:
Orang yang lagi didekati lewat DM di Hunting, biasanya dari post Threads atau Instagram. Bisa belum punya data bisnis.
_Hindari_: target, kontak

**Lead**:
Calon customer dengan data bisnis, dari Maps, Excel, website, tempelan, atau Prospek yang dijadikan lead.
_Hindari_: prospect, customer, kontak

**Posisi**:
Tempat satu Lead di funnel, dibaca dari yang beneran terjadi: Belum dikontak, Dikontak, Dibales, Penawaran, Deal, Gugur.
_Hindari_: status, stage, tahap

**Status**:
Penilaian penjual atas satu Lead: Cold, Warm, Hot, Closed, Lost.
_Hindari_: posisi, suhu

**Dikontak**:
Posisi Lead yang punya bukti kontak: Outreach Terkirim, balasan, atau ditandai manual. Tanggal yang dicap saat import bukan bukti.
_Hindari_: dihubungi, follow-up

**Deal**:
Lead yang penawarannya Disetujui. Belum tentu lunas.
_Hindari_: closing, menang

**Skor butuh**:
Angka 0–100 di Cari di Maps: seberapa keliatan sebuah bisnis butuh bantuan, dari titik lemahnya (foto di Maps, website, rating, ulasan, keluhan). Alat ngurutin, bukan vonis.
_Hindari_: skor potensi, peluang closing

**Gugur**:
Lead yang menolak atau hilang, dengan alasannya tercatat.
_Hindari_: lost, ditolak

## Pesan

**Script**:
Pesan siap pakai dengan Tahap, Brand, dan Workflow, disimpan per ruang kerja.
_Hindari_: template, pitch

**Tahap**:
Bagian percakapan yang dilayani satu Script: Intro, Follow-up, Gali kebutuhan, Penawaran, Closing, ETB.
_Hindari_: stage, posisi

**Brand**:
Nama usaha yang dipakai saat menyapa: Visufavor, BeUntamed, atau UNTMD Sports.
_Hindari_: ruang kerja, guild

**Workflow**:
Konteks pemakaian Script: Leads, Hunting, atau Semua.
_Hindari_: mode, tipe

**Outreach**:
Satu pesan yang dikirim ke Prospek atau Lead, baik intro maupun follow-up.
_Hindari_: DM, blast

**Terkirim**:
Outreach yang dikonfirmasi penjual udah kekirim. WhatsApp yang cuma kebuka belum termasuk.
_Hindari_: dikirim, tercatat

## Biaya

**Biaya modal**:
Yang keluar atau terpakai buat satu job, per satuan.
_Hindari_: HPP, harga alat

**Penyusutan**:
Nilai alat yang terpakai per job: harga beli dikurangi nilai jual lagi, dibagi umur pakai dalam job.
_Hindari_: harga kamera, biaya alat

## Akses

**Ruang kerja**:
Tempat data disimpan: Pribadi (punya satu akun) atau Guild (punya tim).
_Hindari_: workspace, brand

**Akses AI**:
Izin buat Claude atau AI lain baca dan ngatur ruang kerja Pribadi lewat MCP (`/api/mcp`), dikelola di `/izin-ai`.
_Hindari_: bot, agent
