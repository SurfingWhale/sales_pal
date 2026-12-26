# Flow test report — 2026-12-26 10:26

38/38 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 20 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 23 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 22 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 21 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 32 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 21 / 21 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 19 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 15 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 24 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 17 / 27 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 16 / 33 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 37 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 36 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 32 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 15 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 29 / 93 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 21 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 16 / 24 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 16 / 31 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 17 / 18 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 16 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 16 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 18 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 49 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 19 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 19 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 32 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 31 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 25 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 37 / 69 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 16 / 23 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 17 ms | 6/6 clean |

All taps: 1307, p75 15 ms, p95 22 ms, max 93 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2225ms)
- ✓ Beranda opens Cari bisnis (61ms)
- ✓ a search shows each business with its weak spots (96ms)
- ✓ the opening message names them and their weak spot (27ms)
- ✓ save as leads, once (294ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (226ms)
- ✓ the Excel template downloads with its columns (191ms)
- ✓ the filled template imports itself (571ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (178ms)
- ✓ the quote follows the name and the package (47ms)
- ✓ the showcase tabs switch (42ms)
- ✓ Mulai gratis leads to the login (56ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (171ms)
- ✓ create an account with email (319ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (5ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (415ms)
- ✓ Beranda shows "Perlu ditindak" (318ms)
- ✓ Hunting shows "Kalender aktivitas" (332ms)
- ✓ Jualan → Leads shows "Belum ada lead" (363ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (366ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (361ms)
- ✓ Jualan → Paket shows "Paket & Harga" (351ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (362ms)
- ✓ Tim → Guild shows "Belum ikut guild" (351ms)
- ✓ Tim → Report Klien shows "Report Klien" (362ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (355ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (361ms)
- ✓ Tim → Rejection Log shows "Rejection" (347ms)
- ✓ Belajar → Script Library shows "Script Library" (365ms)
- ✓ Belajar → Simulator shows "Simulator" (358ms)
- ✓ Belajar → AI Playbook shows "Playbook" (352ms)
- ✓ each tab says in one line what it's for, once (1061ms)
- ✓ no sideways scroll on any of them, also at 320px (10435ms)
- ✓ dark mode toggles (321ms)
- ✓ pick a profile picture; the header shows it (836ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (379ms)
- ✓ Simpan with no name says what is missing, Batal closes (802ms)
- ✓ add a lead worth 5jt (869ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (51ms)
- ✓ open it and schedule a follow-up tomorrow (1619ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (326ms)
- ✓ fill the profile by hand and get the script for that customer (1329ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1548ms)
- ✓ the follow-up shows in Perlu Ditindak (331ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1533ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1585ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2111ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1525ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (259ms)
- ✓ Kirim ke … still makes a new target from that name (109ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1089ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3992ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1692ms)
- ✓ the default comes first, and it's what Pesan puts in (4967ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1903ms)
- ✓ contacted outside the app: marked by hand, with Batal (417ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1256ms)
- ✓ a script can be tagged for a type of business (1508ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1780ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3249ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (687ms)
- ✓ the chat is in Outreach (612ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2281ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (386ms)
- ✓ share a chat export the way Android's share sheet does (328ms)
- ✓ make it a new lead and keep the summary (394ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1263ms)
- ✓ the lead has no location yet (34ms)
- ✓ search the address and pick the result (1620ms)
- ✓ move the pin on the map (386ms)
- ✓ paste a Google Maps link: the point is read on the phone (431ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (382ms)
- ✓ a Maps share fills name, number, address and the point (1948ms)
- ✓ a website fills only what's empty; the typed name stays (1124ms)
- ✓ the same WhatsApp number offers the lead that's already there (803ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (762ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1836ms)
- ✓ Manual: what's typed stays across the ways and a close (2287ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2451ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2429ms)
- ✓ results and picks survive a trip to another way; no second paid search (102ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1973ms)
- ✓ at 320 px the four ways fit without sideways scroll (326ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (473ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1390ms)
- ✓ no number: the card says so and asks for it (467ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (511ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1823ms)
- ✓ search finds the customer by the offer's number (362ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (631ms)
- ✓ walk the day (16181ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (787ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2347ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1831ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1423ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (371ms)
- ✓ add a lead (873ms)
- ✓ fill in Info bisnis (850ms)
- ✓ add a package (314ms)
- ✓ create a quote for the lead from the package (671ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (707ms)
- ✓ signing is marked by hand, then the quote is accepted (109ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3206ms)
- ✓ a sent quote keeps the letterhead it went out with (2341ms)
- ✓ accepting closed the lead (352ms)
- ✓ raise the DP invoice: one term, as a draft (1483ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1006ms)
- ✓ money in issues the draft and settles the DP term (419ms)
- ✓ the quote shows what's received and what's left (357ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (824ms)
- ✓ money this month opens to the payments behind it (21ms)
- ✓ the PDF carries the letterhead and the terms (39ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (32ms)
- ✓ a closing without a quote: + Invoice with the job's details (512ms)
- ✓ its PDF has every part in place, named after the invoice (103ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (521ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (828ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (95ms)
- ✓ Report Klien shows this month's sales from invoices (403ms)
- ✓ a changed form asks before throwing it away (987ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1608ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (733ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (498ms)
- ✓ add a lead (876ms)
- ✓ a package with its cost shows its margin (722ms)
- ✓ a component goes into the catalog (390ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2841ms)
- ✓ the copied quote carries its items and no cost or vendor (41ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (371ms)
- ✓ the manual item is now a component, with its vendor (355ms)
- ✓ gear you own: its cost per job comes from depreciation (436ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2566ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1925ms)
- ✓ the copied quote carries the Maps link and none of the production costs (31ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (384ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2298ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (296ms)
- ✓ a package with its cost, and this space feeds the sites (776ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1532ms)
- ✓ its own price on the site: the card says by how much (514ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (71ms)
- ✓ sync: the site's price becomes the SalesPal price (478ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (382ms)
- ✓ seed a production-size account (473ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (610ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7619ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3613ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1934ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2653ms)
- ✓ Beranda opens with its data (332ms)
- ✓ Hunting opens with its data (404ms)
- ✓ Jualan → Leads opens with its data (399ms)
- ✓ Jualan → Penawaran opens with its data (399ms)
- ✓ Jualan → Invoice opens with its data (414ms)
- ✓ Tim → Report Klien opens with its data (471ms)
- ✓ search 200 leads (405ms)
- ✓ find a prospect by ID among 60 (433ms)
- ✓ the month's occupancy opens from one toggle (504ms)
- ✓ search finds a lead by part of its phone number (425ms)
- ✓ quick views and sort answer the daily questions (130ms)
- ✓ follow-up one lead after another, without going back to the list (890ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (418ms)
- ✓ Tambah lead: open, × and last button in reach (809ms)
- ✓ Tambah lead: back closes it and stays in the app (11ms)
- ✓ Jadwal lead: open, × and last button in reach (2402ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (309ms)
- ✓ Profil lead: back closes it and stays in the app (11ms)
- ✓ Ubah data lead: open, × and last button in reach (309ms)
- ✓ Ubah data lead: back closes it and stays in the app (9ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (42ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (16ms)
- ✓ close the lead (210ms)
- ✓ Profil: open, × and last button in reach (67ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (654ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (797ms)
- ✓ Paket baru: open, × and last button in reach (638ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (642ms)
- ✓ Penawaran baru: back closes it and stays in the app (10ms)
- ✓ Invoice baru: open, × and last button in reach (657ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1171ms)
- ✓ Klien baru: open, × and last button in reach (637ms)
- ✓ Klien baru: back closes it and stays in the app (8ms)
- ✓ Catat outreach: open, × and last button in reach (639ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (636ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (640ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (1012ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (386ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (736ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (64ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (365ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (52ms)
- ✓ the log row says when it went out and what to do next (146ms)
- ✓ mark it Tertarik and make it a lead (251ms)
- ✓ log a second DM, decline it with a reason (1018ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (144ms)
- ✓ back to Terkirim, Balas cepat closes with its button (34ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (453ms)
- ✓ what you offer comes from the default; their need is never guessed (921ms)
- ✓ change the daily goal to 25 in a sheet with Batal (815ms)
- ✓ a name typed by hand drops the last person's link (22ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (147ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1318ms)
- ✓ the new lead is in Leads (345ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (792ms)
- ✓ a post shared from Threads opens as a prospect with its words (647ms)
- ✓ before the message: the post's context and the stage that fits (245ms)
- ✓ their date, as a day, checked against booked jobs (48ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1270ms)
- ✓ an empty stage takes an example, filled in with their need (75ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1036ms)
- ✓ start a session: the bar shows over the page (41ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (885ms)
- ✓ send it for real from the journey; the bar counts it (3102ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2409ms)
- ✓ their page: the answer is marked there, Back returns to their card (1306ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8157ms)
- ✓ Kasih data makes them ETB and a Hot lead (1179ms)
- ✓ the DM log follows the journey (61ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1139ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2552ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2666ms)
- ✓ find a journey by its ID, with its summary (335ms)
- ✓ ending the session leaves a summary (75ms)
- ✓ performa hunter counts the conversion (57ms)
- ✓ the Hot lead is in Leads (362ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (987ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (426ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (613ms)
- ✓ the most money due is Paling mendesak; the rest by date (18ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (320ms)
- ✓ Batal puts it back on top (107ms)
- ✓ Kirim pengingat on a late bill rests it for two days (167ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (399ms)
- ✓ Report & closing: the month, both funnels, and the full reports (94ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1239ms)
- ✓ the mode is remembered when coming back (320ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (68ms)
- ✓ the bell's popover closes with Escape and a tap outside (83ms)
- ✓ back to Jualan: start hunting from the strip (476ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3657ms)
- ✓ with the workspace picker, the header still fits a 320px phone (43ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (608ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2272ms)
- ✓ and back to Pribadi (1747ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (13ms)
- ✓ the owner signs in (308ms)
- ✓ the member shows as a lead nobody has contacted yet (421ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (349ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (430ms)
- ✓ and the server refuses them the Google key (39ms)
- ✓ they ask an admin to let them in (60ms)
- ✓ the owner comes in and may search (276ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1038ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2773ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (542ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (414ms)
- ✓ a lead opens with Enter (894ms)
- ✓ Escape closes it and focus returns to what opened it (10ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (61ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (816ms)
- ✓ two names and no seller: it asks who you are instead of guessing (705ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1077ms)
- ✓ a price question can't go out without a real price (177ms)
- ✓ history: both kept, one opened again, all deleted (1827ms)

## ✓ script library and quick pitch

- ✓ sign up (386ms)
- ✓ Script Library shows 8, then more (395ms)
- ✓ no match says so and Reset saringan brings every script back (204ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (495ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (974ms)
- ✓ Quick Pitch opens from the floating button (331ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1333ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (848ms)
- ✓ each member picks their own character (508ms)
- ✓ leader makes a member invite link (133ms)
- ✓ someone else opens the link, signs up, and joins (1004ms)
- ✓ the member logs a chat and closes it (738ms)
- ✓ the member sees only their own row in the team report (36ms)
- ✓ the leader sees the member's deal in the team pipeline (58ms)
- ✓ the leader sets a target and sees progress (376ms)
- ✓ the leader freezes the team report (36ms)
- ✓ the leader saves the team report as a named PDF file (115ms)
- ✓ reopening a frozen team report asks first (391ms)
- ✓ the activity log shows who did what (172ms)
- ✓ the leader hands the member's deal to themself (475ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2786ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2725ms)
- ✓ the leader promotes the member to officer (97ms)
- ✓ removing a member asks first, with Batal (398ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (28ms)
- ✓ a signed-in caller gets past the gate (26ms)
- ✓ sign up: no example leads are written into the account (775ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (373ms)
- ✓ add a client (864ms)
- ✓ log a chat from TikTok with what the customer said (349ms)
- ✓ move it qualified → penawaran → won → lunas (1784ms)
- ✓ a lunas deal with an unknown source asks for it (758ms)
- ✓ add this month's content numbers (362ms)
- ✓ the report joins them: baseline month, source, unknown row (55ms)
- ✓ freeze it and get a WhatsApp link (54ms)
- ✓ the monthly report saves as a PDF named after it (128ms)
- ✓ reopening a frozen report asks first (391ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1187ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (742ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8522ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (786ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2905ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1071ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (594ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (778ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (905ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (949ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3090ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2408ms)
- ✓ answered on its own screen: never asked twice (1795ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1045ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1076ms)
- ✓ the code becomes a token that reads, and is refused a write (60ms)
- ✓ Cabut on Akses AI ends the token at once (383ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (525ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1642ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1186ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1191ms)
