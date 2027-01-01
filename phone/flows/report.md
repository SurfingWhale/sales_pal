# Flow test report — 2027-01-01 08:19

40/40 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 20 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 14 / 14 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 23 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 29 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 34 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 25 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 41 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 19 / 22 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 14 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 35 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 17 / 34 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 47 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 18 / 45 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 34 | 15 / 16 ms | 8/8 clean |
| sell: package → quote → accepted → invoice → DP | 129 | 15 / 40 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 23 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 37 / 103 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 33 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 26 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 118 | 15 / 35 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 20 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 22 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 14 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 17 / 18 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 19 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 15 / 48 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 15 | 15 / 21 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 21 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 35 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 14 / 14 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 14 / 31 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 28 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 43 / 83 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 15 / 25 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 14 / 14 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 17 ms | 6/6 clean |

All taps: 1353, p75 15 ms, p95 25 ms, max 103 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2837ms)
- ✓ Beranda opens Cari bisnis (38ms)
- ✓ a search shows each business with its weak spots (108ms)
- ✓ the opening message names them and their weak spot (32ms)
- ✓ save as leads, once (294ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (350ms)
- ✓ the Excel template downloads with its columns (263ms)
- ✓ the filled template imports itself (597ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (211ms)
- ✓ the quote follows the name and the package (60ms)
- ✓ the showcase tabs switch (42ms)
- ✓ Mulai gratis leads to the login (53ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (192ms)
- ✓ create an account with email (363ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (11ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (445ms)
- ✓ Beranda shows "Perlu ditindak" (321ms)
- ✓ Hunting shows "Kalender aktivitas" (349ms)
- ✓ Jualan → Leads shows "Belum ada lead" (365ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (370ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (363ms)
- ✓ Jualan → Paket shows "Paket & Harga" (362ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (354ms)
- ✓ Tim → Guild shows "Belum ikut guild" (355ms)
- ✓ Tim → Report Klien shows "Report Klien" (358ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (359ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (351ms)
- ✓ Tim → Rejection Log shows "Rejection" (357ms)
- ✓ Belajar → Script Library shows "Script Library" (374ms)
- ✓ Belajar → Simulator shows "Simulator" (361ms)
- ✓ Belajar → AI Playbook shows "Playbook" (362ms)
- ✓ each tab says in one line what it's for, once (1099ms)
- ✓ no sideways scroll on any of them, also at 320px (10506ms)
- ✓ dark mode toggles (328ms)
- ✓ pick a profile picture; the header shows it (772ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (458ms)
- ✓ Simpan with no name says what is missing, Batal closes (817ms)
- ✓ add a lead worth 5jt (874ms)
- ✓ search finds it by status (21ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (57ms)
- ✓ open it and schedule a follow-up tomorrow (1566ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (343ms)
- ✓ fill the profile by hand and get the script for that customer (1275ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1573ms)
- ✓ the follow-up shows in Perlu Ditindak (325ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1558ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1516ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2141ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1726ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (274ms)
- ✓ Kirim ke … still makes a new target from that name (120ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1238ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4306ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1764ms)
- ✓ the default comes first, and it's what Pesan puts in (5439ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1920ms)
- ✓ contacted outside the app: marked by hand, with Batal (456ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1475ms)
- ✓ a script can be tagged for a type of business (1562ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1723ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3405ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (627ms)
- ✓ the chat is in Outreach (614ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2863ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (432ms)
- ✓ share a chat export the way Android's share sheet does (362ms)
- ✓ make it a new lead and keep the summary (523ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1424ms)
- ✓ the lead has no location yet (59ms)
- ✓ search the address and pick the result (1976ms)
- ✓ move the pin on the map (433ms)
- ✓ paste a Google Maps link: the point is read on the phone (470ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (438ms)
- ✓ a Maps share fills name, number, address and the point (2070ms)
- ✓ a website fills only what's empty; the typed name stays (1135ms)
- ✓ the same WhatsApp number offers the lead that's already there (810ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (803ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (2002ms)
- ✓ Manual: what's typed stays across the ways and a close (2513ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2655ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2576ms)
- ✓ results and picks survive a trip to another way; no second paid search (114ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2258ms)
- ✓ at 320 px the four ways fit without sideways scroll (332ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (594ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1535ms)
- ✓ no number: the card says so and asks for it (464ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (534ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1955ms)
- ✓ search finds the customer by the offer's number (379ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (748ms)
- ✓ walk the day (16879ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (843ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2574ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (2101ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1578ms)

## ✓ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- ✓ a new account: no kind picked yet, no studio logos, neutral first DMs (2833ms)
- ✓ pick Desain: its packages and first DMs come in on save (3780ms)
- ✓ a package: Desain's categories, and one of your own (751ms)
- ✓ Desain again brings nothing twice; a changed mind without saving adds nothing (983ms)
- ✓ a workspace from before reads as Foto & video, and saving adds nothing to it (1349ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (422ms)
- ✓ add a lead (871ms)
- ✓ fill in Info bisnis (841ms)
- ✓ add a package (324ms)
- ✓ create a quote for the lead from the package (721ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (823ms)
- ✓ signing is marked by hand, then the quote is accepted (109ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3639ms)
- ✓ a sent quote keeps the letterhead it went out with (2315ms)
- ✓ accepting closed the lead (362ms)
- ✓ raise the DP invoice: one term, as a draft (1498ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1019ms)
- ✓ money in issues the draft and settles the DP term (334ms)
- ✓ the quote shows what's received and what's left (356ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (826ms)
- ✓ money this month opens to the payments behind it (28ms)
- ✓ the PDF carries the letterhead and the terms (42ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (26ms)
- ✓ a closing without a quote: + Invoice with the job's details (554ms)
- ✓ its PDF has every part in place, named after the invoice (131ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (542ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (751ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (97ms)
- ✓ Report Klien shows this month's sales from invoices (412ms)
- ✓ a changed form asks before throwing it away (1033ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1609ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (648ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (426ms)
- ✓ add a lead (878ms)
- ✓ a package with its cost shows its margin (759ms)
- ✓ a component goes into the catalog (388ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2975ms)
- ✓ the copied quote carries its items and no cost or vendor (28ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (387ms)
- ✓ the manual item is now a component, with its vendor (362ms)
- ✓ gear you own: its cost per job comes from depreciation (435ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2698ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2122ms)
- ✓ the copied quote carries the Maps link and none of the production costs (39ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (412ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2478ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (331ms)
- ✓ a package with its cost, and this space feeds the sites (819ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1646ms)
- ✓ its own price on the site: the card says by how much (544ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (76ms)
- ✓ sync: the site's price becomes the SalesPal price (477ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (431ms)
- ✓ seed a production-size account (505ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (699ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (8671ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3954ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2247ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2970ms)
- ✓ Beranda opens with its data (328ms)
- ✓ Hunting opens with its data (421ms)
- ✓ Jualan → Leads opens with its data (430ms)
- ✓ Jualan → Penawaran opens with its data (402ms)
- ✓ Jualan → Invoice opens with its data (414ms)
- ✓ Tim → Report Klien opens with its data (502ms)
- ✓ search 200 leads (446ms)
- ✓ find a prospect by ID among 60 (449ms)
- ✓ the month's occupancy opens from one toggle (542ms)
- ✓ search finds a lead by part of its phone number (441ms)
- ✓ quick views and sort answer the daily questions (137ms)
- ✓ follow-up one lead after another, without going back to the list (930ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (462ms)
- ✓ Tambah lead: open, × and last button in reach (808ms)
- ✓ Tambah lead: back closes it and stays in the app (14ms)
- ✓ Jadwal lead: open, × and last button in reach (2448ms)
- ✓ Jadwal lead: back closes it and stays in the app (11ms)
- ✓ Profil lead: open, × and last button in reach (320ms)
- ✓ Profil lead: back closes it and stays in the app (12ms)
- ✓ Ubah data lead: open, × and last button in reach (330ms)
- ✓ Ubah data lead: back closes it and stays in the app (12ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (42ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (13ms)
- ✓ close the lead (212ms)
- ✓ Profil: open, × and last button in reach (78ms)
- ✓ Profil: back closes it and stays in the app (11ms)
- ✓ Kop & logo: open, × and last button in reach (671ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (668ms)
- ✓ Paket baru: open, × and last button in reach (674ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (657ms)
- ✓ Penawaran baru: back closes it and stays in the app (9ms)
- ✓ Invoice baru: open, × and last button in reach (652ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1169ms)
- ✓ Klien baru: open, × and last button in reach (654ms)
- ✓ Klien baru: back closes it and stays in the app (10ms)
- ✓ Catat outreach: open, × and last button in reach (644ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (640ms)
- ✓ Catat penolakan: back closes it and stays in the app (9ms)
- ✓ Bikin guild: open, × and last button in reach (643ms)
- ✓ Bikin guild: back closes it and stays in the app (14ms)
- ✓ Script baru: open, × and last button in reach (931ms)
- ✓ Script baru: back closes it and stays in the app (14ms)
- ✓ Quick Pitch: open, × and last button in reach (408ms)
- ✓ Quick Pitch: back closes it and stays in the app (10ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (849ms)
- ✓ Radar shows as coming soon (6ms)
- ✓ paste a Threads link fills target and platform (86ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (383ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (69ms)
- ✓ the log row says when it went out and what to do next (155ms)
- ✓ mark it Tertarik and make it a lead (258ms)
- ✓ log a second DM, decline it with a reason (1015ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (167ms)
- ✓ back to Terkirim, Balas cepat closes with its button (35ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (504ms)
- ✓ what you offer comes from the default; their need is never guessed (930ms)
- ✓ change the daily goal to 25 in a sheet with Batal (823ms)
- ✓ a name typed by hand drops the last person's link (25ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (125ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1553ms)
- ✓ the new lead is in Leads (363ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1804ms)
- ✓ a post shared from Threads opens as a prospect with its words (651ms)
- ✓ before the message: the post's context and the stage that fits (233ms)
- ✓ their date, as a day, checked against booked jobs (76ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1476ms)
- ✓ an empty stage takes an example, filled in with their need (80ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1042ms)
- ✓ start a session: the bar shows over the page (61ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (881ms)
- ✓ send it for real from the journey; the bar counts it (3011ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2346ms)
- ✓ their page: the answer is marked there, Back returns to their card (1113ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8231ms)
- ✓ Kasih data makes them ETB and a Hot lead (1306ms)
- ✓ the DM log follows the journey (69ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1058ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2442ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2606ms)
- ✓ find a journey by its ID, with its summary (334ms)
- ✓ ending the session leaves a summary (79ms)
- ✓ performa hunter counts the conversion (61ms)
- ✓ the Hot lead is in Leads (363ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (986ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (441ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (638ms)
- ✓ the most money due is Paling mendesak; the rest by date (20ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (324ms)
- ✓ Batal puts it back on top (97ms)
- ✓ Kirim pengingat on a late bill rests it for two days (168ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (476ms)
- ✓ Report & closing: the month, both funnels, and the full reports (96ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1245ms)
- ✓ the mode is remembered when coming back (320ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (95ms)
- ✓ the bell's popover closes with Escape and a tap outside (78ms)
- ✓ back to Jualan: start hunting from the strip (448ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3579ms)
- ✓ with the workspace picker, the header still fits a 320px phone (53ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (702ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2291ms)
- ✓ and back to Pribadi (2222ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (21ms)
- ✓ the owner signs in (317ms)
- ✓ the member shows as a lead nobody has contacted yet (375ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (16ms)
- ✓ Dari mana uangnya lists the campaign (351ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (9ms)
- ✓ AgenticWhale's signed lead is kept (27ms)
- ✓ the owner signs in (310ms)
- ✓ Lead masuk dari situs shows it with its site (1601ms)
- ✓ and it is one lead in Leads, opened from the box (621ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (487ms)
- ✓ and the server refuses them the Google key (44ms)
- ✓ they ask an admin to let them in (64ms)
- ✓ the owner comes in and may search (275ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (1000ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (3026ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (540ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (446ms)
- ✓ a lead opens with Enter (896ms)
- ✓ Escape closes it and focus returns to what opened it (14ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (64ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (1698ms)
- ✓ two names and no seller: it asks who you are instead of guessing (706ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1178ms)
- ✓ a price question can't go out without a real price (181ms)
- ✓ history: both kept, one opened again, all deleted (1839ms)

## ✓ script library and quick pitch

- ✓ sign up (420ms)
- ✓ Script Library shows 8, then more (390ms)
- ✓ no match says so and Reset saringan brings every script back (48ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (540ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (988ms)
- ✓ Quick Pitch opens from the floating button (330ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1256ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (1071ms)
- ✓ each member picks their own character (402ms)
- ✓ leader makes a member invite link (123ms)
- ✓ someone else opens the link, signs up, and joins (1103ms)
- ✓ the member logs a chat and closes it (744ms)
- ✓ the member sees only their own row in the team report (54ms)
- ✓ the leader sees the member's deal in the team pipeline (67ms)
- ✓ the leader sets a target and sees progress (363ms)
- ✓ the leader freezes the team report (52ms)
- ✓ the leader saves the team report as a named PDF file (135ms)
- ✓ reopening a frozen team report asks first (392ms)
- ✓ the activity log shows who did what (155ms)
- ✓ the leader hands the member's deal to themself (471ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2795ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2740ms)
- ✓ the leader promotes the member to officer (105ms)
- ✓ removing a member asks first, with Batal (392ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (30ms)
- ✓ a signed-in caller gets past the gate (26ms)
- ✓ sign up: no example leads are written into the account (832ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (451ms)
- ✓ add a client (796ms)
- ✓ log a chat from TikTok with what the customer said (353ms)
- ✓ move it qualified → penawaran → won → lunas (1713ms)
- ✓ a lunas deal with an unknown source asks for it (656ms)
- ✓ add this month's content numbers (365ms)
- ✓ the report joins them: baseline month, source, unknown row (67ms)
- ✓ freeze it and get a WhatsApp link (54ms)
- ✓ the monthly report saves as a PDF named after it (142ms)
- ✓ reopening a frozen report asks first (391ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1191ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (745ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9607ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (756ms)
- ✓ their contact page → Percakapan → close: back on their contact page (3124ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1082ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (843ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (852ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (904ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1021ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3240ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2429ms)
- ✓ answered on its own screen: never asked twice (1815ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1158ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1168ms)
- ✓ the code becomes a token that reads, and is refused a write (67ms)
- ✓ Cabut on Akses AI ends the token at once (402ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (576ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1792ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1223ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1236ms)
