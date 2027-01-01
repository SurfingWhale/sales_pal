# Flow test report — 2027-01-01 07:57

40/40 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 24 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 21 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 91 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 25 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 16 / 40 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 16 / 41 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 67 / 67 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 43 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 17 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 55 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 24 / 56 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 52 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 20 / 37 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 34 | 15 / 39 ms | 8/8 clean |
| sell: package → quote → accepted → invoice → DP | 129 | 16 / 58 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 32 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 32 / 91 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 45 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 34 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 118 | 27 / 37 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 19 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 17 / 31 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 19 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 16 / 31 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 78 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 33 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 15 | 15 / 34 ms | 6/6 clean |
| script library and quick pitch | 13 | 16 / 31 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 35 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 18 / 18 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 53 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 26 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 34 / 59 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 39 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 43 ms | 6/6 clean |

All taps: 1352, p75 16 ms, p95 33 ms, max 91 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2226ms)
- ✓ Beranda opens Cari bisnis (71ms)
- ✓ a search shows each business with its weak spots (96ms)
- ✓ the opening message names them and their weak spot (41ms)
- ✓ save as leads, once (302ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (361ms)
- ✓ the Excel template downloads with its columns (260ms)
- ✓ the filled template imports itself (753ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (221ms)
- ✓ the quote follows the name and the package (66ms)
- ✓ the showcase tabs switch (54ms)
- ✓ Mulai gratis leads to the login (51ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (204ms)
- ✓ create an account with email (331ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (22ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (425ms)
- ✓ Beranda shows "Perlu ditindak" (323ms)
- ✓ Hunting shows "Kalender aktivitas" (355ms)
- ✓ Jualan → Leads shows "Belum ada lead" (379ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (365ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (352ms)
- ✓ Jualan → Paket shows "Paket & Harga" (366ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (373ms)
- ✓ Tim → Guild shows "Belum ikut guild" (363ms)
- ✓ Tim → Report Klien shows "Report Klien" (367ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (358ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (352ms)
- ✓ Tim → Rejection Log shows "Rejection" (351ms)
- ✓ Belajar → Script Library shows "Script Library" (385ms)
- ✓ Belajar → Simulator shows "Simulator" (362ms)
- ✓ Belajar → AI Playbook shows "Playbook" (366ms)
- ✓ each tab says in one line what it's for, once (1122ms)
- ✓ no sideways scroll on any of them, also at 320px (10563ms)
- ✓ dark mode toggles (432ms)
- ✓ pick a profile picture; the header shows it (846ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (424ms)
- ✓ Simpan with no name says what is missing, Batal closes (829ms)
- ✓ add a lead worth 5jt (828ms)
- ✓ search finds it by status (17ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (46ms)
- ✓ open it and schedule a follow-up tomorrow (1656ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (613ms)
- ✓ fill the profile by hand and get the script for that customer (1305ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1736ms)
- ✓ the follow-up shows in Perlu Ditindak (323ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (956ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1422ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2167ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1573ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (269ms)
- ✓ Kirim ke … still makes a new target from that name (115ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1057ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4049ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1726ms)
- ✓ the default comes first, and it's what Pesan puts in (4772ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1569ms)
- ✓ contacted outside the app: marked by hand, with Batal (523ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1347ms)
- ✓ a script can be tagged for a type of business (1471ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1061ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3090ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (601ms)
- ✓ the chat is in Outreach (594ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2822ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (392ms)
- ✓ share a chat export the way Android's share sheet does (333ms)
- ✓ make it a new lead and keep the summary (518ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1323ms)
- ✓ the lead has no location yet (42ms)
- ✓ search the address and pick the result (1664ms)
- ✓ move the pin on the map (392ms)
- ✓ paste a Google Maps link: the point is read on the phone (356ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (390ms)
- ✓ a Maps share fills name, number, address and the point (1989ms)
- ✓ a website fills only what's empty; the typed name stays (1037ms)
- ✓ the same WhatsApp number offers the lead that's already there (716ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (719ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1806ms)
- ✓ Manual: what's typed stays across the ways and a close (2288ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2449ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2644ms)
- ✓ results and picks survive a trip to another way; no second paid search (130ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2148ms)
- ✓ at 320 px the four ways fit without sideways scroll (348ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (500ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1378ms)
- ✓ no number: the card says so and asks for it (470ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (246ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1739ms)
- ✓ search finds the customer by the offer's number (369ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (631ms)
- ✓ walk the day (14954ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (880ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2418ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1832ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1406ms)

## ✓ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- ✓ a new account: no kind picked yet, no studio logos, neutral first DMs (2762ms)
- ✓ pick Desain: its packages and first DMs come in on save (3398ms)
- ✓ a package: Desain's categories, and one of your own (711ms)
- ✓ Desain again brings nothing twice; a changed mind without saving adds nothing (1088ms)
- ✓ a workspace from before reads as Foto & video, and saving adds nothing to it (1488ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (442ms)
- ✓ add a lead (858ms)
- ✓ fill in Info bisnis (785ms)
- ✓ add a package (389ms)
- ✓ create a quote for the lead from the package (752ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (765ms)
- ✓ signing is marked by hand, then the quote is accepted (106ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3299ms)
- ✓ a sent quote keeps the letterhead it went out with (2389ms)
- ✓ accepting closed the lead (355ms)
- ✓ raise the DP invoice: one term, as a draft (1450ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1046ms)
- ✓ money in issues the draft and settles the DP term (370ms)
- ✓ the quote shows what's received and what's left (356ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (921ms)
- ✓ money this month opens to the payments behind it (23ms)
- ✓ the PDF carries the letterhead and the terms (35ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (30ms)
- ✓ a closing without a quote: + Invoice with the job's details (477ms)
- ✓ its PDF has every part in place, named after the invoice (136ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (609ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (845ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (92ms)
- ✓ Report Klien shows this month's sales from invoices (391ms)
- ✓ a changed form asks before throwing it away (964ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1411ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (614ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (385ms)
- ✓ add a lead (786ms)
- ✓ a package with its cost shows its margin (761ms)
- ✓ a component goes into the catalog (418ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2502ms)
- ✓ the copied quote carries its items and no cost or vendor (29ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (338ms)
- ✓ the manual item is now a component, with its vendor (365ms)
- ✓ gear you own: its cost per job comes from depreciation (461ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2009ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1923ms)
- ✓ the copied quote carries the Maps link and none of the production costs (30ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (364ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2285ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (296ms)
- ✓ a package with its cost, and this space feeds the sites (841ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1390ms)
- ✓ its own price on the site: the card says by how much (410ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (72ms)
- ✓ sync: the site's price becomes the SalesPal price (371ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (414ms)
- ✓ seed a production-size account (463ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (687ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7229ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3171ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2284ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2839ms)
- ✓ Beranda opens with its data (334ms)
- ✓ Hunting opens with its data (402ms)
- ✓ Jualan → Leads opens with its data (421ms)
- ✓ Jualan → Penawaran opens with its data (384ms)
- ✓ Jualan → Invoice opens with its data (406ms)
- ✓ Tim → Report Klien opens with its data (459ms)
- ✓ search 200 leads (437ms)
- ✓ find a prospect by ID among 60 (422ms)
- ✓ the month's occupancy opens from one toggle (562ms)
- ✓ search finds a lead by part of its phone number (616ms)
- ✓ quick views and sort answer the daily questions (131ms)
- ✓ follow-up one lead after another, without going back to the list (837ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (507ms)
- ✓ Tambah lead: open, × and last button in reach (721ms)
- ✓ Tambah lead: back closes it and stays in the app (11ms)
- ✓ Jadwal lead: open, × and last button in reach (1853ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (306ms)
- ✓ Profil lead: back closes it and stays in the app (12ms)
- ✓ Ubah data lead: open, × and last button in reach (282ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (41ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (210ms)
- ✓ Profil: open, × and last button in reach (60ms)
- ✓ Profil: back closes it and stays in the app (11ms)
- ✓ Kop & logo: open, × and last button in reach (684ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (712ms)
- ✓ Paket baru: open, × and last button in reach (688ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (607ms)
- ✓ Penawaran baru: back closes it and stays in the app (9ms)
- ✓ Invoice baru: open, × and last button in reach (720ms)
- ✓ Invoice baru: back closes it and stays in the app (123ms)
- ✓ typing in the invoice form keeps the field focused (1054ms)
- ✓ Klien baru: open, × and last button in reach (646ms)
- ✓ Klien baru: back closes it and stays in the app (7ms)
- ✓ Catat outreach: open, × and last button in reach (638ms)
- ✓ Catat outreach: back closes it and stays in the app (10ms)
- ✓ Catat penolakan: open, × and last button in reach (676ms)
- ✓ Catat penolakan: back closes it and stays in the app (8ms)
- ✓ Bikin guild: open, × and last button in reach (627ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (888ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (400ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (823ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (65ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (353ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (72ms)
- ✓ the log row says when it went out and what to do next (118ms)
- ✓ mark it Tertarik and make it a lead (180ms)
- ✓ log a second DM, decline it with a reason (938ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (161ms)
- ✓ back to Terkirim, Balas cepat closes with its button (35ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (460ms)
- ✓ what you offer comes from the default; their need is never guessed (779ms)
- ✓ change the daily goal to 25 in a sheet with Batal (733ms)
- ✓ a name typed by hand drops the last person's link (21ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (118ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1501ms)
- ✓ the new lead is in Leads (369ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1821ms)
- ✓ a post shared from Threads opens as a prospect with its words (599ms)
- ✓ before the message: the post's context and the stage that fits (213ms)
- ✓ their date, as a day, checked against booked jobs (97ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1299ms)
- ✓ an empty stage takes an example, filled in with their need (96ms)
- ✓ a new template shows its stage, the words it can use, and a preview (870ms)
- ✓ start a session: the bar shows over the page (48ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (1028ms)
- ✓ send it for real from the journey; the bar counts it (3397ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2097ms)
- ✓ their page: the answer is marked there, Back returns to their card (711ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8421ms)
- ✓ Kasih data makes them ETB and a Hot lead (1173ms)
- ✓ the DM log follows the journey (71ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1263ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1592ms)
- ✓ pasted from the bar; asking not to be contacted locks them (1613ms)
- ✓ find a journey by its ID, with its summary (416ms)
- ✓ ending the session leaves a summary (138ms)
- ✓ performa hunter counts the conversion (85ms)
- ✓ the Hot lead is in Leads (376ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1003ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (421ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (601ms)
- ✓ the most money due is Paling mendesak; the rest by date (19ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (348ms)
- ✓ Batal puts it back on top (101ms)
- ✓ Kirim pengingat on a late bill rests it for two days (162ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (408ms)
- ✓ Report & closing: the month, both funnels, and the full reports (99ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1058ms)
- ✓ the mode is remembered when coming back (315ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (64ms)
- ✓ the bell's popover closes with Escape and a tap outside (76ms)
- ✓ back to Jualan: start hunting from the strip (463ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3216ms)
- ✓ with the workspace picker, the header still fits a 320px phone (45ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (742ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2334ms)
- ✓ and back to Pribadi (1710ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (17ms)
- ✓ the owner signs in (287ms)
- ✓ the member shows as a lead nobody has contacted yet (380ms)
- ✓ the same person claims the offer (14ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (359ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (10ms)
- ✓ AgenticWhale's signed lead is kept (32ms)
- ✓ the owner signs in (341ms)
- ✓ Lead masuk dari situs shows it with its site (1495ms)
- ✓ and it is one lead in Leads, opened from the box (626ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (418ms)
- ✓ and the server refuses them the Google key (35ms)
- ✓ they ask an admin to let them in (73ms)
- ✓ the owner comes in and may search (238ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (898ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2567ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (622ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (536ms)
- ✓ a lead opens with Enter (823ms)
- ✓ Escape closes it and focus returns to what opened it (12ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (46ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (1784ms)
- ✓ two names and no seller: it asks who you are instead of guessing (638ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1070ms)
- ✓ a price question can't go out without a real price (91ms)
- ✓ history: both kept, one opened again, all deleted (1288ms)

## ✓ script library and quick pitch

- ✓ sign up (387ms)
- ✓ Script Library shows 8, then more (411ms)
- ✓ no match says so and Reset saringan brings every script back (88ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (529ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (322ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1259ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (860ms)
- ✓ each member picks their own character (405ms)
- ✓ leader makes a member invite link (123ms)
- ✓ someone else opens the link, signs up, and joins (1027ms)
- ✓ the member logs a chat and closes it (842ms)
- ✓ the member sees only their own row in the team report (26ms)
- ✓ the leader sees the member's deal in the team pipeline (77ms)
- ✓ the leader sets a target and sees progress (362ms)
- ✓ the leader freezes the team report (40ms)
- ✓ the leader saves the team report as a named PDF file (135ms)
- ✓ reopening a frozen team report asks first (311ms)
- ✓ the activity log shows who did what (157ms)
- ✓ the leader hands the member's deal to themself (532ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2820ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2678ms)
- ✓ the leader promotes the member to officer (124ms)
- ✓ removing a member asks first, with Batal (304ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (27ms)
- ✓ a signed-in caller gets past the gate (21ms)
- ✓ sign up: no example leads are written into the account (842ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (416ms)
- ✓ add a client (682ms)
- ✓ log a chat from TikTok with what the customer said (367ms)
- ✓ move it qualified → penawaran → won → lunas (1449ms)
- ✓ a lunas deal with an unknown source asks for it (757ms)
- ✓ add this month's content numbers (408ms)
- ✓ the report joins them: baseline month, source, unknown row (53ms)
- ✓ freeze it and get a WhatsApp link (44ms)
- ✓ the monthly report saves as a PDF named after it (141ms)
- ✓ reopening a frozen report asks first (287ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1124ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (765ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8696ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (674ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2753ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1033ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (790ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (773ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (879ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (993ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3023ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2368ms)
- ✓ answered on its own screen: never asked twice (1810ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1054ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1017ms)
- ✓ the code becomes a token that reads, and is refused a write (64ms)
- ✓ Cabut on Akses AI ends the token at once (371ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (483ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1609ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1207ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1114ms)
