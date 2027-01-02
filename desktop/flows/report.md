# Flow test report — 2027-01-02 14:27

43/43 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 16 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 19 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 62 | 16 / 88 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 16 / 27 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 49 | 15 / 49 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 49 | 15 / 44 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 65 / 65 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 17 / 42 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 17 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 29 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 16 | 24 / 58 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 18 / 61 ms | 2/2 clean |
| antrean kirim: Buka di WhatsApp records it right away, Belum kekirim takes it back, Daftar shows what went out | 16 | 15 / 21 ms | 9/9 clean |
| kirim lewat: WhatsApp Web on a laptop, WhatsApp Business on Android, iPhone says why it can't | 17 | 15 / 58 ms | 4/4 clean |
| jurus: an opener for their type of business, and a reply to their pushback | 23 | 16 / 66 ms | 4/4 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 19 / 34 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 34 | 15 / 32 ms | 8/8 clean |
| sell: package → quote → accepted → invoice → DP | 129 | 16 / 37 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 26 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 28 / 66 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 19 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 52 | 16 / 25 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 118 | 26 / 42 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 18 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 16 / 32 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 20 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 17 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 17 / 35 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 48 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 28 / 90 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 15 | 15 / 15 ms | 6/6 clean |
| script library and quick pitch | 13 | 19 / 29 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 27 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 21 / 21 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 51 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 16 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 32 / 57 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 18 / 40 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 5 | 15 / 15 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 16 / 43 ms | 6/6 clean |

