# Flow test report — 2027-01-02 14:27

43/43 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| cari bisnis: maps results to leads, template to import | 17 | 15 / 16 ms | 8/8 clean |
| landing: fill the quote, then sign in | 3 | 17 / 17 ms | 4/4 clean |
| sign up and land on the dashboard | 2 | 15 / 15 ms | 3/3 clean |
| navigation reaches every place and tab | 101 | 15 / 18 ms | 20/20 clean |
| leads: add, filter, follow-up, delete | 59 | 15 / 23 ms | 12/12 clean |
| hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead | 21 | 15 / 23 ms | 7/7 clean |
| script management: brand and use, default, archive, and marking a lead as contacted | 50 | 15 / 20 ms | 10/10 clean |
| lead data: edit status and value, a chat counts as contact, gugur to the rejection log | 50 | 15 / 30 ms | 9/9 clean |
| whatsapp: a chat shared from Android becomes a new lead's profile | 4 | 15 / 15 ms | 3/3 clean |
| lokasi lead: from an address, then fine-tuned on the map | 15 | 16 / 18 ms | 6/6 clean |
| tempel lead: a paste fills the form, a duplicate is offered | 21 | 15 / 26 ms | 5/5 clean |
| tambah lead: one door, four ways, nothing twice | 34 | 16 / 19 ms | 13/13 clean |
| satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story | 17 | 16 / 25 ms | 8/8 clean |
| sehari kerja: an owner's day, measured | 93 | 17 / 36 ms | 2/2 clean |
| antrean kirim: Buka di WhatsApp records it right away, Belum kekirim takes it back, Daftar shows what went out | 16 | 15 / 18 ms | 9/9 clean |
| kirim lewat: WhatsApp Web on a laptop, WhatsApp Business on Android, iPhone says why it can't | 17 | 15 / 27 ms | 4/4 clean |
| jurus: an opener for their type of business, and a reply to their pushback | 23 | 16 / 20 ms | 4/4 clean |
| rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first | 18 | 17 / 35 ms | 7/7 clean |
| Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is | 34 | 15 / 20 ms | 8/8 clean |
| sell: package → quote → accepted → invoice → DP | 129 | 15 / 32 ms | 30/30 clean |
| komponen: cost, margin, and a manual item saved to the catalog | 51 | 16 / 24 ms | 18/18 clean |
| pricelist: site prices with sync, read and written by a site | 13 | 15 / 16 ms | 7/7 clean |
| akun besar: every place with production-size data | 57 | 27 / 61 ms | 29/29 clean |
| dialogs: × visible, last button reachable, back closes (small phone) | 77 | 15 / 20 ms | 36/36 clean |
| hunting: paste a link, log DMs, statuses, lead, goal | 53 | 15 / 20 ms | 19/19 clean |
| journey: shared post, intro, answer, data to ETB, DNC, session bar | 118 | 15 / 30 ms | 25/25 clean |
| perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal | 9 | 16 / 17 ms | 5/5 clean |
| beranda: three modes — jualan, report & closing, belajar | 19 | 15 / 19 ms | 7/7 clean |
| guild: bring Pribadi data in under your name, and back | 37 | 15 / 15 ms | 5/5 clean |
| website leads: member, then claim, become one lead | 5 | 16 / 16 ms | 6/6 clean |
| website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused | 6 | 16 / 17 ms | 6/6 clean |
| access: invite-only, and who may spend the Google key | 21 | 15 / 17 ms | 7/7 clean |
| dialogs work from the keyboard | 11 | 16 / 33 ms | 4/4 clean |
| analisis chat: stage, script match and an adjusted reply, kept and deleted | 15 | 15 / 15 ms | 6/6 clean |
| script library and quick pitch | 13 | 15 / 19 ms | 6/6 clean |
| guild: found, invite, join by link, sell, team report with target | 52 | 15 / 26 ms | 18/18 clean |
| server: API needs sign-in, a new account starts empty | 4 | 15 / 15 ms | 3/3 clean |
| report klien: chat with source to lunas, content, frozen report | 48 | 15 / 28 ms | 12/12 clean |
| script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes | 18 | 15 / 22 ms | 4/4 clean |
| navigasi balik: closing lands where you came from | 26 | 31 / 57 ms | 7/7 clean |
| kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload | 16 | 15 / 20 ms | 5/5 clean |
| akses AI: connect a connector read-only, use it, revoke it | 5 | 15 / 17 ms | 6/6 clean |
| angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights | 13 | 15 / 18 ms | 6/6 clean |

