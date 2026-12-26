# Flow test report — 2026-12-26 10:45

38/38 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 19 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 21 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 28 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 25 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 21 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 33 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 14 / 14 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 23 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 17 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 15 / 19 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 18 / 27 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 35 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 39 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 37 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 60 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 14 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 32 / 64 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 21 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 23 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 32 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 18 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 18 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 20 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 48 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 18 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 18 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 28 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 21 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 33 / 59 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 22 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 21 / 21 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 14 / 18 ms | 6/6 clean |

All taps: 1307, p75 16 ms, p95 23 ms, max 64 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2287ms)
- ✓ Beranda opens Cari bisnis (32ms)
- ✓ a search shows each business with its weak spots (92ms)
- ✓ the opening message names them and their weak spot (37ms)
- ✓ save as leads, once (266ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (231ms)
- ✓ the Excel template downloads with its columns (195ms)
- ✓ the filled template imports itself (583ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (276ms)
- ✓ the quote follows the name and the package (59ms)
- ✓ the showcase tabs switch (38ms)
- ✓ Mulai gratis leads to the login (56ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (247ms)
- ✓ create an account with email (343ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (6ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (498ms)
- ✓ Beranda shows "Perlu ditindak" (323ms)
- ✓ Hunting shows "Kalender aktivitas" (346ms)
- ✓ Jualan → Leads shows "Belum ada lead" (367ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (368ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (356ms)
- ✓ Jualan → Paket shows "Paket & Harga" (358ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (356ms)
- ✓ Tim → Guild shows "Belum ikut guild" (350ms)
- ✓ Tim → Report Klien shows "Report Klien" (355ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (359ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (360ms)
- ✓ Tim → Rejection Log shows "Rejection" (355ms)
- ✓ Belajar → Script Library shows "Script Library" (372ms)
- ✓ Belajar → Simulator shows "Simulator" (369ms)
- ✓ Belajar → AI Playbook shows "Playbook" (370ms)
- ✓ each tab says in one line what it's for, once (1052ms)
- ✓ no sideways scroll on any of them, also at 320px (10471ms)
- ✓ dark mode toggles (335ms)
- ✓ pick a profile picture; the header shows it (774ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (494ms)
- ✓ Simpan with no name says what is missing, Batal closes (807ms)
- ✓ add a lead worth 5jt (869ms)
- ✓ search finds it by status (18ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (55ms)
- ✓ open it and schedule a follow-up tomorrow (1543ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (338ms)
- ✓ fill the profile by hand and get the script for that customer (1338ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1475ms)
- ✓ the follow-up shows in Perlu Ditindak (334ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1527ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1611ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2258ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1552ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (270ms)
- ✓ Kirim ke … still makes a new target from that name (125ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1091ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4078ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1621ms)
- ✓ the default comes first, and it's what Pesan puts in (5016ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1915ms)
- ✓ contacted outside the app: marked by hand, with Batal (420ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1353ms)
- ✓ a script can be tagged for a type of business (1564ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1767ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3218ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (709ms)
- ✓ the chat is in Outreach (600ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2295ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (485ms)
- ✓ share a chat export the way Android's share sheet does (357ms)
- ✓ make it a new lead and keep the summary (441ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1415ms)
- ✓ the lead has no location yet (44ms)
- ✓ search the address and pick the result (1737ms)
- ✓ move the pin on the map (381ms)
- ✓ paste a Google Maps link: the point is read on the phone (457ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (481ms)
- ✓ a Maps share fills name, number, address and the point (2036ms)
- ✓ a website fills only what's empty; the typed name stays (1141ms)
- ✓ the same WhatsApp number offers the lead that's already there (793ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (915ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1772ms)
- ✓ Manual: what's typed stays across the ways and a close (2318ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2511ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2353ms)
- ✓ results and picks survive a trip to another way; no second paid search (107ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1937ms)
- ✓ at 320 px the four ways fit without sideways scroll (330ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (629ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1410ms)
- ✓ no number: the card says so and asks for it (488ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (519ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1793ms)
- ✓ search finds the customer by the offer's number (362ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (715ms)
- ✓ walk the day (15400ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (828ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2416ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1853ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1416ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (457ms)
- ✓ add a lead (871ms)
- ✓ fill in Info bisnis (872ms)
- ✓ add a package (314ms)
- ✓ create a quote for the lead from the package (703ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (837ms)
- ✓ signing is marked by hand, then the quote is accepted (121ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3352ms)
- ✓ a sent quote keeps the letterhead it went out with (2274ms)
- ✓ accepting closed the lead (353ms)
- ✓ raise the DP invoice: one term, as a draft (1471ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1020ms)
- ✓ money in issues the draft and settles the DP term (414ms)
- ✓ the quote shows what's received and what's left (365ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (848ms)
- ✓ money this month opens to the payments behind it (22ms)
- ✓ the PDF carries the letterhead and the terms (49ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (24ms)
- ✓ a closing without a quote: + Invoice with the job's details (497ms)
- ✓ its PDF has every part in place, named after the invoice (106ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (537ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (745ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (101ms)
- ✓ Report Klien shows this month's sales from invoices (397ms)
- ✓ a changed form asks before throwing it away (1012ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1605ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (653ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (462ms)
- ✓ add a lead (872ms)
- ✓ a package with its cost shows its margin (759ms)
- ✓ a component goes into the catalog (401ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2803ms)
- ✓ the copied quote carries its items and no cost or vendor (34ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (370ms)
- ✓ the manual item is now a component, with its vendor (368ms)
- ✓ gear you own: its cost per job comes from depreciation (440ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2569ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1997ms)
- ✓ the copied quote carries the Maps link and none of the production costs (35ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (411ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2359ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (373ms)
- ✓ a package with its cost, and this space feeds the sites (803ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1563ms)
- ✓ its own price on the site: the card says by how much (528ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (88ms)
- ✓ sync: the site's price becomes the SalesPal price (472ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (472ms)
- ✓ seed a production-size account (494ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (649ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7717ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3579ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1968ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2596ms)
- ✓ Beranda opens with its data (336ms)
- ✓ Hunting opens with its data (433ms)
- ✓ Jualan → Leads opens with its data (409ms)
- ✓ Jualan → Penawaran opens with its data (387ms)
- ✓ Jualan → Invoice opens with its data (399ms)
- ✓ Tim → Report Klien opens with its data (464ms)
- ✓ search 200 leads (407ms)
- ✓ find a prospect by ID among 60 (435ms)
- ✓ the month's occupancy opens from one toggle (501ms)
- ✓ search finds a lead by part of its phone number (418ms)
- ✓ quick views and sort answer the daily questions (127ms)
- ✓ follow-up one lead after another, without going back to the list (796ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (482ms)
- ✓ Tambah lead: open, × and last button in reach (799ms)
- ✓ Tambah lead: back closes it and stays in the app (15ms)
- ✓ Jadwal lead: open, × and last button in reach (2397ms)
- ✓ Jadwal lead: back closes it and stays in the app (11ms)
- ✓ Profil lead: open, × and last button in reach (301ms)
- ✓ Profil lead: back closes it and stays in the app (12ms)
- ✓ Ubah data lead: open, × and last button in reach (328ms)
- ✓ Ubah data lead: back closes it and stays in the app (11ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (35ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (212ms)
- ✓ Profil: open, × and last button in reach (68ms)
- ✓ Profil: back closes it and stays in the app (12ms)
- ✓ Kop & logo: open, × and last button in reach (655ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ a brand logo fills the letterhead (808ms)
- ✓ Paket baru: open, × and last button in reach (628ms)
- ✓ Paket baru: back closes it and stays in the app (10ms)
- ✓ Penawaran baru: open, × and last button in reach (635ms)
- ✓ Penawaran baru: back closes it and stays in the app (16ms)
- ✓ Invoice baru: open, × and last button in reach (629ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1170ms)
- ✓ Klien baru: open, × and last button in reach (628ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (630ms)
- ✓ Catat outreach: back closes it and stays in the app (10ms)
- ✓ Catat penolakan: open, × and last button in reach (628ms)
- ✓ Catat penolakan: back closes it and stays in the app (11ms)
- ✓ Bikin guild: open, × and last button in reach (642ms)
- ✓ Bikin guild: back closes it and stays in the app (10ms)
- ✓ Script baru: open, × and last button in reach (1024ms)
- ✓ Script baru: back closes it and stays in the app (13ms)
- ✓ Quick Pitch: open, × and last button in reach (381ms)
- ✓ Quick Pitch: back closes it and stays in the app (9ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (857ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (69ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (366ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (51ms)
- ✓ the log row says when it went out and what to do next (156ms)
- ✓ mark it Tertarik and make it a lead (259ms)
- ✓ log a second DM, decline it with a reason (1138ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (162ms)
- ✓ back to Terkirim, Balas cepat closes with its button (37ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (490ms)
- ✓ what you offer comes from the default; their need is never guessed (911ms)
- ✓ change the daily goal to 25 in a sheet with Batal (821ms)
- ✓ a name typed by hand drops the last person's link (28ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (122ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1403ms)
- ✓ the new lead is in Leads (358ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (875ms)
- ✓ a post shared from Threads opens as a prospect with its words (673ms)
- ✓ before the message: the post's context and the stage that fits (241ms)
- ✓ their date, as a day, checked against booked jobs (56ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1257ms)
- ✓ an empty stage takes an example, filled in with their need (88ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1031ms)
- ✓ start a session: the bar shows over the page (48ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (859ms)
- ✓ send it for real from the journey; the bar counts it (3007ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2426ms)
- ✓ their page: the answer is marked there, Back returns to their card (1229ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8185ms)
- ✓ Kasih data makes them ETB and a Hot lead (1190ms)
- ✓ the DM log follows the journey (70ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1183ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2615ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2125ms)
- ✓ find a journey by its ID, with its summary (353ms)
- ✓ ending the session leaves a summary (68ms)
- ✓ performa hunter counts the conversion (59ms)
- ✓ the Hot lead is in Leads (365ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1000ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (413ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (678ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (320ms)
- ✓ Batal puts it back on top (207ms)
- ✓ Kirim pengingat on a late bill rests it for two days (171ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (476ms)
- ✓ Report & closing: the month, both funnels, and the full reports (86ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1250ms)
- ✓ the mode is remembered when coming back (329ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (76ms)
- ✓ the bell's popover closes with Escape and a tap outside (60ms)
- ✓ back to Jualan: start hunting from the strip (428ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3534ms)
- ✓ with the workspace picker, the header still fits a 320px phone (40ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (588ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2267ms)
- ✓ and back to Pribadi (1767ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (14ms)
- ✓ the owner signs in (345ms)
- ✓ the member shows as a lead nobody has contacted yet (350ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (5ms)
- ✓ Dari mana uangnya lists the campaign (358ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (485ms)
- ✓ and the server refuses them the Google key (39ms)
- ✓ they ask an admin to let them in (61ms)
- ✓ the owner comes in and may search (297ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (955ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2751ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (535ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (442ms)
- ✓ a lead opens with Enter (900ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (57ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (848ms)
- ✓ two names and no seller: it asks who you are instead of guessing (682ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1075ms)
- ✓ a price question can't go out without a real price (165ms)
- ✓ history: both kept, one opened again, all deleted (1831ms)

## ✓ script library and quick pitch

- ✓ sign up (453ms)
- ✓ Script Library shows 8, then more (388ms)
- ✓ no match says so and Reset saringan brings every script back (62ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (485ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (976ms)
- ✓ Quick Pitch opens from the floating button (321ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1403ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (849ms)
- ✓ each member picks their own character (511ms)
- ✓ leader makes a member invite link (130ms)
- ✓ someone else opens the link, signs up, and joins (1041ms)
- ✓ the member logs a chat and closes it (732ms)
- ✓ the member sees only their own row in the team report (28ms)
- ✓ the leader sees the member's deal in the team pipeline (61ms)
- ✓ the leader sets a target and sees progress (470ms)
- ✓ the leader freezes the team report (41ms)
- ✓ the leader saves the team report as a named PDF file (124ms)
- ✓ reopening a frozen team report asks first (392ms)
- ✓ the activity log shows who did what (170ms)
- ✓ the leader hands the member's deal to themself (468ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2781ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2708ms)
- ✓ the leader promotes the member to officer (132ms)
- ✓ removing a member asks first, with Batal (392ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (28ms)
- ✓ a signed-in caller gets past the gate (25ms)
- ✓ sign up: no example leads are written into the account (804ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (413ms)
- ✓ add a client (866ms)
- ✓ log a chat from TikTok with what the customer said (442ms)
- ✓ move it qualified → penawaran → won → lunas (1813ms)
- ✓ a lunas deal with an unknown source asks for it (746ms)
- ✓ add this month's content numbers (354ms)
- ✓ the report joins them: baseline month, source, unknown row (66ms)
- ✓ freeze it and get a WhatsApp link (57ms)
- ✓ the monthly report saves as a PDF named after it (150ms)
- ✓ reopening a frozen report asks first (387ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1195ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (747ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8839ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (726ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2545ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1071ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (811ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (732ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (829ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (996ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3046ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2423ms)
- ✓ answered on its own screen: never asked twice (1794ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1119ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1070ms)
- ✓ the code becomes a token that reads, and is refused a write (55ms)
- ✓ Cabut on Akses AI ends the token at once (387ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (552ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1602ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1180ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1175ms)
