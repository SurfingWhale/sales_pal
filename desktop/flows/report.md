# Flow test report — 2026-12-26 09:31

38/38 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 53 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 17 / 89 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 16 / 25 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 40 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 15 / 42 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 26 / 26 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 45 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 26 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 52 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 38 / 56 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 58 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 19 / 36 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 50 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 53 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 30 / 63 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 20 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 29 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 26 / 51 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 19 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 17 / 32 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 25 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 82 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 25 / 90 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 17 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 31 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 40 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 64 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 32 / 60 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 32 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 23 ms | 6/6 clean |

All taps: 1306, p75 17 ms, p95 35 ms, max 90 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2268ms)
- ✓ Beranda opens Cari bisnis (44ms)
- ✓ a search shows each business with its weak spots (92ms)
- ✓ the opening message names them and their weak spot (23ms)
- ✓ save as leads, once (288ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (333ms)
- ✓ the Excel template downloads with its columns (236ms)
- ✓ the filled template imports itself (697ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (269ms)
- ✓ the quote follows the name and the package (59ms)
- ✓ the showcase tabs switch (44ms)
- ✓ Mulai gratis leads to the login (53ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (182ms)
- ✓ create an account with email (451ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (6ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (389ms)
- ✓ Beranda shows "Perlu ditindak" (318ms)
- ✓ Hunting shows "Kalender aktivitas" (345ms)
- ✓ Jualan → Leads shows "Belum ada lead" (379ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (355ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (351ms)
- ✓ Jualan → Paket shows "Paket & Harga" (359ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (372ms)
- ✓ Tim → Guild shows "Belum ikut guild" (349ms)
- ✓ Tim → Report Klien shows "Report Klien" (354ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (361ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (356ms)
- ✓ Tim → Rejection Log shows "Rejection" (354ms)
- ✓ Belajar → Script Library shows "Script Library" (374ms)
- ✓ Belajar → Simulator shows "Simulator" (358ms)
- ✓ Belajar → AI Playbook shows "Playbook" (365ms)
- ✓ each tab says in one line what it's for, once (1122ms)
- ✓ no sideways scroll on any of them, also at 320px (10472ms)
- ✓ dark mode toggles (410ms)
- ✓ pick a profile picture; the header shows it (841ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (412ms)
- ✓ Simpan with no name says what is missing, Batal closes (801ms)
- ✓ add a lead worth 5jt (838ms)
- ✓ search finds it by status (15ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (56ms)
- ✓ open it and schedule a follow-up tomorrow (1735ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (609ms)
- ✓ fill the profile by hand and get the script for that customer (1332ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1669ms)
- ✓ the follow-up shows in Perlu Ditindak (330ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (998ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1399ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2115ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1507ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (272ms)
- ✓ Kirim ke … still makes a new target from that name (112ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1060ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3955ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1735ms)
- ✓ the default comes first, and it's what Pesan puts in (4756ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1532ms)
- ✓ contacted outside the app: marked by hand, with Batal (544ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1266ms)
- ✓ a script can be tagged for a type of business (1470ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1054ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3199ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (577ms)
- ✓ the chat is in Outreach (597ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2840ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (402ms)
- ✓ share a chat export the way Android's share sheet does (221ms)
- ✓ make it a new lead and keep the summary (517ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1257ms)
- ✓ the lead has no location yet (30ms)
- ✓ search the address and pick the result (1717ms)
- ✓ move the pin on the map (388ms)
- ✓ paste a Google Maps link: the point is read on the phone (362ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (388ms)
- ✓ a Maps share fills name, number, address and the point (1992ms)
- ✓ a website fills only what's empty; the typed name stays (1046ms)
- ✓ the same WhatsApp number offers the lead that's already there (715ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (769ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1813ms)
- ✓ Manual: what's typed stays across the ways and a close (2299ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2488ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2559ms)
- ✓ results and picks survive a trip to another way; no second paid search (122ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2107ms)
- ✓ at 320 px the four ways fit without sideways scroll (347ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (534ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1369ms)
- ✓ no number: the card says so and asks for it (475ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (250ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1702ms)
- ✓ search finds the customer by the offer's number (373ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (652ms)
- ✓ walk the day (14314ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (829ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2402ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1879ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1404ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (391ms)
- ✓ add a lead (842ms)
- ✓ fill in Info bisnis (1029ms)
- ✓ add a package (383ms)
- ✓ create a quote for the lead from the package (715ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (886ms)
- ✓ signing is marked by hand, then the quote is accepted (86ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3455ms)
- ✓ a sent quote keeps the letterhead it went out with (2278ms)
- ✓ accepting closed the lead (357ms)
- ✓ raise the DP invoice: one term, as a draft (1459ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1027ms)
- ✓ money in issues the draft and settles the DP term (365ms)
- ✓ the quote shows what's received and what's left (363ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (982ms)
- ✓ money this month opens to the payments behind it (24ms)
- ✓ the PDF carries the letterhead and the terms (46ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (28ms)
- ✓ a closing without a quote: + Invoice with the job's details (513ms)
- ✓ its PDF has every part in place, named after the invoice (182ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (629ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (899ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (117ms)
- ✓ Report Klien shows this month's sales from invoices (394ms)
- ✓ a changed form asks before throwing it away (906ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1472ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (657ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (382ms)
- ✓ add a lead (834ms)
- ✓ a package with its cost shows its margin (711ms)
- ✓ a component goes into the catalog (333ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2425ms)
- ✓ the copied quote carries its items and no cost or vendor (39ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (398ms)
- ✓ the manual item is now a component, with its vendor (371ms)
- ✓ gear you own: its cost per job comes from depreciation (505ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2062ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1888ms)
- ✓ the copied quote carries the Maps link and none of the production costs (29ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (364ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2328ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (306ms)
- ✓ a package with its cost, and this space feeds the sites (835ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1381ms)
- ✓ its own price on the site: the card says by how much (416ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (67ms)
- ✓ sync: the site's price becomes the SalesPal price (379ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (399ms)
- ✓ seed a production-size account (359ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (638ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7609ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (2968ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2209ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2831ms)
- ✓ Beranda opens with its data (326ms)
- ✓ Hunting opens with its data (408ms)
- ✓ Jualan → Leads opens with its data (424ms)
- ✓ Jualan → Penawaran opens with its data (393ms)
- ✓ Jualan → Invoice opens with its data (417ms)
- ✓ Tim → Report Klien opens with its data (460ms)
- ✓ search 200 leads (422ms)
- ✓ find a prospect by ID among 60 (432ms)
- ✓ the month's occupancy opens from one toggle (540ms)
- ✓ search finds a lead by part of its phone number (416ms)
- ✓ quick views and sort answer the daily questions (117ms)
- ✓ follow-up one lead after another, without going back to the list (819ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (392ms)
- ✓ Tambah lead: open, × and last button in reach (704ms)
- ✓ Tambah lead: back closes it and stays in the app (11ms)
- ✓ Jadwal lead: open, × and last button in reach (1723ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (293ms)
- ✓ Profil lead: back closes it and stays in the app (129ms)
- ✓ Ubah data lead: open, × and last button in reach (275ms)
- ✓ Ubah data lead: back closes it and stays in the app (11ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (23ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (11ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (58ms)
- ✓ Profil: back closes it and stays in the app (12ms)
- ✓ Kop & logo: open, × and last button in reach (688ms)
- ✓ Kop & logo: back closes it and stays in the app (8ms)
- ✓ a brand logo fills the letterhead (797ms)
- ✓ Paket baru: open, × and last button in reach (719ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (720ms)
- ✓ Penawaran baru: back closes it and stays in the app (9ms)
- ✓ Invoice baru: open, × and last button in reach (773ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1064ms)
- ✓ Klien baru: open, × and last button in reach (645ms)
- ✓ Klien baru: back closes it and stays in the app (10ms)
- ✓ Catat outreach: open, × and last button in reach (689ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (645ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (637ms)
- ✓ Bikin guild: back closes it and stays in the app (11ms)
- ✓ Script baru: open, × and last button in reach (839ms)
- ✓ Script baru: back closes it and stays in the app (12ms)
- ✓ Quick Pitch: open, × and last button in reach (397ms)
- ✓ Quick Pitch: back closes it and stays in the app (7ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (840ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (54ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (354ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (87ms)
- ✓ the log row says when it went out and what to do next (161ms)
- ✓ mark it Tertarik and make it a lead (153ms)
- ✓ log a second DM, decline it with a reason (887ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (152ms)
- ✓ back to Terkirim, Balas cepat closes with its button (32ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (447ms)
- ✓ what you offer comes from the default; their need is never guessed (766ms)
- ✓ change the daily goal to 25 in a sheet with Batal (735ms)
- ✓ a name typed by hand drops the last person's link (24ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (125ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1320ms)
- ✓ the new lead is in Leads (374ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (860ms)
- ✓ a post shared from Threads opens as a prospect with its words (690ms)
- ✓ before the message: the post's context and the stage that fits (253ms)
- ✓ their date, as a day, checked against booked jobs (95ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1304ms)
- ✓ an empty stage takes an example, filled in with their need (95ms)
- ✓ a new template shows its stage, the words it can use, and a preview (859ms)
- ✓ start a session: the bar shows over the page (53ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (745ms)
- ✓ send it for real from the journey; the bar counts it (2953ms)
- ✓ they answer: the reply goes in the history, then Tertarik (1532ms)
- ✓ their page: the answer is marked there, Back returns to their card (969ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8340ms)
- ✓ Kasih data makes them ETB and a Hot lead (608ms)
- ✓ the DM log follows the journey (59ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1360ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1609ms)
- ✓ pasted from the bar; asking not to be contacted locks them (1587ms)
- ✓ find a journey by its ID, with its summary (409ms)
- ✓ ending the session leaves a summary (78ms)
- ✓ performa hunter counts the conversion (75ms)
- ✓ the Hot lead is in Leads (364ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (984ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (406ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (609ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (374ms)
- ✓ Batal puts it back on top (99ms)
- ✓ Kirim pengingat on a late bill rests it for two days (178ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (420ms)
- ✓ Report & closing: the month, both funnels, and the full reports (92ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1054ms)
- ✓ the mode is remembered when coming back (327ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (71ms)
- ✓ the bell's popover closes with Escape and a tap outside (62ms)
- ✓ back to Jualan: start hunting from the strip (462ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3275ms)
- ✓ with the workspace picker, the header still fits a 320px phone (46ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (661ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2203ms)
- ✓ and back to Pribadi (1699ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (20ms)
- ✓ the owner signs in (299ms)
- ✓ the member shows as a lead nobody has contacted yet (364ms)
- ✓ the same person claims the offer (15ms)
- ✓ it becomes one lead that wrote in, not two (7ms)
- ✓ Dari mana uangnya lists the campaign (350ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (441ms)
- ✓ and the server refuses them the Google key (35ms)
- ✓ they ask an admin to let them in (69ms)
- ✓ the owner comes in and may search (257ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (954ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2718ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (537ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (382ms)
- ✓ a lead opens with Enter (802ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (50ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (903ms)
- ✓ two names and no seller: it asks who you are instead of guessing (648ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1035ms)
- ✓ a price question can't go out without a real price (110ms)
- ✓ history: both kept, one opened again, all deleted (1239ms)

## ✓ script library and quick pitch

- ✓ sign up (399ms)
- ✓ Script Library shows 8, then more (419ms)
- ✓ no match says so and Reset saringan brings every script back (75ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (519ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (333ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1278ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (970ms)
- ✓ each member picks their own character (429ms)
- ✓ leader makes a member invite link (127ms)
- ✓ someone else opens the link, signs up, and joins (991ms)
- ✓ the member logs a chat and closes it (889ms)
- ✓ the member sees only their own row in the team report (28ms)
- ✓ the leader sees the member's deal in the team pipeline (64ms)
- ✓ the leader sets a target and sees progress (383ms)
- ✓ the leader freezes the team report (45ms)
- ✓ the leader saves the team report as a named PDF file (144ms)
- ✓ reopening a frozen team report asks first (282ms)
- ✓ the activity log shows who did what (157ms)
- ✓ the leader hands the member's deal to themself (513ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2806ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2603ms)
- ✓ the leader promotes the member to officer (128ms)
- ✓ removing a member asks first, with Batal (286ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (27ms)
- ✓ a signed-in caller gets past the gate (22ms)
- ✓ sign up: no example leads are written into the account (825ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (378ms)
- ✓ add a client (686ms)
- ✓ log a chat from TikTok with what the customer said (396ms)
- ✓ move it qualified → penawaran → won → lunas (1330ms)
- ✓ a lunas deal with an unknown source asks for it (749ms)
- ✓ add this month's content numbers (418ms)
- ✓ the report joins them: baseline month, source, unknown row (49ms)
- ✓ freeze it and get a WhatsApp link (52ms)
- ✓ the monthly report saves as a PDF named after it (151ms)
- ✓ reopening a frozen report asks first (290ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1008ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (766ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8718ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (670ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2679ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1041ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (742ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (752ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (849ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (984ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3059ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2382ms)
- ✓ answered on its own screen: never asked twice (1805ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1061ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1053ms)
- ✓ the code becomes a token that reads, and is refused a write (59ms)
- ✓ Cabut on Akses AI ends the token at once (371ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (534ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (8896ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1213ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1172ms)
