# Flow test report — 2026-12-31 00:08

38/39 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 16 / 19 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 22 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 20 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 16 / 29 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 20 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 25 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 18 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 23 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 33 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 31 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 25 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 19 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 27 / 62 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 31 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 22 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 27 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 28 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 0 | 0 / 0 ms | — |
| access: invite-only, and who may spend the Google key | 21 | 16 / 17 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 35 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 24 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 19 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 25 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 31 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 30 / 56 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 18 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 17 ms | 6/6 clean |

All taps: 1307, p75 16 ms, p95 21 ms, max 62 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1716ms)
- ✓ Beranda opens Cari bisnis (34ms)
- ✓ a search shows each business with its weak spots (91ms)
- ✓ the opening message names them and their weak spot (41ms)
- ✓ save as leads, once (185ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (230ms)
- ✓ the Excel template downloads with its columns (181ms)
- ✓ the filled template imports itself (579ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (291ms)
- ✓ the quote follows the name and the package (54ms)
- ✓ the showcase tabs switch (50ms)
- ✓ Mulai gratis leads to the login (58ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (218ms)
- ✓ create an account with email (328ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (8ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (472ms)
- ✓ Beranda shows "Perlu ditindak" (321ms)
- ✓ Hunting shows "Kalender aktivitas" (349ms)
- ✓ Jualan → Leads shows "Belum ada lead" (363ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (359ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (349ms)
- ✓ Jualan → Paket shows "Paket & Harga" (363ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (356ms)
- ✓ Tim → Guild shows "Belum ikut guild" (363ms)
- ✓ Tim → Report Klien shows "Report Klien" (364ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (365ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (359ms)
- ✓ Tim → Rejection Log shows "Rejection" (362ms)
- ✓ Belajar → Script Library shows "Script Library" (361ms)
- ✓ Belajar → Simulator shows "Simulator" (357ms)
- ✓ Belajar → AI Playbook shows "Playbook" (351ms)
- ✓ each tab says in one line what it's for, once (1059ms)
- ✓ no sideways scroll on any of them, also at 320px (10389ms)
- ✓ dark mode toggles (329ms)
- ✓ pick a profile picture; the header shows it (848ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (416ms)
- ✓ Simpan with no name says what is missing, Batal closes (846ms)
- ✓ add a lead worth 5jt (847ms)
- ✓ search finds it by status (18ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (53ms)
- ✓ open it and schedule a follow-up tomorrow (1588ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (331ms)
- ✓ fill the profile by hand and get the script for that customer (1319ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1524ms)
- ✓ the follow-up shows in Perlu Ditindak (321ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (996ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1589ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2204ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1480ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (258ms)
- ✓ Kirim ke … still makes a new target from that name (113ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (998ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3913ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1453ms)
- ✓ the default comes first, and it's what Pesan puts in (4707ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1909ms)
- ✓ contacted outside the app: marked by hand, with Batal (417ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1351ms)
- ✓ a script can be tagged for a type of business (1512ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1767ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3029ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (700ms)
- ✓ the chat is in Outreach (594ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2235ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (427ms)
- ✓ share a chat export the way Android's share sheet does (318ms)
- ✓ make it a new lead and keep the summary (413ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1298ms)
- ✓ the lead has no location yet (34ms)
- ✓ search the address and pick the result (1517ms)
- ✓ move the pin on the map (372ms)
- ✓ paste a Google Maps link: the point is read on the phone (437ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (438ms)
- ✓ a Maps share fills name, number, address and the point (1883ms)
- ✓ a website fills only what's empty; the typed name stays (1118ms)
- ✓ the same WhatsApp number offers the lead that's already there (783ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (814ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1621ms)
- ✓ Manual: what's typed stays across the ways and a close (2184ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2270ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2328ms)
- ✓ results and picks survive a trip to another way; no second paid search (85ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1723ms)
- ✓ at 320 px the four ways fit without sideways scroll (324ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (520ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1329ms)
- ✓ no number: the card says so and asks for it (478ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (509ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1695ms)
- ✓ search finds the customer by the offer's number (364ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (662ms)
- ✓ walk the day (14802ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (829ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2296ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1689ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1352ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (417ms)
- ✓ add a lead (843ms)
- ✓ fill in Info bisnis (937ms)
- ✓ add a package (318ms)
- ✓ create a quote for the lead from the package (661ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (739ms)
- ✓ signing is marked by hand, then the quote is accepted (111ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3036ms)
- ✓ a sent quote keeps the letterhead it went out with (2300ms)
- ✓ accepting closed the lead (361ms)
- ✓ raise the DP invoice: one term, as a draft (1455ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (979ms)
- ✓ money in issues the draft and settles the DP term (412ms)
- ✓ the quote shows what's received and what's left (358ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (881ms)
- ✓ money this month opens to the payments behind it (15ms)
- ✓ the PDF carries the letterhead and the terms (40ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (18ms)
- ✓ a closing without a quote: + Invoice with the job's details (451ms)
- ✓ its PDF has every part in place, named after the invoice (120ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (514ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (901ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (55ms)
- ✓ Report Klien shows this month's sales from invoices (382ms)
- ✓ a changed form asks before throwing it away (1082ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1567ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (696ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (399ms)
- ✓ add a lead (848ms)
- ✓ a package with its cost shows its margin (715ms)
- ✓ a component goes into the catalog (374ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2590ms)
- ✓ the copied quote carries its items and no cost or vendor (29ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (341ms)
- ✓ the manual item is now a component, with its vendor (357ms)
- ✓ gear you own: its cost per job comes from depreciation (521ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2410ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1609ms)
- ✓ the copied quote carries the Maps link and none of the production costs (42ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (414ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2133ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (329ms)
- ✓ a package with its cost, and this space feeds the sites (760ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1414ms)
- ✓ its own price on the site: the card says by how much (509ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (69ms)
- ✓ sync: the site's price becomes the SalesPal price (563ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (471ms)
- ✓ seed a production-size account (380ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (667ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (6890ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3160ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1690ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2327ms)
- ✓ Beranda opens with its data (324ms)
- ✓ Hunting opens with its data (385ms)
- ✓ Jualan → Leads opens with its data (383ms)
- ✓ Jualan → Penawaran opens with its data (377ms)
- ✓ Jualan → Invoice opens with its data (386ms)
- ✓ Tim → Report Klien opens with its data (462ms)
- ✓ search 200 leads (415ms)
- ✓ find a prospect by ID among 60 (400ms)
- ✓ the month's occupancy opens from one toggle (480ms)
- ✓ search finds a lead by part of its phone number (413ms)
- ✓ quick views and sort answer the daily questions (102ms)
- ✓ follow-up one lead after another, without going back to the list (669ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (453ms)
- ✓ Tambah lead: open, × and last button in reach (816ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (2391ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (293ms)
- ✓ Profil lead: back closes it and stays in the app (15ms)
- ✓ Ubah data lead: open, × and last button in reach (278ms)
- ✓ Ubah data lead: back closes it and stays in the app (9ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (43ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (59ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (638ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (790ms)
- ✓ Paket baru: open, × and last button in reach (632ms)
- ✓ Paket baru: back closes it and stays in the app (10ms)
- ✓ Penawaran baru: open, × and last button in reach (637ms)
- ✓ Penawaran baru: back closes it and stays in the app (13ms)
- ✓ Invoice baru: open, × and last button in reach (642ms)
- ✓ Invoice baru: back closes it and stays in the app (8ms)
- ✓ typing in the invoice form keeps the field focused (1157ms)
- ✓ Klien baru: open, × and last button in reach (638ms)
- ✓ Klien baru: back closes it and stays in the app (13ms)
- ✓ Catat outreach: open, × and last button in reach (640ms)
- ✓ Catat outreach: back closes it and stays in the app (7ms)
- ✓ Catat penolakan: open, × and last button in reach (633ms)
- ✓ Catat penolakan: back closes it and stays in the app (7ms)
- ✓ Bikin guild: open, × and last button in reach (734ms)
- ✓ Bikin guild: back closes it and stays in the app (29ms)
- ✓ Script baru: open, × and last button in reach (978ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (373ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (799ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (64ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (356ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (56ms)
- ✓ the log row says when it went out and what to do next (112ms)
- ✓ mark it Tertarik and make it a lead (229ms)
- ✓ log a second DM, decline it with a reason (1093ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (148ms)
- ✓ back to Terkirim, Balas cepat closes with its button (37ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (460ms)
- ✓ what you offer comes from the default; their need is never guessed (1019ms)
- ✓ change the daily goal to 25 in a sheet with Batal (910ms)
- ✓ a name typed by hand drops the last person's link (23ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (117ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1233ms)
- ✓ the new lead is in Leads (351ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (820ms)
- ✓ a post shared from Threads opens as a prospect with its words (666ms)
- ✓ before the message: the post's context and the stage that fits (207ms)
- ✓ their date, as a day, checked against booked jobs (52ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1200ms)
- ✓ an empty stage takes an example, filled in with their need (78ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1028ms)
- ✓ start a session: the bar shows over the page (41ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (787ms)
- ✓ send it for real from the journey; the bar counts it (3086ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2376ms)
- ✓ their page: the answer is marked there, Back returns to their card (1289ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8249ms)
- ✓ Kasih data makes them ETB and a Hot lead (1157ms)
- ✓ the DM log follows the journey (63ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1100ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2557ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2582ms)
- ✓ find a journey by its ID, with its summary (443ms)
- ✓ ending the session leaves a summary (63ms)
- ✓ performa hunter counts the conversion (68ms)
- ✓ the Hot lead is in Leads (356ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (962ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (407ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (671ms)
- ✓ the most money due is Paling mendesak; the rest by date (15ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (290ms)
- ✓ Batal puts it back on top (204ms)
- ✓ Kirim pengingat on a late bill rests it for two days (171ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (461ms)
- ✓ Report & closing: the month, both funnels, and the full reports (108ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1212ms)
- ✓ the mode is remembered when coming back (325ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (67ms)
- ✓ the bell's popover closes with Escape and a tap outside (55ms)
- ✓ back to Jualan: start hunting from the strip (436ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3340ms)
- ✓ with the workspace picker, the header still fits a 320px phone (35ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (592ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2263ms)
- ✓ and back to Pribadi (1729ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (20ms)
- ✓ the owner signs in (344ms)
- ✓ the member shows as a lead nobody has contacted yet (356ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (5ms)
- ✓ Dari mana uangnya lists the campaign (346ms)

## ✗ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- **✗ a lead signed by someone else is refused** — expected 401, got 503 · at `about:blank` · screenshot `out/website-leads-via-AgenticWhale-signed-lead-lands-in-Leads-unsigned-is-refused-1.png`

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (480ms)
- ✓ and the server refuses them the Google key (35ms)
- ✓ they ask an admin to let them in (69ms)
- ✓ the owner comes in and may search (275ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (969ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2805ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (526ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (421ms)
- ✓ a lead opens with Enter (881ms)
- ✓ Escape closes it and focus returns to what opened it (14ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (45ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (865ms)
- ✓ two names and no seller: it asks who you are instead of guessing (678ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (998ms)
- ✓ a price question can't go out without a real price (168ms)
- ✓ history: both kept, one opened again, all deleted (1821ms)

## ✓ script library and quick pitch

- ✓ sign up (451ms)
- ✓ Script Library shows 8, then more (390ms)
- ✓ no match says so and Reset saringan brings every script back (49ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (494ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (970ms)
- ✓ Quick Pitch opens from the floating button (328ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1389ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (927ms)
- ✓ each member picks their own character (489ms)
- ✓ leader makes a member invite link (130ms)
- ✓ someone else opens the link, signs up, and joins (984ms)
- ✓ the member logs a chat and closes it (833ms)
- ✓ the member sees only their own row in the team report (32ms)
- ✓ the leader sees the member's deal in the team pipeline (61ms)
- ✓ the leader sets a target and sees progress (455ms)
- ✓ the leader freezes the team report (38ms)
- ✓ the leader saves the team report as a named PDF file (128ms)
- ✓ reopening a frozen team report asks first (390ms)
- ✓ the activity log shows who did what (147ms)
- ✓ the leader hands the member's deal to themself (456ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2752ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2663ms)
- ✓ the leader promotes the member to officer (112ms)
- ✓ removing a member asks first, with Batal (380ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (28ms)
- ✓ a signed-in caller gets past the gate (22ms)
- ✓ sign up: no example leads are written into the account (810ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (444ms)
- ✓ add a client (846ms)
- ✓ log a chat from TikTok with what the customer said (447ms)
- ✓ move it qualified → penawaran → won → lunas (1756ms)
- ✓ a lunas deal with an unknown source asks for it (840ms)
- ✓ add this month's content numbers (354ms)
- ✓ the report joins them: baseline month, source, unknown row (54ms)
- ✓ freeze it and get a WhatsApp link (44ms)
- ✓ the monthly report saves as a PDF named after it (127ms)
- ✓ reopening a frozen report asks first (390ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1162ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (848ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8588ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (723ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2491ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1037ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (755ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (694ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (825ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (949ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3000ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2392ms)
- ✓ answered on its own screen: never asked twice (1795ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (999ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1081ms)
- ✓ the code becomes a token that reads, and is refused a write (69ms)
- ✓ Cabut on Akses AI ends the token at once (287ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (518ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1580ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1191ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1027ms)
