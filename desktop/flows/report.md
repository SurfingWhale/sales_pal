# Flow test report — 2026-12-26 10:47

38/38 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 18 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 16 / 16 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 72 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 216 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 29 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 26 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 15 / 59 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 37 / 37 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 15 / 24 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 16 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 41 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 44 / 82 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 68 ms | 2/2 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 22 / 45 ms | 7/7 clean |
| sell: package → quote → accepted → invoice → DP | 130 | 15 / 57 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 17 / 69 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 43 / 84 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 78 | 15 / 55 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 15 / 31 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 114 | 34 / 44 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 15 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 40 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 35 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 15 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 16 / 98 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 20 / 89 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 11 | 15 / 23 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 19 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 48 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 14 / 14 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 61 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 26 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 42 / 84 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 45 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 4 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 55 ms | 6/6 clean |

All taps: 1307, p75 16 ms, p95 43 ms, max 216 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2828ms)
- ✓ Beranda opens Cari bisnis (45ms)
- ✓ a search shows each business with its weak spots (103ms)
- ✓ the opening message names them and their weak spot (38ms)
- ✓ save as leads, once (336ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (333ms)
- ✓ the Excel template downloads with its columns (287ms)
- ✓ the filled template imports itself (812ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (225ms)
- ✓ the quote follows the name and the package (57ms)
- ✓ the showcase tabs switch (45ms)
- ✓ Mulai gratis leads to the login (62ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (200ms)
- ✓ create an account with email (348ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (7ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (449ms)
- ✓ Beranda shows "Perlu ditindak" (323ms)
- ✓ Hunting shows "Kalender aktivitas" (350ms)
- ✓ Jualan → Leads shows "Belum ada lead" (390ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (359ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (362ms)
- ✓ Jualan → Paket shows "Paket & Harga" (351ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (390ms)
- ✓ Tim → Guild shows "Belum ikut guild" (362ms)
- ✓ Tim → Report Klien shows "Report Klien" (362ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (359ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (363ms)
- ✓ Tim → Rejection Log shows "Rejection" (357ms)
- ✓ Belajar → Script Library shows "Script Library" (397ms)
- ✓ Belajar → Simulator shows "Simulator" (359ms)
- ✓ Belajar → AI Playbook shows "Playbook" (353ms)
- ✓ each tab says in one line what it's for, once (1152ms)
- ✓ no sideways scroll on any of them, also at 320px (10557ms)
- ✓ dark mode toggles (318ms)
- ✓ pick a profile picture; the header shows it (759ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (455ms)
- ✓ Simpan with no name says what is missing, Batal closes (864ms)
- ✓ add a lead worth 5jt (858ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (48ms)
- ✓ open it and schedule a follow-up tomorrow (1762ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (638ms)
- ✓ fill the profile by hand and get the script for that customer (1625ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1680ms)
- ✓ the follow-up shows in Perlu Ditindak (335ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1020ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1506ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2242ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1648ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (281ms)
- ✓ Kirim ke … still makes a new target from that name (118ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1141ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (4217ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1877ms)
- ✓ the default comes first, and it's what Pesan puts in (5143ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1582ms)
- ✓ contacted outside the app: marked by hand, with Batal (539ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1338ms)
- ✓ a script can be tagged for a type of business (1460ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1073ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3377ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (709ms)
- ✓ the chat is in Outreach (628ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2223ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (427ms)
- ✓ share a chat export the way Android's share sheet does (346ms)
- ✓ make it a new lead and keep the summary (685ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1463ms)
- ✓ the lead has no location yet (62ms)
- ✓ search the address and pick the result (1847ms)
- ✓ move the pin on the map (401ms)
- ✓ paste a Google Maps link: the point is read on the phone (411ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (444ms)
- ✓ a Maps share fills name, number, address and the point (2127ms)
- ✓ a website fills only what's empty; the typed name stays (1116ms)
- ✓ the same WhatsApp number offers the lead that's already there (743ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (942ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (2211ms)
- ✓ Manual: what's typed stays across the ways and a close (2541ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2709ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2868ms)
- ✓ results and picks survive a trip to another way; no second paid search (140ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2451ms)
- ✓ at 320 px the four ways fit without sideways scroll (351ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (607ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1490ms)
- ✓ no number: the card says so and asks for it (482ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (263ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1858ms)
- ✓ search finds the customer by the offer's number (374ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (769ms)
- ✓ walk the day (15194ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (893ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2535ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (2168ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1485ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (416ms)
- ✓ add a lead (876ms)
- ✓ fill in Info bisnis (878ms)
- ✓ add a package (358ms)
- ✓ create a quote for the lead from the package (775ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (861ms)
- ✓ signing is marked by hand, then the quote is accepted (108ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3585ms)
- ✓ a sent quote keeps the letterhead it went out with (2274ms)
- ✓ accepting closed the lead (357ms)
- ✓ raise the DP invoice: one term, as a draft (1466ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1067ms)
- ✓ money in issues the draft and settles the DP term (371ms)
- ✓ the quote shows what's received and what's left (353ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (927ms)
- ✓ money this month opens to the payments behind it (28ms)
- ✓ the PDF carries the letterhead and the terms (36ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (31ms)
- ✓ a closing without a quote: + Invoice with the job's details (532ms)
- ✓ its PDF has every part in place, named after the invoice (183ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (639ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (827ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (148ms)
- ✓ Report Klien shows this month's sales from invoices (436ms)
- ✓ a changed form asks before throwing it away (990ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1493ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (716ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (432ms)
- ✓ add a lead (876ms)
- ✓ a package with its cost shows its margin (717ms)
- ✓ a component goes into the catalog (394ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2648ms)
- ✓ the copied quote carries its items and no cost or vendor (42ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (374ms)
- ✓ the manual item is now a component, with its vendor (371ms)
- ✓ gear you own: its cost per job comes from depreciation (490ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2370ms)
- ✓ where the job is: a point on the map, printed as a Maps link (2126ms)
- ✓ the copied quote carries the Maps link and none of the production costs (43ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (413ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2429ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (339ms)
- ✓ a package with its cost, and this space feeds the sites (842ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1571ms)
- ✓ its own price on the site: the card says by how much (480ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (76ms)
- ✓ sync: the site's price becomes the SalesPal price (435ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (464ms)
- ✓ seed a production-size account (536ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (690ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (8076ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3512ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2529ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (3287ms)
- ✓ Beranda opens with its data (333ms)
- ✓ Hunting opens with its data (433ms)
- ✓ Jualan → Leads opens with its data (449ms)
- ✓ Jualan → Penawaran opens with its data (393ms)
- ✓ Jualan → Invoice opens with its data (423ms)
- ✓ Tim → Report Klien opens with its data (529ms)
- ✓ search 200 leads (446ms)
- ✓ find a prospect by ID among 60 (467ms)
- ✓ the month's occupancy opens from one toggle (611ms)
- ✓ search finds a lead by part of its phone number (436ms)
- ✓ quick views and sort answer the daily questions (149ms)
- ✓ follow-up one lead after another, without going back to the list (847ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (437ms)
- ✓ Tambah lead: open, × and last button in reach (760ms)
- ✓ Tambah lead: back closes it and stays in the app (13ms)
- ✓ Jadwal lead: open, × and last button in reach (1794ms)
- ✓ Jadwal lead: back closes it and stays in the app (12ms)
- ✓ Profil lead: open, × and last button in reach (291ms)
- ✓ Profil lead: back closes it and stays in the app (10ms)
- ✓ Ubah data lead: open, × and last button in reach (314ms)
- ✓ Ubah data lead: back closes it and stays in the app (9ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (39ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (212ms)
- ✓ Profil: open, × and last button in reach (57ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (632ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ a brand logo fills the letterhead (778ms)
- ✓ Paket baru: open, × and last button in reach (710ms)
- ✓ Paket baru: back closes it and stays in the app (9ms)
- ✓ Penawaran baru: open, × and last button in reach (637ms)
- ✓ Penawaran baru: back closes it and stays in the app (11ms)
- ✓ Invoice baru: open, × and last button in reach (669ms)
- ✓ Invoice baru: back closes it and stays in the app (11ms)
- ✓ typing in the invoice form keeps the field focused (1025ms)
- ✓ Klien baru: open, × and last button in reach (727ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (703ms)
- ✓ Catat outreach: back closes it and stays in the app (9ms)
- ✓ Catat penolakan: open, × and last button in reach (700ms)
- ✓ Catat penolakan: back closes it and stays in the app (10ms)
- ✓ Bikin guild: open, × and last button in reach (709ms)
- ✓ Bikin guild: back closes it and stays in the app (9ms)
- ✓ Script baru: open, × and last button in reach (922ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (416ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (829ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (63ms)
- ✓ nothing floats over the Kirim WA button (5ms)
- ✓ copy a template: nothing is logged until you say it went out (376ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (80ms)
- ✓ the log row says when it went out and what to do next (176ms)
- ✓ mark it Tertarik and make it a lead (212ms)
- ✓ log a second DM, decline it with a reason (1037ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (182ms)
- ✓ back to Terkirim, Balas cepat closes with its button (50ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (498ms)
- ✓ what you offer comes from the default; their need is never guessed (838ms)
- ✓ change the daily goal to 25 in a sheet with Batal (850ms)
- ✓ a name typed by hand drops the last person's link (21ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (157ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1506ms)
- ✓ the new lead is in Leads (371ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (899ms)
- ✓ a post shared from Threads opens as a prospect with its words (1275ms)
- ✓ before the message: the post's context and the stage that fits (303ms)
- ✓ their date, as a day, checked against booked jobs (119ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1436ms)
- ✓ an empty stage takes an example, filled in with their need (103ms)
- ✓ a new template shows its stage, the words it can use, and a preview (930ms)
- ✓ start a session: the bar shows over the page (51ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (1098ms)
- ✓ send it for real from the journey; the bar counts it (3395ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2654ms)
- ✓ their page: the answer is marked there, Back returns to their card (1416ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8336ms)
- ✓ Kasih data makes them ETB and a Hot lead (753ms)
- ✓ the DM log follows the journey (80ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1520ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1249ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2443ms)
- ✓ find a journey by its ID, with its summary (169ms)
- ✓ ending the session leaves a summary (186ms)
- ✓ performa hunter counts the conversion (77ms)
- ✓ the Hot lead is in Leads (384ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1005ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (447ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (638ms)
- ✓ the most money due is Paling mendesak; the rest by date (22ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (406ms)
- ✓ Batal puts it back on top (103ms)
- ✓ Kirim pengingat on a late bill rests it for two days (178ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (444ms)
- ✓ Report & closing: the month, both funnels, and the full reports (108ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1128ms)
- ✓ the mode is remembered when coming back (320ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (110ms)
- ✓ the bell's popover closes with Escape and a tap outside (79ms)
- ✓ back to Jualan: start hunting from the strip (500ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3464ms)
- ✓ with the workspace picker, the header still fits a 320px phone (57ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (678ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2362ms)
- ✓ and back to Pribadi (1788ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (16ms)
- ✓ the owner signs in (326ms)
- ✓ the member shows as a lead nobody has contacted yet (371ms)
- ✓ the same person claims the offer (15ms)
- ✓ it becomes one lead that wrote in, not two (5ms)
- ✓ Dari mana uangnya lists the campaign (361ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (463ms)
- ✓ and the server refuses them the Google key (39ms)
- ✓ they ask an admin to let them in (59ms)
- ✓ the owner comes in and may search (271ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (988ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (3148ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (525ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (441ms)
- ✓ a lead opens with Enter (883ms)
- ✓ Escape closes it and focus returns to what opened it (13ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (74ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (902ms)
- ✓ two names and no seller: it asks who you are instead of guessing (692ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1154ms)
- ✓ a price question can't go out without a real price (114ms)
- ✓ history: both kept, one opened again, all deleted (1349ms)

## ✓ script library and quick pitch

- ✓ sign up (445ms)
- ✓ Script Library shows 8, then more (407ms)
- ✓ no match says so and Reset saringan brings every script back (89ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (528ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (0ms)
- ✓ Quick Pitch opens from the floating button (329ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1395ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (1016ms)
- ✓ each member picks their own character (458ms)
- ✓ leader makes a member invite link (122ms)
- ✓ someone else opens the link, signs up, and joins (1161ms)
- ✓ the member logs a chat and closes it (834ms)
- ✓ the member sees only their own row in the team report (37ms)
- ✓ the leader sees the member's deal in the team pipeline (72ms)
- ✓ the leader sets a target and sees progress (436ms)
- ✓ the leader freezes the team report (48ms)
- ✓ the leader saves the team report as a named PDF file (214ms)
- ✓ reopening a frozen team report asks first (328ms)
- ✓ the activity log shows who did what (155ms)
- ✓ the leader hands the member's deal to themself (526ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (3008ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2855ms)
- ✓ the leader promotes the member to officer (113ms)
- ✓ removing a member asks first, with Batal (338ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (33ms)
- ✓ a signed-in caller gets past the gate (28ms)
- ✓ sign up: no example leads are written into the account (864ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (403ms)
- ✓ add a client (717ms)
- ✓ log a chat from TikTok with what the customer said (417ms)
- ✓ move it qualified → penawaran → won → lunas (1262ms)
- ✓ a lunas deal with an unknown source asks for it (735ms)
- ✓ add this month's content numbers (335ms)
- ✓ the report joins them: baseline month, source, unknown row (56ms)
- ✓ freeze it and get a WhatsApp link (41ms)
- ✓ the monthly report saves as a PDF named after it (173ms)
- ✓ reopening a frozen report asks first (309ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1168ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (808ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (9153ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (796ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2984ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1029ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (803ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (782ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (946ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (985ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3154ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2451ms)
- ✓ answered on its own screen: never asked twice (1816ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1179ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1105ms)
- ✓ the code becomes a token that reads, and is refused a write (50ms)
- ✓ Cabut on Akses AI ends the token at once (451ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (544ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1680ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1217ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1113ms)