All taps: 1410, p75 15 ms, p95 20 ms, max 61 ms.

## ✓ cari bisnis: maps results to leads, template to import

- ✓ sign up (2218ms)
- ✓ Beranda opens Cari bisnis (34ms)
- ✓ a search shows each business with its weak spots (92ms)
- ✓ the opening message names them and their weak spot (25ms)
- ✓ save as leads, once (182ms)
- ✓ back from Kirim WA, a yes logs the chat and sets a follow-up (237ms)
- ✓ the Excel template downloads with its columns (186ms)
- ✓ the filled template imports itself (576ms)

## ✓ landing: fill the quote, then sign in

- ✓ the landing opens on its headline (178ms)
- ✓ the quote follows the name and the package (53ms)
- ✓ the showcase tabs switch (44ms)
- ✓ Mulai gratis leads to the login (44ms)

## ✓ sign up and land on the dashboard

- ✓ login page loads with Google and email options (159ms)
- ✓ create an account with email (310ms)
- ✓ Beranda opens with the day's move, then the lead map, then the queue (9ms)

## ✓ navigation reaches every place and tab

- ✓ sign up (352ms)
- ✓ Beranda shows "Perlu ditindak" (322ms)
- ✓ Hunting shows "Kalender aktivitas" (347ms)
- ✓ Jualan → Leads shows "Belum ada lead" (364ms)
- ✓ Jualan → Penawaran shows "Susun dari paket" (352ms)
- ✓ Jualan → Invoice shows "Invoice & Pembayaran" (363ms)
- ✓ Jualan → Paket shows "Paket & Harga" (354ms)
- ✓ Tim → Dashboard tim shows "Belum ada yang bisa dihitung" (356ms)
- ✓ Tim → Guild shows "Belum ikut guild" (362ms)
- ✓ Tim → Report Klien shows "Report Klien" (363ms)
- ✓ Tim → Log aktivitas shows "Belum ada aktivitas" (358ms)
- ✓ Tim → Outreach shows "Outreach Tracker" (348ms)
- ✓ Tim → Rejection Log shows "Rejection" (350ms)
- ✓ Belajar → Script Library shows "Script Library" (378ms)
- ✓ Belajar → Simulator shows "Simulator" (364ms)
- ✓ Belajar → AI Playbook shows "Playbook" (355ms)
- ✓ each tab says in one line what it's for, once (1058ms)
- ✓ no sideways scroll on any of them, also at 320px (10408ms)
- ✓ dark mode toggles (323ms)
- ✓ pick a profile picture; the header shows it (838ms)

## ✓ leads: add, filter, follow-up, delete

- ✓ sign up (361ms)
- ✓ Simpan with no name says what is missing, Batal closes (808ms)
- ✓ add a lead worth 5jt (862ms)
- ✓ search finds it by status (16ms)
- ✓ a new Cold lead isn't contacted yet: Belum dikontak finds it (48ms)
- ✓ open it and schedule a follow-up tomorrow (1596ms)
- ✓ it sits on the lead map as Cepat closing, and opens from there (332ms)
- ✓ fill the profile by hand and get the script for that customer (1315ms)
- ✓ pull a WhatsApp chat export into the profile, keep only the summary (1544ms)
- ✓ the follow-up shows in Perlu Ditindak (323ms)
- ✓ a sheet closes on its own: Escape leaves the lead open (1528ms)
- ✓ delete asks first in a sheet, Batal keeps it, Hapus removes it (1492ms)

## ✓ hunting workspace: the day in one row, leads inside Hunting, a known name stays a lead

