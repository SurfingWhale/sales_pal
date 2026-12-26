# Flow test report — 2026-12-26 10:45

38/38 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 60 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 20 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 60 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 23 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 40 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 15 / 27 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 54 / 54 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 15 / 35 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 25 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 36 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 23 / 46 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 58 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 20 / 37 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 16 / 51 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 17 / 28 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 17 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 32 / 72 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 21 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 25 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 21 / 44 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 18 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 17 / 26 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 26 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 44 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 25 / 77 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 16 / 18 ms | 6/6 clean |
| script library and quick pitch | 13 | 17 / 26 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 23 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 21 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 30 / 76 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 34 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 19 ms | 6/6 clean |

All taps: 1306, p75 17 ms, p95 29 ms, max 77 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (1733ms)
- ✓ Beranda opens Cari bisnis (59ms)
- ✓ a search shows each business with its weak spots (106ms)
- ✓ the opening message names them and their weak spot (26ms)
- ✓ save as leads, once (291ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (335ms)
- ✓ the Excel template downloads with its columns (229ms)
- ✓ the filled template imports itself (660ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (263ms)
- ✓ the quote follows the name and the package (60ms)
- ✓ the showcase tabs switch (48ms)
- ✓ Mulai gratis leads to the login (64ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (233ms)
- ✓ create an account with email (346ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (14ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (481ms)
- ✓ Beranda shows "Perlu ditindak" (325ms)
- ✓ Hunting shows "Kalender aktivitas" (351ms)
- ✓ Jualan → Leads shows "Belum ada lead" (369ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (354ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (354ms)
- ✓ Jualan → Paket shows "Paket & Harga" (366ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (371ms)
- ✓ Tim → Guild shows "Belum ikut guild" (353ms)
- ✓ Tim → Report Klien shows "Report Klien" (358ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (358ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (361ms)
- ✓ Tim → Rejection Log shows "Rejection" (349ms)
- ✓ Belajar → Script Library shows "Script Library" (387ms)
- ✓ Belajar → Simulator shows "Simulator" (362ms)
- ✓ Belajar → AI Playbook shows "Playbook" (363ms)
- ✓ each tab says in one line what it's for, once (1136ms)
- ✓ no sideways scroll on any of them, also at 320px (10516ms)
- ✓ dark mode toggles (397ms)
- ✓ pick a profile picture; the header shows it (786ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (492ms)
- ✓ Simpan with no name says what is missing, Batal closes (798ms)
- ✓ add a lead worth 5jt (819ms)
- ✓ search finds it by status (18ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (53ms)
- ✓ open it and schedule a follow-up tomorrow (1674ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (617ms)
- ✓ fill the profile by hand and get the script for that customer (1481ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1651ms)
- ✓ the follow-up shows in Perlu Ditindak (329ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (919ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1359ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2037ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1494ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (277ms)
- ✓ Kirim ke … still makes a new target from that name (118ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (999ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3930ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1607ms)
- ✓ the default comes first, and it's what Pesan puts in (4538ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1564ms)
- ✓ contacted outside the app: marked by hand, with Batal (481ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1284ms)
- ✓ a script can be tagged for a type of business (1466ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1815ms)
- ✓ Chat opens WhatsApp and counts as today's contact (2977ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (690ms)
- ✓ the chat is in Outreach (586ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2850ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (474ms)
- ✓ share a chat export the way Android's share sheet does (328ms)
- ✓ make it a new lead and keep the summary (462ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1287ms)
- ✓ the lead has no location yet (39ms)
- ✓ search the address and pick the result (1463ms)
- ✓ move the pin on the map (347ms)
- ✓ paste a Google Maps link: the point is read on the phone (398ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (480ms)
- ✓ a Maps share fills name, number, address and the point (1954ms)
- ✓ a website fills only what's empty; the typed name stays (1048ms)
- ✓ the same WhatsApp number offers the lead that's already there (690ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (908ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1866ms)
- ✓ Manual: what's typed stays across the ways and a close (2351ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2393ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2338ms)
- ✓ results and picks survive a trip to another way; no second paid search (105ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1953ms)
- ✓ at 320 px the four ways fit without sideways scroll (344ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (603ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1342ms)
- ✓ no number: the card says so and asks for it (478ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (257ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1621ms)
- ✓ search finds the customer by the offer's number (362ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (655ms)
- ✓ walk the day (14765ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (905ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2361ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1768ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1371ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (449ms)
- ✓ add a lead (803ms)
- ✓ fill in Info bisnis (936ms)
- ✓ add a package (368ms)
- ✓ create a quote for the lead from the package (731ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (792ms)
- ✓ signing is marked by hand, then the quote is accepted (105ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3135ms)
- ✓ a sent quote keeps the letterhead it went out with (2367ms)
- ✓ accepting closed the lead (360ms)
- ✓ raise the DP invoice: one term, as a draft (1459ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1043ms)
- ✓ money in issues the draft and settles the DP term (356ms)
- ✓ the quote shows what's received and what's left (352ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (838ms)
- ✓ money this month opens to the payments behind it (28ms)
- ✓ the PDF carries the letterhead and the terms (42ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (24ms)
- ✓ a closing without a quote: + Invoice with the job's details (449ms)
- ✓ its PDF has every part in place, named after the invoice (118ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (521ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (761ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (111ms)
- ✓ Report Klien shows this month's sales from invoices (411ms)
- ✓ a changed form asks before throwing it away (916ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1342ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (612ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (522ms)
- ✓ add a lead (789ms)
- ✓ a package with its cost shows its margin (744ms)
- ✓ a component goes into the catalog (398ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2326ms)
- ✓ the copied quote carries its items and no cost or vendor (26ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (352ms)
- ✓ the manual item is now a component, with its vendor (365ms)
- ✓ gear you own: its cost per job comes from depreciation (470ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2101ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1887ms)
- ✓ the copied quote carries the Maps link and none of the production costs (32ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (439ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2207ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (389ms)
- ✓ a package with its cost, and this space feeds the sites (809ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1380ms)
- ✓ its own price on the site: the card says by how much (424ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (83ms)
- ✓ sync: the site's price becomes the SalesPal price (357ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (466ms)
- ✓ seed a production-size account (453ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (664ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (6971ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (2938ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2086ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2600ms)
- ✓ Beranda opens with its data (357ms)
- ✓ Hunting opens with its data (405ms)
- ✓ Jualan → Leads opens with its data (411ms)
- ✓ Jualan → Penawaran opens with its data (397ms)
- ✓ Jualan → Invoice opens with its data (394ms)
- ✓ Tim → Report Klien opens with its data (484ms)
- ✓ search 200 leads (429ms)
- ✓ find a prospect by ID among 60 (414ms)
- ✓ the month's occupancy opens from one toggle (505ms)
- ✓ search finds a lead by part of its phone number (414ms)
- ✓ quick views and sort answer the daily questions (132ms)
- ✓ follow-up one lead after another, without going back to the list (803ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (466ms)
- ✓ Tambah lead: open, × and last button in reach (688ms)
- ✓ Tambah lead: back closes it and stays in the app (11ms)
- ✓ Jadwal lead: open, × and last button in reach (1650ms)
- ✓ Jadwal lead: back closes it and stays in the app (10ms)
- ✓ Profil lead: open, × and last button in reach (287ms)
- ✓ Profil lead: back closes it and stays in the app (11ms)
- ✓ Ubah data lead: open, × and last button in reach (276ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (42ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (12ms)
- ✓ close the lead (213ms)
- ✓ Profil: open, × and last button in reach (49ms)
- ✓ Profil: back closes it and stays in the app (9ms)
- ✓ Kop & logo: open, × and last button in reach (676ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ a brand logo fills the letterhead (673ms)
- ✓ Paket baru: open, × and last button in reach (671ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (693ms)
- ✓ Penawaran baru: back closes it and stays in the app (11ms)
- ✓ Invoice baru: open, × and last button in reach (677ms)
- ✓ Invoice baru: back closes it and stays in the app (11ms)
- ✓ typing in the invoice form keeps the field focused (998ms)
- ✓ Klien baru: open, × and last button in reach (656ms)
- ✓ Klien baru: back closes it and stays in the app (13ms)
- ✓ Catat outreach: open, × and last button in reach (673ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (670ms)
- ✓ Catat penolakan: back closes it and stays in the app (10ms)
- ✓ Bikin guild: open, × and last button in reach (657ms)
- ✓ Bikin guild: back closes it and stays in the app (11ms)
- ✓ Script baru: open, × and last button in reach (943ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (400ms)
- ✓ Quick Pitch: back closes it and stays in the app (9ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (859ms)
- ✓ Radar shows as coming soon (5ms)
- ✓ paste a Threads link fills target and platform (52ms)
- ✓ nothing floats over the Kirim WA button (3ms)
- ✓ copy a template: nothing is logged until you say it went out (373ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (58ms)
- ✓ the log row says when it went out and what to do next (146ms)
- ✓ mark it Tertarik and make it a lead (157ms)
- ✓ log a second DM, decline it with a reason (870ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (157ms)
- ✓ back to Terkirim, Balas cepat closes with its button (41ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (452ms)
- ✓ what you offer comes from the default; their need is never guessed (742ms)
- ✓ change the daily goal to 25 in a sheet with Batal (733ms)
- ✓ a name typed by hand drops the last person's link (22ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (127ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1256ms)
- ✓ the new lead is in Leads (357ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (848ms)
- ✓ a post shared from Threads opens as a prospect with its words (635ms)
- ✓ before the message: the post's context and the stage that fits (236ms)
- ✓ their date, as a day, checked against booked jobs (104ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1128ms)
- ✓ an empty stage takes an example, filled in with their need (94ms)
- ✓ a new template shows its stage, the words it can use, and a preview (954ms)
- ✓ start a session: the bar shows over the page (46ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (667ms)
- ✓ send it for real from the journey; the bar counts it (3156ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2253ms)
- ✓ their page: the answer is marked there, Back returns to their card (1161ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8041ms)
- ✓ Kasih data makes them ETB and a Hot lead (1398ms)
- ✓ the DM log follows the journey (57ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1208ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1786ms)
- ✓ pasted from the bar; asking not to be contacted locks them (1241ms)
- ✓ find a journey by its ID, with its summary (371ms)
- ✓ ending the session leaves a summary (150ms)
- ✓ performa hunter counts the conversion (70ms)
- ✓ the Hot lead is in Leads (375ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (932ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (411ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (648ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (347ms)
- ✓ Batal puts it back on top (96ms)
- ✓ Kirim pengingat on a late bill rests it for two days (169ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (454ms)
- ✓ Report & closing: the month, both funnels, and the full reports (89ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1060ms)
- ✓ the mode is remembered when coming back (315ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (66ms)
- ✓ the bell's popover closes with Escape and a tap outside (76ms)
- ✓ back to Jualan: start hunting from the strip (443ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3126ms)
- ✓ with the workspace picker, the header still fits a 320px phone (48ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (622ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2220ms)
- ✓ and back to Pribadi (1684ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (17ms)
- ✓ the owner signs in (324ms)
- ✓ the member shows as a lead nobody has contacted yet (385ms)
- ✓ the same person claims the offer (16ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (363ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (503ms)
- ✓ and the server refuses them the Google key (39ms)
- ✓ they ask an admin to let them in (70ms)
- ✓ the owner comes in and may search (295ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (882ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (3012ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (489ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (443ms)
- ✓ a lead opens with Enter (785ms)
- ✓ Escape closes it and focus returns to what opened it (22ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (49ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (865ms)
- ✓ two names and no seller: it asks who you are instead of guessing (655ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (974ms)
- ✓ a price question can't go out without a real price (94ms)
- ✓ history: both kept, one opened again, all deleted (1240ms)

## ✓ script library and quick pitch

- ✓ sign up (439ms)
- ✓ Script Library shows 8, then more (390ms)
- ✓ no match says so and Reset saringan brings every script back (64ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (518ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (0ms)
- ✓ Quick Pitch opens from the floating button (335ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1328ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (932ms)
- ✓ each member picks their own character (376ms)
- ✓ leader makes a member invite link (125ms)
- ✓ someone else opens the link, signs up, and joins (989ms)
- ✓ the member logs a chat and closes it (730ms)
- ✓ the member sees only their own row in the team report (35ms)
- ✓ the leader sees the member's deal in the team pipeline (66ms)
- ✓ the leader sets a target and sees progress (369ms)
- ✓ the leader freezes the team report (35ms)
- ✓ the leader saves the team report as a named PDF file (135ms)
- ✓ reopening a frozen team report asks first (302ms)
- ✓ the activity log shows who did what (142ms)
- ✓ the leader hands the member's deal to themself (492ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2720ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2570ms)
- ✓ the leader promotes the member to officer (111ms)
- ✓ removing a member asks first, with Batal (271ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (27ms)
- ✓ a signed-in caller gets past the gate (25ms)
- ✓ sign up: no example leads are written into the account (843ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (441ms)
- ✓ add a client (663ms)
- ✓ log a chat from TikTok with what the customer said (373ms)
- ✓ move it qualified → penawaran → won → lunas (1320ms)
- ✓ a lunas deal with an unknown source asks for it (690ms)
- ✓ add this month's content numbers (376ms)
- ✓ the report joins them: baseline month, source, unknown row (54ms)
- ✓ freeze it and get a WhatsApp link (61ms)
- ✓ the monthly report saves as a PDF named after it (149ms)
- ✓ reopening a frozen report asks first (332ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1023ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (784ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8475ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (720ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2556ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (990ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (694ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (743ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (876ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (1015ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (2950ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2391ms)
- ✓ answered on its own screen: never asked twice (1765ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1000ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1009ms)
- ✓ the code becomes a token that reads, and is refused a write (52ms)
- ✓ Cabut on Akses AI ends the token at once (289ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (508ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (8821ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1202ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1024ms)
