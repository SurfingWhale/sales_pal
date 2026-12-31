# Flow test report — 2026-12-31 01:58

39/39 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 79 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 23 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 101 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 27 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 49 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 16 / 51 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 33 / 33 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 19 / 61 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 15 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 68 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 37 / 72 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 16 / 66 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 23 / 44 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 58 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 15 / 55 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 31 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 41 / 87 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 22 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 39 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 34 / 71 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 18 / 47 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 38 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 34 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 18 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 18 / 44 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 58 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 65 / 109 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 16 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 21 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 44 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 14 / 14 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 47 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 33 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 47 / 88 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 19 / 55 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 54 ms | 6/6 clean |

All taps: 1312, p75 16 ms, p95 42 ms, max 109 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2863ms)
- ✓ Beranda opens Cari bisnis (42ms)
- ✓ a search shows each business with its weak spots (101ms)
- ✓ the opening message names them and their weak spot (33ms)
- ✓ save as leads, once (353ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (360ms)
- ✓ the Excel template downloads with its columns (325ms)
- ✓ the filled template imports itself (786ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (254ms)
- ✓ the quote follows the name and the package (61ms)
- ✓ the showcase tabs switch (53ms)
- ✓ Mulai gratis leads to the login (56ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (252ms)
- ✓ create an account with email (376ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (7ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (452ms)
- ✓ Beranda shows "Perlu ditindak" (327ms)
- ✓ Hunting shows "Kalender aktivitas" (346ms)
- ✓ Jualan → Leads shows "Belum ada lead" (400ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (361ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (354ms)
- ✓ Jualan → Paket shows "Paket & Harga" (357ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (392ms)
- ✓ Tim → Guild shows "Belum ikut guild" (364ms)
- ✓ Tim → Report Klien shows "Report Klien" (365ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (359ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (363ms)
- ✓ Tim → Rejection Log shows "Rejection" (357ms)
- ✓ Belajar → Script Library shows "Script Library" (382ms)
- ✓ Belajar → Simulator shows "Simulator" (354ms)
- ✓ Belajar → AI Playbook shows "Playbook" (364ms)
- ✓ each tab says in one line what it's for, once (1157ms)
- ✓ no sideways scroll on any of them, also at 320px (10580ms)
- ✓ dark mode toggles (340ms)
- ✓ pick a profile picture; the header shows it (767ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (484ms)
- ✓ Simpan with no name says what is missing, Batal closes (842ms)
- ✓ add a lead worth 5jt (831ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (47ms)
- ✓ open it and schedule a follow-up tomorrow (1730ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (627ms)
- ✓ fill the profile by hand and get the script for that customer (1542ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1792ms)
- ✓ the follow-up shows in Perlu Ditindak (329ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1027ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1492ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2320ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1650ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (283ms)
- ✓ Kirim ke … still makes a new target from that name (108ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1157ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4300ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1878ms)
- ✓ the default comes first, and it's what Pesan puts in (5237ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1577ms)
- ✓ contacted outside the app: marked by hand, with Batal (571ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1379ms)
- ✓ a script can be tagged for a type of business (1478ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1223ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3427ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (675ms)
- ✓ the chat is in Outreach (616ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2248ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (455ms)
- ✓ share a chat export the way Android's share sheet does (352ms)
- ✓ make it a new lead and keep the summary (654ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1436ms)
- ✓ the lead has no location yet (45ms)
- ✓ search the address and pick the result (1835ms)
- ✓ move the pin on the map (410ms)
- ✓ paste a Google Maps link: the point is read on the phone (399ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (503ms)
- ✓ a Maps share fills name, number, address and the point (2158ms)
- ✓ a website fills only what's empty; the typed name stays (1132ms)
- ✓ the same WhatsApp number offers the lead that's already there (753ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (1038ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (2031ms)
- ✓ Manual: what's typed stays across the ways and a close (2548ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2772ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2851ms)
- ✓ results and picks survive a trip to another way; no second paid search (141ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2568ms)
- ✓ at 320 px the four ways fit without sideways scroll (353ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (635ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1509ms)
- ✓ no number: the card says so and asks for it (483ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (257ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1862ms)
- ✓ search finds the customer by the offer's number (364ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (783ms)
- ✓ walk the day (15173ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (917ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2598ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (2081ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1514ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (482ms)
- ✓ add a lead (882ms)
- ✓ fill in Info bisnis (981ms)
- ✓ add a package (363ms)
- ✓ create a quote for the lead from the package (779ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (844ms)
- ✓ signing is marked by hand, then the quote is accepted (109ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3642ms)
- ✓ a sent quote keeps the letterhead it went out with (2270ms)
- ✓ accepting closed the lead (354ms)
- ✓ raise the DP invoice: one term, as a draft (1475ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1058ms)
- ✓ money in issues the draft and settles the DP term (337ms)
- ✓ the quote shows what's received and what's left (354ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (930ms)
- ✓ money this month opens to the payments behind it (21ms)
- ✓ the PDF carries the letterhead and the terms (44ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (20ms)
- ✓ a closing without a quote: + Invoice with the job's details (547ms)
- ✓ its PDF has every part in place, named after the invoice (180ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (627ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (750ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (133ms)
- ✓ Report Klien shows this month's sales from invoices (419ms)
- ✓ a changed form asks before throwing it away (1108ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1528ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (654ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (472ms)
- ✓ add a lead (910ms)
- ✓ a package with its cost shows its margin (727ms)
- ✓ a component goes into the catalog (388ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2686ms)
- ✓ the copied quote carries its items and no cost or vendor (26ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (420ms)
- ✓ the manual item is now a component, with its vendor (360ms)
- ✓ gear you own: its cost per job comes from depreciation (486ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2322ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2031ms)
- ✓ the copied quote carries the Maps link and none of the production costs (29ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (433ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2408ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (390ms)
- ✓ a package with its cost, and this space feeds the sites (868ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1571ms)
- ✓ its own price on the site: the card says by how much (495ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (82ms)
- ✓ sync: the site's price becomes the SalesPal price (434ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (498ms)
- ✓ seed a production-size account (550ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (751ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (8141ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3537ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2567ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (3308ms)
- ✓ Beranda opens with its data (321ms)
- ✓ Hunting opens with its data (449ms)
- ✓ Jualan → Leads opens with its data (418ms)
- ✓ Jualan → Penawaran opens with its data (396ms)
- ✓ Jualan → Invoice opens with its data (415ms)
- ✓ Tim → Report Klien opens with its data (492ms)
- ✓ search 200 leads (447ms)
- ✓ find a prospect by ID among 60 (453ms)
- ✓ the month's occupancy opens from one toggle (578ms)
- ✓ search finds a lead by part of its phone number (424ms)
- ✓ quick views and sort answer the daily questions (114ms)
- ✓ follow-up one lead after another, without going back to the list (972ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (486ms)
- ✓ Tambah lead: open, × and last button in reach (764ms)
- ✓ Tambah lead: back closes it and stays in the app (15ms)
- ✓ Jadwal lead: open, × and last button in reach (1821ms)
- ✓ Jadwal lead: back closes it and stays in the app (12ms)
- ✓ Profil lead: open, × and last button in reach (309ms)
- ✓ Profil lead: back closes it and stays in the app (11ms)
- ✓ Ubah data lead: open, × and last button in reach (308ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (41ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (11ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (60ms)
- ✓ Profil: back closes it and stays in the app (11ms)
- ✓ Kop & logo: open, × and last button in reach (646ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ a brand logo fills the letterhead (774ms)
- ✓ Paket baru: open, × and last button in reach (724ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (648ms)
- ✓ Penawaran baru: back closes it and stays in the app (11ms)
- ✓ Invoice baru: open, × and last button in reach (682ms)
- ✓ Invoice baru: back closes it and stays in the app (11ms)
- ✓ typing in the invoice form keeps the field focused (1034ms)
- ✓ Klien baru: open, × and last button in reach (732ms)
- ✓ Klien baru: back closes it and stays in the app (10ms)
- ✓ Catat outreach: open, × and last button in reach (707ms)
- ✓ Catat outreach: back closes it and stays in the app (25ms)
- ✓ Catat penolakan: open, × and last button in reach (700ms)
- ✓ Catat penolakan: back closes it and stays in the app (9ms)
- ✓ Bikin guild: open, × and last button in reach (703ms)
- ✓ Bikin guild: back closes it and stays in the app (13ms)
- ✓ Script baru: open, × and last button in reach (929ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (423ms)
- ✓ Quick Pitch: back closes it and stays in the app (10ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (882ms)
- ✓ Radar shows as coming soon (5ms)
- ✓ paste a Threads link fills target and platform (65ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (372ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (65ms)
- ✓ the log row says when it went out and what to do next (171ms)
- ✓ mark it Tertarik and make it a lead (201ms)
- ✓ log a second DM, decline it with a reason (1082ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (197ms)
- ✓ back to Terkirim, Balas cepat closes with its button (30ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (520ms)
- ✓ what you offer comes from the default; their need is never guessed (705ms)
- ✓ change the daily goal to 25 in a sheet with Batal (858ms)
- ✓ a name typed by hand drops the last person's link (25ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (168ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1523ms)
- ✓ the new lead is in Leads (383ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (930ms)
- ✓ a post shared from Threads opens as a prospect with its words (752ms)
- ✓ before the message: the post's context and the stage that fits (298ms)
- ✓ their date, as a day, checked against booked jobs (130ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1406ms)
- ✓ an empty stage takes an example, filled in with their need (105ms)
- ✓ a new template shows its stage, the words it can use, and a preview (938ms)
- ✓ start a session: the bar shows over the page (58ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (567ms)
- ✓ send it for real from the journey; the bar counts it (2943ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2366ms)
- ✓ their page: the answer is marked there, Back returns to their card (1118ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8075ms)
- ✓ Kasih data makes them ETB and a Hot lead (1365ms)
- ✓ the DM log follows the journey (91ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1549ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1853ms)
- ✓ pasted from the bar; asking not to be contacted locks them (1522ms)
- ✓ find a journey by its ID, with its summary (155ms)
- ✓ ending the session leaves a summary (149ms)
- ✓ performa hunter counts the conversion (74ms)
- ✓ the Hot lead is in Leads (378ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1066ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (455ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (701ms)
- ✓ the most money due is Paling mendesak; the rest by date (25ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (362ms)
- ✓ Batal puts it back on top (210ms)
- ✓ Kirim pengingat on a late bill rests it for two days (188ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (516ms)
- ✓ Report & closing: the month, both funnels, and the full reports (122ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1176ms)
- ✓ the mode is remembered when coming back (321ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (108ms)
- ✓ the bell's popover closes with Escape and a tap outside (88ms)
- ✓ back to Jualan: start hunting from the strip (488ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3553ms)
- ✓ with the workspace picker, the header still fits a 320px phone (57ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (764ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2349ms)
- ✓ and back to Pribadi (2265ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (29ms)
- ✓ the owner signs in (406ms)
- ✓ the member shows as a lead nobody has contacted yet (376ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (357ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (13ms)
- ✓ AgenticWhale's signed lead is kept (30ms)
- ✓ the owner signs in (376ms)
- ✓ Lead masuk dari situs shows it with its site (1632ms)
- ✓ and it is one lead in Leads, opened from the box (655ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (519ms)
- ✓ and the server refuses them the Google key (41ms)
- ✓ they ask an admin to let them in (64ms)
- ✓ the owner comes in and may search (354ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1174ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (3124ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (580ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (504ms)
- ✓ a lead opens with Enter (909ms)
- ✓ Escape closes it and focus returns to what opened it (13ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (58ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (941ms)
- ✓ two names and no seller: it asks who you are instead of guessing (703ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1155ms)
- ✓ a price question can't go out without a real price (107ms)
- ✓ history: both kept, one opened again, all deleted (1340ms)

## ✓ script library and quick pitch

- ✓ sign up (487ms)
- ✓ Script Library shows 8, then more (425ms)
- ✓ no match says so and Reset saringan brings every script back (89ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (588ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (0ms)
- ✓ Quick Pitch opens from the floating button (328ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1487ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (1003ms)
- ✓ each member picks their own character (442ms)
- ✓ leader makes a member invite link (135ms)
- ✓ someone else opens the link, signs up, and joins (1176ms)
- ✓ the member logs a chat and closes it (855ms)
- ✓ the member sees only their own row in the team report (25ms)
- ✓ the leader sees the member's deal in the team pipeline (84ms)
- ✓ the leader sets a target and sees progress (427ms)
- ✓ the leader freezes the team report (52ms)
- ✓ the leader saves the team report as a named PDF file (120ms)
- ✓ reopening a frozen team report asks first (338ms)
- ✓ the activity log shows who did what (162ms)
- ✓ the leader hands the member's deal to themself (516ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (3003ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2889ms)
- ✓ the leader promotes the member to officer (111ms)
- ✓ removing a member asks first, with Batal (333ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (40ms)
- ✓ a signed-in caller gets past the gate (23ms)
- ✓ sign up: no example leads are written into the account (940ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (533ms)
- ✓ add a client (728ms)
- ✓ log a chat from TikTok with what the customer said (412ms)
- ✓ move it qualified → penawaran → won → lunas (1614ms)
- ✓ a lunas deal with an unknown source asks for it (739ms)
- ✓ add this month's content numbers (386ms)
- ✓ the report joins them: baseline month, source, unknown row (67ms)
- ✓ freeze it and get a WhatsApp link (44ms)
- ✓ the monthly report saves as a PDF named after it (209ms)
- ✓ reopening a frozen report asks first (342ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1165ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (822ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9426ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (750ms)
- ✓ their contact page → Percakapan → close: back on their contact page (3046ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1052ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (641ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (775ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (964ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1148ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3177ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2483ms)
- ✓ answered on its own screen: never asked twice (1830ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1163ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1143ms)
- ✓ the code becomes a token that reads, and is refused a write (51ms)
- ✓ Cabut on Akses AI ends the token at once (427ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (579ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1697ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1239ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1309ms)
