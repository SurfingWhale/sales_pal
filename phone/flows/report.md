# Flow test report — 2026-12-31 00:07

37/39 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 41 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 24 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 29 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 31 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 29 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 41 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 35 / 35 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 20 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 15 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 15 / 24 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 22 / 34 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 44 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 16 | 18 / 45 ms | 3/3 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 46 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 53 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 35 / 88 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 22 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 23 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 36 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 19 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 20 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 14 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 0 | 0 / 0 ms | — |
| access: invite-only, and who may spend the Google key | 21 | 14 / 19 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 53 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 21 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 21 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 14 / 40 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 14 / 14 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 14 / 33 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 26 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 42 / 84 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 24 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 30 ms | 6/6 clean |

All taps: 1305, p75 15 ms, p95 27 ms, max 88 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2900ms)
- ✓ Beranda opens Cari bisnis (103ms)
- ✓ a search shows each business with its weak spots (91ms)
- ✓ the opening message names them and their weak spot (33ms)
- ✓ save as leads, once (274ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (246ms)
- ✓ the Excel template downloads with its columns (234ms)
- ✓ the filled template imports itself (642ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (285ms)
- ✓ the quote follows the name and the package (69ms)
- ✓ the showcase tabs switch (45ms)
- ✓ Mulai gratis leads to the login (64ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (239ms)
- ✓ create an account with email (376ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (6ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (481ms)
- ✓ Beranda shows "Perlu ditindak" (322ms)
- ✓ Hunting shows "Kalender aktivitas" (355ms)
- ✓ Jualan → Leads shows "Belum ada lead" (363ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (354ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (365ms)
- ✓ Jualan → Paket shows "Paket & Harga" (368ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (360ms)
- ✓ Tim → Guild shows "Belum ikut guild" (358ms)
- ✓ Tim → Report Klien shows "Report Klien" (357ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (357ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (356ms)
- ✓ Tim → Rejection Log shows "Rejection" (352ms)
- ✓ Belajar → Script Library shows "Script Library" (363ms)
- ✓ Belajar → Simulator shows "Simulator" (366ms)
- ✓ Belajar → AI Playbook shows "Playbook" (365ms)
- ✓ each tab says in one line what it's for, once (1086ms)
- ✓ no sideways scroll on any of them, also at 320px (10515ms)
- ✓ dark mode toggles (378ms)
- ✓ pick a profile picture; the header shows it (766ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (539ms)
- ✓ Simpan with no name says what is missing, Batal closes (800ms)
- ✓ add a lead worth 5jt (870ms)
- ✓ search finds it by status (19ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (55ms)
- ✓ open it and schedule a follow-up tomorrow (1532ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (353ms)
- ✓ fill the profile by hand and get the script for that customer (1307ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1583ms)
- ✓ the follow-up shows in Perlu Ditindak (335ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1545ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1512ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2237ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1687ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (276ms)
- ✓ Kirim ke … still makes a new target from that name (126ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1219ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4367ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1767ms)
- ✓ the default comes first, and it's what Pesan puts in (5557ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1927ms)
- ✓ contacted outside the app: marked by hand, with Batal (435ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1380ms)
- ✓ a script can be tagged for a type of business (1562ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1791ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3616ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (624ms)
- ✓ the chat is in Outreach (614ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2860ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (492ms)
- ✓ share a chat export the way Android's share sheet does (363ms)
- ✓ make it a new lead and keep the summary (489ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1425ms)
- ✓ the lead has no location yet (45ms)
- ✓ search the address and pick the result (1851ms)
- ✓ move the pin on the map (443ms)
- ✓ paste a Google Maps link: the point is read on the phone (422ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (497ms)
- ✓ a Maps share fills name, number, address and the point (2103ms)
- ✓ a website fills only what's empty; the typed name stays (1142ms)
- ✓ the same WhatsApp number offers the lead that's already there (795ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (1053ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (2033ms)
- ✓ Manual: what's typed stays across the ways and a close (2575ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2692ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2611ms)
- ✓ results and picks survive a trip to another way; no second paid search (106ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2264ms)
- ✓ at 320 px the four ways fit without sideways scroll (327ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (620ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1533ms)
- ✓ no number: the card says so and asks for it (481ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (533ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1943ms)
- ✓ search finds the customer by the offer's number (376ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (814ms)
- ✓ walk the day (16728ms)

## ✗ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (963ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2572ms)
- **✗ Log aktivitas: the same 3, the chats read as Outreach** — locator.waitFor: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/rekap-jujur-old-rows-count-Follow-up-beruntun-asks-Outreach-in-the-log-Performa-first-3.png`

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (492ms)
- ✓ add a lead (774ms)
- ✓ fill in Info bisnis (893ms)
- ✓ add a package (321ms)
- ✓ create a quote for the lead from the package (720ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (832ms)
- ✓ signing is marked by hand, then the quote is accepted (111ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3674ms)
- ✓ a sent quote keeps the letterhead it went out with (2272ms)
- ✓ accepting closed the lead (357ms)
- ✓ raise the DP invoice: one term, as a draft (1519ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1029ms)
- ✓ money in issues the draft and settles the DP term (329ms)
- ✓ the quote shows what's received and what's left (360ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (868ms)
- ✓ money this month opens to the payments behind it (22ms)
- ✓ the PDF carries the letterhead and the terms (37ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (24ms)
- ✓ a closing without a quote: + Invoice with the job's details (507ms)
- ✓ its PDF has every part in place, named after the invoice (129ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (602ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (763ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (94ms)
- ✓ Report Klien shows this month's sales from invoices (428ms)
- ✓ a changed form asks before throwing it away (1021ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1598ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (633ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (481ms)
- ✓ add a lead (870ms)
- ✓ a package with its cost shows its margin (747ms)
- ✓ a component goes into the catalog (384ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2980ms)
- ✓ the copied quote carries its items and no cost or vendor (25ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (401ms)
- ✓ the manual item is now a component, with its vendor (359ms)
- ✓ gear you own: its cost per job comes from depreciation (443ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2683ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2169ms)
- ✓ the copied quote carries the Maps link and none of the production costs (36ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (368ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2408ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (385ms)
- ✓ a package with its cost, and this space feeds the sites (798ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1650ms)
- ✓ its own price on the site: the card says by how much (518ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (76ms)
- ✓ sync: the site's price becomes the SalesPal price (476ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (499ms)
- ✓ seed a production-size account (555ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (767ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (9015ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3690ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2264ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2960ms)
- ✓ Beranda opens with its data (327ms)
- ✓ Hunting opens with its data (428ms)
- ✓ Jualan → Leads opens with its data (412ms)
- ✓ Jualan → Penawaran opens with its data (402ms)
- ✓ Jualan → Invoice opens with its data (414ms)
- ✓ Tim → Report Klien opens with its data (508ms)
- ✓ search 200 leads (442ms)
- ✓ find a prospect by ID among 60 (448ms)
- ✓ the month's occupancy opens from one toggle (516ms)
- ✓ search finds a lead by part of its phone number (438ms)
- ✓ quick views and sort answer the daily questions (131ms)
- ✓ follow-up one lead after another, without going back to the list (926ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (510ms)
- ✓ Tambah lead: open, × and last button in reach (795ms)
- ✓ Tambah lead: back closes it and stays in the app (14ms)
- ✓ Jadwal lead: open, × and last button in reach (2453ms)
- ✓ Jadwal lead: back closes it and stays in the app (12ms)
- ✓ Profil lead: open, × and last button in reach (324ms)
- ✓ Profil lead: back closes it and stays in the app (10ms)
- ✓ Ubah data lead: open, × and last button in reach (308ms)
- ✓ Ubah data lead: back closes it and stays in the app (11ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (36ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (9ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (60ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (650ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ a brand logo fills the letterhead (799ms)
- ✓ Paket baru: open, × and last button in reach (628ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (655ms)
- ✓ Penawaran baru: back closes it and stays in the app (10ms)
- ✓ Invoice baru: open, × and last button in reach (684ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1165ms)
- ✓ Klien baru: open, × and last button in reach (653ms)
- ✓ Klien baru: back closes it and stays in the app (10ms)
- ✓ Catat outreach: open, × and last button in reach (636ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (632ms)
- ✓ Catat penolakan: back closes it and stays in the app (9ms)
- ✓ Bikin guild: open, × and last button in reach (631ms)
- ✓ Bikin guild: back closes it and stays in the app (10ms)
- ✓ Script baru: open, × and last button in reach (1022ms)
- ✓ Script baru: back closes it and stays in the app (14ms)
- ✓ Quick Pitch: open, × and last button in reach (391ms)
- ✓ Quick Pitch: back closes it and stays in the app (10ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (857ms)
- ✓ Radar shows as coming soon (5ms)
- ✓ paste a Threads link fills target and platform (77ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (372ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (71ms)
- ✓ the log row says when it went out and what to do next (138ms)
- ✓ mark it Tertarik and make it a lead (252ms)
- ✓ log a second DM, decline it with a reason (1116ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (181ms)
- ✓ back to Terkirim, Balas cepat closes with its button (31ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (494ms)
- ✓ what you offer comes from the default; their need is never guessed (926ms)
- ✓ change the daily goal to 25 in a sheet with Batal (840ms)
- ✓ a name typed by hand drops the last person's link (25ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (130ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1514ms)
- ✓ the new lead is in Leads (358ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (878ms)
- ✓ a post shared from Threads opens as a prospect with its words (746ms)
- ✓ before the message: the post's context and the stage that fits (229ms)
- ✓ their date, as a day, checked against booked jobs (47ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1434ms)
- ✓ an empty stage takes an example, filled in with their need (84ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1035ms)
- ✓ start a session: the bar shows over the page (49ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (849ms)
- ✓ send it for real from the journey; the bar counts it (3019ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2286ms)
- ✓ their page: the answer is marked there, Back returns to their card (1100ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8193ms)
- ✓ Kasih data makes them ETB and a Hot lead (1275ms)
- ✓ the DM log follows the journey (57ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1055ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2610ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2567ms)
- ✓ find a journey by its ID, with its summary (331ms)
- ✓ ending the session leaves a summary (71ms)
- ✓ performa hunter counts the conversion (64ms)
- ✓ the Hot lead is in Leads (364ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1018ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (432ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (685ms)
- ✓ the most money due is Paling mendesak; the rest by date (23ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (337ms)
- ✓ Batal puts it back on top (203ms)
- ✓ Kirim pengingat on a late bill rests it for two days (170ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (530ms)
- ✓ Report & closing: the month, both funnels, and the full reports (87ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1253ms)
- ✓ the mode is remembered when coming back (319ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (91ms)
- ✓ the bell's popover closes with Escape and a tap outside (84ms)
- ✓ back to Jualan: start hunting from the strip (451ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3592ms)
- ✓ with the workspace picker, the header still fits a 320px phone (48ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (727ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2270ms)
- ✓ and back to Pribadi (2249ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (14ms)
- ✓ the owner signs in (380ms)
- ✓ the member shows as a lead nobody has contacted yet (378ms)
- ✓ the same person claims the offer (17ms)
- ✓ it becomes one lead that wrote in, not two (5ms)
- ✓ Dari mana uangnya lists the campaign (358ms)

## ✗ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- **✗ a lead signed by someone else is refused** — expected 401, got 503 · at `about:blank` · screenshot `out/website-leads-via-AgenticWhale-signed-lead-lands-in-Leads-unsigned-is-refused-1.png`

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (532ms)
- ✓ and the server refuses them the Google key (45ms)
- ✓ they ask an admin to let them in (66ms)
- ✓ the owner comes in and may search (370ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1031ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (3106ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (555ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (501ms)
- ✓ a lead opens with Enter (911ms)
- ✓ Escape closes it and focus returns to what opened it (14ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (76ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (886ms)
- ✓ two names and no seller: it asks who you are instead of guessing (705ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1260ms)
- ✓ a price question can't go out without a real price (183ms)
- ✓ history: both kept, one opened again, all deleted (1827ms)

## ✓ script library and quick pitch

- ✓ sign up (488ms)
- ✓ Script Library shows 8, then more (405ms)
- ✓ no match says so and Reset saringan brings every script back (50ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (566ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (993ms)
- ✓ Quick Pitch opens from the floating button (329ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1352ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (1049ms)
- ✓ each member picks their own character (411ms)
- ✓ leader makes a member invite link (132ms)
- ✓ someone else opens the link, signs up, and joins (1189ms)
- ✓ the member logs a chat and closes it (843ms)
- ✓ the member sees only their own row in the team report (42ms)
- ✓ the leader sees the member's deal in the team pipeline (63ms)
- ✓ the leader sets a target and sees progress (373ms)
- ✓ the leader freezes the team report (55ms)
- ✓ the leader saves the team report as a named PDF file (166ms)
- ✓ reopening a frozen team report asks first (399ms)
- ✓ the activity log shows who did what (162ms)
- ✓ the leader hands the member's deal to themself (494ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2789ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2700ms)
- ✓ the leader promotes the member to officer (103ms)
- ✓ removing a member asks first, with Batal (399ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (34ms)
- ✓ a signed-in caller gets past the gate (28ms)
- ✓ sign up: no example leads are written into the account (884ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (530ms)
- ✓ add a client (774ms)
- ✓ log a chat from TikTok with what the customer said (375ms)
- ✓ move it qualified → penawaran → won → lunas (1716ms)
- ✓ a lunas deal with an unknown source asks for it (650ms)
- ✓ add this month's content numbers (376ms)
- ✓ the report joins them: baseline month, source, unknown row (65ms)
- ✓ freeze it and get a WhatsApp link (63ms)
- ✓ the monthly report saves as a PDF named after it (169ms)
- ✓ reopening a frozen report asks first (386ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1199ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (748ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9858ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (783ms)
- ✓ their contact page → Percakapan → close: back on their contact page (3205ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1090ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (822ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (885ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (919ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1029ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3217ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2475ms)
- ✓ answered on its own screen: never asked twice (1810ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1222ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1198ms)
- ✓ the code becomes a token that reads, and is refused a write (61ms)
- ✓ Cabut on Akses AI ends the token at once (428ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (620ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1827ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1221ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1335ms)
