// A tour of every screen with a production-size account, for a look by eye
// (owner, 26 Des: "uji make robot touch bukan ci/cd hijau doang").
//
//   FLOWS=tour SHOTS=1 node tests/flows/run.mjs
//
// It never fails on what it finds: every screen is opened, pictured
// (SHOTS=1), audited, and measured — how many screens tall the page is, and
// every long list that grows the page instead of scrolling in its own box.
// What it saw goes to tests/flows/out/tour.json.

import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { signup, go, uidOf, seedDocs, bigAccount, stubMap } from "./flows.mjs";

const OUT = new URL("./out/", import.meta.url).pathname;
const LOG = OUT + "tour.json";
const seen = [];
const save = () => {
  const size = process.env.DEVICE || (process.env.DESKTOP ? "desktop" : "phone");
  const prev = existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : {};
  writeFileSync(LOG, JSON.stringify({ ...prev, [size]: seen }, null, 1));
};

// How the screen sits: page height in screens, and long lists without their own scroll.
async function measure(page) {
  return page.evaluate(() => {
    const vh = innerHeight;
    const name = (e) => e.getAttribute("aria-label") || e.id || `${e.tagName.toLowerCase()}.${[...e.classList].slice(0, 2).join(".")}`;
    const lists = [];
    for (const e of document.querySelectorAll("ul, ol, table, tbody, [role=list], [role=grid], .sp-list, div")) {
      const kids = e.children.length;
      if (kids < 12) continue;
      const r = e.getBoundingClientRect();
      if (r.height < vh * 1.2 || r.width < 100) continue;
      const own = /(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight;
      let boxed = own;
      for (let p = e.parentElement; p && p !== document.body && !boxed; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (/(auto|scroll)/.test(cs.overflowY) && p.clientHeight < vh) boxed = true;
      }
      if (!boxed) lists.push({ list: name(e), rows: kids, screensTall: +(r.height / vh).toFixed(1) });
    }
    // Only the outermost of nested matches.
    const top = lists.filter((l, i) => !lists.some((o, j) => j < i && o.rows >= l.rows && o.screensTall >= l.screensTall));
    return {
      screens: +(document.documentElement.scrollHeight / vh).toFixed(1),
      sideways: document.documentElement.scrollWidth > innerWidth + 1,
      longLists: top.slice(0, 5),
      dialogs: [...document.querySelectorAll("[role=dialog]")].map(d => d.getAttribute("aria-label") || "").filter(Boolean),
    };
  }).catch(e => ({ error: String(e.message).slice(0, 120) }));
}

// One screen: open it, wait for it to settle, picture, audit, measure. A miss is noted, not fatal.
async function visit(t, label, open) {
  const { page } = t;
  const started = Date.now();
  let error = "";
  try {
    await open();
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => undefined);
    await page.waitForTimeout(800);
  } catch (e) { error = String(e.message || e).split("\n")[0].slice(0, 200); }
  const ms = Date.now() - started;
  await t.audit(`tour ${label}`);
  seen.push({ label, ms, error, ...(await measure(page)) });
  save();
}

async function closeAll(page) {
  for (let i = 0; i < 4 && await page.locator(".modal-overlay, [role=dialog]").count(); i++) {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
  }
}

