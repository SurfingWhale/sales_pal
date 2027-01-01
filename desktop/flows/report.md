# Flow test report — 2027-01-01 07:38

37/40 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 17 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 13 / 13 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 37 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 95 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 16 / 24 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 16 / 56 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 16 / 28 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 69 / 69 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 49 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 62 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 29 / 68 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 76 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 20 / 37 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 2 | 15 / 15 ms | — |
| sell: package → quote → accepted → invoice → DP | 129 | 16 / 39 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 17 / 56 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 31 / 70 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 21 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 26 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 10 | 17 / 36 ms | 4/4 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 18 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 17 / 28 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 25 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 17 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 19 / 25 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 48 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 22 / 48 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 7 | 15 / 16 ms | 2/2 clean |
| script library and quick pitch | 13 | 15 / 23 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 30 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 17 / 50 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 42 / 74 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 43 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 17 / 52 ms | 6/6 clean |

All taps: 1204, p75 16 ms, p95 36 ms, max 95 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2324ms)
- ✓ Beranda opens Cari bisnis (51ms)
- ✓ a search shows each business with its weak spots (110ms)
- ✓ the opening message names them and their weak spot (33ms)
- ✓ save as leads, once (311ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (369ms)
- ✓ the Excel template downloads with its columns (262ms)
- ✓ the filled template imports itself (745ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (308ms)
- ✓ the quote follows the name and the package (76ms)
- ✓ the showcase tabs switch (51ms)
- ✓ Mulai gratis leads to the login (60ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (230ms)
- ✓ create an account with email (369ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (12ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (490ms)
- ✓ Beranda shows "Perlu ditindak" (317ms)
- ✓ Hunting shows "Kalender aktivitas" (372ms)
- ✓ Jualan → Leads shows "Belum ada lead" (388ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (370ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (354ms)
- ✓ Jualan → Paket shows "Paket & Harga" (363ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (371ms)
- ✓ Tim → Guild shows "Belum ikut guild" (362ms)
- ✓ Tim → Report Klien shows "Report Klien" (355ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (353ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (354ms)
- ✓ Tim → Rejection Log shows "Rejection" (356ms)
- ✓ Belajar → Script Library shows "Script Library" (394ms)
- ✓ Belajar → Simulator shows "Simulator" (361ms)
- ✓ Belajar → AI Playbook shows "Playbook" (357ms)
- ✓ each tab says in one line what it's for, once (1117ms)
- ✓ no sideways scroll on any of them, also at 320px (10539ms)
- ✓ dark mode toggles (405ms)
- ✓ pick a profile picture; the header shows it (854ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (498ms)
- ✓ Simpan with no name says what is missing, Batal closes (822ms)
- ✓ add a lead worth 5jt (854ms)
- ✓ search finds it by status (25ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (51ms)
- ✓ open it and schedule a follow-up tomorrow (1690ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (613ms)
- ✓ fill the profile by hand and get the script for that customer (1341ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1487ms)
- ✓ the follow-up shows in Perlu Ditindak (344ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (985ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1348ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2122ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1492ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (276ms)
- ✓ Kirim ke … still makes a new target from that name (101ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1007ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3984ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1689ms)
- ✓ the default comes first, and it's what Pesan puts in (4693ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1577ms)
- ✓ contacted outside the app: marked by hand, with Batal (551ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1428ms)
- ✓ a script can be tagged for a type of business (1486ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1778ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3146ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (617ms)
- ✓ the chat is in Outreach (597ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2880ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (454ms)
- ✓ share a chat export the way Android's share sheet does (342ms)
- ✓ make it a new lead and keep the summary (536ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1400ms)
- ✓ the lead has no location yet (48ms)
- ✓ search the address and pick the result (1564ms)
- ✓ move the pin on the map (426ms)
- ✓ paste a Google Maps link: the point is read on the phone (358ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (481ms)
- ✓ a Maps share fills name, number, address and the point (2054ms)
- ✓ a website fills only what's empty; the typed name stays (1011ms)
- ✓ the same WhatsApp number offers the lead that's already there (682ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (756ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1831ms)
- ✓ Manual: what's typed stays across the ways and a close (2356ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2378ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2442ms)
- ✓ results and picks survive a trip to another way; no second paid search (111ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2040ms)
- ✓ at 320 px the four ways fit without sideways scroll (347ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (584ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1415ms)
- ✓ no number: the card says so and asks for it (482ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (266ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1697ms)
- ✓ search finds the customer by the offer's number (371ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (750ms)
- ✓ walk the day (15038ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (870ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2368ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1732ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1399ms)

## ✗ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- **✗ a new account: no kind picked yet, no studio logos, neutral first DMs** — locator.click: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/Jenis-bisnis-a-starter-pack-once-nothing-of-anyone-else-s-business-an-old-workspace-left-as-it-is-1.png`

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (511ms)
- ✓ add a lead (884ms)
- ✓ fill in Info bisnis (851ms)
- ✓ add a package (351ms)
- ✓ create a quote for the lead from the package (711ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (821ms)
- ✓ signing is marked by hand, then the quote is accepted (109ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3244ms)
- ✓ a sent quote keeps the letterhead it went out with (2392ms)
- ✓ accepting closed the lead (358ms)
- ✓ raise the DP invoice: one term, as a draft (1467ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1019ms)
- ✓ money in issues the draft and settles the DP term (338ms)
- ✓ the quote shows what's received and what's left (357ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (896ms)
- ✓ money this month opens to the payments behind it (24ms)
- ✓ the PDF carries the letterhead and the terms (34ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (27ms)
- ✓ a closing without a quote: + Invoice with the job's details (528ms)
- ✓ its PDF has every part in place, named after the invoice (173ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (603ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (721ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (135ms)
- ✓ Report Klien shows this month's sales from invoices (421ms)
- ✓ a changed form asks before throwing it away (1022ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1503ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (582ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (486ms)
- ✓ add a lead (808ms)
- ✓ a package with its cost shows its margin (766ms)
- ✓ a component goes into the catalog (278ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2427ms)
- ✓ the copied quote carries its items and no cost or vendor (35ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (395ms)
- ✓ the manual item is now a component, with its vendor (367ms)
- ✓ gear you own: its cost per job comes from depreciation (493ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (1911ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1739ms)
- ✓ the copied quote carries the Maps link and none of the production costs (40ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (424ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2228ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (351ms)
- ✓ a package with its cost, and this space feeds the sites (820ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1433ms)
- ✓ its own price on the site: the card says by how much (471ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (88ms)
- ✓ sync: the site's price becomes the SalesPal price (408ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (471ms)
- ✓ seed a production-size account (399ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (635ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7428ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3070ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2058ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2626ms)
- ✓ Beranda opens with its data (339ms)
- ✓ Hunting opens with its data (407ms)
- ✓ Jualan → Leads opens with its data (399ms)
- ✓ Jualan → Penawaran opens with its data (389ms)
- ✓ Jualan → Invoice opens with its data (387ms)
- ✓ Tim → Report Klien opens with its data (452ms)
- ✓ search 200 leads (424ms)
- ✓ find a prospect by ID among 60 (427ms)
- ✓ the month's occupancy opens from one toggle (544ms)
- ✓ search finds a lead by part of its phone number (419ms)
- ✓ quick views and sort answer the daily questions (129ms)
- ✓ follow-up one lead after another, without going back to the list (792ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (488ms)
- ✓ Tambah lead: open, × and last button in reach (739ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (1667ms)
- ✓ Jadwal lead: back closes it and stays in the app (13ms)
- ✓ Profil lead: open, × and last button in reach (265ms)
- ✓ Profil lead: back closes it and stays in the app (13ms)
- ✓ Ubah data lead: open, × and last button in reach (258ms)
- ✓ Ubah data lead: back closes it and stays in the app (13ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (30ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (62ms)
- ✓ Profil: back closes it and stays in the app (9ms)
- ✓ Kop & logo: open, × and last button in reach (666ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (672ms)
- ✓ Paket baru: open, × and last button in reach (650ms)
- ✓ Paket baru: back closes it and stays in the app (10ms)
- ✓ Penawaran baru: open, × and last button in reach (681ms)
- ✓ Penawaran baru: back closes it and stays in the app (12ms)
- ✓ Invoice baru: open, × and last button in reach (605ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1110ms)
- ✓ Klien baru: open, × and last button in reach (693ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (679ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (692ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (693ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (893ms)
- ✓ Script baru: back closes it and stays in the app (30ms)
- ✓ Quick Pitch: open, × and last button in reach (411ms)
- ✓ Quick Pitch: back closes it and stays in the app (9ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (896ms)
- ✓ Radar shows as coming soon (5ms)
- ✓ paste a Threads link fills target and platform (58ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (362ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (64ms)
- ✓ the log row says when it went out and what to do next (145ms)
- ✓ mark it Tertarik and make it a lead (192ms)
- ✓ log a second DM, decline it with a reason (911ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (156ms)
- ✓ back to Terkirim, Balas cepat closes with its button (40ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (453ms)
- ✓ what you offer comes from the default; their need is never guessed (758ms)
- ✓ change the daily goal to 25 in a sheet with Batal (713ms)
- ✓ a name typed by hand drops the last person's link (26ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (141ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1332ms)
- ✓ the new lead is in Leads (382ms)

## ✗ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (898ms)
- ✓ a post shared from Threads opens as a prospect with its words (716ms)
- ✓ before the message: the post's context and the stage that fits (297ms)
- ✓ their date, as a day, checked against booked jobs (103ms)
- **✗ Saran: the script fitted to their post, every change said, still editable** — locator.waitFor: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/journey-shared-post-intro-answer-data-to-ETB-DNC-session-bar-5.png`

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (695ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (402ms)
- ✓ Batal puts it back on top (200ms)
- ✓ Kirim pengingat on a late bill rests it for two days (182ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (505ms)
- ✓ Report & closing: the month, both funnels, and the full reports (83ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1005ms)
- ✓ the mode is remembered when coming back (330ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (71ms)
- ✓ the bell's popover closes with Escape and a tap outside (78ms)
- ✓ back to Jualan: start hunting from the strip (464ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3202ms)
- ✓ with the workspace picker, the header still fits a 320px phone (46ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (607ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2196ms)
- ✓ and back to Pribadi (2167ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (20ms)
- ✓ the owner signs in (410ms)
- ✓ the member shows as a lead nobody has contacted yet (385ms)
- ✓ the same person claims the offer (23ms)
- ✓ it becomes one lead that wrote in, not two (10ms)
- ✓ Dari mana uangnya lists the campaign (357ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (10ms)
- ✓ AgenticWhale's signed lead is kept (36ms)
- ✓ the owner signs in (368ms)
- ✓ Lead masuk dari situs shows it with its site (1464ms)
- ✓ and it is one lead in Leads, opened from the box (655ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (515ms)
- ✓ and the server refuses them the Google key (40ms)
- ✓ they ask an admin to let them in (74ms)
- ✓ the owner comes in and may search (337ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (878ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2601ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (596ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (476ms)
- ✓ a lead opens with Enter (811ms)
- ✓ Escape closes it and focus returns to what opened it (13ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (58ms)

## ✗ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (924ms)
- ✓ two names and no seller: it asks who you are instead of guessing (647ms)
- **✗ an existing provider is an objection: acknowledge and ask, no pitch** — locator.waitFor: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/analisis-chat-stage-script-match-and-an-adjusted-reply-kept-and-deleted-3.png`

## ✓ script library and quick pitch

- ✓ sign up (438ms)
- ✓ Script Library shows 8, then more (394ms)
- ✓ no match says so and Reset saringan brings every script back (67ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (526ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (336ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1335ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (876ms)
- ✓ each member picks their own character (429ms)
- ✓ leader makes a member invite link (119ms)
- ✓ someone else opens the link, signs up, and joins (1112ms)
- ✓ the member logs a chat and closes it (529ms)
- ✓ the member sees only their own row in the team report (36ms)
- ✓ the leader sees the member's deal in the team pipeline (77ms)
- ✓ the leader sets a target and sees progress (431ms)
- ✓ the leader freezes the team report (60ms)
- ✓ the leader saves the team report as a named PDF file (122ms)
- ✓ reopening a frozen team report asks first (338ms)
- ✓ the activity log shows who did what (153ms)
- ✓ the leader hands the member's deal to themself (498ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2945ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2791ms)
- ✓ the leader promotes the member to officer (99ms)
- ✓ removing a member asks first, with Batal (312ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (39ms)
- ✓ a signed-in caller gets past the gate (31ms)
- ✓ sign up: no example leads are written into the account (878ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (458ms)
- ✓ add a client (698ms)
- ✓ log a chat from TikTok with what the customer said (411ms)
- ✓ move it qualified → penawaran → won → lunas (1535ms)
- ✓ a lunas deal with an unknown source asks for it (745ms)
- ✓ add this month's content numbers (373ms)
- ✓ the report joins them: baseline month, source, unknown row (53ms)
- ✓ freeze it and get a WhatsApp link (49ms)
- ✓ the monthly report saves as a PDF named after it (114ms)
- ✓ reopening a frozen report asks first (313ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1177ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (788ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8487ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (756ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2657ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1038ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (891ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (738ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (896ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1047ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (2982ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2403ms)
- ✓ answered on its own screen: never asked twice (1810ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1020ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1028ms)
- ✓ the code becomes a token that reads, and is refused a write (75ms)
- ✓ Cabut on Akses AI ends the token at once (317ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (535ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1453ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1200ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1115ms)