- ✓ sign up, add two leads (2075ms)
- ✓ the island: the target is 12, and it opens on the week, 17 weeks and the jobs (1534ms)
- ✓ Enter on a name with two leads keeps the list; one lead opens it (263ms)
- ✓ Kirim ke … still makes a new target from that name (90ms)
- ✓ the Leads tab holds the same cards, and a Pesan from it goes on to the next one (1062ms)

## ✓ script management: brand and use, default, archive, and marking a lead as contacted

- ✓ sign up, add a lead, and write three scripts (3978ms)
- ✓ Back in the editor goes to the list, and asks before dropping typing (1529ms)
- ✓ the default comes first, and it's what Pesan puts in (4965ms)
- ✓ archived from Pesan, it's gone from there, and comes back from Arsip (1912ms)
- ✓ contacted outside the app: marked by hand, with Batal (418ms)

## ✓ lead data: edit status and value, a chat counts as contact, gugur to the rejection log

- ✓ sign up and add a Cold lead (1313ms)
- ✓ a script can be tagged for a type of business (1508ms)
- ✓ tap the status: Hot, a number, and 7,5jt read as Rp 7.500.000 (1774ms)
- ✓ Chat opens WhatsApp and counts as today's contact (3234ms)
- ✓ Batal takes it back; chat again, Besok sets the follow-up (705ms)
- ✓ the chat is in Outreach (592ms)
- ✓ Gugur asks why and when to retry, and goes to the Rejection Log (2257ms)

## ✓ whatsapp: a chat shared from Android becomes a new lead's profile

- ✓ sign up (369ms)
- ✓ share a chat export the way Android's share sheet does (215ms)
- ✓ make it a new lead and keep the summary (418ms)

## ✓ lokasi lead: from an address, then fine-tuned on the map

- ✓ sign up and add a lead (1236ms)
- ✓ the lead has no location yet (33ms)
- ✓ search the address and pick the result (1609ms)
- ✓ move the pin on the map (375ms)
- ✓ paste a Google Maps link: the point is read on the phone (425ms)

## ✓ tempel lead: a paste fills the form, a duplicate is offered

- ✓ sign up (359ms)
- ✓ a Maps share fills name, number, address and the point (1945ms)
- ✓ a website fills only what's empty; the typed name stays (1120ms)
- ✓ the same WhatsApp number offers the lead that's already there (798ms)

## ✓ tambah lead: one door, four ways, nothing twice

- ✓ sign up with 185 leads (638ms)
- ✓ Tambah lead opens one door: Tempel first, then Manual, Excel, Cari di Maps (1742ms)
- ✓ Manual: what's typed stays across the ways and a close (2209ms)
- ✓ Excel: a number already in Leads and a row the file repeats are dobel and stay out (2390ms)
- ✓ Cari di Maps: nothing ticked, what's held set apart, Pilih semua takes the rest (2391ms)
- ✓ results and picks survive a trip to another way; no second paid search (110ms)
- ✓ Muat 20 lagi adds unticked results; Pilih semua takes them too (1879ms)
- ✓ at 320 px the four ways fit without sideways scroll (322ms)

## ✓ satu funnel: a stamped date isn't a contact, the card says what's next, Riwayat tells the story

- ✓ sign up, with leads imported before 29 Okt and one offer out (553ms)
- ✓ a date stamped on import isn't a contact: it reads Belum dikontak, with Kirim intro (1413ms)
- ✓ no number: the card says so and asks for it (463ms)
- ✓ Kirim intro opens the scripts on Intro, not Follow-up (506ms)
- ✓ the lead's page: where it stands, the next message, and Riwayat opens the offer (1767ms)
- ✓ search finds the customer by the offer's number (368ms)

## ✓ sehari kerja: an owner's day, measured

- ✓ sign up with an account like the owner's: 130 Maps leads, 12 who replied, scripts, a package (599ms)
- ✓ walk the day (14946ms)

## ✓ antrean kirim: Buka di WhatsApp records it right away, Belum kekirim takes it back, Daftar shows what went out

