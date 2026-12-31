# Flow test report — 2026-12-31 01:56

39/39 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 24 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 24 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 21 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 31 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 19 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 42 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 26 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 16 / 32 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 16 / 33 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 33 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 41 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 30 / 112 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 19 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 21 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 31 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 20 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 16 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 18 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 34 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 18 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 19 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 27 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 20 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 23 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 33 / 75 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 19 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 31 ms | 6/6 clean |

All taps: 1313, p75 15 ms, p95 21 ms, max 112 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2236ms)
- ✓ Beranda opens Cari bisnis (30ms)
- ✓ a search shows each business with its weak spots (86ms)
- ✓ the opening message names them and their weak spot (41ms)
- ✓ save as leads, once (173ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (224ms)
- ✓ the Excel template downloads with its columns (195ms)
- ✓ the filled template imports itself (571ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (238ms)
- ✓ the quote follows the name and the package (59ms)
- ✓ the showcase tabs switch (45ms)
- ✓ Mulai gratis leads to the login (53ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (210ms)
- ✓ create an account with email (343ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (4ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (401ms)
- ✓ Beranda shows "Perlu ditindak" (319ms)
- ✓ Hunting shows "Kalender aktivitas" (337ms)
- ✓ Jualan → Leads shows "Belum ada lead" (356ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (363ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (363ms)
- ✓ Jualan → Paket shows "Paket & Harga" (354ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (362ms)
- ✓ Tim → Guild shows "Belum ikut guild" (412ms)
- ✓ Tim → Report Klien shows "Report Klien" (366ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (354ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (351ms)
- ✓ Tim → Rejection Log shows "Rejection" (354ms)
- ✓ Belajar → Script Library shows "Script Library" (374ms)
- ✓ Belajar → Simulator shows "Simulator" (353ms)
- ✓ Belajar → AI Playbook shows "Playbook" (356ms)
- ✓ each tab says in one line what it's for, once (1047ms)
- ✓ no sideways scroll on any of them, also at 320px (10464ms)
- ✓ dark mode toggles (321ms)
- ✓ pick a profile picture; the header shows it (753ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (411ms)
- ✓ Simpan with no name says what is missing, Batal closes (805ms)
- ✓ add a lead worth 5jt (858ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (46ms)
- ✓ open it and schedule a follow-up tomorrow (1530ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (325ms)
- ✓ fill the profile by hand and get the script for that customer (1347ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1450ms)
- ✓ the follow-up shows in Perlu Ditindak (337ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1559ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1509ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2195ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1571ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (261ms)
- ✓ Kirim ke … still makes a new target from that name (117ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1059ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4151ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1668ms)
- ✓ the default comes first, and it's what Pesan puts in (5071ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1900ms)
- ✓ contacted outside the app: marked by hand, with Batal (413ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1274ms)
- ✓ a script can be tagged for a type of business (1526ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1771ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3214ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (691ms)
- ✓ the chat is in Outreach (639ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2252ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (392ms)
- ✓ share a chat export the way Android's share sheet does (217ms)
- ✓ make it a new lead and keep the summary (418ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1261ms)
- ✓ the lead has no location yet (27ms)
- ✓ search the address and pick the result (1610ms)
- ✓ move the pin on the map (386ms)
- ✓ paste a Google Maps link: the point is read on the phone (438ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (390ms)
- ✓ a Maps share fills name, number, address and the point (1942ms)
- ✓ a website fills only what's empty; the typed name stays (1127ms)
- ✓ the same WhatsApp number offers the lead that's already there (782ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (799ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1764ms)
- ✓ Manual: what's typed stays across the ways and a close (2393ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2507ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2461ms)
- ✓ results and picks survive a trip to another way; no second paid search (112ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1898ms)
- ✓ at 320 px the four ways fit without sideways scroll (326ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (512ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1388ms)
- ✓ no number: the card says so and asks for it (466ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (509ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1767ms)
- ✓ search finds the customer by the offer's number (362ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (610ms)
- ✓ walk the day (14872ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (779ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2373ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1892ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1410ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (372ms)
- ✓ add a lead (860ms)
- ✓ fill in Info bisnis (948ms)
- ✓ add a package (307ms)
- ✓ create a quote for the lead from the package (662ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (725ms)
- ✓ signing is marked by hand, then the quote is accepted (108ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3199ms)
- ✓ a sent quote keeps the letterhead it went out with (2317ms)
- ✓ accepting closed the lead (355ms)
- ✓ raise the DP invoice: one term, as a draft (1457ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (999ms)
- ✓ money in issues the draft and settles the DP term (417ms)
- ✓ the quote shows what's received and what's left (353ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (924ms)
- ✓ money this month opens to the payments behind it (20ms)
- ✓ the PDF carries the letterhead and the terms (38ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (25ms)
- ✓ a closing without a quote: + Invoice with the job's details (472ms)
- ✓ its PDF has every part in place, named after the invoice (101ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (523ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (714ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (86ms)
- ✓ Report Klien shows this month's sales from invoices (396ms)
- ✓ a changed form asks before throwing it away (1190ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1562ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (721ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (408ms)
- ✓ add a lead (863ms)
- ✓ a package with its cost shows its margin (712ms)
- ✓ a component goes into the catalog (363ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2759ms)
- ✓ the copied quote carries its items and no cost or vendor (38ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (353ms)
- ✓ the manual item is now a component, with its vendor (360ms)
- ✓ gear you own: its cost per job comes from depreciation (412ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2495ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1684ms)
- ✓ the copied quote carries the Maps link and none of the production costs (40ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (374ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2238ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (294ms)
- ✓ a package with its cost, and this space feeds the sites (769ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1513ms)
- ✓ its own price on the site: the card says by how much (509ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (64ms)
- ✓ sync: the site's price becomes the SalesPal price (466ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (435ms)
- ✓ seed a production-size account (411ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (654ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7495ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3227ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1842ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2549ms)
- ✓ Beranda opens with its data (325ms)
- ✓ Hunting opens with its data (416ms)
- ✓ Jualan → Leads opens with its data (403ms)
- ✓ Jualan → Penawaran opens with its data (389ms)
- ✓ Jualan → Invoice opens with its data (406ms)
- ✓ Tim → Report Klien opens with its data (458ms)
- ✓ search 200 leads (395ms)
- ✓ find a prospect by ID among 60 (412ms)
- ✓ the month's occupancy opens from one toggle (510ms)
- ✓ search finds a lead by part of its phone number (421ms)
- ✓ quick views and sort answer the daily questions (108ms)
- ✓ follow-up one lead after another, without going back to the list (873ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (421ms)
- ✓ Tambah lead: open, × and last button in reach (793ms)
- ✓ Tambah lead: back closes it and stays in the app (13ms)
- ✓ Jadwal lead: open, × and last button in reach (2396ms)
- ✓ Jadwal lead: back closes it and stays in the app (9ms)
- ✓ Profil lead: open, × and last button in reach (280ms)
- ✓ Profil lead: back closes it and stays in the app (8ms)
- ✓ Ubah data lead: open, × and last button in reach (311ms)
- ✓ Ubah data lead: back closes it and stays in the app (8ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (46ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (9ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (53ms)
- ✓ Profil: back closes it and stays in the app (9ms)
- ✓ Kop & logo: open, × and last button in reach (641ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (811ms)
- ✓ Paket baru: open, × and last button in reach (632ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (639ms)
- ✓ Penawaran baru: back closes it and stays in the app (9ms)
- ✓ Invoice baru: open, × and last button in reach (656ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1147ms)
- ✓ Klien baru: open, × and last button in reach (644ms)
- ✓ Klien baru: back closes it and stays in the app (8ms)
- ✓ Catat outreach: open, × and last button in reach (637ms)
- ✓ Catat outreach: back closes it and stays in the app (11ms)
- ✓ Catat penolakan: open, × and last button in reach (631ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (639ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (984ms)
- ✓ Script baru: back closes it and stays in the app (9ms)
- ✓ Quick Pitch: open, × and last button in reach (385ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (749ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (81ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (353ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (60ms)
- ✓ the log row says when it went out and what to do next (113ms)
- ✓ mark it Tertarik and make it a lead (251ms)
- ✓ log a second DM, decline it with a reason (1089ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (149ms)
- ✓ back to Terkirim, Balas cepat closes with its button (24ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (448ms)
- ✓ what you offer comes from the default; their need is never guessed (913ms)
- ✓ change the daily goal to 25 in a sheet with Batal (917ms)
- ✓ a name typed by hand drops the last person's link (22ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (138ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1286ms)
- ✓ the new lead is in Leads (348ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (774ms)
- ✓ a post shared from Threads opens as a prospect with its words (644ms)
- ✓ before the message: the post's context and the stage that fits (192ms)
- ✓ their date, as a day, checked against booked jobs (54ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1265ms)
- ✓ an empty stage takes an example, filled in with their need (79ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1021ms)
- ✓ start a session: the bar shows over the page (42ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (785ms)
- ✓ send it for real from the journey; the bar counts it (3120ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2483ms)
- ✓ their page: the answer is marked there, Back returns to their card (1309ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8255ms)
- ✓ Kasih data makes them ETB and a Hot lead (1266ms)
- ✓ the DM log follows the journey (60ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1145ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2561ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2612ms)
- ✓ find a journey by its ID, with its summary (435ms)
- ✓ ending the session leaves a summary (72ms)
- ✓ performa hunter counts the conversion (57ms)
- ✓ the Hot lead is in Leads (351ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (950ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (420ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (601ms)
- ✓ the most money due is Paling mendesak; the rest by date (18ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (291ms)
- ✓ Batal puts it back on top (96ms)
- ✓ Kirim pengingat on a late bill rests it for two days (170ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (401ms)
- ✓ Report & closing: the month, both funnels, and the full reports (77ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1212ms)
- ✓ the mode is remembered when coming back (326ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (55ms)
- ✓ the bell's popover closes with Escape and a tap outside (61ms)
- ✓ back to Jualan: start hunting from the strip (426ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3473ms)
- ✓ with the workspace picker, the header still fits a 320px phone (42ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (636ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2264ms)
- ✓ and back to Pribadi (1747ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (16ms)
- ✓ the owner signs in (287ms)
- ✓ the member shows as a lead nobody has contacted yet (346ms)
- ✓ the same person claims the offer (12ms)
- ✓ it becomes one lead that wrote in, not two (5ms)
- ✓ Dari mana uangnya lists the campaign (355ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (8ms)
- ✓ AgenticWhale's signed lead is kept (25ms)
- ✓ the owner signs in (284ms)
- ✓ Lead masuk dari situs shows it with its site (1436ms)
- ✓ and it is one lead in Leads, opened from the box (611ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (443ms)
- ✓ and the server refuses them the Google key (35ms)
- ✓ they ask an admin to let them in (58ms)
- ✓ the owner comes in and may search (253ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (927ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2701ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (583ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (399ms)
- ✓ a lead opens with Enter (879ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (43ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (765ms)
- ✓ two names and no seller: it asks who you are instead of guessing (707ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1075ms)
- ✓ a price question can't go out without a real price (170ms)
- ✓ history: both kept, one opened again, all deleted (1825ms)

## ✓ script library and quick pitch

- ✓ sign up (394ms)
- ✓ Script Library shows 8, then more (389ms)
- ✓ no match says so and Reset saringan brings every script back (40ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (484ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (973ms)
- ✓ Quick Pitch opens from the floating button (328ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1299ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (936ms)
- ✓ each member picks their own character (502ms)
- ✓ leader makes a member invite link (123ms)
- ✓ someone else opens the link, signs up, and joins (853ms)
- ✓ the member logs a chat and closes it (730ms)
- ✓ the member sees only their own row in the team report (30ms)
- ✓ the leader sees the member's deal in the team pipeline (59ms)
- ✓ the leader sets a target and sees progress (452ms)
- ✓ the leader freezes the team report (49ms)
- ✓ the leader saves the team report as a named PDF file (119ms)
- ✓ reopening a frozen team report asks first (388ms)
- ✓ the activity log shows who did what (151ms)
- ✓ the leader hands the member's deal to themself (459ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2747ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2661ms)
- ✓ the leader promotes the member to officer (100ms)
- ✓ removing a member asks first, with Batal (389ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (26ms)
- ✓ a signed-in caller gets past the gate (23ms)
- ✓ sign up: no example leads are written into the account (755ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (388ms)
- ✓ add a client (858ms)
- ✓ log a chat from TikTok with what the customer said (446ms)
- ✓ move it qualified → penawaran → won → lunas (1748ms)
- ✓ a lunas deal with an unknown source asks for it (728ms)
- ✓ add this month's content numbers (344ms)
- ✓ the report joins them: baseline month, source, unknown row (52ms)
- ✓ freeze it and get a WhatsApp link (55ms)
- ✓ the monthly report saves as a PDF named after it (169ms)
- ✓ reopening a frozen report asks first (389ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1170ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (740ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8948ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (631ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2650ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1050ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (753ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (766ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (874ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (990ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3064ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2388ms)
- ✓ answered on its own screen: never asked twice (1797ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1061ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1066ms)
- ✓ the code becomes a token that reads, and is refused a write (42ms)
- ✓ Cabut on Akses AI ends the token at once (313ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (442ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1633ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1180ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1171ms)
