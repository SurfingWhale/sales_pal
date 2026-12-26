# Flow test report — 2026-12-26 11:25

38/38 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 17 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 1/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 23 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 21 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 20 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 31 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 20 / 20 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 19 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 26 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 19 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 26 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 33 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 36 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 32 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 40 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 29 / 106 ms | 27/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 31 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 19 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 30 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 19 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 25 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 33 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 19 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 20 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 27 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 17 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 32 / 55 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 19 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 31 ms | 6/6 clean |

All taps: 1307, p75 15 ms, p95 22 ms, max 106 ms.

## HIG audit findings (2 unique)

- axe scrollable-region-focusable (serious): .lp-screens > ul — “” — first at *landing: fill the quote, then sign in → the landing opens on its headline* (seen 3×)
- axe scrollable-region-focusable (serious): section > .sp-scrollbox — “” — first at *akun besar: every place with production-size data → Tim → Report Klien opens with its data* (seen 2×)

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2277ms)
- ✓ Beranda opens Cari bisnis (24ms)
- ✓ a search shows each business with its weak spots (91ms)
- ✓ the opening message names them and their weak spot (28ms)
- ✓ save as leads, once (184ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (240ms)
- ✓ the Excel template downloads with its columns (188ms)
- ✓ the filled template imports itself (557ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (253ms)
- ✓ the quote follows the name and the package (54ms)
- ✓ the showcase tabs switch (52ms)
- ✓ Mulai gratis leads to the login (45ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (218ms)
- ✓ create an account with email (381ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (10ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (457ms)
- ✓ Beranda shows "Perlu ditindak" (328ms)
- ✓ Hunting shows "Kalender aktivitas" (346ms)
- ✓ Jualan → Leads shows "Belum ada lead" (362ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (359ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (348ms)
- ✓ Jualan → Paket shows "Paket & Harga" (363ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (347ms)
- ✓ Tim → Guild shows "Belum ikut guild" (349ms)
- ✓ Tim → Report Klien shows "Report Klien" (358ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (359ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (359ms)
- ✓ Tim → Rejection Log shows "Rejection" (351ms)
- ✓ Belajar → Script Library shows "Script Library" (369ms)
- ✓ Belajar → Simulator shows "Simulator" (362ms)
- ✓ Belajar → AI Playbook shows "Playbook" (353ms)
- ✓ each tab says in one line what it's for, once (1057ms)
- ✓ no sideways scroll on any of them, also at 320px (10419ms)
- ✓ dark mode toggles (332ms)
- ✓ pick a profile picture; the header shows it (846ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (439ms)
- ✓ Simpan with no name says what is missing, Batal closes (802ms)
- ✓ add a lead worth 5jt (864ms)
- ✓ search finds it by status (15ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (58ms)
- ✓ open it and schedule a follow-up tomorrow (1499ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (331ms)
- ✓ fill the profile by hand and get the script for that customer (1316ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1562ms)
- ✓ the follow-up shows in Perlu Ditindak (335ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1528ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1587ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2190ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1564ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (258ms)
- ✓ Kirim ke … still makes a new target from that name (118ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1069ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4058ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1565ms)
- ✓ the default comes first, and it's what Pesan puts in (5002ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1912ms)
- ✓ contacted outside the app: marked by hand, with Batal (430ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1323ms)
- ✓ a script can be tagged for a type of business (1483ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1751ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3206ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (693ms)
- ✓ the chat is in Outreach (596ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2257ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (444ms)
- ✓ share a chat export the way Android's share sheet does (220ms)
- ✓ make it a new lead and keep the summary (459ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1316ms)
- ✓ the lead has no location yet (26ms)
- ✓ search the address and pick the result (1575ms)
- ✓ move the pin on the map (380ms)
- ✓ paste a Google Maps link: the point is read on the phone (433ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (437ms)
- ✓ a Maps share fills name, number, address and the point (1958ms)
- ✓ a website fills only what's empty; the typed name stays (1114ms)
- ✓ the same WhatsApp number offers the lead that's already there (770ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (880ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1743ms)
- ✓ Manual: what's typed stays across the ways and a close (2257ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2416ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2434ms)
- ✓ results and picks survive a trip to another way; no second paid search (101ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1993ms)
- ✓ at 320 px the four ways fit without sideways scroll (324ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (555ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1373ms)
- ✓ no number: the card says so and asks for it (468ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (503ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1781ms)
- ✓ search finds the customer by the offer's number (367ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (672ms)
- ✓ walk the day (15161ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (849ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2368ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1831ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1459ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (428ms)
- ✓ add a lead (858ms)
- ✓ fill in Info bisnis (845ms)
- ✓ add a package (322ms)
- ✓ create a quote for the lead from the package (676ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (713ms)
- ✓ signing is marked by hand, then the quote is accepted (115ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3364ms)
- ✓ a sent quote keeps the letterhead it went out with (2326ms)
- ✓ accepting closed the lead (352ms)
- ✓ raise the DP invoice: one term, as a draft (1450ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1009ms)
- ✓ money in issues the draft and settles the DP term (414ms)
- ✓ the quote shows what's received and what's left (366ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (914ms)
- ✓ money this month opens to the payments behind it (16ms)
- ✓ the PDF carries the letterhead and the terms (33ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (27ms)
- ✓ a closing without a quote: + Invoice with the job's details (471ms)
- ✓ its PDF has every part in place, named after the invoice (111ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (532ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (823ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (79ms)
- ✓ Report Klien shows this month's sales from invoices (394ms)
- ✓ a changed form asks before throwing it away (1196ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1557ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (712ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (515ms)
- ✓ add a lead (855ms)
- ✓ a package with its cost shows its margin (718ms)
- ✓ a component goes into the catalog (374ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2750ms)
- ✓ the copied quote carries its items and no cost or vendor (26ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (346ms)
- ✓ the manual item is now a component, with its vendor (359ms)
- ✓ gear you own: its cost per job comes from depreciation (420ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2503ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1690ms)
- ✓ the copied quote carries the Maps link and none of the production costs (36ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (390ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2260ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (356ms)
- ✓ a package with its cost, and this space feeds the sites (779ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1522ms)
- ✓ its own price on the site: the card says by how much (539ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (80ms)
- ✓ sync: the site's price becomes the SalesPal price (463ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (430ms)
- ✓ seed a production-size account (412ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (667ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7485ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3199ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1857ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2577ms)
- ✓ Beranda opens with its data (324ms)
- ✓ Hunting opens with its data (402ms)
- ✓ Jualan → Leads opens with its data (390ms)
- ✓ Jualan → Penawaran opens with its data (383ms)
- ✓ Jualan → Invoice opens with its data (408ms)
- ✓ Tim → Report Klien opens with its data (472ms)
- ✓ search 200 leads (406ms)
- ✓ find a prospect by ID among 60 (416ms)
- ✓ the month's occupancy opens from one toggle (479ms)
- ✓ search finds a lead by part of its phone number (420ms)
- ✓ quick views and sort answer the daily questions (126ms)
- ✓ follow-up one lead after another, without going back to the list (785ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (450ms)
- ✓ Tambah lead: open, × and last button in reach (796ms)
- ✓ Tambah lead: back closes it and stays in the app (10ms)
- ✓ Jadwal lead: open, × and last button in reach (2390ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (280ms)
- ✓ Profil lead: back closes it and stays in the app (9ms)
- ✓ Ubah data lead: open, × and last button in reach (294ms)
- ✓ Ubah data lead: back closes it and stays in the app (8ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (36ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (9ms)
- ✓ close the lead (210ms)
- ✓ Profil: open, × and last button in reach (53ms)
- ✓ Profil: back closes it and stays in the app (8ms)
- ✓ Kop & logo: open, × and last button in reach (628ms)
- ✓ Kop & logo: back closes it and stays in the app (8ms)
- ✓ a brand logo fills the letterhead (807ms)
- ✓ Paket baru: open, × and last button in reach (631ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (640ms)
- ✓ Penawaran baru: back closes it and stays in the app (11ms)
- ✓ Invoice baru: open, × and last button in reach (632ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1157ms)
- ✓ Klien baru: open, × and last button in reach (633ms)
- ✓ Klien baru: back closes it and stays in the app (8ms)
- ✓ Catat outreach: open, × and last button in reach (639ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (633ms)
- ✓ Catat penolakan: back closes it and stays in the app (7ms)
- ✓ Bikin guild: open, × and last button in reach (640ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (996ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (391ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (819ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (52ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (350ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (52ms)
- ✓ the log row says when it went out and what to do next (122ms)
- ✓ mark it Tertarik and make it a lead (238ms)
- ✓ log a second DM, decline it with a reason (1085ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (153ms)
- ✓ back to Terkirim, Balas cepat closes with its button (29ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (452ms)
- ✓ what you offer comes from the default; their need is never guessed (921ms)
- ✓ change the daily goal to 25 in a sheet with Batal (921ms)
- ✓ a name typed by hand drops the last person's link (19ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (130ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1276ms)
- ✓ the new lead is in Leads (347ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (818ms)
- ✓ a post shared from Threads opens as a prospect with its words (657ms)
- ✓ before the message: the post's context and the stage that fits (208ms)
- ✓ their date, as a day, checked against booked jobs (57ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1286ms)
- ✓ an empty stage takes an example, filled in with their need (69ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1021ms)
- ✓ start a session: the bar shows over the page (40ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (844ms)
- ✓ send it for real from the journey; the bar counts it (3103ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2486ms)
- ✓ their page: the answer is marked there, Back returns to their card (1287ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8256ms)
- ✓ Kasih data makes them ETB and a Hot lead (1275ms)
- ✓ the DM log follows the journey (48ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1128ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2570ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2591ms)
- ✓ find a journey by its ID, with its summary (448ms)
- ✓ ending the session leaves a summary (67ms)
- ✓ performa hunter counts the conversion (60ms)
- ✓ the Hot lead is in Leads (360ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (956ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (466ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (708ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (299ms)
- ✓ Batal puts it back on top (95ms)
- ✓ Kirim pengingat on a late bill rests it for two days (162ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (430ms)
- ✓ Report & closing: the month, both funnels, and the full reports (84ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1214ms)
- ✓ the mode is remembered when coming back (322ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (56ms)
- ✓ the bell's popover closes with Escape and a tap outside (53ms)
- ✓ back to Jualan: start hunting from the strip (425ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3474ms)
- ✓ with the workspace picker, the header still fits a 320px phone (41ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (573ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2276ms)
- ✓ and back to Pribadi (1739ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (12ms)
- ✓ the owner signs in (351ms)
- ✓ the member shows as a lead nobody has contacted yet (355ms)
- ✓ the same person claims the offer (14ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (360ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (511ms)
- ✓ and the server refuses them the Google key (36ms)
- ✓ they ask an admin to let them in (68ms)
- ✓ the owner comes in and may search (265ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1017ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2726ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (541ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (452ms)
- ✓ a lead opens with Enter (882ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (55ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (828ms)
- ✓ two names and no seller: it asks who you are instead of guessing (676ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1031ms)
- ✓ a price question can't go out without a real price (166ms)
- ✓ history: both kept, one opened again, all deleted (1837ms)

## ✓ script library and quick pitch

- ✓ sign up (418ms)
- ✓ Script Library shows 8, then more (387ms)
- ✓ no match says so and Reset saringan brings every script back (49ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (483ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (973ms)
- ✓ Quick Pitch opens from the floating button (327ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1359ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (834ms)
- ✓ each member picks their own character (490ms)
- ✓ leader makes a member invite link (201ms)
- ✓ someone else opens the link, signs up, and joins (923ms)
- ✓ the member logs a chat and closes it (828ms)
- ✓ the member sees only their own row in the team report (26ms)
- ✓ the leader sees the member's deal in the team pipeline (52ms)
- ✓ the leader sets a target and sees progress (446ms)
- ✓ the leader freezes the team report (44ms)
- ✓ the leader saves the team report as a named PDF file (130ms)
- ✓ reopening a frozen team report asks first (382ms)
- ✓ the activity log shows who did what (151ms)
- ✓ the leader hands the member's deal to themself (457ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2734ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2648ms)
- ✓ the leader promotes the member to officer (120ms)
- ✓ removing a member asks first, with Batal (380ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (29ms)
- ✓ a signed-in caller gets past the gate (21ms)
- ✓ sign up: no example leads are written into the account (784ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (449ms)
- ✓ add a client (851ms)
- ✓ log a chat from TikTok with what the customer said (343ms)
- ✓ move it qualified → penawaran → won → lunas (1753ms)
- ✓ a lunas deal with an unknown source asks for it (836ms)
- ✓ add this month's content numbers (349ms)
- ✓ the report joins them: baseline month, source, unknown row (50ms)
- ✓ freeze it and get a WhatsApp link (56ms)
- ✓ the monthly report saves as a PDF named after it (121ms)
- ✓ reopening a frozen report asks first (394ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1170ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (848ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8946ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (722ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2627ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1046ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (752ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (745ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (968ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1083ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3074ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2384ms)
- ✓ answered on its own screen: never asked twice (1777ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1070ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1058ms)
- ✓ the code becomes a token that reads, and is refused a write (45ms)
- ✓ Cabut on Akses AI ends the token at once (290ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (544ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1606ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1168ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1094ms)