- ✓ only leads with a message, a number and an open deal are queued (1952ms)
- ✓ Buka di WhatsApp opens their chat with the edited text, records it, and the next lead is up (1219ms)
- ✓ Belum kekirim takes it back and shows it again; a second open records it once (220ms)
- ✓ Lewati dulu, Catat aja (sent without opening) and Hapus pesan (229ms)
- ✓ Daftar: what went out and what didn't, and one taken back from there (1274ms)
- ✓ the skipped one is left, exactly two sends were recorded, and a sent lead isn't offered again (393ms)

## ✓ kirim lewat: WhatsApp Web on a laptop, WhatsApp Business on Android, iPhone says why it can't

- ✓ a lead with a message waiting (759ms)
- ✓ Ganti: the choices for this device (1050ms)
- ✓ Android: WhatsApp Business opens by name, and the pick is in Profil too (1822ms)

## ✓ jurus: an opener for their type of business, and a reply to their pushback

- ✓ the day fills its own queue: the studio says hello and asks about their kind of photos (4843ms)
- ✓ they do it themselves: the reply asks when they need it; a price comes only when asked (1624ms)

## ✓ rekap jujur: old rows count, Follow-up beruntun asks, Outreach in the log, Performa first

- ✓ rows from before Fase 5 still count: a DM logged on Copy, a chat since marked Dibalas (757ms)
- ✓ Follow-up beruntun: back from WhatsApp it asks; Belum counts nothing, Udah counts it (2348ms)
- ✓ Log aktivitas: the same 3, the chats read as Outreach (1825ms)
- ✓ Performa answers first: the week's numbers, then which message works, then the tools (1417ms)

## ✓ Jenis bisnis: a starter pack once, nothing of anyone else's business, an old workspace left as it is

- ✓ a new account: no kind picked yet, no studio logos, neutral first DMs (2690ms)
- ✓ pick Desain: its packages and first DMs come in on save (3454ms)
- ✓ a package: Desain's categories, and one of your own (731ms)
- ✓ Desain again brings nothing twice; a changed mind without saving adds nothing (1102ms)
- ✓ a workspace from before reads as Foto & video, and saving adds nothing to it (1294ms)

## ✓ sell: package → quote → accepted → invoice → DP

- ✓ sign up (355ms)
- ✓ add a lead (841ms)
- ✓ fill in Info bisnis (846ms)
- ✓ add a package (408ms)
- ✓ create a quote for the lead from the package (664ms)
- ✓ send the quote with its SPK, filled from the quote and the defaults (759ms)
- ✓ signing is marked by hand, then the quote is accepted (110ms)
- ✓ after the yes: due date, session brief, revisions against the SPK, results sent and received (3225ms)
- ✓ a sent quote keeps the letterhead it went out with (2455ms)
- ✓ accepting closed the lead (349ms)
- ✓ raise the DP invoice: one term, as a draft (1466ms)
- ✓ Tagih via WA: words and PDF through your WhatsApp; sending issues it, Batal takes it back (1005ms)
- ✓ money in issues the draft and settles the DP term (408ms)
- ✓ the quote shows what's received and what's left (353ms)
- ✓ an accepted quote changes by revision; the DP already billed carries over (922ms)
- ✓ money this month opens to the payments behind it (24ms)
- ✓ the PDF carries the letterhead and the terms (35ms)
- ✓ Simpan / kirim PDF hands over a real PDF file (27ms)
- ✓ a closing without a quote: + Invoice with the job's details (470ms)
- ✓ its PDF has every part in place, named after the invoice (116ms)
- ✓ one invoice's kop & rekening: new phone, account emptied, not printed (514ms)
- ✓ Profil bisnis in Profil & Pengaturan: several accounts, kept in a box (835ms)
- ✓ Kop & logo over the PDF: back closes Kop, then the PDF (103ms)
- ✓ Report Klien shows this month's sales from invoices (392ms)
- ✓ a changed form asks before throwing it away (1070ms)
- ✓ deleting asks in the app: Batal keeps, Hapus removes (1473ms)
- ✓ a payment's date changes with Simpan, and Batal leaves it (714ms)

## ✓ komponen: cost, margin, and a manual item saved to the catalog

