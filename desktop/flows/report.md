# Flow test report — 2026-12-26 10:27

38/38 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 25 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 67 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 98 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 31 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 25 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 16 / 52 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 74 / 74 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 18 / 51 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 37 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 77 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 50 / 84 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 81 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 19 / 44 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 63 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 17 / 64 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 30 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 40 / 114 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 42 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 33 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 34 / 69 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 19 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 40 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 30 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 21 / 99 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 14 / 33 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 18 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 42 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 16 / 55 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 19 / 23 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 39 / 65 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 38 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 56 ms | 6/6 clean |

All taps: 1306, p75 17 ms, p95 44 ms, max 114 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2389ms)
- ✓ Beranda opens Cari bisnis (82ms)
- ✓ a search shows each business with its weak spots (102ms)
- ✓ the opening message names them and their weak spot (29ms)
- ✓ save as leads, once (316ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (401ms)
- ✓ the Excel template downloads with its columns (274ms)
- ✓ the filled template imports itself (800ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (259ms)
- ✓ the quote follows the name and the package (58ms)
- ✓ the showcase tabs switch (47ms)
- ✓ Mulai gratis leads to the login (48ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (199ms)
- ✓ create an account with email (347ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (7ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (439ms)
- ✓ Beranda shows "Perlu ditindak" (319ms)
- ✓ Hunting shows "Kalender aktivitas" (360ms)
- ✓ Jualan → Leads shows "Belum ada lead" (384ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (368ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (356ms)
- ✓ Jualan → Paket shows "Paket & Harga" (369ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (387ms)
- ✓ Tim → Guild shows "Belum ikut guild" (366ms)
- ✓ Tim → Report Klien shows "Report Klien" (367ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (360ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (359ms)
- ✓ Tim → Rejection Log shows "Rejection" (361ms)
- ✓ Belajar → Script Library shows "Script Library" (403ms)
- ✓ Belajar → Simulator shows "Simulator" (361ms)
- ✓ Belajar → AI Playbook shows "Playbook" (361ms)
- ✓ each tab says in one line what it's for, once (1135ms)
- ✓ no sideways scroll on any of them, also at 320px (10574ms)
- ✓ dark mode toggles (445ms)
- ✓ pick a profile picture; the header shows it (858ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (442ms)
- ✓ Simpan with no name says what is missing, Batal closes (834ms)
- ✓ add a lead worth 5jt (834ms)
- ✓ search finds it by status (17ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (51ms)
- ✓ open it and schedule a follow-up tomorrow (1795ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (638ms)
- ✓ fill the profile by hand and get the script for that customer (1449ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1721ms)
- ✓ the follow-up shows in Perlu Ditindak (325ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1056ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1555ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2201ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1628ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (279ms)
- ✓ Kirim ke … still makes a new target from that name (116ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1129ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4161ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1804ms)
- ✓ the default comes first, and it's what Pesan puts in (5023ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1556ms)
- ✓ contacted outside the app: marked by hand, with Batal (548ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1360ms)
- ✓ a script can be tagged for a type of business (1499ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1242ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3382ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (716ms)
- ✓ the chat is in Outreach (613ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2274ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (428ms)
- ✓ share a chat export the way Android's share sheet does (349ms)
- ✓ make it a new lead and keep the summary (517ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1475ms)
- ✓ the lead has no location yet (42ms)
- ✓ search the address and pick the result (1877ms)
- ✓ move the pin on the map (469ms)
- ✓ paste a Google Maps link: the point is read on the phone (401ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (430ms)
- ✓ a Maps share fills name, number, address and the point (2094ms)
- ✓ a website fills only what's empty; the typed name stays (1116ms)
- ✓ the same WhatsApp number offers the lead that's already there (755ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (932ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1965ms)
- ✓ Manual: what's typed stays across the ways and a close (2536ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2666ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2811ms)
- ✓ results and picks survive a trip to another way; no second paid search (137ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2416ms)
- ✓ at 320 px the four ways fit without sideways scroll (349ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (602ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1457ms)
- ✓ no number: the card says so and asks for it (472ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (255ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1806ms)
- ✓ search finds the customer by the offer's number (375ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (724ms)
- ✓ walk the day (15049ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (890ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2532ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (2014ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1469ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (426ms)
- ✓ add a lead (878ms)
- ✓ fill in Info bisnis (880ms)
- ✓ add a package (347ms)
- ✓ create a quote for the lead from the package (712ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (869ms)
- ✓ signing is marked by hand, then the quote is accepted (108ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3565ms)
- ✓ a sent quote keeps the letterhead it went out with (2291ms)
- ✓ accepting closed the lead (353ms)
- ✓ raise the DP invoice: one term, as a draft (1482ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1046ms)
- ✓ money in issues the draft and settles the DP term (371ms)
- ✓ the quote shows what's received and what's left (359ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (954ms)
- ✓ money this month opens to the payments behind it (31ms)
- ✓ the PDF carries the letterhead and the terms (43ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (16ms)
- ✓ a closing without a quote: + Invoice with the job's details (563ms)
- ✓ its PDF has every part in place, named after the invoice (207ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (668ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (851ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (149ms)
- ✓ Report Klien shows this month's sales from invoices (409ms)
- ✓ a changed form asks before throwing it away (760ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1488ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (688ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (456ms)
- ✓ add a lead (871ms)
- ✓ a package with its cost shows its margin (715ms)
- ✓ a component goes into the catalog (368ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2539ms)
- ✓ the copied quote carries its items and no cost or vendor (26ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (458ms)
- ✓ the manual item is now a component, with its vendor (368ms)
- ✓ gear you own: its cost per job comes from depreciation (462ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2217ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2176ms)
- ✓ the copied quote carries the Maps link and none of the production costs (33ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (416ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2366ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (333ms)
- ✓ a package with its cost, and this space feeds the sites (789ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1486ms)
- ✓ its own price on the site: the card says by how much (488ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (98ms)
- ✓ sync: the site's price becomes the SalesPal price (425ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (417ms)
- ✓ seed a production-size account (542ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (644ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (8008ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3511ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2463ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (3150ms)
- ✓ Beranda opens with its data (328ms)
- ✓ Hunting opens with its data (428ms)
- ✓ Jualan → Leads opens with its data (425ms)
- ✓ Jualan → Penawaran opens with its data (400ms)
- ✓ Jualan → Invoice opens with its data (414ms)
- ✓ Tim → Report Klien opens with its data (491ms)
- ✓ search 200 leads (445ms)
- ✓ find a prospect by ID among 60 (426ms)
- ✓ the month's occupancy opens from one toggle (562ms)
- ✓ search finds a lead by part of its phone number (425ms)
- ✓ quick views and sort answer the daily questions (123ms)
- ✓ follow-up one lead after another, without going back to the list (881ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (437ms)
- ✓ Tambah lead: open, × and last button in reach (792ms)
- ✓ Tambah lead: back closes it and stays in the app (14ms)
- ✓ Jadwal lead: open, × and last button in reach (1877ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (300ms)
- ✓ Profil lead: back closes it and stays in the app (9ms)
- ✓ Ubah data lead: open, × and last button in reach (311ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (40ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (210ms)
- ✓ Profil: open, × and last button in reach (51ms)
- ✓ Profil: back closes it and stays in the app (8ms)
- ✓ Kop & logo: open, × and last button in reach (742ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (773ms)
- ✓ Paket baru: open, × and last button in reach (623ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (657ms)
- ✓ Penawaran baru: back closes it and stays in the app (34ms)
- ✓ Invoice baru: open, × and last button in reach (653ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1101ms)
- ✓ Klien baru: open, × and last button in reach (740ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (698ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (695ms)
- ✓ Catat penolakan: back closes it and stays in the app (9ms)
- ✓ Bikin guild: open, × and last button in reach (705ms)
- ✓ Bikin guild: back closes it and stays in the app (10ms)
- ✓ Script baru: open, × and last button in reach (912ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (423ms)
- ✓ Quick Pitch: back closes it and stays in the app (9ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (833ms)
- ✓ Radar shows as coming soon (5ms)
- ✓ paste a Threads link fills target and platform (60ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (371ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (79ms)
- ✓ the log row says when it went out and what to do next (173ms)
- ✓ mark it Tertarik and make it a lead (198ms)
- ✓ log a second DM, decline it with a reason (1053ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (198ms)
- ✓ back to Terkirim, Balas cepat closes with its button (32ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (501ms)
- ✓ what you offer comes from the default; their need is never guessed (807ms)
- ✓ change the daily goal to 25 in a sheet with Batal (827ms)
- ✓ a name typed by hand drops the last person's link (24ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (154ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1483ms)
- ✓ the new lead is in Leads (378ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (889ms)
- ✓ a post shared from Threads opens as a prospect with its words (738ms)
- ✓ before the message: the post's context and the stage that fits (309ms)
- ✓ their date, as a day, checked against booked jobs (104ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1353ms)
- ✓ an empty stage takes an example, filled in with their need (94ms)
- ✓ a new template shows its stage, the words it can use, and a preview (957ms)
- ✓ start a session: the bar shows over the page (41ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (843ms)
- ✓ send it for real from the journey; the bar counts it (3499ms)
- ✓ they answer: the reply goes in the history, then Tertarik (1854ms)
- ✓ their page: the answer is marked there, Back returns to their card (849ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8192ms)
- ✓ Kasih data makes them ETB and a Hot lead (1339ms)
- ✓ the DM log follows the journey (89ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1550ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1526ms)
- ✓ pasted from the bar; asking not to be contacted locks them (1518ms)
- ✓ find a journey by its ID, with its summary (132ms)
- ✓ ending the session leaves a summary (130ms)
- ✓ performa hunter counts the conversion (91ms)
- ✓ the Hot lead is in Leads (379ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (985ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (450ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (643ms)
- ✓ the most money due is Paling mendesak; the rest by date (20ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (429ms)
- ✓ Batal puts it back on top (196ms)
- ✓ Kirim pengingat on a late bill rests it for two days (173ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (437ms)
- ✓ Report & closing: the month, both funnels, and the full reports (111ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1118ms)
- ✓ the mode is remembered when coming back (323ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (117ms)
- ✓ the bell's popover closes with Escape and a tap outside (72ms)
- ✓ back to Jualan: start hunting from the strip (474ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3507ms)
- ✓ with the workspace picker, the header still fits a 320px phone (56ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (756ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2400ms)
- ✓ and back to Pribadi (1784ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (17ms)
- ✓ the owner signs in (347ms)
- ✓ the member shows as a lead nobody has contacted yet (393ms)
- ✓ the same person claims the offer (14ms)
- ✓ it becomes one lead that wrote in, not two (6ms)
- ✓ Dari mana uangnya lists the campaign (356ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (457ms)
- ✓ and the server refuses them the Google key (36ms)
- ✓ they ask an admin to let them in (68ms)
- ✓ the owner comes in and may search (302ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1042ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2902ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (557ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (443ms)
- ✓ a lead opens with Enter (882ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (71ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (873ms)
- ✓ two names and no seller: it asks who you are instead of guessing (682ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1148ms)
- ✓ a price question can't go out without a real price (116ms)
- ✓ history: both kept, one opened again, all deleted (1372ms)

## ✓ script library and quick pitch

- ✓ sign up (438ms)
- ✓ Script Library shows 8, then more (407ms)
- ✓ no match says so and Reset saringan brings every script back (92ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (557ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (338ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1399ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (902ms)
- ✓ each member picks their own character (447ms)
- ✓ leader makes a member invite link (134ms)
- ✓ someone else opens the link, signs up, and joins (1094ms)
- ✓ the member logs a chat and closes it (963ms)
- ✓ the member sees only their own row in the team report (33ms)
- ✓ the leader sees the member's deal in the team pipeline (69ms)
- ✓ the leader sets a target and sees progress (429ms)
- ✓ the leader freezes the team report (44ms)
- ✓ the leader saves the team report as a named PDF file (165ms)
- ✓ reopening a frozen team report asks first (328ms)
- ✓ the activity log shows who did what (166ms)
- ✓ the leader hands the member's deal to themself (515ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (3013ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2805ms)
- ✓ the leader promotes the member to officer (118ms)
- ✓ removing a member asks first, with Batal (336ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (30ms)
- ✓ a signed-in caller gets past the gate (24ms)
- ✓ sign up: no example leads are written into the account (869ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (436ms)
- ✓ add a client (730ms)
- ✓ log a chat from TikTok with what the customer said (415ms)
- ✓ move it qualified → penawaran → won → lunas (1501ms)
- ✓ a lunas deal with an unknown source asks for it (683ms)
- ✓ add this month's content numbers (442ms)
- ✓ the report joins them: baseline month, source, unknown row (68ms)
- ✓ freeze it and get a WhatsApp link (57ms)
- ✓ the monthly report saves as a PDF named after it (174ms)
- ✓ reopening a frozen report asks first (307ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1172ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (807ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9044ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (713ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2937ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1030ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (790ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (722ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (877ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1002ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3134ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2464ms)
- ✓ answered on its own screen: never asked twice (1831ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1108ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1100ms)
- ✓ the code becomes a token that reads, and is refused a write (63ms)
- ✓ Cabut on Akses AI ends the token at once (383ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (563ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1645ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1207ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1209ms)
