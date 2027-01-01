# Flow test report — 2027-01-01 01:55

39/39 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 16 / 18 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 18 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 21 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 16 / 34 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 16 / 23 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 18 / 18 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 18 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 16 / 22 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 23 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 21 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 33 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 27 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 27 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 32 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 22 / 64 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 16 / 32 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 16 / 18 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 16 / 22 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 19 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 16 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 16 / 18 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 17 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 30 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 16 / 18 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 18 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 16 / 22 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 16 / 16 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 23 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 21 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 24 / 48 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 17 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 16 / 16 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 16 ms | 6/6 clean |

All taps: 1313, p75 16 ms, p95 20 ms, max 64 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1709ms)
- ✓ Beranda opens Cari bisnis (43ms)
- ✓ a search shows each business with its weak spots (75ms)
- ✓ the opening message names them and their weak spot (34ms)
- ✓ save as leads, once (179ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (226ms)
- ✓ the Excel template downloads with its columns (164ms)
- ✓ the filled template imports itself (546ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (253ms)
- ✓ the quote follows the name and the package (51ms)
- ✓ the showcase tabs switch (35ms)
- ✓ Mulai gratis leads to the login (48ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (241ms)
- ✓ create an account with email (303ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (6ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (401ms)
- ✓ Beranda shows "Perlu ditindak" (318ms)
- ✓ Hunting shows "Kalender aktivitas" (343ms)
- ✓ Jualan → Leads shows "Belum ada lead" (357ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (360ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (352ms)
- ✓ Jualan → Paket shows "Paket & Harga" (350ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (360ms)
- ✓ Tim → Guild shows "Belum ikut guild" (354ms)
- ✓ Tim → Report Klien shows "Report Klien" (354ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (358ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (363ms)
- ✓ Tim → Rejection Log shows "Rejection" (360ms)
- ✓ Belajar → Script Library shows "Script Library" (347ms)
- ✓ Belajar → Simulator shows "Simulator" (351ms)
- ✓ Belajar → AI Playbook shows "Playbook" (352ms)
- ✓ each tab says in one line what it's for, once (1047ms)
- ✓ no sideways scroll on any of them, also at 320px (10396ms)
- ✓ dark mode toggles (320ms)
- ✓ pick a profile picture; the header shows it (842ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (409ms)
- ✓ Simpan with no name says what is missing, Batal closes (805ms)
- ✓ add a lead worth 5jt (849ms)
- ✓ search finds it by status (15ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (53ms)
- ✓ open it and schedule a follow-up tomorrow (1586ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (332ms)
- ✓ fill the profile by hand and get the script for that customer (1309ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1538ms)
- ✓ the follow-up shows in Perlu Ditindak (324ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (973ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1593ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2158ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1403ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (251ms)
- ✓ Kirim ke … still makes a new target from that name (87ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (946ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3824ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1485ms)
- ✓ the default comes first, and it's what Pesan puts in (4567ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1885ms)
- ✓ contacted outside the app: marked by hand, with Batal (414ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1283ms)
- ✓ a script can be tagged for a type of business (1481ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1217ms)
- ✓ Chat opens WhatsApp and counts as today's contact (2914ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (701ms)
- ✓ the chat is in Outreach (600ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2235ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (376ms)
- ✓ share a chat export the way Android's share sheet does (295ms)
- ✓ make it a new lead and keep the summary (415ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1268ms)
- ✓ the lead has no location yet (28ms)
- ✓ search the address and pick the result (1590ms)
- ✓ move the pin on the map (368ms)
- ✓ paste a Google Maps link: the point is read on the phone (436ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (370ms)
- ✓ a Maps share fills name, number, address and the point (1804ms)
- ✓ a website fills only what's empty; the typed name stays (1109ms)
- ✓ the same WhatsApp number offers the lead that's already there (781ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (707ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1543ms)
- ✓ Manual: what's typed stays across the ways and a close (2102ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2275ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2156ms)
- ✓ results and picks survive a trip to another way; no second paid search (84ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1644ms)
- ✓ at 320 px the four ways fit without sideways scroll (321ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (489ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1251ms)
- ✓ no number: the card says so and asks for it (471ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (489ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1611ms)
- ✓ search finds the customer by the offer's number (362ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (595ms)
- ✓ walk the day (14580ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (749ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2240ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1602ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1293ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (427ms)
- ✓ add a lead (850ms)
- ✓ fill in Info bisnis (919ms)
- ✓ add a package (405ms)
- ✓ create a quote for the lead from the package (665ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (746ms)
- ✓ signing is marked by hand, then the quote is accepted (91ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (2892ms)
- ✓ a sent quote keeps the letterhead it went out with (2393ms)
- ✓ accepting closed the lead (346ms)
- ✓ raise the DP invoice: one term, as a draft (1452ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1009ms)
- ✓ money in issues the draft and settles the DP term (414ms)
- ✓ the quote shows what's received and what's left (348ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (901ms)
- ✓ money this month opens to the payments behind it (19ms)
- ✓ the PDF carries the letterhead and the terms (37ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (13ms)
- ✓ a closing without a quote: + Invoice with the job's details (446ms)
- ✓ its PDF has every part in place, named after the invoice (128ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (525ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (912ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (61ms)
- ✓ Report Klien shows this month's sales from invoices (394ms)
- ✓ a changed form asks before throwing it away (1075ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1561ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (699ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (416ms)
- ✓ add a lead (850ms)
- ✓ a package with its cost shows its margin (707ms)
- ✓ a component goes into the catalog (372ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2514ms)
- ✓ the copied quote carries its items and no cost or vendor (25ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (350ms)
- ✓ the manual item is now a component, with its vendor (360ms)
- ✓ gear you own: its cost per job comes from depreciation (513ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2312ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1499ms)
- ✓ the copied quote carries the Maps link and none of the production costs (27ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (476ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2097ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (330ms)
- ✓ a package with its cost, and this space feeds the sites (760ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1369ms)
- ✓ its own price on the site: the card says by how much (509ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (75ms)
- ✓ sync: the site's price becomes the SalesPal price (474ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (433ms)
- ✓ seed a production-size account (301ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (613ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (6736ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (2957ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1627ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2159ms)
- ✓ Beranda opens with its data (317ms)
- ✓ Hunting opens with its data (388ms)
- ✓ Jualan → Leads opens with its data (381ms)
- ✓ Jualan → Penawaran opens with its data (376ms)
- ✓ Jualan → Invoice opens with its data (371ms)
- ✓ Tim → Report Klien opens with its data (424ms)
- ✓ search 200 leads (387ms)
- ✓ find a prospect by ID among 60 (393ms)
- ✓ the month's occupancy opens from one toggle (470ms)
- ✓ search finds a lead by part of its phone number (401ms)
- ✓ quick views and sort answer the daily questions (91ms)
- ✓ follow-up one lead after another, without going back to the list (792ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (430ms)
- ✓ Tambah lead: open, × and last button in reach (788ms)
- ✓ Tambah lead: back closes it and stays in the app (9ms)
- ✓ Jadwal lead: open, × and last button in reach (1858ms)
- ✓ Jadwal lead: back closes it and stays in the app (9ms)
- ✓ Profil lead: open, × and last button in reach (279ms)
- ✓ Profil lead: back closes it and stays in the app (8ms)
- ✓ Ubah data lead: open, × and last button in reach (289ms)
- ✓ Ubah data lead: back closes it and stays in the app (11ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (30ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (8ms)
- ✓ close the lead (208ms)
- ✓ Profil: open, × and last button in reach (50ms)
- ✓ Profil: back closes it and stays in the app (8ms)
- ✓ Kop & logo: open, × and last button in reach (639ms)
- ✓ Kop & logo: back closes it and stays in the app (7ms)
- ✓ a brand logo fills the letterhead (776ms)
- ✓ Paket baru: open, × and last button in reach (730ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (627ms)
- ✓ Penawaran baru: back closes it and stays in the app (12ms)
- ✓ Invoice baru: open, × and last button in reach (637ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1152ms)
- ✓ Klien baru: open, × and last button in reach (728ms)
- ✓ Klien baru: back closes it and stays in the app (10ms)
- ✓ Catat outreach: open, × and last button in reach (735ms)
- ✓ Catat outreach: back closes it and stays in the app (7ms)
- ✓ Catat penolakan: open, × and last button in reach (726ms)
- ✓ Catat penolakan: back closes it and stays in the app (25ms)
- ✓ Bikin guild: open, × and last button in reach (726ms)
- ✓ Bikin guild: back closes it and stays in the app (8ms)
- ✓ Script baru: open, × and last button in reach (991ms)
- ✓ Script baru: back closes it and stays in the app (9ms)
- ✓ Quick Pitch: open, × and last button in reach (372ms)
- ✓ Quick Pitch: back closes it and stays in the app (7ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (734ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (67ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (350ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (49ms)
- ✓ the log row says when it went out and what to do next (119ms)
- ✓ mark it Tertarik and make it a lead (240ms)
- ✓ log a second DM, decline it with a reason (1055ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (144ms)
- ✓ back to Terkirim, Balas cepat closes with its button (33ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (434ms)
- ✓ what you offer comes from the default; their need is never guessed (1022ms)
- ✓ change the daily goal to 25 in a sheet with Batal (881ms)
- ✓ a name typed by hand drops the last person's link (25ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (102ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1136ms)
- ✓ the new lead is in Leads (356ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (796ms)
- ✓ a post shared from Threads opens as a prospect with its words (516ms)
- ✓ before the message: the post's context and the stage that fits (201ms)
- ✓ their date, as a day, checked against booked jobs (59ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1099ms)
- ✓ an empty stage takes an example, filled in with their need (77ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1110ms)
- ✓ start a session: the bar shows over the page (50ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (795ms)
- ✓ send it for real from the journey; the bar counts it (3081ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2422ms)
- ✓ their page: the answer is marked there, Back returns to their card (1292ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8261ms)
- ✓ Kasih data makes them ETB and a Hot lead (1267ms)
- ✓ the DM log follows the journey (49ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1219ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2525ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2510ms)
- ✓ find a journey by its ID, with its summary (436ms)
- ✓ ending the session leaves a summary (55ms)
- ✓ performa hunter counts the conversion (57ms)
- ✓ the Hot lead is in Leads (346ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (899ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (395ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (609ms)
- ✓ the most money due is Paling mendesak; the rest by date (16ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (291ms)
- ✓ Batal puts it back on top (90ms)
- ✓ Kirim pengingat on a late bill rests it for two days (161ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (396ms)
- ✓ Report & closing: the month, both funnels, and the full reports (56ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1217ms)
- ✓ the mode is remembered when coming back (324ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (51ms)
- ✓ the bell's popover closes with Escape and a tap outside (50ms)
- ✓ back to Jualan: start hunting from the strip (415ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3538ms)
- ✓ with the workspace picker, the header still fits a 320px phone (33ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (569ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (1790ms)
- ✓ and back to Pribadi (1741ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (12ms)
- ✓ the owner signs in (319ms)
- ✓ the member shows as a lead nobody has contacted yet (348ms)
- ✓ the same person claims the offer (13ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (349ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (6ms)
- ✓ AgenticWhale's signed lead is kept (24ms)
- ✓ the owner signs in (310ms)
- ✓ Lead masuk dari situs shows it with its site (1329ms)
- ✓ and it is one lead in Leads, opened from the box (586ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (489ms)
- ✓ and the server refuses them the Google key (29ms)
- ✓ they ask an admin to let them in (67ms)
- ✓ the owner comes in and may search (241ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (919ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2485ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (534ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (389ms)
- ✓ a lead opens with Enter (859ms)
- ✓ Escape closes it and focus returns to what opened it (10ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (51ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (817ms)
- ✓ two names and no seller: it asks who you are instead of guessing (664ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (942ms)
- ✓ a price question can't go out without a real price (160ms)
- ✓ history: both kept, one opened again, all deleted (1839ms)

## ✓ script library and quick pitch

- ✓ sign up (405ms)
- ✓ Script Library shows 8, then more (376ms)
- ✓ no match says so and Reset saringan brings every script back (39ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (489ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (968ms)
- ✓ Quick Pitch opens from the floating button (332ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1342ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (910ms)
- ✓ each member picks their own character (499ms)
- ✓ leader makes a member invite link (116ms)
- ✓ someone else opens the link, signs up, and joins (854ms)
- ✓ the member logs a chat and closes it (711ms)
- ✓ the member sees only their own row in the team report (30ms)
- ✓ the leader sees the member's deal in the team pipeline (51ms)
- ✓ the leader sets a target and sees progress (441ms)
- ✓ the leader freezes the team report (41ms)
- ✓ the leader saves the team report as a named PDF file (117ms)
- ✓ reopening a frozen team report asks first (387ms)
- ✓ the activity log shows who did what (140ms)
- ✓ the leader hands the member's deal to themself (448ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2671ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2618ms)
- ✓ the leader promotes the member to officer (125ms)
- ✓ removing a member asks first, with Batal (387ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (21ms)
- ✓ a signed-in caller gets past the gate (20ms)
- ✓ sign up: no example leads are written into the account (794ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (402ms)
- ✓ add a client (837ms)
- ✓ log a chat from TikTok with what the customer said (441ms)
- ✓ move it qualified → penawaran → won → lunas (1747ms)
- ✓ a lunas deal with an unknown source asks for it (853ms)
- ✓ add this month's content numbers (345ms)
- ✓ the report joins them: baseline month, source, unknown row (57ms)
- ✓ freeze it and get a WhatsApp link (52ms)
- ✓ the monthly report saves as a PDF named after it (119ms)
- ✓ reopening a frozen report asks first (391ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1261ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (801ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8294ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (626ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2502ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1012ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (699ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (671ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (771ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (943ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (2906ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2356ms)
- ✓ answered on its own screen: never asked twice (1766ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (978ms)
- ✓ a connector registers and asks; the page names it and offers three answers (997ms)
- ✓ the code becomes a token that reads, and is refused a write (39ms)
- ✓ Cabut on Akses AI ends the token at once (268ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (473ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1435ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1175ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1068ms)