- ✓ sign up (362ms)
- ✓ add a lead (858ms)
- ✓ a package with its cost shows its margin (718ms)
- ✓ a component goes into the catalog (364ms)
- ✓ a quote from the package, the component and a manual vendor item shows its margin (2733ms)
- ✓ the copied quote carries its items and no cost or vendor (37ms)
- ✓ a new quote starts from the template; Simpan without a client says so at the field (354ms)
- ✓ the manual item is now a component, with its vendor (358ms)
- ✓ gear you own: its cost per job comes from depreciation (417ms)
- ✓ a quote's production costs: crew and gear wear count in the margin, with the least to ask (2516ms)
- ✓ where the job is: a point on the map, printed as a Maps link (1691ms)
- ✓ the copied quote carries the Maps link and none of the production costs (30ms)
- ✓ the PDF shows the point; reopened, the production costs are still there (371ms)
- ✓ a package built from components takes its cost from them, and brings them into a quote (2217ms)

## ✓ pricelist: site prices with sync, read and written by a site

- ✓ the owner signs in (281ms)
- ✓ a package with its cost, and this space feeds the sites (757ms)
- ✓ on Visufavor, linked: the site reads the SalesPal price and nothing internal (1506ms)
- ✓ its own price on the site: the card says by how much (505ms)
- ✓ the site's admin changes it through SalesPal; an old copy and a wrong key are refused (67ms)
- ✓ sync: the site's price becomes the SalesPal price (470ms)

## ✓ akun besar: every place with production-size data

- ✓ sign up (387ms)
- ✓ seed a production-size account (379ms)
- ✓ Leads scrolled far: the header is solid, the funnel stays, tapping the tab goes back up (670ms)
- ✓ Peta 3D: leads with a point show as pins; a pin opens its card with Rute (7404ms)
- ✓ a lead opened from Beranda: its delete sheet sits inside the screen (3160ms)
- ✓ a prospect's card on Beranda shows its journey and opens the chat so far (1866ms)
- ✓ Perlu ditindak is a bounded queue: ten cards, the rest in a sheet that scrolls itself (2509ms)
- ✓ Beranda opens with its data (325ms)
- ✓ Hunting opens with its data (411ms)
- ✓ Jualan → Leads opens with its data (391ms)
- ✓ Jualan → Penawaran opens with its data (386ms)
- ✓ Jualan → Invoice opens with its data (404ms)
- ✓ Tim → Report Klien opens with its data (463ms)
- ✓ search 200 leads (404ms)
- ✓ find a prospect by ID among 60 (402ms)
- ✓ the month's occupancy opens from one toggle (517ms)
- ✓ search finds a lead by part of its phone number (414ms)
- ✓ quick views and sort answer the daily questions (104ms)
- ✓ follow-up one lead after another, without going back to the list (873ms)

## ✓ dialogs: × visible, last button reachable, back closes (small phone)

- ✓ sign up (375ms)
- ✓ Tambah lead: open, × and last button in reach (809ms)
- ✓ Tambah lead: back closes it and stays in the app (9ms)
- ✓ Jadwal lead: open, × and last button in reach (2377ms)
- ✓ Jadwal lead: back closes it and stays in the app (8ms)
- ✓ Profil lead: open, × and last button in reach (297ms)
- ✓ Profil lead: back closes it and stays in the app (9ms)
- ✓ Ubah data lead: open, × and last button in reach (298ms)
- ✓ Ubah data lead: back closes it and stays in the app (10ms)
- ✓ Tarik dari WhatsApp: open, × and last button in reach (41ms)
- ✓ Tarik dari WhatsApp: back closes it and stays in the app (10ms)
- ✓ close the lead (211ms)
- ✓ Profil: open, × and last button in reach (50ms)
- ✓ Profil: back closes it and stays in the app (10ms)
- ✓ Kop & logo: open, × and last button in reach (651ms)
- ✓ Kop & logo: back closes it and stays in the app (10ms)
- ✓ an uploaded logo fills the letterhead; no studio's logo is offered (669ms)
- ✓ Paket baru: open, × and last button in reach (639ms)
- ✓ Paket baru: back closes it and stays in the app (8ms)
- ✓ Penawaran baru: open, × and last button in reach (635ms)
- ✓ Penawaran baru: back closes it and stays in the app (9ms)
- ✓ Invoice baru: open, × and last button in reach (670ms)
- ✓ Invoice baru: back closes it and stays in the app (9ms)
- ✓ typing in the invoice form keeps the field focused (1157ms)
- ✓ Klien baru: open, × and last button in reach (629ms)
- ✓ Klien baru: back closes it and stays in the app (9ms)
- ✓ Catat outreach: open, × and last button in reach (628ms)
- ✓ Catat outreach: back closes it and stays in the app (8ms)
- ✓ Catat penolakan: open, × and last button in reach (625ms)
- ✓ Catat penolakan: back closes it and stays in the app (9ms)
- ✓ Bikin guild: open, × and last button in reach (665ms)
- ✓ Bikin guild: back closes it and stays in the app (8ms)
- ✓ Script baru: open, × and last button in reach (989ms)
- ✓ Script baru: back closes it and stays in the app (10ms)
- ✓ Quick Pitch: open, × and last button in reach (374ms)
- ✓ Quick Pitch: back closes it and stays in the app (8ms)