All taps: 1409, p75 16 ms, p95 31 ms, max 90 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2254ms)
- ✓ Beranda opens Cari bisnis (38ms)
- ✓ a search shows each business with its weak spots (100ms)
- ✓ the opening message names them and their weak spot (27ms)
- ✓ save as leads, once (293ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (359ms)
- ✓ the Excel template downloads with its columns (245ms)
- ✓ the filled template imports itself (717ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (183ms)
- ✓ the quote follows the name and the package (59ms)
- ✓ the showcase tabs switch (50ms)
- ✓ Mulai gratis leads to the login (59ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (161ms)
- ✓ create an account with email (373ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (6ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (371ms)
- ✓ Beranda shows "Perlu ditindak" (318ms)
- ✓ Hunting shows "Kalender aktivitas" (349ms)
- ✓ Jualan → Leads shows "Belum ada lead" (383ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (365ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (348ms)
- ✓ Jualan → Paket shows "Paket & Harga" (358ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (368ms)
- ✓ Tim → Guild shows "Belum ikut guild" (364ms)
- ✓ Tim → Report Klien shows "Report Klien" (360ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (362ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (355ms)
- ✓ Tim → Rejection Log shows "Rejection" (349ms)
- ✓ Belajar → Script Library shows "Script Library" (383ms)
- ✓ Belajar → Simulator shows "Simulator" (351ms)
- ✓ Belajar → AI Playbook shows "Playbook" (361ms)
- ✓ each tab says in one line what it's for, once (1126ms)
- ✓ no sideways scroll on any of them, also at 320px (10454ms)
- ✓ dark mode toggles (430ms)
- ✓ pick a profile picture; the header shows it (834ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (385ms)
- ✓ Simpan with no name says what is missing, Batal closes (833ms)
- ✓ add a lead worth 5jt (847ms)
- ✓ search finds it by status (18ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (56ms)
- ✓ open it and schedule a follow-up tomorrow (1758ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (616ms)
- ✓ fill the profile by hand and get the script for that customer (1475ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1653ms)
- ✓ the follow-up shows in Perlu Ditindak (335ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (974ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1395ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (1995ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1532ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (265ms)
- ✓ Kirim ke … still makes a new target from that name (120ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1041ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3942ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1701ms)
- ✓ the default comes first, and it's what Pesan puts in (4754ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1554ms)
- ✓ contacted outside the app: marked by hand, with Batal (543ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1267ms)
- ✓ a script can be tagged for a type of business (1378ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1054ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3103ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (628ms)
- ✓ the chat is in Outreach (607ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2859ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (369ms)
- ✓ share a chat export the way Android's share sheet does (321ms)
- ✓ make it a new lead and keep the summary (528ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1228ms)
- ✓ the lead has no location yet (33ms)
- ✓ search the address and pick the result (1481ms)
- ✓ move the pin on the map (352ms)
- ✓ paste a Google Maps link: the point is read on the phone (363ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (374ms)
- ✓ a Maps share fills name, number, address and the point (1986ms)
- ✓ a website fills only what's empty; the typed name stays (1020ms)
- ✓ the same WhatsApp number offers the lead that's already there (702ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (882ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1874ms)
- ✓ Manual: what's typed stays across the ways and a close (2399ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2501ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2508ms)
- ✓ results and picks survive a trip to another way; no second paid search (127ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (2079ms)
- ✓ at 320 px the four ways fit without sideways scroll (345ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (498ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1364ms)
- ✓ no number: the card says so and asks for it (474ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (244ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1715ms)
- ✓ search finds the customer by the offer's number (368ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (601ms)
- ✓ walk the day (14194ms)

## ✓ antrean kirim: Buka di WhatsApp records it right away, Belum kekirim takes it back, Daftar shows what went out

- ✓ only leads with a message, a number and an open deal are queued (2033ms)
- ✓ Buka di WhatsApp opens their chat with the edited text, records it, and the next lead is up (1211ms)
- ✓ Belum kekirim takes it back and shows it again; a second open records it once (224ms)
- ✓ Lewati dulu, Catat aja (sent without opening) and Hapus pesan (251ms)
- ✓ Daftar: what went out and what didn't, and one taken back from there (1325ms)
- ✓ the skipped one is left, exactly two sends were recorded, and a sent lead isn't offered again (331ms)

## ✓ kirim lewat: WhatsApp Web on a laptop, WhatsApp Business on Android, iPhone says why it can't

- ✓ a lead with a message waiting (861ms)
- ✓ Ganti: the choices for this device (1065ms)
- ✓ Android: WhatsApp Business opens by name, and the pick is in Profil too (1696ms)

## ✓ jurus: an opener for their type of business, and a reply to their pushback

- ✓ the day fills its own queue: the studio says hello and asks about their kind of photos (4631ms)
- ✓ they do it themselves: the reply asks when they need it; a price comes only when asked (1572ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (806ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2396ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1812ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1377ms)

## ✓ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- ✓ a new account: no kind picked yet, no studio logos, neutral first DMs (2783ms)
- ✓ pick Desain: its packages and first DMs come in on save (3408ms)
- ✓ a package: Desain's categories, and one of your own (729ms)
- ✓ Desain again brings nothing twice; a changed mind without saving adds nothing (1037ms)
- ✓ a workspace from before reads as Foto & video, and saving adds nothing to it (1320ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (350ms)
- ✓ add a lead (789ms)
- ✓ fill in Info bisnis (737ms)
- ✓ add a package (357ms)
- ✓ create a quote for the lead from the package (710ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (774ms)
- ✓ signing is marked by hand, then the quote is accepted (109ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3158ms)
- ✓ a sent quote keeps the letterhead it went out with (2307ms)
- ✓ accepting closed the lead (350ms)
- ✓ raise the DP invoice: one term, as a draft (1453ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1017ms)
- ✓ money in issues the draft and settles the DP term (315ms)
- ✓ the quote shows what's received and what's left (362ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (915ms)
- ✓ money this month opens to the payments behind it (20ms)
- ✓ the PDF carries the letterhead and the terms (34ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (27ms)
- ✓ a closing without a quote: + Invoice with the job's details (463ms)
- ✓ its PDF has every part in place, named after the invoice (117ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (590ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (774ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (103ms)
- ✓ Report Klien shows this month's sales from invoices (405ms)
- ✓ a changed form asks before throwing it away (1033ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1372ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (600ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (372ms)
- ✓ add a lead (773ms)
- ✓ a package with its cost shows its margin (765ms)
- ✓ a component goes into the catalog (421ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2257ms)
- ✓ the copied quote carries its items and no cost or vendor (32ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (432ms)
- ✓ the manual item is now a component, with its vendor (357ms)
- ✓ gear you own: its cost per job comes from depreciation (495ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (1983ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1837ms)
- ✓ the copied quote carries the Maps link and none of the production costs (32ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (450ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2363ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (292ms)
- ✓ a package with its cost, and this space feeds the sites (818ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1370ms)
- ✓ its own price on the site: the card says by how much (411ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (69ms)
- ✓ sync: the site's price becomes the SalesPal price (361ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (374ms)
- ✓ seed a production-size account (466ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (616ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7108ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3158ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (2210ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2748ms)
- ✓ Beranda opens with its data (321ms)
- ✓ Hunting opens with its data (406ms)
- ✓ Jualan → Leads opens with its data (401ms)
- ✓ Jualan → Penawaran opens with its data (386ms)
- ✓ Jualan → Invoice opens with its data (403ms)
- ✓ Tim → Report Klien opens with its data (445ms)
- ✓ search 200 leads (417ms)
- ✓ find a prospect by ID among 60 (407ms)
- ✓ the month's occupancy opens from one toggle (543ms)
- ✓ search finds a lead by part of its phone number (425ms)
- ✓ quick views and sort answer the daily questions (103ms)
- ✓ follow-up one lead after another, without going back to the list (804ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (391ms)
- ✓ Tambah lead: open, × and last button in reach (710ms)
- ✓ Tambah lead: back closes it and stays in the app (9ms)
- ✓ Jadwal lead: open, × and last button in reach (1640ms)
- ✓ Jadwal lead: back closes it and stays in the app (9ms)
- ✓ Profil lead: open, × and last button in reach (330ms)
- ✓ Profil lead: back closes it and stays in the app (9ms)
- ✓ Ubah data lead: open, × and last button in reach (304ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (34ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (9ms)
- ✓ close the lead (209ms)
- ✓ Profil: open, × and last button in reach (60ms)
- ✓ Profil: back closes it and stays in the app (8ms)
- ✓ Kop & logo: open, × and last button in reach (701ms)
- ✓ Kop & logo: back closes it and stays in the app (9ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (725ms)
- ✓ Paket baru: open, × and last button in reach (642ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (720ms)
- ✓ Penawaran baru: back closes it and stays in the app (8ms)
- ✓ Invoice baru: open, × and last button in reach (697ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1078ms)
- ✓ Klien baru: open, × and last button in reach (656ms)
- ✓ Klien baru: back closes it and stays in the app (11ms)
- ✓ Catat outreach: open, × and last button in reach (659ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (655ms)
- ✓ Catat penolakan: back closes it and stays in the app (12ms)
- ✓ Bikin guild: open, × and last button in reach (626ms)
- ✓ Bikin guild: back closes it and stays in the app (8ms)
- ✓ Script baru: open, × and last button in reach (843ms)
- ✓ Script baru: back closes it and stays in the app (11ms)
- ✓ Quick Pitch: open, × and last button in reach (390ms)
- ✓ Quick Pitch: back closes it and stays in the app (10ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (769ms)
- ✓ Radar shows as coming soon (4ms)
- ✓ paste a Threads link fills target and platform (53ms)
- ✓ nothing floats over the Kirim WA button (4ms)
- ✓ copy a template: nothing is logged until you say it went out (347ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (79ms)
- ✓ the log row says when it went out and what to do next (122ms)
- ✓ mark it Tertarik and make it a lead (184ms)
- ✓ log a second DM, decline it with a reason (928ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (151ms)
- ✓ back to Terkirim, Balas cepat closes with its button (39ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (456ms)
- ✓ what you offer comes from the default; their need is never guessed (826ms)
- ✓ change the daily goal to 25 in a sheet with Batal (734ms)
- ✓ a name typed by hand drops the last person's link (18ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (127ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1369ms)
- ✓ the new lead is in Leads (374ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1771ms)
- ✓ a post shared from Threads opens as a prospect with its words (543ms)
- ✓ before the message: the post's context and the stage that fits (260ms)
- ✓ their date, as a day, checked against booked jobs (96ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1262ms)
- ✓ an empty stage takes an example, filled in with their need (81ms)
- ✓ a new template shows its stage, the words it can use, and a preview (872ms)
- ✓ start a session: the bar shows over the page (44ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (739ms)
- ✓ send it for real from the journey; the bar counts it (3227ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2529ms)
- ✓ their page: the answer is marked there, Back returns to their card (1356ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8025ms)
- ✓ Kasih data makes them ETB and a Hot lead (1146ms)
- ✓ the DM log follows the journey (59ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1205ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (1928ms)
- ✓ pasted from the bar; asking not to be contacted locks them (1352ms)
- ✓ find a journey by its ID, with its summary (117ms)
- ✓ ending the session leaves a summary (55ms)
- ✓ performa hunter counts the conversion (70ms)
- ✓ the Hot lead is in Leads (369ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (1012ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (424ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (578ms)
- ✓ the most money due is Paling mendesak; the rest by date (17ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (340ms)
- ✓ Batal puts it back on top (91ms)
- ✓ Kirim pengingat on a late bill rests it for two days (173ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (371ms)
- ✓ Report & closing: the month, both funnels, and the full reports (102ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1049ms)
- ✓ the mode is remembered when coming back (328ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (67ms)
- ✓ the bell's popover closes with Escape and a tap outside (71ms)
- ✓ back to Jualan: start hunting from the strip (454ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3193ms)
- ✓ with the workspace picker, the header still fits a 320px phone (45ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (609ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2214ms)
- ✓ and back to Pribadi (1694ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (17ms)
- ✓ the owner signs in (288ms)
- ✓ the member shows as a lead nobody has contacted yet (379ms)
- ✓ the same person claims the offer (11ms)
- ✓ it becomes one lead that wrote in, not two (3ms)
- ✓ Dari mana uangnya lists the campaign (354ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (8ms)
- ✓ AgenticWhale's signed lead is kept (30ms)
- ✓ the owner signs in (265ms)
- ✓ Lead masuk dari situs shows it with its site (1514ms)
- ✓ and it is one lead in Leads, opened from the box (655ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (416ms)
- ✓ and the server refuses them the Google key (33ms)
- ✓ they ask an admin to let them in (57ms)
- ✓ the owner comes in and may search (247ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (918ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2624ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (493ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (351ms)
- ✓ a lead opens with Enter (808ms)
- ✓ Escape closes it and focus returns to what opened it (11ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (63ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (1713ms)
- ✓ two names and no seller: it asks who you are instead of guessing (654ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1045ms)
- ✓ a price question can't go out without a real price (96ms)
- ✓ history: both kept, one opened again, all deleted (1258ms)

## ✓ script library and quick pitch

- ✓ sign up (374ms)
- ✓ Script Library shows 8, then more (414ms)
- ✓ no match says so and Reset saringan brings every script back (51ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (479ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (1ms)
- ✓ Quick Pitch opens from the floating button (321ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1267ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (992ms)
- ✓ each member picks their own character (415ms)
- ✓ leader makes a member invite link (127ms)
- ✓ someone else opens the link, signs up, and joins (951ms)
- ✓ the member logs a chat and closes it (770ms)
- ✓ the member sees only their own row in the team report (31ms)
- ✓ the leader sees the member's deal in the team pipeline (76ms)
- ✓ the leader sets a target and sees progress (379ms)
- ✓ the leader freezes the team report (42ms)
- ✓ the leader saves the team report as a named PDF file (118ms)
- ✓ reopening a frozen team report asks first (289ms)
- ✓ the activity log shows who did what (154ms)
- ✓ the leader hands the member's deal to themself (521ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2784ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2585ms)
- ✓ the leader promotes the member to officer (111ms)
- ✓ removing a member asks first, with Batal (293ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (28ms)
- ✓ a signed-in caller gets past the gate (20ms)
- ✓ sign up: no example leads are written into the account (780ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (363ms)
- ✓ add a client (682ms)
- ✓ log a chat from TikTok with what the customer said (353ms)
- ✓ move it qualified → penawaran → won → lunas (1334ms)
- ✓ a lunas deal with an unknown source asks for it (690ms)
- ✓ add this month's content numbers (416ms)
- ✓ the report joins them: baseline month, source, unknown row (47ms)
- ✓ freeze it and get a WhatsApp link (48ms)
- ✓ the monthly report saves as a PDF named after it (134ms)
- ✓ reopening a frozen report asks first (291ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1076ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (724ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8656ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (611ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2712ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1047ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (734ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (747ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (867ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (942ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (3032ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2377ms)
- ✓ answered on its own screen: never asked twice (1793ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1028ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1062ms)
- ✓ the code becomes a token that reads, and is refused a write (47ms)
- ✓ Cabut on Akses AI ends the token at once (309ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (497ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1517ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1195ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1090ms)
