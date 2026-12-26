# Flow test report — 2026-12-26 10:45

38/38 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 25 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 21 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 23 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 20 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 16 / 26 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 18 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 22 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 18 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 22 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 36 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 33 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 33 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 27 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 16 / 17 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 27 / 56 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 18 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 22 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 31 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 17 / 40 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 18 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 18 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 31 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 18 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 20 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 26 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 22 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 28 / 58 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 20 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 17 ms | 6/6 clean |

All taps: 1307, p75 16 ms, p95 21 ms, max 58 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1759ms)
- ✓ Beranda opens Cari bisnis (53ms)
- ✓ a search shows each business with its weak spots (83ms)
- ✓ the opening message names them and their weak spot (29ms)
- ✓ save as leads, once (182ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (617ms)
- ✓ the Excel template downloads with its columns (172ms)
- ✓ the filled template imports itself (564ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (237ms)
- ✓ the quote follows the name and the package (48ms)
- ✓ the showcase tabs switch (71ms)
- ✓ Mulai gratis leads to the login (53ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (222ms)
- ✓ create an account with email (313ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (6ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (435ms)
- ✓ Beranda shows "Perlu ditindak" (326ms)
- ✓ Hunting shows "Kalender aktivitas" (343ms)
- ✓ Jualan → Leads shows "Belum ada lead" (356ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (411ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (366ms)
- ✓ Jualan → Paket shows "Paket & Harga" (352ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (358ms)
- ✓ Tim → Guild shows "Belum ikut guild" (361ms)
- ✓ Tim → Report Klien shows "Report Klien" (375ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (352ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (355ms)
- ✓ Tim → Rejection Log shows "Rejection" (354ms)
- ✓ Belajar → Script Library shows "Script Library" (366ms)
- ✓ Belajar → Simulator shows "Simulator" (351ms)
- ✓ Belajar → AI Playbook shows "Playbook" (365ms)
- ✓ each tab says in one line what it's for, once (1061ms)
- ✓ no sideways scroll on any of them, also at 320px (10419ms)
- ✓ dark mode toggles (314ms)
- ✓ pick a profile picture; the header shows it (852ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (466ms)
- ✓ Simpan with no name says what is missing, Batal closes (812ms)
- ✓ add a lead worth 5jt (871ms)
- ✓ search finds it by status (18ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (55ms)
- ✓ open it and schedule a follow-up tomorrow (1515ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (338ms)
- ✓ fill the profile by hand and get the script for that customer (1351ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1548ms)
- ✓ the follow-up shows in Perlu Ditindak (330ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (996ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1599ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2127ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1450ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (260ms)
- ✓ Kirim ke … still makes a new target from that name (101ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (976ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4040ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1487ms)
- ✓ the default comes first, and it's what Pesan puts in (4672ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1923ms)
- ✓ contacted outside the app: marked by hand, with Batal (423ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1318ms)
- ✓ a script can be tagged for a type of business (1479ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1211ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3038ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (696ms)
- ✓ the chat is in Outreach (603ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2237ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (388ms)
- ✓ share a chat export the way Android's share sheet does (311ms)
- ✓ make it a new lead and keep the summary (393ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1300ms)
- ✓ the lead has no location yet (23ms)
- ✓ search the address and pick the result (1471ms)
- ✓ move the pin on the map (358ms)
- ✓ paste a Google Maps link: the point is read on the phone (434ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (384ms)
- ✓ a Maps share fills name, number, address and the point (1850ms)
- ✓ a website fills only what's empty; the typed name stays (1129ms)
- ✓ the same WhatsApp number offers the lead that's already there (782ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (1100ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1624ms)
- ✓ Manual: what's typed stays across the ways and a close (2047ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2258ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2585ms)
- ✓ results and picks survive a trip to another way; no second paid search (97ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1753ms)
- ✓ at 320 px the four ways fit without sideways scroll (325ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (536ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1296ms)
- ✓ no number: the card says so and asks for it (476ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (500ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1646ms)
- ✓ search finds the customer by the offer's number (363ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (604ms)
- ✓ walk the day (14826ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (795ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2253ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1694ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1353ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (415ms)
- ✓ add a lead (852ms)
- ✓ fill in Info bisnis (922ms)
- ✓ add a package (419ms)
- ✓ create a quote for the lead from the package (665ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (751ms)
- ✓ signing is marked by hand, then the quote is accepted (137ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3116ms)
- ✓ a sent quote keeps the letterhead it went out with (2317ms)
- ✓ accepting closed the lead (352ms)
- ✓ raise the DP invoice: one term, as a draft (1452ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (994ms)
- ✓ money in issues the draft and settles the DP term (414ms)
- ✓ the quote shows what's received and what's left (350ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (926ms)
- ✓ money this month opens to the payments behind it (25ms)
- ✓ the PDF carries the letterhead and the terms (36ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (16ms)
- ✓ a closing without a quote: + Invoice with the job's details (477ms)
- ✓ its PDF has every part in place, named after the invoice (106ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (519ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (795ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (70ms)
- ✓ Report Klien shows this month's sales from invoices (398ms)
- ✓ a changed form asks before throwing it away (1184ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1564ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (692ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (409ms)
- ✓ add a lead (843ms)
- ✓ a package with its cost shows its margin (709ms)
- ✓ a component goes into the catalog (377ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2777ms)
- ✓ the copied quote carries its items and no cost or vendor (31ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (358ms)
- ✓ the manual item is now a component, with its vendor (362ms)
- ✓ gear you own: its cost per job comes from depreciation (418ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2405ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2004ms)
- ✓ the copied quote carries the Maps link and none of the production costs (52ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (396ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2109ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (335ms)
- ✓ a package with its cost, and this space feeds the sites (758ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1415ms)
- ✓ its own price on the site: the card says by how much (536ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (63ms)
- ✓ sync: the site's price becomes the SalesPal price (476ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (402ms)
- ✓ seed a production-size account (369ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (648ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7592ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (2806ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1731ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2243ms)
- ✓ Beranda opens with its data (332ms)
- ✓ Hunting opens with its data (393ms)
- ✓ Jualan → Leads opens with its data (385ms)
- ✓ Jualan → Penawaran opens with its data (416ms)
- ✓ Jualan → Invoice opens with its data (398ms)
- ✓ Tim → Report Klien opens with its data (457ms)
- ✓ search 200 leads (404ms)
- ✓ find a prospect by ID among 60 (397ms)
- ✓ the month's occupancy opens from one toggle (489ms)
- ✓ search finds a lead by part of its phone number (405ms)
- ✓ quick views and sort answer the daily questions (118ms)
- ✓ follow-up one lead after another, without going back to the list (781ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (397ms)
- ✓ Tambah lead: open, × and last button in reach (800ms)
- ✓ Tambah lead: back closes it and stays in the app (10ms)
- ✓ Jadwal lead: open, × and last button in reach (1850ms)
- ✓ Jadwal lead: back closes it and stays in the app (12ms)
- ✓ Profil lead: open, × and last button in reach (278ms)
- ✓ Profil lead: back closes it and stays in the app (9ms)
- ✓ Ubah data lead: open, × and last button in reach (305ms)
- ✓ Ubah data lead: back closes it and stays in the app (8ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (40ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (11ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (61ms)
- ✓ Profil: back closes it and stays in the app (9ms)
- ✓ Kop & logo: open, × and last button in reach (637ms)
- ✓ Kop & logo: back closes it and stays in the app (8ms)
- ✓ a brand logo fills the letterhead (1135ms)
- ✓ Paket baru: open, × and last button in reach (638ms)
- ✓ Paket baru: back closes it and stays in the app (7ms)
- ✓ Penawaran baru: open, × and last button in reach (628ms)
- ✓ Penawaran baru: back closes it and stays in the app (11ms)
- ✓ Invoice baru: open, × and last button in reach (647ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1080ms)
- ✓ Klien baru: open, × and last button in reach (640ms)
- ✓ Klien baru: back closes it and stays in the app (7ms)
- ✓ Catat outreach: open, × and last button in reach (629ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (630ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (728ms)
- ✓ Bikin guild: back closes it and stays in the app (10ms)
- ✓ Script baru: open, × and last button in reach (986ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (383ms)
- ✓ Quick Pitch: back closes it and stays in the app (10ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (832ms)
- ✓ Radar shows as coming soon (3ms)
- ✓ paste a Threads link fills target and platform (60ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (353ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (48ms)
- ✓ the log row says when it went out and what to do next (114ms)
- ✓ mark it Tertarik and make it a lead (236ms)
- ✓ log a second DM, decline it with a reason (1067ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (147ms)
- ✓ back to Terkirim, Balas cepat closes with its button (50ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (459ms)
- ✓ what you offer comes from the default; their need is never guessed (1011ms)
- ✓ change the daily goal to 25 in a sheet with Batal (1138ms)
- ✓ a name typed by hand drops the last person's link (22ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (132ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1224ms)
- ✓ the new lead is in Leads (355ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1221ms)
- ✓ a post shared from Threads opens as a prospect with its words (639ms)
- ✓ before the message: the post's context and the stage that fits (204ms)
- ✓ their date, as a day, checked against booked jobs (48ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1141ms)
- ✓ an empty stage takes an example, filled in with their need (74ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1013ms)
- ✓ start a session: the bar shows over the page (42ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (810ms)
- ✓ send it for real from the journey; the bar counts it (3099ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2500ms)
- ✓ their page: the answer is marked there, Back returns to their card (1295ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8135ms)
- ✓ Kasih data makes them ETB and a Hot lead (1171ms)
- ✓ the DM log follows the journey (63ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1142ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2550ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2621ms)
- ✓ find a journey by its ID, with its summary (342ms)
- ✓ ending the session leaves a summary (65ms)
- ✓ performa hunter counts the conversion (69ms)
- ✓ the Hot lead is in Leads (348ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (992ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (417ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (652ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (356ms)
- ✓ Batal puts it back on top (109ms)
- ✓ Kirim pengingat on a late bill rests it for two days (165ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (477ms)
- ✓ Report & closing: the month, both funnels, and the full reports (69ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1595ms)
- ✓ the mode is remembered when coming back (315ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (84ms)
- ✓ the bell's popover closes with Escape and a tap outside (60ms)
- ✓ back to Jualan: start hunting from the strip (825ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3615ms)
- ✓ with the workspace picker, the header still fits a 320px phone (37ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (614ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2261ms)
- ✓ and back to Pribadi (1732ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (16ms)
- ✓ the owner signs in (695ms)
- ✓ the member shows as a lead nobody has contacted yet (362ms)
- ✓ the same person claims the offer (15ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (358ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (505ms)
- ✓ and the server refuses them the Google key (38ms)
- ✓ they ask an admin to let them in (64ms)
- ✓ the owner comes in and may search (290ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (997ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2766ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (550ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (507ms)
- ✓ a lead opens with Enter (863ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (48ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (850ms)
- ✓ two names and no seller: it asks who you are instead of guessing (684ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (988ms)
- ✓ a price question can't go out without a real price (189ms)
- ✓ history: both kept, one opened again, all deleted (1838ms)

## ✓ script library and quick pitch

- ✓ sign up (452ms)
- ✓ Script Library shows 8, then more (388ms)
- ✓ no match says so and Reset saringan brings every script back (46ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (497ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (973ms)
- ✓ Quick Pitch opens from the floating button (349ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1465ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (940ms)
- ✓ each member picks their own character (502ms)
- ✓ leader makes a member invite link (131ms)
- ✓ someone else opens the link, signs up, and joins (1003ms)
- ✓ the member logs a chat and closes it (713ms)
- ✓ the member sees only their own row in the team report (22ms)
- ✓ the leader sees the member's deal in the team pipeline (59ms)
- ✓ the leader sets a target and sees progress (442ms)
- ✓ the leader freezes the team report (41ms)
- ✓ the leader saves the team report as a named PDF file (124ms)
- ✓ reopening a frozen team report asks first (385ms)
- ✓ the activity log shows who did what (154ms)
- ✓ the leader hands the member's deal to themself (474ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2734ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2687ms)
- ✓ the leader promotes the member to officer (101ms)
- ✓ removing a member asks first, with Batal (396ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (25ms)
- ✓ a signed-in caller gets past the gate (25ms)
- ✓ sign up: no example leads are written into the account (808ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (740ms)
- ✓ add a client (853ms)
- ✓ log a chat from TikTok with what the customer said (346ms)
- ✓ move it qualified → penawaran → won → lunas (1773ms)
- ✓ a lunas deal with an unknown source asks for it (846ms)
- ✓ add this month's content numbers (350ms)
- ✓ the report joins them: baseline month, source, unknown row (66ms)
- ✓ freeze it and get a WhatsApp link (57ms)
- ✓ the monthly report saves as a PDF named after it (117ms)
- ✓ reopening a frozen report asks first (395ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1196ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (755ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8225ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (672ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2481ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1015ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (746ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (694ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (814ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (967ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3157ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2393ms)
- ✓ answered on its own screen: never asked twice (1796ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1014ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1041ms)
- ✓ the code becomes a token that reads, and is refused a write (55ms)
- ✓ Cabut on Akses AI ends the token at once (289ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (570ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1540ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1187ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1061ms)