## ✓ hunting: paste a link, log DMs, statuses, lead, goal

- ✓ sign up and open Hunting: Kirim is a table with a search box (717ms)
- ✓ Radar shows as coming soon (3ms)
- ✓ paste a Threads link fills target and platform (62ms)
- ✓ nothing floats over the Kirim WA button (8ms)
- ✓ copy a template: nothing is logged until you say it went out (360ms)
- ✓ the person stays on screen after the send, short, with an ID under Detail (60ms)
- ✓ the log row says when it went out and what to do next (121ms)
- ✓ mark it Tertarik and make it a lead (229ms)
- ✓ log a second DM, decline it with a reason (1083ms)
- ✓ Balas cepat picks 'Sudah Punya' from the reason and copies a reply (146ms)
- ✓ back to Terkirim, Balas cepat closes with its button (34ms)
- ✓ a Threads target: Copy & DM opens Instagram's DM to that username (472ms)
- ✓ what you offer comes from the default; their need is never guessed (999ms)
- ✓ change the daily goal to 25 in a sheet with Batal (913ms)
- ✓ a name typed by hand drops the last person's link (19ms)
- ✓ the referral editor has Batal, and status buttons sit in a grid (137ms)
- ✓ Kirim search: a known name filters the table, a new @name + Enter opens its page; + ▾ lists the other ways in (1257ms)
- ✓ the new lead is in Leads (356ms)

## ✓ journey: shared post, intro, answer, data to ETB, DNC, session bar

- ✓ sign up and open Hunting (1743ms)
- ✓ a post shared from Threads opens as a prospect with its words (472ms)
- ✓ before the message: the post's context and the stage that fits (193ms)
- ✓ their date, as a day, checked against booked jobs (45ms)
- ✓ Saran: the script fitted to their post, every change said, still editable (1241ms)
- ✓ an empty stage takes an example, filled in with their need (70ms)
- ✓ a new template shows its stage, the words it can use, and a preview (1109ms)
- ✓ start a session: the bar shows over the page (53ms)
- ✓ Copy, then Udah, logs the intro; Batal takes it back (805ms)
- ✓ send it for real from the journey; the bar counts it (3111ms)
- ✓ they answer: the reply goes in the history, then Tertarik (2499ms)
- ✓ their page: the answer is marked there, Back returns to their card (1286ms)
- ✓ this month's promo: a campaign made from their page and sent from it (8259ms)
- ✓ Kasih data makes them ETB and a Hot lead (1278ms)
- ✓ the DM log follows the journey (52ms)
- ✓ percakapan: a person reads like a chat, and the next message goes from there (1142ms)
- ✓ the next person comes from a queue; a quiet one is dropped to Arsip and brought back (2598ms)
- ✓ pasted from the bar; asking not to be contacted locks them (2610ms)
- ✓ find a journey by its ID, with its summary (334ms)
- ✓ ending the session leaves a summary (68ms)
- ✓ performa hunter counts the conversion (66ms)
- ✓ the Hot lead is in Leads (362ms)
- ✓ log aktivitas: today on the heat map, that day's list, one kind (944ms)
- ✓ dashboard kamu: the month's numbers, trend and funnel (415ms)

