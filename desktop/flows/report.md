# Flow test report — 2026-12-31 00:10

38/39 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 54 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 28 / 28 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 20 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 91 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 16 / 26 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 36 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 16 / 41 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 71 / 71 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 18 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 27 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 22 / 57 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 19 / 76 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 19 / 38 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 61 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 17 / 31 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 28 / 79 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 26 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 27 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 26 / 49 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 20 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 31 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 22 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 0 | 0 / 0 ms | — |
| access: invite-only, and who may spend the Google key | 21 | 15 / 79 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 23 / 83 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 15 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 20 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 50 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 47 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 25 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 34 / 72 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 35 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 41 ms | 6/6 clean |

All taps: 1306, p75 17 ms, p95 31 ms, max 91 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2243ms)
- ✓ Beranda opens Cari bisnis (31ms)
- ✓ a search shows each business with its weak spots (97ms)
- ✓ the opening message names them and their weak spot (36ms)
- ✓ save as leads, once (281ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (347ms)
- ✓ the Excel template downloads with its columns (235ms)
- ✓ the filled template imports itself (691ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (252ms)
- ✓ the quote follows the name and the package (56ms)
- ✓ the showcase tabs switch (49ms)
- ✓ Mulai gratis leads to the login (51ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (247ms)
- ✓ create an account with email (338ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (9ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (406ms)
- ✓ Beranda shows "Perlu ditindak" (320ms)
- ✓ Hunting shows "Kalender aktivitas" (345ms)
- ✓ Jualan → Leads shows "Belum ada lead" (382ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (360ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (358ms)
- ✓ Jualan → Paket shows "Paket & Harga" (360ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (374ms)
- ✓ Tim → Guild shows "Belum ikut guild" (349ms)
- ✓ Tim → Report Klien shows "Report Klien" (355ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (354ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (362ms)
- ✓ Tim → Rejection Log shows "Rejection" (352ms)
- ✓ Belajar → Script Library shows "Script Library" (383ms)
- ✓ Belajar → Simulator shows "Simulator" (359ms)
- ✓ Belajar → AI Playbook shows "Playbook" (357ms)
- ✓ each tab says in one line what it's for, once (1114ms)
- ✓ no sideways scroll on any of them, also at 320px (10475ms)
- ✓ dark mode toggles (399ms)
- ✓ pick a profile picture; the header shows it (808ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (385ms)
- ✓ Simpan with no name says what is missing, Batal closes (808ms)
- ✓ add a lead worth 5jt (832ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (55ms)
- ✓ open it and schedule a follow-up tomorrow (1738ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (621ms)
- ✓ fill the profile by hand and get the script for that customer (1337ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1607ms)
- ✓ the follow-up shows in Perlu Ditindak (338ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1001ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1402ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2007ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1556ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (267ms)
- ✓ Kirim ke … still makes a new target from that name (119ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1061ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3985ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1682ms)
- ✓ the default comes first, and it's what Pesan puts in (4778ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1554ms)
- ✓ contacted outside the app: marked by hand, with Batal (626ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1316ms)
- ✓ a script can be tagged for a type of business (1382ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1087ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3157ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (607ms)
- ✓ the chat is in Outreach (619ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2848ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (367ms)
- ✓ share a chat export the way Android's share sheet does (224ms)
- ✓ make it a new lead and keep the summary (502ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1257ms)
- ✓ the lead has no location yet (28ms)
- ✓ search the address and pick the result (1504ms)
- ✓ move the pin on the map (375ms)
- ✓ paste a Google Maps link: the point is read on the phone (357ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (382ms)
- ✓ a Maps share fills name, number, address and the point (1963ms)
- ✓ a website fills only what's empty; the typed name stays (1032ms)
- ✓ the same WhatsApp number offers the lead that's already there (708ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (825ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1895ms)
- ✓ Manual: what's typed stays across the ways and a close (2225ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2439ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2551ms)
- ✓ results and picks survive a trip to another way; no second paid search (129ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2145ms)
- ✓ at 320 px the four ways fit without sideways scroll (345ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (538ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1410ms)
- ✓ no number: the card says so and asks for it (469ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (246ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1723ms)
- ✓ search finds the customer by the offer's number (366ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (739ms)
- ✓ walk the day (15110ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (827ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2418ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1856ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1378ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (364ms)
- ✓ add a lead (827ms)
- ✓ fill in Info bisnis (944ms)
- ✓ add a package (378ms)
- ✓ create a quote for the lead from the package (755ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (747ms)
- ✓ signing is marked by hand, then the quote is accepted (117ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3293ms)
- ✓ a sent quote keeps the letterhead it went out with (2407ms)
- ✓ accepting closed the lead (361ms)
- ✓ raise the DP invoice: one term, as a draft (1459ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1149ms)
- ✓ money in issues the draft and settles the DP term (367ms)
- ✓ the quote shows what's received and what's left (357ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (947ms)
- ✓ money this month opens to the payments behind it (19ms)
- ✓ the PDF carries the letterhead and the terms (46ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (22ms)
- ✓ a closing without a quote: + Invoice with the job's details (519ms)
- ✓ its PDF has every part in place, named after the invoice (176ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (601ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (830ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (91ms)
- ✓ Report Klien shows this month's sales from invoices (400ms)
- ✓ a changed form asks before throwing it away (1004ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1466ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (648ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (409ms)
- ✓ add a lead (865ms)
- ✓ a package with its cost shows its margin (720ms)
- ✓ a component goes into the catalog (383ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2589ms)
- ✓ the copied quote carries its items and no cost or vendor (38ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (358ms)
- ✓ the manual item is now a component, with its vendor (354ms)
- ✓ gear you own: its cost per job comes from depreciation (470ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2075ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2042ms)
- ✓ the copied quote carries the Maps link and none of the production costs (35ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (465ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2285ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (302ms)
- ✓ a package with its cost, and this space feeds the sites (841ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1380ms)
- ✓ its own price on the site: the card says by how much (425ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (80ms)
- ✓ sync: the site's price becomes the SalesPal price (384ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (406ms)
- ✓ seed a production-size account (440ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (708ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7197ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3200ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2240ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2901ms)
- ✓ Beranda opens with its data (329ms)
- ✓ Hunting opens with its data (413ms)
- ✓ Jualan → Leads opens with its data (395ms)
- ✓ Jualan → Penawaran opens with its data (387ms)
- ✓ Jualan → Invoice opens with its data (407ms)
- ✓ Tim → Report Klien opens with its data (491ms)
- ✓ search 200 leads (425ms)
- ✓ find a prospect by ID among 60 (424ms)
- ✓ the month's occupancy opens from one toggle (541ms)
- ✓ search finds a lead by part of its phone number (423ms)
- ✓ quick views and sort answer the daily questions (107ms)
- ✓ follow-up one lead after another, without going back to the list (793ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (378ms)
- ✓ Tambah lead: open, × and last button in reach (704ms)
- ✓ Tambah lead: back closes it and stays in the app (10ms)
- ✓ Jadwal lead: open, × and last button in reach (1705ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (251ms)
- ✓ Profil lead: back closes it and stays in the app (10ms)
- ✓ Ubah data lead: open, × and last button in reach (350ms)
- ✓ Ubah data lead: back closes it and stays in the app (9ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (35ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (9ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (37ms)
- ✓ Profil: back closes it and stays in the app (9ms)
- ✓ Kop & logo: open, × and last button in reach (679ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (716ms)
- ✓ Paket baru: open, × and last button in reach (645ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (602ms)
- ✓ Penawaran baru: back closes it and stays in the app (10ms)
- ✓ Invoice baru: open, × and last button in reach (625ms)
- ✓ Invoice baru: back closes it and stays in the app (10ms)
- ✓ typing in the invoice form keeps the field focused (1018ms)
- ✓ Klien baru: open, × and last button in reach (647ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (653ms)
- ✓ Catat outreach: back closes it and stays in the app (21ms)
- ✓ Catat penolakan: open, × and last button in reach (675ms)
- ✓ Catat penolakan: back closes it and stays in the app (7ms)
- ✓ Bikin guild: open, × and last button in reach (648ms)
- ✓ Bikin guild: back closes it and stays in the app (11ms)
- ✓ Script baru: open, × and last button in reach (727ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (480ms)
- ✓ Quick Pitch: back closes it and stays in the app (7ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (776ms)
- ✓ Radar shows as coming soon (3ms)
- ✓ paste a Threads link fills target and platform (56ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (352ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (71ms)
- ✓ the log row says when it went out and what to do next (131ms)
- ✓ mark it Tertarik and make it a lead (160ms)
- ✓ log a second DM, decline it with a reason (919ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (142ms)
- ✓ back to Terkirim, Balas cepat closes with its button (39ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (481ms)
- ✓ what you offer comes from the default; their need is never guessed (799ms)
- ✓ change the daily goal to 25 in a sheet with Batal (786ms)
- ✓ a name typed by hand drops the last person's link (20ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (123ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1392ms)
- ✓ the new lead is in Leads (377ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (816ms)
- ✓ a post shared from Threads opens as a prospect with its words (576ms)
- ✓ before the message: the post's context and the stage that fits (252ms)
- ✓ their date, as a day, checked against booked jobs (97ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1221ms)
- ✓ an empty stage takes an example, filled in with their need (82ms)
- ✓ a new template shows its stage, the words it can use, and a preview (954ms)
- ✓ start a session: the bar shows over the page (44ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (931ms)
- ✓ send it for real from the journey; the bar counts it (2989ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2525ms)
- ✓ their page: the answer is marked there, Back returns to their card (745ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8431ms)
- ✓ Kasih data makes them ETB and a Hot lead (920ms)
- ✓ the DM log follows the journey (42ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1371ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2008ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2580ms)
- ✓ find a journey by its ID, with its summary (418ms)
- ✓ ending the session leaves a summary (72ms)
- ✓ performa hunter counts the conversion (80ms)
- ✓ the Hot lead is in Leads (385ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (958ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (418ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (589ms)
- ✓ the most money due is Paling mendesak; the rest by date (18ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (369ms)
- ✓ Batal puts it back on top (93ms)
- ✓ Kirim pengingat on a late bill rests it for two days (165ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (446ms)
- ✓ Report & closing: the month, both funnels, and the full reports (116ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1055ms)
- ✓ the mode is remembered when coming back (323ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (70ms)
- ✓ the bell's popover closes with Escape and a tap outside (70ms)
- ✓ back to Jualan: start hunting from the strip (451ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3261ms)
- ✓ with the workspace picker, the header still fits a 320px phone (45ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (735ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2254ms)
- ✓ and back to Pribadi (1739ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (14ms)
- ✓ the owner signs in (269ms)
- ✓ the member shows as a lead nobody has contacted yet (380ms)
- ✓ the same person claims the offer (15ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (355ms)

## ✗ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- **✗ a lead signed by someone else is refused** — expected 401, got 503 · at `about:blank` · screenshot `out/website-leads-via-AgenticWhale-signed-lead-lands-in-Leads-unsigned-is-refused-1.png`

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (424ms)
- ✓ and the server refuses them the Google key (36ms)
- ✓ they ask an admin to let them in (62ms)
- ✓ the owner comes in and may search (263ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (859ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2680ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (491ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (501ms)
- ✓ a lead opens with Enter (812ms)
- ✓ Escape closes it and focus returns to what opened it (13ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (52ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (943ms)
- ✓ two names and no seller: it asks who you are instead of guessing (629ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1039ms)
- ✓ a price question can't go out without a real price (106ms)
- ✓ history: both kept, one opened again, all deleted (1269ms)

## ✓ script library and quick pitch

- ✓ sign up (369ms)
- ✓ Script Library shows 8, then more (406ms)
- ✓ no match says so and Reset saringan brings every script back (77ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (657ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (324ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1308ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (859ms)
- ✓ each member picks their own character (407ms)
- ✓ leader makes a member invite link (125ms)
- ✓ someone else opens the link, signs up, and joins (961ms)
- ✓ the member logs a chat and closes it (836ms)
- ✓ the member sees only their own row in the team report (21ms)
- ✓ the leader sees the member's deal in the team pipeline (76ms)
- ✓ the leader sets a target and sees progress (388ms)
- ✓ the leader freezes the team report (46ms)
- ✓ the leader saves the team report as a named PDF file (134ms)
- ✓ reopening a frozen team report asks first (304ms)
- ✓ the activity log shows who did what (145ms)
- ✓ the leader hands the member's deal to themself (520ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2759ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2594ms)
- ✓ the leader promotes the member to officer (138ms)
- ✓ removing a member asks first, with Batal (286ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (27ms)
- ✓ a signed-in caller gets past the gate (25ms)
- ✓ sign up: no example leads are written into the account (836ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (378ms)
- ✓ add a client (705ms)
- ✓ log a chat from TikTok with what the customer said (370ms)
- ✓ move it qualified → penawaran → won → lunas (1319ms)
- ✓ a lunas deal with an unknown source asks for it (876ms)
- ✓ add this month's content numbers (417ms)
- ✓ the report joins them: baseline month, source, unknown row (49ms)
- ✓ freeze it and get a WhatsApp link (44ms)
- ✓ the monthly report saves as a PDF named after it (161ms)
- ✓ reopening a frozen report asks first (293ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1082ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (778ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8671ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (652ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2735ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1026ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (818ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (827ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (842ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (883ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3039ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2401ms)
- ✓ answered on its own screen: never asked twice (1780ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1034ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1011ms)
- ✓ the code becomes a token that reads, and is refused a write (46ms)
- ✓ Cabut on Akses AI ends the token at once (301ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (465ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1531ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1191ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1106ms)