export const flows = [
  {
    name: "tour: every screen with a busy account",
    async run(t) {
      const { page, project, base } = t;
      let email = "";
      await t.step("landing page, tab icon and link preview are SalesPal's own", async () => {
        await visit(t, "Landing", async () => { await page.goto(base + "/"); });
        await visit(t, "Landing alur", async () => { await page.locator("#alur").scrollIntoViewIfNeeded(); });
        await visit(t, "Landing layar aslinya", async () => {
          await page.locator(".lp-screens").scrollIntoViewIfNeeded();
          await page.locator(".lp-screens img").first().evaluate(img => img.complete || new Promise(r => { img.onload = r; img.onerror = r; }));
        });
        await page.evaluate(() => window.scrollTo(0, 0));
        const head = await page.evaluate(() => ({
          icons: [...document.querySelectorAll("link[rel~=icon], link[rel=apple-touch-icon]")].map(l => l.getAttribute("href")),
          og: document.querySelector("meta[property='og:image']")?.getAttribute("content") || "",
          title: document.title,
        }));
        if (!head.icons.includes("/favicon.ico")) throw new Error(`no /favicon.ico link: ${head.icons.join(", ")}`);
        if (!/\/og\.png$/.test(head.og)) throw new Error(`og:image is "${head.og}"`);
        if (!/SalesPal/.test(head.title)) throw new Error(`title is "${head.title}"`);
        for (const [path, type] of [["/favicon.ico", /icon/], ["/apple-touch-icon.png", /png/], ["/icon-192.png", /png/], ["/icon-512.png", /png/], ["/icon-maskable-512.png", /png/], ["/og.png", /png/]]) {
          const r = await page.request.get(base + path);
          if (r.status() !== 200 || !type.test(r.headers()["content-type"] || "")) throw new Error(`${path}: ${r.status()} ${r.headers()["content-type"]}`);
        }
        const m = await (await page.request.get(base + "/manifest.json")).json();
        if (!m.icons.some(i => i.purpose === "maskable")) throw new Error("manifest has no maskable icon");
        seen.push({ label: "Landing head", ...head });
        save();
        // The icons themselves, for a look by eye.
        await page.goto(base + "/og.png");
        await t.audit("tour og-image");
        // Same origin, plain page: an image document never finishes setContent,
        // and a blank page can't load from localhost.
        await page.goto(base + "/login");
        await page.evaluate(() => {
          document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:99999;padding:24px;display:flex;gap:24px;align-items:center;background:#eee">
            <img src="/favicon.ico" width="16" alt="favicon 16"><img src="/favicon.ico" width="32" alt="favicon 32"><img src="/icon-192.png" width="96" alt="ikon app">
            <img src="/apple-touch-icon.png" width="90" style="border-radius:20px" alt="ikon iPhone"><img src="/icon-maskable-512.png" width="96" style="border-radius:50%" alt="ikon Android"></div>`;
          return Promise.all([...document.images].map(i => i.complete || new Promise(r => { i.onload = r; i.onerror = r; })));
        });
        await page.waitForTimeout(500);
        await t.audit("tour icons");
      });
      await t.step("sign up", async () => { email = await signup(t); });
      await t.step("seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects)", async () => {
        const uid = await uidOf(project, email);
        if (!uid) throw new Error(`no emulator user for ${email}`);
        await seedDocs(project, bigAccount(uid));
        await page.reload();
        await page.waitForURL("**/dashboard");
        await stubMap(page);
      });
      await t.step("visit every place and tab", async () => {
        const places = [
          ["Beranda"], ["Hunting"],
          ["Jualan", "Leads"], ["Jualan", "Penawaran"], ["Jualan", "Invoice"], ["Jualan", "Paket"],
          ["Tim & Report", "Dashboard tim"], ["Tim & Report", "Guild"], ["Tim & Report", "Report Klien"],
          ["Tim & Report", "Log aktivitas"], ["Tim & Report", "Outreach"], ["Tim & Report", "Rejection Log"],
          ["Belajar", "Script Library"], ["Belajar", "Analisis Chat"], ["Belajar", "Simulator"], ["Belajar", "AI Playbook"],
        ];
        for (const [place, tab] of places) {
          await visit(t, tab ? `${place} › ${tab}` : place, async () => {
            await closeAll(page);
            await page.evaluate(() => window.scrollTo(0, 0));
            await go(page, place.replace("Tim & Report", "Tim"), tab);
          });
        }
      });
      await t.step("open the things a seller opens all day", async () => {
        await visit(t, "Leads › a lead's page", async () => {
          await closeAll(page);
          await go(page, "Jualan", "Leads");
          await page.locator(".lead-row").first().click();
          await page.getByRole("dialog", { name: /^Profil / }).waitFor();
        });
        await visit(t, "Leads › Tambah lead (Tempel)", async () => {
          await closeAll(page);
          await go(page, "Jualan", "Leads");
          await page.getByRole("button", { name: /tambah lead/i }).first().click();
          await page.getByRole("tablist", { name: "Cara nambah lead" }).waitFor();
        });
        await visit(t, "Leads › Tambah lead (Cari di Maps)", async () => {
          await page.getByRole("tablist", { name: "Cara nambah lead" }).getByRole("tab", { name: "Cari di Maps", exact: true }).click();
        });
        await visit(t, "Beranda › Perlu ditindak, semua", async () => {
          await closeAll(page);
          await go(page, "Beranda");
          await page.getByRole("button", { name: "Lihat semua", exact: true }).first().click();
          await page.getByRole("dialog", { name: /^Perlu ditindak/ }).waitFor();
        });
        await visit(t, "Penawaran › a quote", async () => {
          await closeAll(page);
          await go(page, "Jualan", "Penawaran");
          await page.getByText("Q-BIG-002").first().click();
        });
        await visit(t, "Invoice › an invoice", async () => {
          await closeAll(page);
          await go(page, "Jualan", "Invoice");
          await page.getByText("INV-BIG-002").first().click();
        });
        await visit(t, "Hunting › a prospect", async () => {
          await closeAll(page);
          await go(page, "Hunting");
          await page.getByRole("list", { name: "Daftar journey prospek" }).getByRole("button", { name: /^Journey / }).first().click();
        });
        await visit(t, "Profil & Pengaturan", async () => {
          await closeAll(page);
          await page.getByRole("button", { name: /Profil|Akun/ }).first().click();
        });
        await visit(t, "Insights (/insights)", async () => {
          await closeAll(page);
          await page.goto(`${base}/insights`);
          await page.getByText(/funnel|Funnel/).first().waitFor({ timeout: 15000 });
        });
        await visit(t, "Akses AI (/izin-ai)", async () => {
          await page.goto(`${base}/izin-ai`);
        });
      });
    },
  },
];