## ✓ perlu ditindak: the most money due on top, WhatsApp from a card counts once you say so, Batal

- ✓ sign up, then two follow-ups and a late bill arrive (545ms)
- ✓ the most money due is Paling mendesak; the rest by date (16ms)
- ✓ Chat on a follow-up opens WhatsApp, is logged, and comes back in three days (300ms)
- ✓ Batal puts it back on top (97ms)
- ✓ Kirim pengingat on a late bill rests it for two days (160ms)

## ✓ beranda: three modes — jualan, report & closing, belajar

- ✓ sign up: Beranda opens on Jualan (358ms)
- ✓ Report & closing: the month, both funnels, and the full reports (85ms)
- ✓ Atur target: a sheet with Batal, a reason when empty, then saved (1208ms)
- ✓ the mode is remembered when coming back (317ms)
- ✓ Belajar: what works, the no's, practice, tips per stage (67ms)
- ✓ the bell's popover closes with Escape and a tap outside (57ms)
- ✓ back to Jualan: start hunting from the strip (418ms)

## ✓ guild: bring Pribadi data in under your name, and back

- ✓ a lead and a client with a chat in Pribadi, then a new guild (3378ms)
- ✓ with the workspace picker, the header still fits a 320px phone (39ms)
- ✓ in the guild, Leads says a lead is still in Pribadi (583ms)
- ✓ bring it in: it's in the guild and gone from Pribadi (2265ms)
- ✓ and back to Pribadi (1785ms)

## ✓ website leads: member, then claim, become one lead

- ✓ a member signs up on the site (10ms)
- ✓ the owner signs in (262ms)
- ✓ the member shows as a lead nobody has contacted yet (371ms)
- ✓ the same person claims the offer (12ms)
- ✓ it becomes one lead that wrote in, not two (4ms)
- ✓ Dari mana uangnya lists the campaign (358ms)

## ✓ website leads via AgenticWhale: signed lead lands in Leads, unsigned is refused

- ✓ a lead signed by someone else is refused (6ms)
- ✓ AgenticWhale's signed lead is kept (26ms)
- ✓ the owner signs in (260ms)
- ✓ Lead masuk dari situs shows it with its site (1438ms)
- ✓ and it is one lead in Leads, opened from the box (614ms)

## ✓ access: invite-only, and who may spend the Google key

- ✓ someone who signs up on their own finds it closed (413ms)
- ✓ and the server refuses them the Google key (31ms)
- ✓ they ask an admin to let them in (68ms)
- ✓ the owner comes in and may search (256ms)
- ✓ the owner approves them for AI scan only, and makes them an admin (973ms)
- ✓ the owner's guild lets the invited person in, Cari bisnis not yet (2671ms)
- ✓ the Leader opens Cari bisnis to members, and the member may search (528ms)

## ✓ dialogs work from the keyboard

- ✓ sign up (360ms)
- ✓ a lead opens with Enter (857ms)
- ✓ Escape closes it and focus returns to what opened it (9ms)
- ✓ the add-lead dialog focuses its first field and keeps Tab inside (43ms)

## ✓ analisis chat: stage, script match and an adjusted reply, kept and deleted

- ✓ sign up and open Analisis Chat (1705ms)
- ✓ two names and no seller: it asks who you are instead of guessing (694ms)
- ✓ an existing provider is an objection: acknowledge and ask, no pitch (1030ms)
- ✓ a price question can't go out without a real price (164ms)
- ✓ history: both kept, one opened again, all deleted (1825ms)

## ✓ script library and quick pitch

- ✓ sign up (357ms)
- ✓ Script Library shows 8, then more (399ms)
- ✓ no match says so and Reset saringan brings every script back (53ms)
- ✓ Simulator: pick a type and a scenario, copy a script, start over (490ms)
- ✓ Quick Pitch steps aside while scrolling down, and the page ends clear of it (973ms)
- ✓ Quick Pitch opens from the floating button (324ms)

## ✓ guild: found, invite, join by link, sell, team report with target

