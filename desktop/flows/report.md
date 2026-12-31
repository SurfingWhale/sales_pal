# Flow test report — 2026-12-31 00:07

37/39 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 13 / 13 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 25 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 98 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 28 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 44 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 15 / 36 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 73 / 73 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 18 / 49 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 17 / 76 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 39 / 77 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 60 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 16 | 27 / 44 ms | 3/3 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 452 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 34 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 38 / 92 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 24 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 38 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 30 / 48 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 17 / 37 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 34 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 30 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 0 | 0 / 0 ms | — |
| access: invite-only, and who may spend the Google key | 21 | 16 / 63 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 22 / 77 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 23 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 23 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 30 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 14 / 14 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 46 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 26 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 39 / 69 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 48 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 48 ms | 6/6 clean |

All taps: 1304, p75 17 ms, p95 37 ms, max 452 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2334ms)
- ✓ Beranda opens Cari bisnis (49ms)
- ✓ a search shows each business with its weak spots (111ms)
- ✓ the opening message names them and their weak spot (42ms)
- ✓ save as leads, once (308ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (359ms)
- ✓ the Excel template downloads with its columns (311ms)
- ✓ the filled template imports itself (765ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (217ms)
- ✓ the quote follows the name and the package (66ms)
- ✓ the showcase tabs switch (45ms)
- ✓ Mulai gratis leads to the login (53ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (197ms)
- ✓ create an account with email (361ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (14ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (449ms)
- ✓ Beranda shows "Perlu ditindak" (332ms)
- ✓ Hunting shows "Kalender aktivitas" (376ms)
- ✓ Jualan → Leads shows "Belum ada lead" (388ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (358ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (359ms)
- ✓ Jualan → Paket shows "Paket & Harga" (362ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (386ms)
- ✓ Tim → Guild shows "Belum ikut guild" (357ms)
- ✓ Tim → Report Klien shows "Report Klien" (367ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (360ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (362ms)
- ✓ Tim → Rejection Log shows "Rejection" (352ms)
- ✓ Belajar → Script Library shows "Script Library" (386ms)
- ✓ Belajar → Simulator shows "Simulator" (358ms)
- ✓ Belajar → AI Playbook shows "Playbook" (368ms)
- ✓ each tab says in one line what it's for, once (1164ms)
- ✓ no sideways scroll on any of them, also at 320px (10608ms)
- ✓ dark mode toggles (435ms)
- ✓ pick a profile picture; the header shows it (779ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (487ms)
- ✓ Simpan with no name says what is missing, Batal closes (821ms)
- ✓ add a lead worth 5jt (1034ms)
- ✓ search finds it by status (21ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (62ms)
- ✓ open it and schedule a follow-up tomorrow (1766ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (645ms)
- ✓ fill the profile by hand and get the script for that customer (1494ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1713ms)
- ✓ the follow-up shows in Perlu Ditindak (327ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1009ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1441ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2120ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1635ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (285ms)
- ✓ Kirim ke … still makes a new target from that name (122ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1157ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4170ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1843ms)
- ✓ the default comes first, and it's what Pesan puts in (5117ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1820ms)
- ✓ contacted outside the app: marked by hand, with Batal (546ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1341ms)
- ✓ a script can be tagged for a type of business (1438ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1170ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3334ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (627ms)
- ✓ the chat is in Outreach (613ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2169ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (456ms)
- ✓ share a chat export the way Android's share sheet does (369ms)
- ✓ make it a new lead and keep the summary (509ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1389ms)
- ✓ the lead has no location yet (44ms)
- ✓ search the address and pick the result (1664ms)
- ✓ move the pin on the map (400ms)
- ✓ paste a Google Maps link: the point is read on the phone (391ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (460ms)
- ✓ a Maps share fills name, number, address and the point (2146ms)
- ✓ a website fills only what's empty; the typed name stays (1069ms)
- ✓ the same WhatsApp number offers the lead that's already there (755ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (920ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (2067ms)
- ✓ Manual: what's typed stays across the ways and a close (2497ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2680ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2753ms)
- ✓ results and picks survive a trip to another way; no second paid search (141ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2506ms)
- ✓ at 320 px the four ways fit without sideways scroll (354ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (587ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1477ms)
- ✓ no number: the card says so and asks for it (486ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (264ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1900ms)
- ✓ search finds the customer by the offer's number (380ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (1095ms)
- ✓ walk the day (15400ms)

## ✗ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (927ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2588ms)
- **✗ Log aktivitas: the same 3, the chats read as Outreach** — locator.waitFor: Timeout 30000ms exceeded. · at `/dashboard` · screenshot `out/rekap-jujur-old-rows-count-Follow-up-beruntun-asks-Outreach-in-the-log-Performa-first-3.png`

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (438ms)
- ✓ add a lead (874ms)
- ✓ fill in Info bisnis (908ms)
- ✓ add a package (353ms)
- ✓ create a quote for the lead from the package (800ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (1243ms)
- ✓ signing is marked by hand, then the quote is accepted (108ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3883ms)
- ✓ a sent quote keeps the letterhead it went out with (2395ms)
- ✓ accepting closed the lead (363ms)
- ✓ raise the DP invoice: one term, as a draft (1730ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1045ms)
- ✓ money in issues the draft and settles the DP term (318ms)
- ✓ the quote shows what's received and what's left (367ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (908ms)
- ✓ money this month opens to the payments behind it (26ms)
- ✓ the PDF carries the letterhead and the terms (43ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (26ms)
- ✓ a closing without a quote: + Invoice with the job's details (493ms)
- ✓ its PDF has every part in place, named after the invoice (161ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (587ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (798ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (138ms)
- ✓ Report Klien shows this month's sales from invoices (413ms)
- ✓ a changed form asks before throwing it away (1052ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1483ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (722ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (447ms)
- ✓ add a lead (848ms)
- ✓ a package with its cost shows its margin (722ms)
- ✓ a component goes into the catalog (347ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2636ms)
- ✓ the copied quote carries its items and no cost or vendor (40ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (411ms)
- ✓ the manual item is now a component, with its vendor (367ms)
- ✓ gear you own: its cost per job comes from depreciation (520ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2201ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2099ms)
- ✓ the copied quote carries the Maps link and none of the production costs (42ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (389ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2410ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (323ms)
- ✓ a package with its cost, and this space feeds the sites (883ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1492ms)
- ✓ its own price on the site: the card says by how much (885ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (99ms)
- ✓ sync: the site's price becomes the SalesPal price (413ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (470ms)
- ✓ seed a production-size account (486ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (622ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7771ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3294ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2418ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (3085ms)
- ✓ Beranda opens with its data (331ms)
- ✓ Hunting opens with its data (434ms)
- ✓ Jualan → Leads opens with its data (417ms)
- ✓ Jualan → Penawaran opens with its data (388ms)
- ✓ Jualan → Invoice opens with its data (410ms)
- ✓ Tim → Report Klien opens with its data (492ms)
- ✓ search 200 leads (449ms)
- ✓ find a prospect by ID among 60 (439ms)
- ✓ the month's occupancy opens from one toggle (554ms)
- ✓ search finds a lead by part of its phone number (434ms)
- ✓ quick views and sort answer the daily questions (157ms)
- ✓ follow-up one lead after another, without going back to the list (966ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (450ms)
- ✓ Tambah lead: open, × and last button in reach (748ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (2158ms)
- ✓ Jadwal lead: back closes it and stays in the app (13ms)
- ✓ Profil lead: open, × and last button in reach (273ms)
- ✓ Profil lead: back closes it and stays in the app (11ms)
- ✓ Ubah data lead: open, × and last button in reach (335ms)
- ✓ Ubah data lead: back closes it and stays in the app (12ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (43ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (11ms)
- ✓ close the lead (212ms)
- ✓ Profil: open, × and last button in reach (66ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (629ms)
- ✓ Kop & logo: back closes it and stays in the app (12ms)
- ✓ a brand logo fills the letterhead (750ms)
- ✓ Paket baru: open, × and last button in reach (698ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (654ms)
- ✓ Penawaran baru: back closes it and stays in the app (10ms)
- ✓ Invoice baru: open, × and last button in reach (614ms)
- ✓ Invoice baru: back closes it and stays in the app (11ms)
- ✓ typing in the invoice form keeps the field focused (1093ms)
- ✓ Klien baru: open, × and last button in reach (726ms)
- ✓ Klien baru: back closes it and stays in the app (10ms)
- ✓ Catat outreach: open, × and last button in reach (683ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (684ms)
- ✓ Catat penolakan: back closes it and stays in the app (10ms)
- ✓ Bikin guild: open, × and last button in reach (689ms)
- ✓ Bikin guild: back closes it and stays in the app (10ms)
- ✓ Script baru: open, × and last button in reach (892ms)
- ✓ Script baru: back closes it and stays in the app (12ms)
- ✓ Quick Pitch: open, × and last button in reach (404ms)
- ✓ Quick Pitch: back closes it and stays in the app (10ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (829ms)
- ✓ Radar shows as coming soon (5ms)
- ✓ paste a Threads link fills target and platform (70ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (373ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (80ms)
- ✓ the log row says when it went out and what to do next (178ms)
- ✓ mark it Tertarik and make it a lead (198ms)
- ✓ log a second DM, decline it with a reason (1036ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (182ms)
- ✓ back to Terkirim, Balas cepat closes with its button (40ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (499ms)
- ✓ what you offer comes from the default; their need is never guessed (886ms)
- ✓ change the daily goal to 25 in a sheet with Batal (823ms)
- ✓ a name typed by hand drops the last person's link (36ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (166ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1433ms)
- ✓ the new lead is in Leads (381ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (841ms)
- ✓ a post shared from Threads opens as a prospect with its words (734ms)
- ✓ before the message: the post's context and the stage that fits (286ms)
- ✓ their date, as a day, checked against booked jobs (118ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1395ms)
- ✓ an empty stage takes an example, filled in with their need (93ms)
- ✓ a new template shows its stage, the words it can use, and a preview (782ms)
- ✓ start a session: the bar shows over the page (59ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (1027ms)
- ✓ send it for real from the journey; the bar counts it (2487ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2361ms)
- ✓ their page: the answer is marked there, Back returns to their card (807ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8229ms)
- ✓ Kasih data makes them ETB and a Hot lead (696ms)
- ✓ the DM log follows the journey (63ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1642ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2196ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2158ms)
- ✓ find a journey by its ID, with its summary (159ms)
- ✓ ending the session leaves a summary (146ms)
- ✓ performa hunter counts the conversion (82ms)
- ✓ the Hot lead is in Leads (375ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (937ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (438ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (632ms)
- ✓ the most money due is Paling mendesak; the rest by date (22ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (372ms)
- ✓ Batal puts it back on top (202ms)
- ✓ Kirim pengingat on a late bill rests it for two days (654ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (461ms)
- ✓ Report & closing: the month, both funnels, and the full reports (109ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1128ms)
- ✓ the mode is remembered when coming back (329ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (95ms)
- ✓ the bell's popover closes with Escape and a tap outside (88ms)
- ✓ back to Jualan: start hunting from the strip (470ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3473ms)
- ✓ with the workspace picker, the header still fits a 320px phone (56ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (665ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2305ms)
- ✓ and back to Pribadi (2243ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (15ms)
- ✓ the owner signs in (332ms)
- ✓ the member shows as a lead nobody has contacted yet (407ms)
- ✓ the same person claims the offer (18ms)
- ✓ it becomes one lead that wrote in, not two (5ms)
- ✓ Dari mana uangnya lists the campaign (365ms)

## ✗ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- **✗ a lead signed by someone else is refused** — expected 401, got 503 · at `about:blank` · screenshot `out/website-leads-via-AgenticWhale-signed-lead-lands-in-Leads-unsigned-is-refused-1.png`

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (467ms)
- ✓ and the server refuses them the Google key (40ms)
- ✓ they ask an admin to let them in (70ms)
- ✓ the owner comes in and may search (294ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1025ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (3152ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (588ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (440ms)
- ✓ a lead opens with Enter (875ms)
- ✓ Escape closes it and focus returns to what opened it (13ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (67ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (899ms)
- ✓ two names and no seller: it asks who you are instead of guessing (670ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1123ms)
- ✓ a price question can't go out without a real price (98ms)
- ✓ history: both kept, one opened again, all deleted (1260ms)

## ✓ script library and quick pitch

- ✓ sign up (799ms)
- ✓ Script Library shows 8, then more (406ms)
- ✓ no match says so and Reset saringan brings every script back (91ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (566ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (0ms)
- ✓ Quick Pitch opens from the floating button (328ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1390ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (1003ms)
- ✓ each member picks their own character (453ms)
- ✓ leader makes a member invite link (131ms)
- ✓ someone else opens the link, signs up, and joins (1119ms)
- ✓ the member logs a chat and closes it (864ms)
- ✓ the member sees only their own row in the team report (36ms)
- ✓ the leader sees the member's deal in the team pipeline (88ms)
- ✓ the leader sets a target and sees progress (391ms)
- ✓ the leader freezes the team report (44ms)
- ✓ the leader saves the team report as a named PDF file (144ms)
- ✓ reopening a frozen team report asks first (318ms)
- ✓ the activity log shows who did what (173ms)
- ✓ the leader hands the member's deal to themself (484ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (3310ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2758ms)
- ✓ the leader promotes the member to officer (121ms)
- ✓ removing a member asks first, with Batal (314ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (34ms)
- ✓ a signed-in caller gets past the gate (29ms)
- ✓ sign up: no example leads are written into the account (842ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (419ms)
- ✓ add a client (762ms)
- ✓ log a chat from TikTok with what the customer said (399ms)
- ✓ move it qualified → penawaran → won → lunas (1561ms)
- ✓ a lunas deal with an unknown source asks for it (693ms)
- ✓ add this month's content numbers (317ms)
- ✓ the report joins them: baseline month, source, unknown row (73ms)
- ✓ freeze it and get a WhatsApp link (55ms)
- ✓ the monthly report saves as a PDF named after it (180ms)
- ✓ reopening a frozen report asks first (316ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1116ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (797ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9209ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (789ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2983ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1063ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (781ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (731ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (933ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1034ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3243ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2451ms)
- ✓ answered on its own screen: never asked twice (1824ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1100ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1506ms)
- ✓ the code becomes a token that reads, and is refused a write (55ms)
- ✓ Cabut on Akses AI ends the token at once (402ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (543ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1762ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1234ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1129ms)
