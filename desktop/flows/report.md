# Flow test report — 2027-01-01 08:17

40/40 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 26 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 15 / 15 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 55 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 23 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 39 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 15 / 27 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 49 / 49 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 36 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 37 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 23 / 53 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 48 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 19 / 31 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 34 | 15 / 35 ms | 8/8 clean |
| sell: package → quote → accepted → invoice → DP | 129 | 16 / 37 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 37 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 31 / 58 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 35 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 24 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 118 | 21 / 41 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 16 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 27 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 22 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 17 / 22 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 47 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 46 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 15 | 15 / 27 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 26 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 23 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 25 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 21 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 28 / 69 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 17 / 29 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 38 ms | 6/6 clean |

All taps: 1352, p75 16 ms, p95 27 ms, max 69 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1717ms)
- ✓ Beranda opens Cari bisnis (75ms)
- ✓ a search shows each business with its weak spots (83ms)
- ✓ the opening message names them and their weak spot (25ms)
- ✓ save as leads, once (275ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (217ms)
- ✓ the Excel template downloads with its columns (229ms)
- ✓ the filled template imports itself (696ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (222ms)
- ✓ the quote follows the name and the package (60ms)
- ✓ the showcase tabs switch (41ms)
- ✓ Mulai gratis leads to the login (55ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (151ms)
- ✓ create an account with email (318ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (4ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (356ms)
- ✓ Beranda shows "Perlu ditindak" (319ms)
- ✓ Hunting shows "Kalender aktivitas" (340ms)
- ✓ Jualan → Leads shows "Belum ada lead" (375ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (363ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (364ms)
- ✓ Jualan → Paket shows "Paket & Harga" (353ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (363ms)
- ✓ Tim → Guild shows "Belum ikut guild" (353ms)
- ✓ Tim → Report Klien shows "Report Klien" (355ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (354ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (352ms)
- ✓ Tim → Rejection Log shows "Rejection" (361ms)
- ✓ Belajar → Script Library shows "Script Library" (373ms)
- ✓ Belajar → Simulator shows "Simulator" (360ms)
- ✓ Belajar → AI Playbook shows "Playbook" (362ms)
- ✓ each tab says in one line what it's for, once (1096ms)
- ✓ no sideways scroll on any of them, also at 320px (10501ms)
- ✓ dark mode toggles (396ms)
- ✓ pick a profile picture; the header shows it (814ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (380ms)
- ✓ Simpan with no name says what is missing, Batal closes (747ms)
- ✓ add a lead worth 5jt (780ms)
- ✓ search finds it by status (15ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (54ms)
- ✓ open it and schedule a follow-up tomorrow (1577ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (601ms)
- ✓ fill the profile by hand and get the script for that customer (1398ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1606ms)
- ✓ the follow-up shows in Perlu Ditindak (324ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (959ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1340ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (1979ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1470ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (279ms)
- ✓ Kirim ke … still makes a new target from that name (95ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (977ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3799ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1590ms)
- ✓ the default comes first, and it's what Pesan puts in (4555ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1573ms)
- ✓ contacted outside the app: marked by hand, with Batal (485ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1334ms)
- ✓ a script can be tagged for a type of business (1446ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1048ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3041ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (580ms)
- ✓ the chat is in Outreach (601ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2806ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (346ms)
- ✓ share a chat export the way Android's share sheet does (207ms)
- ✓ make it a new lead and keep the summary (469ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1199ms)
- ✓ the lead has no location yet (32ms)
- ✓ search the address and pick the result (1456ms)
- ✓ move the pin on the map (371ms)
- ✓ paste a Google Maps link: the point is read on the phone (390ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (361ms)
- ✓ a Maps share fills name, number, address and the point (1918ms)
- ✓ a website fills only what's empty; the typed name stays (1024ms)
- ✓ the same WhatsApp number offers the lead that's already there (698ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (614ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1818ms)
- ✓ Manual: what's typed stays across the ways and a close (2272ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2273ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2401ms)
- ✓ results and picks survive a trip to another way; no second paid search (128ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1921ms)
- ✓ at 320 px the four ways fit without sideways scroll (358ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (467ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1337ms)
- ✓ no number: the card says so and asks for it (461ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (247ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1653ms)
- ✓ search finds the customer by the offer's number (363ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (564ms)
- ✓ walk the day (13343ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (771ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2232ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1668ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1330ms)

## ✓ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- ✓ a new account: no kind picked yet, no studio logos, neutral first DMs (2571ms)
- ✓ pick Desain: its packages and first DMs come in on save (3207ms)
- ✓ a package: Desain's categories, and one of your own (772ms)
- ✓ Desain again brings nothing twice; a changed mind without saving adds nothing (1063ms)
- ✓ a workspace from before reads as Foto & video, and saving adds nothing to it (1332ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (347ms)
- ✓ add a lead (773ms)
- ✓ fill in Info bisnis (697ms)
- ✓ add a package (361ms)
- ✓ create a quote for the lead from the package (803ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (759ms)
- ✓ signing is marked by hand, then the quote is accepted (100ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3042ms)
- ✓ a sent quote keeps the letterhead it went out with (2249ms)
- ✓ accepting closed the lead (354ms)
- ✓ raise the DP invoice: one term, as a draft (1460ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (992ms)
- ✓ money in issues the draft and settles the DP term (333ms)
- ✓ the quote shows what's received and what's left (352ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (876ms)
- ✓ money this month opens to the payments behind it (25ms)
- ✓ the PDF carries the letterhead and the terms (27ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (33ms)
- ✓ a closing without a quote: + Invoice with the job's details (452ms)
- ✓ its PDF has every part in place, named after the invoice (133ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (598ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (738ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (101ms)
- ✓ Report Klien shows this month's sales from invoices (401ms)
- ✓ a changed form asks before throwing it away (1020ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1345ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (600ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (341ms)
- ✓ add a lead (786ms)
- ✓ a package with its cost shows its margin (724ms)
- ✓ a component goes into the catalog (400ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2236ms)
- ✓ the copied quote carries its items and no cost or vendor (41ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (432ms)
- ✓ the manual item is now a component, with its vendor (367ms)
- ✓ gear you own: its cost per job comes from depreciation (448ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (1926ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1729ms)
- ✓ the copied quote carries the Maps link and none of the production costs (35ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (437ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2217ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (256ms)
- ✓ a package with its cost, and this space feeds the sites (821ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1303ms)
- ✓ its own price on the site: the card says by how much (414ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (61ms)
- ✓ sync: the site's price becomes the SalesPal price (382ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (362ms)
- ✓ seed a production-size account (360ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (655ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (6653ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (2934ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2030ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2519ms)
- ✓ Beranda opens with its data (321ms)
- ✓ Hunting opens with its data (406ms)
- ✓ Jualan → Leads opens with its data (396ms)
- ✓ Jualan → Penawaran opens with its data (396ms)
- ✓ Jualan → Invoice opens with its data (385ms)
- ✓ Tim → Report Klien opens with its data (436ms)
- ✓ search 200 leads (425ms)
- ✓ find a prospect by ID among 60 (405ms)
- ✓ the month's occupancy opens from one toggle (509ms)
- ✓ search finds a lead by part of its phone number (416ms)
- ✓ quick views and sort answer the daily questions (109ms)
- ✓ follow-up one lead after another, without going back to the list (902ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (354ms)
- ✓ Tambah lead: open, × and last button in reach (695ms)
- ✓ Tambah lead: back closes it and stays in the app (12ms)
- ✓ Jadwal lead: open, × and last button in reach (1723ms)
- ✓ Jadwal lead: back closes it and stays in the app (9ms)
- ✓ Profil lead: open, × and last button in reach (271ms)
- ✓ Profil lead: back closes it and stays in the app (12ms)
- ✓ Ubah data lead: open, × and last button in reach (289ms)
- ✓ Ubah data lead: back closes it and stays in the app (9ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (25ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (8ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (53ms)
- ✓ Profil: back closes it and stays in the app (8ms)
- ✓ Kop & logo: open, × and last button in reach (646ms)
- ✓ Kop & logo: back closes it and stays in the app (7ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (696ms)
- ✓ Paket baru: open, × and last button in reach (675ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (698ms)
- ✓ Penawaran baru: back closes it and stays in the app (8ms)
- ✓ Invoice baru: open, × and last button in reach (704ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1017ms)
- ✓ Klien baru: open, × and last button in reach (640ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (647ms)
- ✓ Catat outreach: back closes it and stays in the app (7ms)
- ✓ Catat penolakan: open, × and last button in reach (675ms)
- ✓ Catat penolakan: back closes it and stays in the app (7ms)
- ✓ Bikin guild: open, × and last button in reach (621ms)
- ✓ Bikin guild: back closes it and stays in the app (6ms)
- ✓ Script baru: open, × and last button in reach (916ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (402ms)
- ✓ Quick Pitch: back closes it and stays in the app (7ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (739ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (48ms)
- ✓ nothing floats over the Kirim WA button (2ms)
- ✓ copy a template: nothing is logged until you say it went out (352ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (63ms)
- ✓ the log row says when it went out and what to do next (109ms)
- ✓ mark it Tertarik and make it a lead (159ms)
- ✓ log a second DM, decline it with a reason (834ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (151ms)
- ✓ back to Terkirim, Balas cepat closes with its button (24ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (459ms)
- ✓ what you offer comes from the default; their need is never guessed (770ms)
- ✓ change the daily goal to 25 in a sheet with Batal (692ms)
- ✓ a name typed by hand drops the last person's link (19ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (112ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1202ms)
- ✓ the new lead is in Leads (367ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1668ms)
- ✓ a post shared from Threads opens as a prospect with its words (491ms)
- ✓ before the message: the post's context and the stage that fits (244ms)
- ✓ their date, as a day, checked against booked jobs (102ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1143ms)
- ✓ an empty stage takes an example, filled in with their need (86ms)
- ✓ a new template shows its stage, the words it can use, and a preview (937ms)
- ✓ start a session: the bar shows over the page (54ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (653ms)
- ✓ send it for real from the journey; the bar counts it (2615ms)
- ✓ they answer: the reply goes in the history, then Tertarik (1689ms)
- ✓ their page: the answer is marked there, Back returns to their card (1117ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8472ms)
- ✓ Kasih data makes them ETB and a Hot lead (1151ms)
- ✓ the DM log follows the journey (57ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1232ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1732ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2435ms)
- ✓ find a journey by its ID, with its summary (369ms)
- ✓ ending the session leaves a summary (85ms)
- ✓ performa hunter counts the conversion (70ms)
- ✓ the Hot lead is in Leads (370ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (967ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (390ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (531ms)
- ✓ the most money due is Paling mendesak; the rest by date (18ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (321ms)
- ✓ Batal puts it back on top (106ms)
- ✓ Kirim pengingat on a late bill rests it for two days (171ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (358ms)
- ✓ Report & closing: the month, both funnels, and the full reports (99ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1018ms)
- ✓ the mode is remembered when coming back (321ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (63ms)
- ✓ the bell's popover closes with Escape and a tap outside (57ms)
- ✓ back to Jualan: start hunting from the strip (442ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3148ms)
- ✓ with the workspace picker, the header still fits a 320px phone (40ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (618ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2197ms)
- ✓ and back to Pribadi (1671ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (13ms)
- ✓ the owner signs in (260ms)
- ✓ the member shows as a lead nobody has contacted yet (383ms)
- ✓ the same person claims the offer (14ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (359ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (8ms)
- ✓ AgenticWhale's signed lead is kept (24ms)
- ✓ the owner signs in (246ms)
- ✓ Lead masuk dari situs shows it with its site (1409ms)
- ✓ and it is one lead in Leads, opened from the box (624ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (382ms)
- ✓ and the server refuses them the Google key (35ms)
- ✓ they ask an admin to let them in (69ms)
- ✓ the owner comes in and may search (259ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (897ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2291ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (493ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (342ms)
- ✓ a lead opens with Enter (824ms)
- ✓ Escape closes it and focus returns to what opened it (11ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (58ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (1645ms)
- ✓ two names and no seller: it asks who you are instead of guessing (645ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (969ms)
- ✓ a price question can't go out without a real price (88ms)
- ✓ history: both kept, one opened again, all deleted (1268ms)

## ✓ script library and quick pitch

- ✓ sign up (334ms)
- ✓ Script Library shows 8, then more (391ms)
- ✓ no match says so and Reset saringan brings every script back (71ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (506ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (331ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1250ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (927ms)
- ✓ each member picks their own character (420ms)
- ✓ leader makes a member invite link (126ms)
- ✓ someone else opens the link, signs up, and joins (810ms)
- ✓ the member logs a chat and closes it (747ms)
- ✓ the member sees only their own row in the team report (24ms)
- ✓ the leader sees the member's deal in the team pipeline (75ms)
- ✓ the leader sets a target and sees progress (378ms)
- ✓ the leader freezes the team report (52ms)
- ✓ the leader saves the team report as a named PDF file (143ms)
- ✓ reopening a frozen team report asks first (314ms)
- ✓ the activity log shows who did what (149ms)
- ✓ the leader hands the member's deal to themself (557ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2714ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2537ms)
- ✓ the leader promotes the member to officer (118ms)
- ✓ removing a member asks first, with Batal (287ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (25ms)
- ✓ a signed-in caller gets past the gate (21ms)
- ✓ sign up: no example leads are written into the account (766ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (376ms)
- ✓ add a client (660ms)
- ✓ log a chat from TikTok with what the customer said (349ms)
- ✓ move it qualified → penawaran → won → lunas (1312ms)
- ✓ a lunas deal with an unknown source asks for it (700ms)
- ✓ add this month's content numbers (379ms)
- ✓ the report joins them: baseline month, source, unknown row (53ms)
- ✓ freeze it and get a WhatsApp link (48ms)
- ✓ the monthly report saves as a PDF named after it (130ms)
- ✓ reopening a frozen report asks first (284ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1049ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (761ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8386ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (574ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2537ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1007ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (773ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (726ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (894ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (843ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (2977ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2400ms)
- ✓ answered on its own screen: never asked twice (1785ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (967ms)
- ✓ a connector registers and asks; the page names it and offers three answers (984ms)
- ✓ the code becomes a token that reads, and is refused a write (50ms)
- ✓ Cabut on Akses AI ends the token at once (364ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (443ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1466ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1207ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1000ms)
