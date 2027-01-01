# Flow test report — 2027-01-01 07:38

37/40 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 17 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 23 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 26 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 22 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 30 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 18 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 15 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 22 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 26 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 37 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 16 / 40 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 2 | 14 / 14 ms | — |
| sell: package → quote → accepted → invoice → DP | 129 | 15 / 36 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 25 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 15 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 30 / 108 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 31 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 16 / 21 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 10 | 16 / 20 ms | 4/4 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 18 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 15 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 18 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 49 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 7 | 15 / 19 ms | 2/2 clean |
| script library and quick pitch | 13 | 16 / 20 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 27 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 31 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 20 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 31 / 70 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 15 / 20 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 31 ms | 6/6 clean |

All taps: 1205, p75 16 ms, p95 22 ms, max 108 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2236ms)
- ✓ Beranda opens Cari bisnis (32ms)
- ✓ a search shows each business with its weak spots (101ms)
- ✓ the opening message names them and their weak spot (31ms)
- ✓ save as leads, once (189ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (245ms)
- ✓ the Excel template downloads with its columns (303ms)
- ✓ the filled template imports itself (562ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (178ms)
- ✓ the quote follows the name and the package (54ms)
- ✓ the showcase tabs switch (47ms)
- ✓ Mulai gratis leads to the login (47ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (174ms)
- ✓ create an account with email (325ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (7ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (421ms)
- ✓ Beranda shows "Perlu ditindak" (330ms)
- ✓ Hunting shows "Kalender aktivitas" (346ms)
- ✓ Jualan → Leads shows "Belum ada lead" (366ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (358ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (362ms)
- ✓ Jualan → Paket shows "Paket & Harga" (365ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (354ms)
- ✓ Tim → Guild shows "Belum ikut guild" (353ms)
- ✓ Tim → Report Klien shows "Report Klien" (357ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (363ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (353ms)
- ✓ Tim → Rejection Log shows "Rejection" (356ms)
- ✓ Belajar → Script Library shows "Script Library" (373ms)
- ✓ Belajar → Simulator shows "Simulator" (365ms)
- ✓ Belajar → AI Playbook shows "Playbook" (362ms)
- ✓ each tab says in one line what it's for, once (1052ms)
- ✓ no sideways scroll on any of them, also at 320px (10417ms)
- ✓ dark mode toggles (324ms)
- ✓ pick a profile picture; the header shows it (863ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (383ms)
- ✓ Simpan with no name says what is missing, Batal closes (810ms)
- ✓ add a lead worth 5jt (876ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (55ms)
- ✓ open it and schedule a follow-up tomorrow (1526ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (337ms)
- ✓ fill the profile by hand and get the script for that customer (1341ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1478ms)
- ✓ the follow-up shows in Perlu Ditindak (323ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1556ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1504ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2131ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1566ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (263ms)
- ✓ Kirim ke … still makes a new target from that name (113ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1101ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4100ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1642ms)
- ✓ the default comes first, and it's what Pesan puts in (5017ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1903ms)
- ✓ contacted outside the app: marked by hand, with Batal (436ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1333ms)
- ✓ a script can be tagged for a type of business (1539ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1787ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3194ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (694ms)
- ✓ the chat is in Outreach (591ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2255ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (373ms)
- ✓ share a chat export the way Android's share sheet does (222ms)
- ✓ make it a new lead and keep the summary (437ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1293ms)
- ✓ the lead has no location yet (32ms)
- ✓ search the address and pick the result (1618ms)
- ✓ move the pin on the map (379ms)
- ✓ paste a Google Maps link: the point is read on the phone (429ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (378ms)
- ✓ a Maps share fills name, number, address and the point (1987ms)
- ✓ a website fills only what's empty; the typed name stays (1123ms)
- ✓ the same WhatsApp number offers the lead that's already there (705ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (699ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1931ms)
- ✓ Manual: what's typed stays across the ways and a close (2261ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2526ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2473ms)
- ✓ results and picks survive a trip to another way; no second paid search (112ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1933ms)
- ✓ at 320 px the four ways fit without sideways scroll (324ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (519ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1417ms)
- ✓ no number: the card says so and asks for it (474ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (517ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1822ms)
- ✓ search finds the customer by the offer's number (364ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (623ms)
- ✓ walk the day (16303ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (758ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2409ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1911ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1457ms)

## ✗ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- **✗ a new account: no kind picked yet, no studio logos, neutral first DMs** — locator.click: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/Jenis-bisnis-a-starter-pack-once-nothing-of-anyone-else-s-business-an-old-workspace-left-as-it-is-1.png`

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (405ms)
- ✓ add a lead (868ms)
- ✓ fill in Info bisnis (822ms)
- ✓ add a package (310ms)
- ✓ create a quote for the lead from the package (679ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (816ms)
- ✓ signing is marked by hand, then the quote is accepted (91ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3319ms)
- ✓ a sent quote keeps the letterhead it went out with (2274ms)
- ✓ accepting closed the lead (351ms)
- ✓ raise the DP invoice: one term, as a draft (1464ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1010ms)
- ✓ money in issues the draft and settles the DP term (417ms)
- ✓ the quote shows what's received and what's left (352ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (904ms)
- ✓ money this month opens to the payments behind it (26ms)
- ✓ the PDF carries the letterhead and the terms (41ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (19ms)
- ✓ a closing without a quote: + Invoice with the job's details (491ms)
- ✓ its PDF has every part in place, named after the invoice (105ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (520ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (728ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (88ms)
- ✓ Report Klien shows this month's sales from invoices (425ms)
- ✓ a changed form asks before throwing it away (1008ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1585ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (728ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (373ms)
- ✓ add a lead (864ms)
- ✓ a package with its cost shows its margin (719ms)
- ✓ a component goes into the catalog (373ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2760ms)
- ✓ the copied quote carries its items and no cost or vendor (50ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (373ms)
- ✓ the manual item is now a component, with its vendor (362ms)
- ✓ gear you own: its cost per job comes from depreciation (424ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2541ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1758ms)
- ✓ the copied quote carries the Maps link and none of the production costs (25ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (377ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2276ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (289ms)
- ✓ a package with its cost, and this space feeds the sites (775ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1557ms)
- ✓ its own price on the site: the card says by how much (514ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (73ms)
- ✓ sync: the site's price becomes the SalesPal price (462ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (388ms)
- ✓ seed a production-size account (370ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (1106ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7574ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3590ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1878ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2574ms)
- ✓ Beranda opens with its data (326ms)
- ✓ Hunting opens with its data (403ms)
- ✓ Jualan → Leads opens with its data (412ms)
- ✓ Jualan → Penawaran opens with its data (395ms)
- ✓ Jualan → Invoice opens with its data (403ms)
- ✓ Tim → Report Klien opens with its data (458ms)
- ✓ search 200 leads (399ms)
- ✓ find a prospect by ID among 60 (423ms)
- ✓ the month's occupancy opens from one toggle (487ms)
- ✓ search finds a lead by part of its phone number (408ms)
- ✓ quick views and sort answer the daily questions (123ms)
- ✓ follow-up one lead after another, without going back to the list (892ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (402ms)
- ✓ Tambah lead: open, × and last button in reach (809ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (2403ms)
- ✓ Jadwal lead: back closes it and stays in the app (11ms)
- ✓ Profil lead: open, × and last button in reach (279ms)
- ✓ Profil lead: back closes it and stays in the app (9ms)
- ✓ Ubah data lead: open, × and last button in reach (291ms)
- ✓ Ubah data lead: back closes it and stays in the app (11ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (42ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (12ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (65ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (641ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (671ms)
- ✓ Paket baru: open, × and last button in reach (630ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (627ms)
- ✓ Penawaran baru: back closes it and stays in the app (8ms)
- ✓ Invoice baru: open, × and last button in reach (655ms)
- ✓ Invoice baru: back closes it and stays in the app (7ms)
- ✓ typing in the invoice form keeps the field focused (1153ms)
- ✓ Klien baru: open, × and last button in reach (643ms)
- ✓ Klien baru: back closes it and stays in the app (8ms)
- ✓ Catat outreach: open, × and last button in reach (630ms)
- ✓ Catat outreach: back closes it and stays in the app (30ms)
- ✓ Catat penolakan: open, × and last button in reach (632ms)
- ✓ Catat penolakan: back closes it and stays in the app (9ms)
- ✓ Bikin guild: open, × and last button in reach (627ms)
- ✓ Bikin guild: back closes it and stays in the app (10ms)
- ✓ Script baru: open, × and last button in reach (1008ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (389ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (756ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (65ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (350ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (52ms)
- ✓ the log row says when it went out and what to do next (119ms)
- ✓ mark it Tertarik and make it a lead (247ms)
- ✓ log a second DM, decline it with a reason (1105ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (162ms)
- ✓ back to Terkirim, Balas cepat closes with its button (38ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (452ms)
- ✓ what you offer comes from the default; their need is never guessed (940ms)
- ✓ change the daily goal to 25 in a sheet with Batal (812ms)
- ✓ a name typed by hand drops the last person's link (23ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (148ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1346ms)
- ✓ the new lead is in Leads (351ms)

## ✗ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (806ms)
- ✓ a post shared from Threads opens as a prospect with its words (638ms)
- ✓ before the message: the post's context and the stage that fits (193ms)
- ✓ their date, as a day, checked against booked jobs (60ms)
- **✗ Saran: the script fitted to their post, every change said, still editable** — locator.waitFor: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/journey-shared-post-intro-answer-data-to-ETB-DNC-session-bar-5.png`

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (586ms)
- ✓ the most money due is Paling mendesak; the rest by date (18ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (296ms)
- ✓ Batal puts it back on top (98ms)
- ✓ Kirim pengingat on a late bill rests it for two days (164ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (400ms)
- ✓ Report & closing: the month, both funnels, and the full reports (72ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1217ms)
- ✓ the mode is remembered when coming back (316ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (87ms)
- ✓ the bell's popover closes with Escape and a tap outside (69ms)
- ✓ back to Jualan: start hunting from the strip (436ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3412ms)
- ✓ with the workspace picker, the header still fits a 320px phone (43ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (593ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2266ms)
- ✓ and back to Pribadi (1748ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (13ms)
- ✓ the owner signs in (296ms)
- ✓ the member shows as a lead nobody has contacted yet (371ms)
- ✓ the same person claims the offer (14ms)
- ✓ it becomes one lead that wrote in, not two (6ms)
- ✓ Dari mana uangnya lists the campaign (360ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (6ms)
- ✓ AgenticWhale's signed lead is kept (27ms)
- ✓ the owner signs in (303ms)
- ✓ Lead masuk dari situs shows it with its site (1518ms)
- ✓ and it is one lead in Leads, opened from the box (599ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (418ms)
- ✓ and the server refuses them the Google key (38ms)
- ✓ they ask an admin to let them in (62ms)
- ✓ the owner comes in and may search (271ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (978ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2626ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (535ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (392ms)
- ✓ a lead opens with Enter (897ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (51ms)

## ✗ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (757ms)
- ✓ two names and no seller: it asks who you are instead of guessing (692ms)
- **✗ an existing provider is an objection: acknowledge and ask, no pitch** — locator.waitFor: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/analisis-chat-stage-script-match-and-an-adjusted-reply-kept-and-deleted-3.png`

## ✓ script library and quick pitch

- ✓ sign up (387ms)
- ✓ Script Library shows 8, then more (411ms)
- ✓ no match says so and Reset saringan brings every script back (57ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (517ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (975ms)
- ✓ Quick Pitch opens from the floating button (330ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1336ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (848ms)
- ✓ each member picks their own character (500ms)
- ✓ leader makes a member invite link (132ms)
- ✓ someone else opens the link, signs up, and joins (967ms)
- ✓ the member logs a chat and closes it (741ms)
- ✓ the member sees only their own row in the team report (38ms)
- ✓ the leader sees the member's deal in the team pipeline (52ms)
- ✓ the leader sets a target and sees progress (455ms)
- ✓ the leader freezes the team report (48ms)
- ✓ the leader saves the team report as a named PDF file (131ms)
- ✓ reopening a frozen team report asks first (393ms)
- ✓ the activity log shows who did what (170ms)
- ✓ the leader hands the member's deal to themself (476ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2749ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2715ms)
- ✓ the leader promotes the member to officer (76ms)
- ✓ removing a member asks first, with Batal (386ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (27ms)
- ✓ a signed-in caller gets past the gate (21ms)
- ✓ sign up: no example leads are written into the account (749ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (432ms)
- ✓ add a client (873ms)
- ✓ log a chat from TikTok with what the customer said (338ms)
- ✓ move it qualified → penawaran → won → lunas (1804ms)
- ✓ a lunas deal with an unknown source asks for it (758ms)
- ✓ add this month's content numbers (346ms)
- ✓ the report joins them: baseline month, source, unknown row (55ms)
- ✓ freeze it and get a WhatsApp link (48ms)
- ✓ the monthly report saves as a PDF named after it (131ms)
- ✓ reopening a frozen report asks first (397ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1186ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (746ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9287ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (639ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2713ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1049ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (789ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (765ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (833ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (935ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3082ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2393ms)
- ✓ answered on its own screen: never asked twice (1791ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1035ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1066ms)
- ✓ the code becomes a token that reads, and is refused a write (67ms)
- ✓ Cabut on Akses AI ends the token at once (360ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (484ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1613ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1188ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1153ms)
