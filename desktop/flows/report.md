# Flow test report — 2026-12-26 11:24

38/38 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 17 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 16 / 18 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 64 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 16 / 24 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 16 / 24 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 16 / 32 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 50 / 50 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 18 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 16 / 21 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 40 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 22 / 45 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 20 / 53 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 31 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 54 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 31 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 29 / 51 ms | 27/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 16 / 20 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 20 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 21 / 43 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 23 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 16 / 21 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 36 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 22 / 44 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 16 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 23 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 16 / 278 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 16 / 16 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 42 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 21 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 25 / 49 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 29 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 33 ms | 6/6 clean |

All taps: 1306, p75 16 ms, p95 26 ms, max 278 ms.

## HIG audit findings (1 unique)

- axe scrollable-region-focusable (serious): section > .sp-scrollbox — “” — first at *akun besar: every place with production-size data → Tim → Report Klien opens with its data* (seen 2×)

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1727ms)
- ✓ Beranda opens Cari bisnis (30ms)
- ✓ a search shows each business with its weak spots (76ms)
- ✓ the opening message names them and their weak spot (37ms)
- ✓ save as leads, once (260ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (212ms)
- ✓ the Excel template downloads with its columns (197ms)
- ✓ the filled template imports itself (664ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (267ms)
- ✓ the quote follows the name and the package (56ms)
- ✓ the showcase tabs switch (36ms)
- ✓ Mulai gratis leads to the login (55ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (227ms)
- ✓ create an account with email (305ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (4ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (409ms)
- ✓ Beranda shows "Perlu ditindak" (316ms)
- ✓ Hunting shows "Kalender aktivitas" (339ms)
- ✓ Jualan → Leads shows "Belum ada lead" (374ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (353ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (364ms)
- ✓ Jualan → Paket shows "Paket & Harga" (347ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (369ms)
- ✓ Tim → Guild shows "Belum ikut guild" (353ms)
- ✓ Tim → Report Klien shows "Report Klien" (357ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (354ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (355ms)
- ✓ Tim → Rejection Log shows "Rejection" (352ms)
- ✓ Belajar → Script Library shows "Script Library" (374ms)
- ✓ Belajar → Simulator shows "Simulator" (357ms)
- ✓ Belajar → AI Playbook shows "Playbook" (349ms)
- ✓ each tab says in one line what it's for, once (1091ms)
- ✓ no sideways scroll on any of them, also at 320px (10484ms)
- ✓ dark mode toggles (357ms)
- ✓ pick a profile picture; the header shows it (759ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (430ms)
- ✓ Simpan with no name says what is missing, Batal closes (746ms)
- ✓ add a lead worth 5jt (767ms)
- ✓ search finds it by status (14ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (51ms)
- ✓ open it and schedule a follow-up tomorrow (1572ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (590ms)
- ✓ fill the profile by hand and get the script for that customer (1383ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1596ms)
- ✓ the follow-up shows in Perlu Ditindak (330ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1635ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1205ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (1965ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1401ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (256ms)
- ✓ Kirim ke … still makes a new target from that name (95ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (959ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3724ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1494ms)
- ✓ the default comes first, and it's what Pesan puts in (4401ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1519ms)
- ✓ contacted outside the app: marked by hand, with Batal (469ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1217ms)
- ✓ a script can be tagged for a type of business (1416ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1730ms)
- ✓ Chat opens WhatsApp and counts as today's contact (2928ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (665ms)
- ✓ the chat is in Outreach (584ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2768ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (399ms)
- ✓ share a chat export the way Android's share sheet does (341ms)
- ✓ make it a new lead and keep the summary (426ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1204ms)
- ✓ the lead has no location yet (47ms)
- ✓ search the address and pick the result (1584ms)
- ✓ move the pin on the map (416ms)
- ✓ paste a Google Maps link: the point is read on the phone (338ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (416ms)
- ✓ a Maps share fills name, number, address and the point (1872ms)
- ✓ a website fills only what's empty; the typed name stays (978ms)
- ✓ the same WhatsApp number offers the lead that's already there (657ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (765ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1669ms)
- ✓ Manual: what's typed stays across the ways and a close (2179ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2197ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2273ms)
- ✓ results and picks survive a trip to another way; no second paid search (103ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1851ms)
- ✓ at 320 px the four ways fit without sideways scroll (341ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (544ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1292ms)
- ✓ no number: the card says so and asks for it (468ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (272ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1602ms)
- ✓ search finds the customer by the offer's number (365ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (632ms)
- ✓ walk the day (14741ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (819ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2207ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1686ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1340ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (387ms)
- ✓ add a lead (795ms)
- ✓ fill in Info bisnis (890ms)
- ✓ add a package (338ms)
- ✓ create a quote for the lead from the package (750ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (793ms)
- ✓ signing is marked by hand, then the quote is accepted (113ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (2976ms)
- ✓ a sent quote keeps the letterhead it went out with (2264ms)
- ✓ accepting closed the lead (350ms)
- ✓ raise the DP invoice: one term, as a draft (1461ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1020ms)
- ✓ money in issues the draft and settles the DP term (324ms)
- ✓ the quote shows what's received and what's left (351ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (902ms)
- ✓ money this month opens to the payments behind it (16ms)
- ✓ the PDF carries the letterhead and the terms (35ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (28ms)
- ✓ a closing without a quote: + Invoice with the job's details (475ms)
- ✓ its PDF has every part in place, named after the invoice (129ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (526ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (734ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (97ms)
- ✓ Report Klien shows this month's sales from invoices (392ms)
- ✓ a changed form asks before throwing it away (902ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1360ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (660ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (480ms)
- ✓ add a lead (764ms)
- ✓ a package with its cost shows its margin (757ms)
- ✓ a component goes into the catalog (389ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2171ms)
- ✓ the copied quote carries its items and no cost or vendor (31ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (388ms)
- ✓ the manual item is now a component, with its vendor (367ms)
- ✓ gear you own: its cost per job comes from depreciation (439ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (1989ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1685ms)
- ✓ the copied quote carries the Maps link and none of the production costs (41ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (399ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2205ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (349ms)
- ✓ a package with its cost, and this space feeds the sites (808ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1275ms)
- ✓ its own price on the site: the card says by how much (414ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (84ms)
- ✓ sync: the site's price becomes the SalesPal price (365ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (471ms)
- ✓ seed a production-size account (418ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (646ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (6699ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (2816ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1990ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2487ms)
- ✓ Beranda opens with its data (325ms)
- ✓ Hunting opens with its data (391ms)
- ✓ Jualan → Leads opens with its data (393ms)
- ✓ Jualan → Penawaran opens with its data (371ms)
- ✓ Jualan → Invoice opens with its data (373ms)
- ✓ Tim → Report Klien opens with its data (451ms)
- ✓ search 200 leads (397ms)
- ✓ find a prospect by ID among 60 (397ms)
- ✓ the month's occupancy opens from one toggle (508ms)
- ✓ search finds a lead by part of its phone number (389ms)
- ✓ quick views and sort answer the daily questions (99ms)
- ✓ follow-up one lead after another, without going back to the list (778ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (439ms)
- ✓ Tambah lead: open, × and last button in reach (689ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (1821ms)
- ✓ Jadwal lead: back closes it and stays in the app (11ms)
- ✓ Profil lead: open, × and last button in reach (356ms)
- ✓ Profil lead: back closes it and stays in the app (10ms)
- ✓ Ubah data lead: open, × and last button in reach (267ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (32ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (8ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (36ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (651ms)
- ✓ Kop & logo: back closes it and stays in the app (8ms)
- ✓ a brand logo fills the letterhead (721ms)
- ✓ Paket baru: open, × and last button in reach (618ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (672ms)
- ✓ Penawaran baru: back closes it and stays in the app (11ms)
- ✓ Invoice baru: open, × and last button in reach (669ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (989ms)
- ✓ Klien baru: open, × and last button in reach (634ms)
- ✓ Klien baru: back closes it and stays in the app (8ms)
- ✓ Catat outreach: open, × and last button in reach (626ms)
- ✓ Catat outreach: back closes it and stays in the app (5ms)
- ✓ Catat penolakan: open, × and last button in reach (619ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (610ms)
- ✓ Bikin guild: back closes it and stays in the app (12ms)
- ✓ Script baru: open, × and last button in reach (925ms)
- ✓ Script baru: back closes it and stays in the app (12ms)
- ✓ Quick Pitch: open, × and last button in reach (388ms)
- ✓ Quick Pitch: back closes it and stays in the app (7ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (850ms)
- ✓ Radar shows as coming soon (3ms)
- ✓ paste a Threads link fills target and platform (52ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (356ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (58ms)
- ✓ the log row says when it went out and what to do next (123ms)
- ✓ mark it Tertarik and make it a lead (168ms)
- ✓ log a second DM, decline it with a reason (814ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (146ms)
- ✓ back to Terkirim, Balas cepat closes with its button (37ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (459ms)
- ✓ what you offer comes from the default; their need is never guessed (791ms)
- ✓ change the daily goal to 25 in a sheet with Batal (684ms)
- ✓ a name typed by hand drops the last person's link (24ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (132ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1239ms)
- ✓ the new lead is in Leads (362ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (807ms)
- ✓ a post shared from Threads opens as a prospect with its words (666ms)
- ✓ before the message: the post's context and the stage that fits (250ms)
- ✓ their date, as a day, checked against booked jobs (86ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1153ms)
- ✓ an empty stage takes an example, filled in with their need (92ms)
- ✓ a new template shows its stage, the words it can use, and a preview (684ms)
- ✓ start a session: the bar shows over the page (38ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (631ms)
- ✓ send it for real from the journey; the bar counts it (2968ms)
- ✓ they answer: the reply goes in the history, then Tertarik (1455ms)
- ✓ their page: the answer is marked there, Back returns to their card (784ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8247ms)
- ✓ Kasih data makes them ETB and a Hot lead (950ms)
- ✓ the DM log follows the journey (56ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1155ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1429ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2254ms)
- ✓ find a journey by its ID, with its summary (330ms)
- ✓ ending the session leaves a summary (62ms)
- ✓ performa hunter counts the conversion (58ms)
- ✓ the Hot lead is in Leads (356ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (882ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (389ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (600ms)
- ✓ the most money due is Paling mendesak; the rest by date (14ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (294ms)
- ✓ Batal puts it back on top (98ms)
- ✓ Kirim pengingat on a late bill rests it for two days (164ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (408ms)
- ✓ Report & closing: the month, both funnels, and the full reports (61ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (984ms)
- ✓ the mode is remembered when coming back (317ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (59ms)
- ✓ the bell's popover closes with Escape and a tap outside (67ms)
- ✓ back to Jualan: start hunting from the strip (438ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (2989ms)
- ✓ with the workspace picker, the header still fits a 320px phone (39ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (608ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2178ms)
- ✓ and back to Pribadi (1656ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (13ms)
- ✓ the owner signs in (333ms)
- ✓ the member shows as a lead nobody has contacted yet (380ms)
- ✓ the same person claims the offer (11ms)
- ✓ it becomes one lead that wrote in, not two (7ms)
- ✓ Dari mana uangnya lists the campaign (333ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (475ms)
- ✓ and the server refuses them the Google key (33ms)
- ✓ they ask an admin to let them in (68ms)
- ✓ the owner comes in and may search (258ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (861ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2506ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (559ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (403ms)
- ✓ a lead opens with Enter (743ms)
- ✓ Escape closes it and focus returns to what opened it (10ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (52ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (808ms)
- ✓ two names and no seller: it asks who you are instead of guessing (605ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (908ms)
- ✓ a price question can't go out without a real price (88ms)
- ✓ history: both kept, one opened again, all deleted (1175ms)

## ✓ script library and quick pitch

- ✓ sign up (437ms)
- ✓ Script Library shows 8, then more (383ms)
- ✓ no match says so and Reset saringan brings every script back (59ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (498ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (0ms)
- ✓ Quick Pitch opens from the floating button (322ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1310ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (894ms)
- ✓ each member picks their own character (382ms)
- ✓ leader makes a member invite link (128ms)
- ✓ someone else opens the link, signs up, and joins (926ms)
- ✓ the member logs a chat and closes it (686ms)
- ✓ the member sees only their own row in the team report (26ms)
- ✓ the leader sees the member's deal in the team pipeline (68ms)
- ✓ the leader sets a target and sees progress (357ms)
- ✓ the leader freezes the team report (51ms)
- ✓ the leader saves the team report as a named PDF file (103ms)
- ✓ reopening a frozen team report asks first (273ms)
- ✓ the activity log shows who did what (140ms)
- ✓ the leader hands the member's deal to themself (456ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2688ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2494ms)
- ✓ the leader promotes the member to officer (116ms)
- ✓ removing a member asks first, with Batal (271ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (24ms)
- ✓ a signed-in caller gets past the gate (24ms)
- ✓ sign up: no example leads are written into the account (784ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (405ms)
- ✓ add a client (667ms)
- ✓ log a chat from TikTok with what the customer said (336ms)
- ✓ move it qualified → penawaran → won → lunas (1341ms)
- ✓ a lunas deal with an unknown source asks for it (602ms)
- ✓ add this month's content numbers (358ms)
- ✓ the report joins them: baseline month, source, unknown row (39ms)
- ✓ freeze it and get a WhatsApp link (50ms)
- ✓ the monthly report saves as a PDF named after it (122ms)
- ✓ reopening a frozen report asks first (268ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (979ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (689ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8205ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (677ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2455ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (980ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (761ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (708ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (762ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1008ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (2950ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2376ms)
- ✓ answered on its own screen: never asked twice (1777ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (967ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1003ms)
- ✓ the code becomes a token that reads, and is refused a write (46ms)
- ✓ Cabut on Akses AI ends the token at once (270ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (513ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1407ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1185ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1076ms)
