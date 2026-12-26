# Flow test report — 2026-12-26 09:31

38/38 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 17 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 20 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 24 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 23 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 22 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 32 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 15 / 20 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 17 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 21 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 18 / 29 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 43 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 39 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 61 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 22 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 15 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 29 / 74 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 20 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 22 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 15 / 32 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 19 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 18 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 25 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 31 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 19 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 18 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 30 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 30 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 23 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 36 / 67 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 55 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 16 ms | 6/6 clean |

All taps: 1307, p75 15 ms, p95 23 ms, max 74 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2367ms)
- ✓ Beranda opens Cari bisnis (42ms)
- ✓ a search shows each business with its weak spots (103ms)
- ✓ the opening message names them and their weak spot (40ms)
- ✓ save as leads, once (191ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (242ms)
- ✓ the Excel template downloads with its columns (213ms)
- ✓ the filled template imports itself (577ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (189ms)
- ✓ the quote follows the name and the package (67ms)
- ✓ the showcase tabs switch (44ms)
- ✓ Mulai gratis leads to the login (60ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (171ms)
- ✓ create an account with email (332ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (13ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (419ms)
- ✓ Beranda shows "Perlu ditindak" (324ms)
- ✓ Hunting shows "Kalender aktivitas" (344ms)
- ✓ Jualan → Leads shows "Belum ada lead" (354ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (371ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (362ms)
- ✓ Jualan → Paket shows "Paket & Harga" (362ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (363ms)
- ✓ Tim → Guild shows "Belum ikut guild" (366ms)
- ✓ Tim → Report Klien shows "Report Klien" (363ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (356ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (366ms)
- ✓ Tim → Rejection Log shows "Rejection" (354ms)
- ✓ Belajar → Script Library shows "Script Library" (370ms)
- ✓ Belajar → Simulator shows "Simulator" (353ms)
- ✓ Belajar → AI Playbook shows "Playbook" (356ms)
- ✓ each tab says in one line what it's for, once (1052ms)
- ✓ no sideways scroll on any of them, also at 320px (10424ms)
- ✓ dark mode toggles (319ms)
- ✓ pick a profile picture; the header shows it (860ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (405ms)
- ✓ Simpan with no name says what is missing, Batal closes (805ms)
- ✓ add a lead worth 5jt (869ms)
- ✓ search finds it by status (18ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (45ms)
- ✓ open it and schedule a follow-up tomorrow (1513ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (328ms)
- ✓ fill the profile by hand and get the script for that customer (1314ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1561ms)
- ✓ the follow-up shows in Perlu Ditindak (330ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1551ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1490ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2225ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1592ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (269ms)
- ✓ Kirim ke … still makes a new target from that name (119ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1105ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4029ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1574ms)
- ✓ the default comes first, and it's what Pesan puts in (5060ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1908ms)
- ✓ contacted outside the app: marked by hand, with Batal (420ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1291ms)
- ✓ a script can be tagged for a type of business (1492ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1790ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3188ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (699ms)
- ✓ the chat is in Outreach (622ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2286ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (380ms)
- ✓ share a chat export the way Android's share sheet does (319ms)
- ✓ make it a new lead and keep the summary (414ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1291ms)
- ✓ the lead has no location yet (37ms)
- ✓ search the address and pick the result (1632ms)
- ✓ move the pin on the map (395ms)
- ✓ paste a Google Maps link: the point is read on the phone (456ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (396ms)
- ✓ a Maps share fills name, number, address and the point (1963ms)
- ✓ a website fills only what's empty; the typed name stays (1124ms)
- ✓ the same WhatsApp number offers the lead that's already there (800ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (761ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1710ms)
- ✓ Manual: what's typed stays across the ways and a close (2273ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2466ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2501ms)
- ✓ results and picks survive a trip to another way; no second paid search (101ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1969ms)
- ✓ at 320 px the four ways fit without sideways scroll (328ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (541ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1414ms)
- ✓ no number: the card says so and asks for it (482ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (537ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1837ms)
- ✓ search finds the customer by the offer's number (370ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (632ms)
- ✓ walk the day (16418ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (787ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2455ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1963ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1450ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (391ms)
- ✓ add a lead (879ms)
- ✓ fill in Info bisnis (865ms)
- ✓ add a package (329ms)
- ✓ create a quote for the lead from the package (691ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (793ms)
- ✓ signing is marked by hand, then the quote is accepted (114ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3506ms)
- ✓ a sent quote keeps the letterhead it went out with (2253ms)
- ✓ accepting closed the lead (362ms)
- ✓ raise the DP invoice: one term, as a draft (1476ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1065ms)
- ✓ money in issues the draft and settles the DP term (422ms)
- ✓ the quote shows what's received and what's left (355ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (823ms)
- ✓ money this month opens to the payments behind it (20ms)
- ✓ the PDF carries the letterhead and the terms (41ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (24ms)
- ✓ a closing without a quote: + Invoice with the job's details (507ms)
- ✓ its PDF has every part in place, named after the invoice (116ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (530ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (838ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (92ms)
- ✓ Report Klien shows this month's sales from invoices (407ms)
- ✓ a changed form asks before throwing it away (1100ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1576ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (719ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (382ms)
- ✓ add a lead (874ms)
- ✓ a package with its cost shows its margin (713ms)
- ✓ a component goes into the catalog (361ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2817ms)
- ✓ the copied quote carries its items and no cost or vendor (35ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (364ms)
- ✓ the manual item is now a component, with its vendor (367ms)
- ✓ gear you own: its cost per job comes from depreciation (420ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2526ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1787ms)
- ✓ the copied quote carries the Maps link and none of the production costs (36ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (386ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2314ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (283ms)
- ✓ a package with its cost, and this space feeds the sites (793ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1532ms)
- ✓ its own price on the site: the card says by how much (515ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (75ms)
- ✓ sync: the site's price becomes the SalesPal price (473ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (383ms)
- ✓ seed a production-size account (450ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (646ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7646ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3625ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1917ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2620ms)
- ✓ Beranda opens with its data (320ms)
- ✓ Hunting opens with its data (405ms)
- ✓ Jualan → Leads opens with its data (412ms)
- ✓ Jualan → Penawaran opens with its data (393ms)
- ✓ Jualan → Invoice opens with its data (408ms)
- ✓ Tim → Report Klien opens with its data (473ms)
- ✓ search 200 leads (416ms)
- ✓ find a prospect by ID among 60 (425ms)
- ✓ the month's occupancy opens from one toggle (534ms)
- ✓ search finds a lead by part of its phone number (418ms)
- ✓ quick views and sort answer the daily questions (119ms)
- ✓ follow-up one lead after another, without going back to the list (788ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (488ms)
- ✓ Tambah lead: open, × and last button in reach (800ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (2400ms)
- ✓ Jadwal lead: back closes it and stays in the app (9ms)
- ✓ Profil lead: open, × and last button in reach (296ms)
- ✓ Profil lead: back closes it and stays in the app (14ms)
- ✓ Ubah data lead: open, × and last button in reach (300ms)
- ✓ Ubah data lead: back closes it and stays in the app (9ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (41ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (9ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (54ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (653ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (809ms)
- ✓ Paket baru: open, × and last button in reach (636ms)
- ✓ Paket baru: back closes it and stays in the app (7ms)
- ✓ Penawaran baru: open, × and last button in reach (636ms)
- ✓ Penawaran baru: back closes it and stays in the app (10ms)
- ✓ Invoice baru: open, × and last button in reach (650ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1164ms)
- ✓ Klien baru: open, × and last button in reach (638ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (628ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (629ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (636ms)
- ✓ Bikin guild: back closes it and stays in the app (8ms)
- ✓ Script baru: open, × and last button in reach (1013ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (383ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (745ms)
- ✓ Radar shows as coming soon (3ms)
- ✓ paste a Threads link fills target and platform (185ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (355ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (55ms)
- ✓ the log row says when it went out and what to do next (153ms)
- ✓ mark it Tertarik and make it a lead (248ms)
- ✓ log a second DM, decline it with a reason (1110ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (144ms)
- ✓ back to Terkirim, Balas cepat closes with its button (41ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (483ms)
- ✓ what you offer comes from the default; their need is never guessed (924ms)
- ✓ change the daily goal to 25 in a sheet with Batal (758ms)
- ✓ a name typed by hand drops the last person's link (26ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (120ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1349ms)
- ✓ the new lead is in Leads (364ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (795ms)
- ✓ a post shared from Threads opens as a prospect with its words (623ms)
- ✓ before the message: the post's context and the stage that fits (204ms)
- ✓ their date, as a day, checked against booked jobs (47ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1261ms)
- ✓ an empty stage takes an example, filled in with their need (84ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1022ms)
- ✓ start a session: the bar shows over the page (40ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (832ms)
- ✓ send it for real from the journey; the bar counts it (3003ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2375ms)
- ✓ their page: the answer is marked there, Back returns to their card (1190ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8149ms)
- ✓ Kasih data makes them ETB and a Hot lead (1160ms)
- ✓ the DM log follows the journey (50ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1153ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2563ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2369ms)
- ✓ find a journey by its ID, with its summary (328ms)
- ✓ ending the session leaves a summary (63ms)
- ✓ performa hunter counts the conversion (64ms)
- ✓ the Hot lead is in Leads (356ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (990ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (433ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (581ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (314ms)
- ✓ Batal puts it back on top (199ms)
- ✓ Kirim pengingat on a late bill rests it for two days (161ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (396ms)
- ✓ Report & closing: the month, both funnels, and the full reports (87ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1258ms)
- ✓ the mode is remembered when coming back (316ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (64ms)
- ✓ the bell's popover closes with Escape and a tap outside (69ms)
- ✓ back to Jualan: start hunting from the strip (430ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3310ms)
- ✓ with the workspace picker, the header still fits a 320px phone (44ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (569ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2268ms)
- ✓ and back to Pribadi (1741ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (13ms)
- ✓ the owner signs in (280ms)
- ✓ the member shows as a lead nobody has contacted yet (364ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (359ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (416ms)
- ✓ and the server refuses them the Google key (39ms)
- ✓ they ask an admin to let them in (69ms)
- ✓ the owner comes in and may search (262ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1020ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2626ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (533ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (373ms)
- ✓ a lead opens with Enter (874ms)
- ✓ Escape closes it and focus returns to what opened it (10ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (51ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (762ms)
- ✓ two names and no seller: it asks who you are instead of guessing (666ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1082ms)
- ✓ a price question can't go out without a real price (173ms)
- ✓ history: both kept, one opened again, all deleted (1829ms)

## ✓ script library and quick pitch

- ✓ sign up (370ms)
- ✓ Script Library shows 8, then more (397ms)
- ✓ no match says so and Reset saringan brings every script back (60ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (496ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (977ms)
- ✓ Quick Pitch opens from the floating button (321ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1318ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (830ms)
- ✓ each member picks their own character (514ms)
- ✓ leader makes a member invite link (122ms)
- ✓ someone else opens the link, signs up, and joins (1116ms)
- ✓ the member logs a chat and closes it (753ms)
- ✓ the member sees only their own row in the team report (28ms)
- ✓ the leader sees the member's deal in the team pipeline (55ms)
- ✓ the leader sets a target and sees progress (460ms)
- ✓ the leader freezes the team report (46ms)
- ✓ the leader saves the team report as a named PDF file (120ms)
- ✓ reopening a frozen team report asks first (398ms)
- ✓ the activity log shows who did what (154ms)
- ✓ the leader hands the member's deal to themself (478ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2810ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2692ms)
- ✓ the leader promotes the member to officer (110ms)
- ✓ removing a member asks first, with Batal (399ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (26ms)
- ✓ a signed-in caller gets past the gate (24ms)
- ✓ sign up: no example leads are written into the account (738ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (383ms)
- ✓ add a client (866ms)
- ✓ log a chat from TikTok with what the customer said (346ms)
- ✓ move it qualified → penawaran → won → lunas (1761ms)
- ✓ a lunas deal with an unknown source asks for it (849ms)
- ✓ add this month's content numbers (351ms)
- ✓ the report joins them: baseline month, source, unknown row (62ms)
- ✓ freeze it and get a WhatsApp link (46ms)
- ✓ the monthly report saves as a PDF named after it (132ms)
- ✓ reopening a frozen report asks first (397ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1186ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (743ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8963ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (647ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2635ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1062ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (798ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (807ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (886ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1009ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3077ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2360ms)
- ✓ answered on its own screen: never asked twice (1883ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1053ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1067ms)
- ✓ the code becomes a token that reads, and is refused a write (48ms)
- ✓ Cabut on Akses AI ends the token at once (280ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (541ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1626ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1186ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1114ms)