- ✓ leader signs up and founds a guild (1272ms)
- ✓ the crest: colour and symbol, then a PNG logo, from the banner (849ms)
- ✓ each member picks their own character (495ms)
- ✓ leader makes a member invite link (121ms)
- ✓ someone else opens the link, signs up, and joins (912ms)
- ✓ the member logs a chat and closes it (805ms)
- ✓ the member sees only their own row in the team report (24ms)
- ✓ the leader sees the member's deal in the team pipeline (56ms)
- ✓ the leader sets a target and sees progress (449ms)
- ✓ the leader freezes the team report (43ms)
- ✓ the leader saves the team report as a named PDF file (117ms)
- ✓ reopening a frozen team report asks first (398ms)
- ✓ the activity log shows who did what (155ms)
- ✓ the leader hands the member's deal to themself (451ms)
- ✓ the guild as a workspace: a member's lead reaches the leader, not Pribadi (2738ms)
- ✓ dashboard tim: a member sees their own, the leader sees each seller and opens one (2670ms)
- ✓ the leader promotes the member to officer (65ms)
- ✓ removing a member asks first, with Batal (391ms)

## ✓ server: API needs sign-in, a new account starts empty

- ✓ scan and Threads refuse a caller who isn't signed in (25ms)
- ✓ a signed-in caller gets past the gate (19ms)
- ✓ sign up: no example leads are written into the account (717ms)

## ✓ report klien: chat with source to lunas, content, frozen report

- ✓ sign up (363ms)
- ✓ add a client (843ms)
- ✓ log a chat from TikTok with what the customer said (450ms)
- ✓ move it qualified → penawaran → won → lunas (1780ms)
- ✓ a lunas deal with an unknown source asks for it (832ms)
- ✓ add this month's content numbers (347ms)
- ✓ the report joins them: baseline month, source, unknown row (55ms)
- ✓ freeze it and get a WhatsApp link (53ms)
- ✓ the monthly report saves as a PDF named after it (124ms)
- ✓ reopening a frozen report asks first (391ms)
- ✓ a typed-in chat asks before it's thrown away; a deal delete asks too (1261ms)
- ✓ a chat untouched for 10 days shows up in Perlu Ditindak (816ms)

## ✓ script pesan: lifecycle, rows, actions in a sheet, filter, keyboard, three screen sizes

- ✓ seeded scripts sit under their stage, at 390, 375 and 1440 wide (8780ms)

## ✓ navigasi balik: closing lands where you came from

- ✓ a production-size account (616ms)
- ✓ their contact page → Percakapan → close: back on their contact page (2577ms)
- ✓ a lead's Chat button → Pesan → close: back on the list, not on a page you didn't open (1040ms)
- ✓ Beranda → a prospect's card → their contact page in Hunting → close: back on Beranda (748ms)
- ✓ Perlu ditindak → a lead → close: the list is still open (740ms)
- ✓ a lead's Riwayat → a quote → Kembali ke the lead: its page, on the tab it was opened from (822ms)

## ✓ kiriman tertunda: a send whose screen is gone is asked app-wide, also after a reload

- ✓ a script to send (855ms)
- ✓ copied, then left Hunting before answering: the app asks, and Udah records it (10330ms)
- ✓ copied, then the app reloads (iOS does that in WhatsApp): asked again, Belum records nothing (2407ms)
- ✓ answered on its own screen: never asked twice (1803ms)

## ✓ akses AI: connect a connector read-only, use it, revoke it

- ✓ Akses AI opens with nothing connected (1019ms)
- ✓ a connector registers and asks; the page names it and offers three answers (1084ms)
- ✓ the code becomes a token that reads, and is refused a write (46ms)
- ✓ Cabut on Akses AI ends the token at once (397ms)

## ✓ angka jujur: perlu ditindak sama, abis dibales gali kebutuhan, script per kirim di Insights

- ✓ sign up and seed: a lead who answered today, one sent with a script, a follow-up coming (455ms)
- ✓ Perlu ditindak: the sheet says the same as the queue (1621ms)
- ✓ a lead who answered today is offered Gali kebutuhan (1183ms)
- ✓ Insights counts the opener: 2 sent, 1 answered (1042ms)
