# Flow test report — 2026-12-26 08:48

37/37 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 17 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 14 / 27 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 30 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 31 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 25 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 46 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 38 / 38 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 21 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 15 / 29 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 30 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 86 | 18 / 49 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 18 / 49 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 123 | 15 / 44 ms | 26/26 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 43 | 15 / 24 ms | 16/16 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 36 / 93 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 21 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 23 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 44 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 21 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 14 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 14 / 19 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 52 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 24 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 21 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 14 / 37 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 14 / 14 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 30 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 29 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 45 / 77 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 29 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |

All taps: 1272, p75 15 ms, p95 29 ms, max 93 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2832ms)
- ✓ Beranda opens Cari bisnis (44ms)
- ✓ a search shows each business with its weak spots (110ms)
- ✓ the opening message names them and their weak spot (38ms)
- ✓ save as leads, once (289ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (368ms)
- ✓ the Excel template downloads with its columns (267ms)
- ✓ the filled template imports itself (598ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (209ms)
- ✓ the quote follows the name and the package (60ms)
- ✓ the showcase tabs switch (47ms)
- ✓ Mulai gratis leads to the login (57ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (193ms)
- ✓ create an account with email (340ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (8ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (491ms)
- ✓ Beranda shows "Perlu ditindak" (336ms)
- ✓ Hunting shows "Kalender aktivitas" (355ms)
- ✓ Jualan → Leads shows "Belum ada lead" (376ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (365ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (366ms)
- ✓ Jualan → Paket shows "Paket & Harga" (362ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (368ms)
- ✓ Tim → Guild shows "Belum ikut guild" (352ms)
- ✓ Tim → Report Klien shows "Report Klien" (371ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (359ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (356ms)
- ✓ Tim → Rejection Log shows "Rejection" (365ms)
- ✓ Belajar → Script Library shows "Script Library" (377ms)
- ✓ Belajar → Simulator shows "Simulator" (363ms)
- ✓ Belajar → AI Playbook shows "Playbook" (360ms)
- ✓ each tab says in one line what it's for, once (1100ms)
- ✓ no sideways scroll on any of them, also at 320px (10525ms)
- ✓ dark mode toggles (341ms)
- ✓ pick a profile picture; the header shows it (780ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (460ms)
- ✓ Simpan with no name says what is missing, Batal closes (812ms)
- ✓ add a lead worth 5jt (878ms)
- ✓ search finds it by status (21ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (48ms)
- ✓ open it and schedule a follow-up tomorrow (1604ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (343ms)
- ✓ fill the profile by hand and get the script for that customer (1272ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1554ms)
- ✓ the follow-up shows in Perlu Ditindak (331ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1558ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1516ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2190ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1725ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (275ms)
- ✓ Kirim ke … still makes a new target from that name (124ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1209ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4323ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1750ms)
- ✓ the default comes first, and it's what Pesan puts in (5514ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1936ms)
- ✓ contacted outside the app: marked by hand, with Batal (438ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1347ms)
- ✓ a script can be tagged for a type of business (1578ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1791ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3514ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (632ms)
- ✓ the chat is in Outreach (627ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2863ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (436ms)
- ✓ share a chat export the way Android's share sheet does (363ms)
- ✓ make it a new lead and keep the summary (473ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1362ms)
- ✓ the lead has no location yet (43ms)
- ✓ search the address and pick the result (1768ms)
- ✓ move the pin on the map (415ms)
- ✓ paste a Google Maps link: the point is read on the phone (453ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (431ms)
- ✓ a Maps share fills name, number, address and the point (2086ms)
- ✓ a website fills only what's empty; the typed name stays (1143ms)
- ✓ the same WhatsApp number offers the lead that's already there (797ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (912ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1997ms)
- ✓ Manual: what's typed stays across the ways and a close (2531ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2647ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2633ms)
- ✓ results and picks survive a trip to another way; no second paid search (109ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2334ms)
- ✓ at 320 px the four ways fit without sideways scroll (333ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (579ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (8895ms)
- ✓ no number: the card says so and asks for it (481ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (539ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1962ms)
- ✓ search finds the customer by the offer's number (373ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (783ms)
- ✓ walk the day (15893ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (850ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2418ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (2105ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1568ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (420ms)
- ✓ add a lead (869ms)
- ✓ fill in Info bisnis (881ms)
- ✓ add a package (317ms)
- ✓ create a quote for the lead from the package (717ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (822ms)
- ✓ signing is marked by hand, then the quote is accepted (120ms)
- ✓ a sent quote keeps the letterhead it went out with (2284ms)
- ✓ accepting closed the lead (364ms)
- ✓ raise the DP invoice: one term, as a draft (1477ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1014ms)
- ✓ money in issues the draft and settles the DP term (315ms)
- ✓ the quote shows what's received and what's left (357ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (859ms)
- ✓ money this month opens to the payments behind it (20ms)
- ✓ the PDF carries the letterhead and the terms (49ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (31ms)
- ✓ a closing without a quote: + Invoice with the job's details (510ms)
- ✓ its PDF has every part in place, named after the invoice (113ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (583ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (747ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (96ms)
- ✓ Report Klien shows this month's sales from invoices (439ms)
- ✓ a changed form asks before throwing it away (1024ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1628ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (659ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (421ms)
- ✓ add a lead (777ms)
- ✓ a package with its cost shows its margin (762ms)
- ✓ a component goes into the catalog (389ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (3014ms)
- ✓ the copied quote carries its items and no cost or vendor (31ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (390ms)
- ✓ the manual item is now a component, with its vendor (361ms)
- ✓ gear you own: its cost per job comes from depreciation (432ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2728ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2038ms)
- ✓ the copied quote carries the Maps link and none of the production costs (31ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (371ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (333ms)
- ✓ a package with its cost, and this space feeds the sites (824ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1767ms)
- ✓ its own price on the site: the card says by how much (532ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (86ms)
- ✓ sync: the site's price becomes the SalesPal price (474ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (455ms)
- ✓ seed a production-size account (527ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (748ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (8574ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3721ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2165ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (3006ms)
- ✓ Beranda opens with its data (342ms)
- ✓ Hunting opens with its data (432ms)
- ✓ Jualan → Leads opens with its data (425ms)
- ✓ Jualan → Penawaran opens with its data (397ms)
- ✓ Jualan → Invoice opens with its data (412ms)
- ✓ Tim → Report Klien opens with its data (519ms)
- ✓ search 200 leads (438ms)
- ✓ find a prospect by ID among 60 (447ms)
- ✓ the month's occupancy opens from one toggle (556ms)
- ✓ search finds a lead by part of its phone number (449ms)
- ✓ quick views and sort answer the daily questions (163ms)
- ✓ follow-up one lead after another, without going back to the list (928ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (442ms)
- ✓ Tambah lead: open, × and last button in reach (817ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (2443ms)
- ✓ Jadwal lead: back closes it and stays in the app (11ms)
- ✓ Profil lead: open, × and last button in reach (326ms)
- ✓ Profil lead: back closes it and stays in the app (14ms)
- ✓ Ubah data lead: open, × and last button in reach (307ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (39ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (213ms)
- ✓ Profil: open, × and last button in reach (66ms)
- ✓ Profil: back closes it and stays in the app (11ms)
- ✓ Kop & logo: open, × and last button in reach (653ms)
- ✓ Kop & logo: back closes it and stays in the app (12ms)
- ✓ a brand logo fills the letterhead (699ms)
- ✓ Paket baru: open, × and last button in reach (630ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (667ms)
- ✓ Penawaran baru: back closes it and stays in the app (9ms)
- ✓ Invoice baru: open, × and last button in reach (647ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1187ms)
- ✓ Klien baru: open, × and last button in reach (661ms)
- ✓ Klien baru: back closes it and stays in the app (8ms)
- ✓ Catat outreach: open, × and last button in reach (640ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (638ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (637ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (1012ms)
- ✓ Script baru: back closes it and stays in the app (12ms)
- ✓ Quick Pitch: open, × and last button in reach (385ms)
- ✓ Quick Pitch: back closes it and stays in the app (11ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (805ms)
- ✓ Radar shows as coming soon (7ms)
- ✓ paste a Threads link fills target and platform (85ms)
- ✓ nothing floats over the Kirim WA button (5ms)
- ✓ copy a template: nothing is logged until you say it went out (363ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (53ms)
- ✓ the log row says when it went out and what to do next (164ms)
- ✓ mark it Tertarik and make it a lead (256ms)
- ✓ log a second DM, decline it with a reason (1021ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (179ms)
- ✓ back to Terkirim, Balas cepat closes with its button (39ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (496ms)
- ✓ what you offer comes from the default; their need is never guessed (921ms)
- ✓ change the daily goal to 25 in a sheet with Batal (815ms)
- ✓ a name typed by hand drops the last person's link (24ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (152ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1502ms)
- ✓ the new lead is in Leads (362ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (823ms)
- ✓ a post shared from Threads opens as a prospect with its words (693ms)
- ✓ before the message: the post's context and the stage that fits (238ms)
- ✓ their date, as a day, checked against booked jobs (78ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1402ms)
- ✓ an empty stage takes an example, filled in with their need (82ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1037ms)
- ✓ start a session: the bar shows over the page (52ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (886ms)
- ✓ send it for real from the journey; the bar counts it (3017ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2322ms)
- ✓ their page: the answer is marked there, Back returns to their card (1086ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8209ms)
- ✓ Kasih data makes them ETB and a Hot lead (1300ms)
- ✓ the DM log follows the journey (83ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1087ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2500ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2582ms)
- ✓ find a journey by its ID, with its summary (334ms)
- ✓ ending the session leaves a summary (69ms)
- ✓ performa hunter counts the conversion (68ms)
- ✓ the Hot lead is in Leads (362ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1021ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (448ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (631ms)
- ✓ the most money due is Paling mendesak; the rest by date (21ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (337ms)
- ✓ Batal puts it back on top (113ms)
- ✓ Kirim pengingat on a late bill rests it for two days (164ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (451ms)
- ✓ Report & closing: the month, both funnels, and the full reports (93ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1252ms)
- ✓ the mode is remembered when coming back (319ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (99ms)
- ✓ the bell's popover closes with Escape and a tap outside (79ms)
- ✓ back to Jualan: start hunting from the strip (437ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3408ms)
- ✓ with the workspace picker, the header still fits a 320px phone (45ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (726ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2261ms)
- ✓ and back to Pribadi (2222ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (19ms)
- ✓ the owner signs in (314ms)
- ✓ the member shows as a lead nobody has contacted yet (356ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (6ms)
- ✓ Dari mana uangnya lists the campaign (361ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (468ms)
- ✓ and the server refuses them the Google key (40ms)
- ✓ they ask an admin to let them in (69ms)
- ✓ the owner comes in and may search (307ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1022ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2717ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (546ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (486ms)
- ✓ a lead opens with Enter (804ms)
- ✓ Escape closes it and focus returns to what opened it (13ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (69ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (839ms)
- ✓ two names and no seller: it asks who you are instead of guessing (722ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1207ms)
- ✓ a price question can't go out without a real price (175ms)
- ✓ history: both kept, one opened again, all deleted (1832ms)

## ✓ script library and quick pitch

- ✓ sign up (415ms)
- ✓ Script Library shows 8, then more (402ms)
- ✓ no match says so and Reset saringan brings every script back (60ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (549ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (978ms)
- ✓ Quick Pitch opens from the floating button (337ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1285ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (1035ms)
- ✓ each member picks their own character (400ms)
- ✓ leader makes a member invite link (124ms)
- ✓ someone else opens the link, signs up, and joins (1107ms)
- ✓ the member logs a chat and closes it (740ms)
- ✓ the member sees only their own row in the team report (30ms)
- ✓ the leader sees the member's deal in the team pipeline (61ms)
- ✓ the leader sets a target and sees progress (369ms)
- ✓ the leader freezes the team report (52ms)
- ✓ the leader saves the team report as a named PDF file (142ms)
- ✓ reopening a frozen team report asks first (389ms)
- ✓ the activity log shows who did what (175ms)
- ✓ the leader hands the member's deal to themself (484ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2840ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2740ms)
- ✓ the leader promotes the member to officer (91ms)
- ✓ removing a member asks first, with Batal (384ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (37ms)
- ✓ a signed-in caller gets past the gate (27ms)
- ✓ sign up: no example leads are written into the account (794ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (424ms)
- ✓ add a client (779ms)
- ✓ log a chat from TikTok with what the customer said (351ms)
- ✓ move it qualified → penawaran → won → lunas (1808ms)
- ✓ a lunas deal with an unknown source asks for it (659ms)
- ✓ add this month's content numbers (373ms)
- ✓ the report joins them: baseline month, source, unknown row (64ms)
- ✓ freeze it and get a WhatsApp link (58ms)
- ✓ the monthly report saves as a PDF named after it (149ms)
- ✓ reopening a frozen report asks first (396ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1195ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (744ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9798ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (791ms)
- ✓ their contact page → Percakapan → close: back on their contact page (3119ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1099ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (828ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (835ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (951ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (958ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3227ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2485ms)
- ✓ answered on its own screen: never asked twice (1812ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1142ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1126ms)
- ✓ the code becomes a token that reads, and is refused a write (73ms)
- ✓ Cabut on Akses AI ends the token at once (409ms)
