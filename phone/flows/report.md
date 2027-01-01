# Flow test report — 2027-01-01 07:57

40/40 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 21 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 15 / 15 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 18 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 22 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 21 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 19 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 30 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 20 / 20 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 15 / 19 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 14 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 15 / 28 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 26 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 16 / 33 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 16 / 34 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 34 | 15 / 18 ms | 8/8 clean |
| sell: package → quote → accepted → invoice → DP | 129 | 15 / 31 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 15 / 20 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 26 / 103 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 18 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 20 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 118 | 15 / 31 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 18 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 15 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 15 / 16 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 17 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 14 / 48 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 15 | 15 / 17 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 18 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 25 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 26 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 23 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 31 / 53 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 15 / 19 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 31 ms | 6/6 clean |

All taps: 1353, p75 15 ms, p95 20 ms, max 103 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1694ms)
- ✓ Beranda opens Cari bisnis (72ms)
- ✓ a search shows each business with its weak spots (98ms)
- ✓ the opening message names them and their weak spot (32ms)
- ✓ save as leads, once (181ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (238ms)
- ✓ the Excel template downloads with its columns (201ms)
- ✓ the filled template imports itself (555ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (204ms)
- ✓ the quote follows the name and the package (49ms)
- ✓ the showcase tabs switch (49ms)
- ✓ Mulai gratis leads to the login (50ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (150ms)
- ✓ create an account with email (342ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (10ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (381ms)
- ✓ Beranda shows "Perlu ditindak" (321ms)
- ✓ Hunting shows "Kalender aktivitas" (342ms)
- ✓ Jualan → Leads shows "Belum ada lead" (361ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (367ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (363ms)
- ✓ Jualan → Paket shows "Paket & Harga" (355ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (354ms)
- ✓ Tim → Guild shows "Belum ikut guild" (349ms)
- ✓ Tim → Report Klien shows "Report Klien" (357ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (351ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (350ms)
- ✓ Tim → Rejection Log shows "Rejection" (351ms)
- ✓ Belajar → Script Library shows "Script Library" (377ms)
- ✓ Belajar → Simulator shows "Simulator" (362ms)
- ✓ Belajar → AI Playbook shows "Playbook" (355ms)
- ✓ each tab says in one line what it's for, once (1054ms)
- ✓ no sideways scroll on any of them, also at 320px (10433ms)
- ✓ dark mode toggles (326ms)
- ✓ pick a profile picture; the header shows it (840ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (362ms)
- ✓ Simpan with no name says what is missing, Batal closes (812ms)
- ✓ add a lead worth 5jt (859ms)
- ✓ search finds it by status (15ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (53ms)
- ✓ open it and schedule a follow-up tomorrow (1503ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (335ms)
- ✓ fill the profile by hand and get the script for that customer (1311ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1564ms)
- ✓ the follow-up shows in Perlu Ditindak (334ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1538ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1494ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2075ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1487ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (257ms)
- ✓ Kirim ke … still makes a new target from that name (108ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1012ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3912ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1500ms)
- ✓ the default comes first, and it's what Pesan puts in (4803ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1908ms)
- ✓ contacted outside the app: marked by hand, with Batal (427ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1311ms)
- ✓ a script can be tagged for a type of business (1511ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1771ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3089ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (695ms)
- ✓ the chat is in Outreach (602ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2264ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (365ms)
- ✓ share a chat export the way Android's share sheet does (217ms)
- ✓ make it a new lead and keep the summary (413ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1237ms)
- ✓ the lead has no location yet (26ms)
- ✓ search the address and pick the result (1553ms)
- ✓ move the pin on the map (375ms)
- ✓ paste a Google Maps link: the point is read on the phone (427ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (353ms)
- ✓ a Maps share fills name, number, address and the point (1913ms)
- ✓ a website fills only what's empty; the typed name stays (1131ms)
- ✓ the same WhatsApp number offers the lead that's already there (801ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (603ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1676ms)
- ✓ Manual: what's typed stays across the ways and a close (2126ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2322ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2325ms)
- ✓ results and picks survive a trip to another way; no second paid search (115ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1774ms)
- ✓ at 320 px the four ways fit without sideways scroll (326ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (469ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1370ms)
- ✓ no number: the card says so and asks for it (484ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (537ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1739ms)
- ✓ search finds the customer by the offer's number (367ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (567ms)
- ✓ walk the day (14758ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (729ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2251ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1709ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1359ms)

## ✓ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- ✓ a new account: no kind picked yet, no studio logos, neutral first DMs (2641ms)
- ✓ pick Desain: its packages and first DMs come in on save (3290ms)
- ✓ a package: Desain's categories, and one of your own (739ms)
- ✓ Desain again brings nothing twice; a changed mind without saving adds nothing (1096ms)
- ✓ a workspace from before reads as Foto & video, and saving adds nothing to it (1258ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (346ms)
- ✓ add a lead (858ms)
- ✓ fill in Info bisnis (805ms)
- ✓ add a package (320ms)
- ✓ create a quote for the lead from the package (677ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (753ms)
- ✓ signing is marked by hand, then the quote is accepted (104ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3106ms)
- ✓ a sent quote keeps the letterhead it went out with (2343ms)
- ✓ accepting closed the lead (353ms)
- ✓ raise the DP invoice: one term, as a draft (1453ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1006ms)
- ✓ money in issues the draft and settles the DP term (411ms)
- ✓ the quote shows what's received and what's left (358ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (913ms)
- ✓ money this month opens to the payments behind it (17ms)
- ✓ the PDF carries the letterhead and the terms (41ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (19ms)
- ✓ a closing without a quote: + Invoice with the job's details (470ms)
- ✓ its PDF has every part in place, named after the invoice (110ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (531ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (824ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (85ms)
- ✓ Report Klien shows this month's sales from invoices (403ms)
- ✓ a changed form asks before throwing it away (1188ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1572ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (709ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (353ms)
- ✓ add a lead (859ms)
- ✓ a package with its cost shows its margin (706ms)
- ✓ a component goes into the catalog (363ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2634ms)
- ✓ the copied quote carries its items and no cost or vendor (30ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (364ms)
- ✓ the manual item is now a component, with its vendor (356ms)
- ✓ gear you own: its cost per job comes from depreciation (407ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2452ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1671ms)
- ✓ the copied quote carries the Maps link and none of the production costs (41ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (377ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2216ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (269ms)
- ✓ a package with its cost, and this space feeds the sites (779ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1454ms)
- ✓ its own price on the site: the card says by how much (507ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (64ms)
- ✓ sync: the site's price becomes the SalesPal price (462ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (343ms)
- ✓ seed a production-size account (361ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (630ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (6966ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3289ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1755ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2330ms)
- ✓ Beranda opens with its data (335ms)
- ✓ Hunting opens with its data (414ms)
- ✓ Jualan → Leads opens with its data (374ms)
- ✓ Jualan → Penawaran opens with its data (376ms)
- ✓ Jualan → Invoice opens with its data (388ms)
- ✓ Tim → Report Klien opens with its data (433ms)
- ✓ search 200 leads (404ms)
- ✓ find a prospect by ID among 60 (408ms)
- ✓ the month's occupancy opens from one toggle (498ms)
- ✓ search finds a lead by part of its phone number (413ms)
- ✓ quick views and sort answer the daily questions (99ms)
- ✓ follow-up one lead after another, without going back to the list (869ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (346ms)
- ✓ Tambah lead: open, × and last button in reach (810ms)
- ✓ Tambah lead: back closes it and stays in the app (10ms)
- ✓ Jadwal lead: open, × and last button in reach (2384ms)
- ✓ Jadwal lead: back closes it and stays in the app (9ms)
- ✓ Profil lead: open, × and last button in reach (286ms)
- ✓ Profil lead: back closes it and stays in the app (10ms)
- ✓ Ubah data lead: open, × and last button in reach (288ms)
- ✓ Ubah data lead: back closes it and stays in the app (11ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (31ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (8ms)
- ✓ close the lead (212ms)
- ✓ Profil: open, × and last button in reach (52ms)
- ✓ Profil: back closes it and stays in the app (11ms)
- ✓ Kop & logo: open, × and last button in reach (635ms)
- ✓ Kop & logo: back closes it and stays in the app (8ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (664ms)
- ✓ Paket baru: open, × and last button in reach (629ms)
- ✓ Paket baru: back closes it and stays in the app (7ms)
- ✓ Penawaran baru: open, × and last button in reach (634ms)
- ✓ Penawaran baru: back closes it and stays in the app (8ms)
- ✓ Invoice baru: open, × and last button in reach (630ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1163ms)
- ✓ Klien baru: open, × and last button in reach (629ms)
- ✓ Klien baru: back closes it and stays in the app (7ms)
- ✓ Catat outreach: open, × and last button in reach (633ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (641ms)
- ✓ Catat penolakan: back closes it and stays in the app (12ms)
- ✓ Bikin guild: open, × and last button in reach (640ms)
- ✓ Bikin guild: back closes it and stays in the app (7ms)
- ✓ Script baru: open, × and last button in reach (983ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (392ms)
- ✓ Quick Pitch: back closes it and stays in the app (7ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (715ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (54ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (350ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (47ms)
- ✓ the log row says when it went out and what to do next (109ms)
- ✓ mark it Tertarik and make it a lead (234ms)
- ✓ log a second DM, decline it with a reason (1078ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (138ms)
- ✓ back to Terkirim, Balas cepat closes with its button (34ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (445ms)
- ✓ what you offer comes from the default; their need is never guessed (926ms)
- ✓ change the daily goal to 25 in a sheet with Batal (911ms)
- ✓ a name typed by hand drops the last person's link (21ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (117ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1232ms)
- ✓ the new lead is in Leads (355ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1724ms)
- ✓ a post shared from Threads opens as a prospect with its words (459ms)
- ✓ before the message: the post's context and the stage that fits (223ms)
- ✓ their date, as a day, checked against booked jobs (45ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1179ms)
- ✓ an empty stage takes an example, filled in with their need (67ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1131ms)
- ✓ start a session: the bar shows over the page (40ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (788ms)
- ✓ send it for real from the journey; the bar counts it (3000ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2480ms)
- ✓ their page: the answer is marked there, Back returns to their card (1290ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8261ms)
- ✓ Kasih data makes them ETB and a Hot lead (1169ms)
- ✓ the DM log follows the journey (54ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1120ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2559ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2518ms)
- ✓ find a journey by its ID, with its summary (451ms)
- ✓ ending the session leaves a summary (71ms)
- ✓ performa hunter counts the conversion (69ms)
- ✓ the Hot lead is in Leads (353ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (928ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (408ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (538ms)
- ✓ the most money due is Paling mendesak; the rest by date (15ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (300ms)
- ✓ Batal puts it back on top (98ms)
- ✓ Kirim pengingat on a late bill rests it for two days (163ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (381ms)
- ✓ Report & closing: the month, both funnels, and the full reports (78ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1245ms)
- ✓ the mode is remembered when coming back (330ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (76ms)
- ✓ the bell's popover closes with Escape and a tap outside (53ms)
- ✓ back to Jualan: start hunting from the strip (429ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3423ms)
- ✓ with the workspace picker, the header still fits a 320px phone (38ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (585ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (1808ms)
- ✓ and back to Pribadi (1744ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (14ms)
- ✓ the owner signs in (261ms)
- ✓ the member shows as a lead nobody has contacted yet (376ms)
- ✓ the same person claims the offer (12ms)
- ✓ it becomes one lead that wrote in, not two (6ms)
- ✓ Dari mana uangnya lists the campaign (371ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (9ms)
- ✓ AgenticWhale's signed lead is kept (27ms)
- ✓ the owner signs in (246ms)
- ✓ Lead masuk dari situs shows it with its site (1462ms)
- ✓ and it is one lead in Leads, opened from the box (603ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (414ms)
- ✓ and the server refuses them the Google key (37ms)
- ✓ they ask an admin to let them in (63ms)
- ✓ the owner comes in and may search (257ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (927ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2549ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (547ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (345ms)
- ✓ a lead opens with Enter (892ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (58ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (1688ms)
- ✓ two names and no seller: it asks who you are instead of guessing (695ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (998ms)
- ✓ a price question can't go out without a real price (164ms)
- ✓ history: both kept, one opened again, all deleted (1827ms)

## ✓ script library and quick pitch

- ✓ sign up (358ms)
- ✓ Script Library shows 8, then more (391ms)
- ✓ no match says so and Reset saringan brings every script back (48ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (484ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (976ms)
- ✓ Quick Pitch opens from the floating button (333ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1311ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (815ms)
- ✓ each member picks their own character (499ms)
- ✓ leader makes a member invite link (126ms)
- ✓ someone else opens the link, signs up, and joins (907ms)
- ✓ the member logs a chat and closes it (787ms)
- ✓ the member sees only their own row in the team report (28ms)
- ✓ the leader sees the member's deal in the team pipeline (60ms)
- ✓ the leader sets a target and sees progress (465ms)
- ✓ the leader freezes the team report (38ms)
- ✓ the leader saves the team report as a named PDF file (119ms)
- ✓ reopening a frozen team report asks first (395ms)
- ✓ the activity log shows who did what (166ms)
- ✓ the leader hands the member's deal to themself (456ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2748ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2658ms)
- ✓ the leader promotes the member to officer (76ms)
- ✓ removing a member asks first, with Batal (398ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (25ms)
- ✓ a signed-in caller gets past the gate (23ms)
- ✓ sign up: no example leads are written into the account (720ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (370ms)
- ✓ add a client (860ms)
- ✓ log a chat from TikTok with what the customer said (337ms)
- ✓ move it qualified → penawaran → won → lunas (1773ms)
- ✓ a lunas deal with an unknown source asks for it (753ms)
- ✓ add this month's content numbers (346ms)
- ✓ the report joins them: baseline month, source, unknown row (62ms)
- ✓ freeze it and get a WhatsApp link (54ms)
- ✓ the monthly report saves as a PDF named after it (118ms)
- ✓ reopening a frozen report asks first (401ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1183ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (752ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8633ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (572ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2526ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1052ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (764ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (739ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (818ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (923ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3033ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2371ms)
- ✓ answered on its own screen: never asked twice (1785ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1008ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1006ms)
- ✓ the code becomes a token that reads, and is refused a write (68ms)
- ✓ Cabut on Akses AI ends the token at once (275ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (445ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1573ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1184ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1127ms)
