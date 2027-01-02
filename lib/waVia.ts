
import { useEffect, useState } from "react";

// Kirim WhatsApp lewat: which WhatsApp a send button opens, per device.
//
// wa.me opens whichever WhatsApp the device picks. With both WhatsApp and
// WhatsApp Business on one phone that is usually the personal one, and a page
// can't change that. What a page can do:
//   - Android: an intent link names the app (com.whatsapp.w4b), so Chrome hands
//     the chat to WhatsApp Business. Without it installed, the fallback is wa.me.
//   - Mac, PC, iPad: WhatsApp Web (web.whatsapp.com) in the browser, logged in
//     with the business number. One tab is reused for the whole queue.
//   - iPhone: nothing. iOS itself picks the app for wa.me links and WhatsApp
//     Business has no documented link of its own, so the choice is made on the
//     phone (see WA_IPHONE_NOTE).
// Kept in localStorage, not Firestore: the right answer differs per device.

export type WaVia = "default" | "business" | "web";
export type WaDevice = "android" | "iphone" | "desktop";

const KEY = "sp-wa-via";
const EVT = "sp-wa-via";

export function waDevice(): WaDevice {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent || "";
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPod/i.test(ua)) return "iphone";
  return "desktop"; // Mac, PC, and iPad (iPadOS asks for the desktop site)
}

export const WA_LABEL: Record<WaVia, string> = {
  default: "Bawaan perangkat",
  business: "WhatsApp Business",
  web: "WhatsApp Web",
};

// What each choice means on this kind of device.
export function waChoices(d: WaDevice = waDevice()): { via: WaVia; hint: string }[] {
  if (d === "android") return [
    { via: "business", hint: "Langsung kebuka di app WhatsApp Business." },
    { via: "default", hint: "HP yang milih, biasanya WA personal." },
  ];
  if (d === "iphone") return [
    { via: "default", hint: "iPhone yang milih app-nya." },
  ];
  return [
    { via: "web", hint: "Kebuka di tab browser. Login WA Web pakai nomor bisnis." },
    { via: "default", hint: "Lewat app WhatsApp di perangkat ini, akun apa pun yang nyambung di situ." },
  ];
}

export const WA_IPHONE_NOTE = "Di iPhone, app-nya dipilih iOS, bukan SalesPal. Kalau WA personal juga ada di iPhone ini, link WhatsApp kebuka di situ. Biar pasti kebuka di WA Business, kirim dari iPad atau laptop pakai WhatsApp Web, atau kirim dari HP yang cuma ada WA Business.";

export function getWaVia(): WaVia {
  let v: string | null = null;
  try { v = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY); } catch { v = null; }
  const ok = waChoices().map(c => c.via);
  return v && (ok as string[]).includes(v) ? (v as WaVia) : "default";
}

export function setWaVia(v: WaVia) {
  try { localStorage.setItem(KEY, v); } catch { /* private mode: this tab only */ }
  window.dispatchEvent(new Event(EVT));
}

export function useWaVia(): WaVia {
  const [v, setV] = useState<WaVia>("default");
  useEffect(() => {
    const read = () => setV(getWaVia());
    read();
    window.addEventListener(EVT, read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener(EVT, read); window.removeEventListener("storage", read); };
  }, []);
  return v;
}

// n: international digits with no plus (or "" for pick-a-chat); text: the message.
export function waUrl(n: string, text: string, via: WaVia = getWaVia()): string {
  const wa = `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
  if (via === "web") {
    const q = [n && `phone=${n}`, `text=${encodeURIComponent(text)}`].filter(Boolean).join("&");
    return `https://web.whatsapp.com/send?${q}`;
  }
  if (via === "business" && waDevice() === "android") {
    const q = [n && `phone=${n}`, `text=${encodeURIComponent(text)}`].filter(Boolean).join("&");
    return `intent://send/?${q}#Intent;scheme=whatsapp;package=com.whatsapp.w4b;S.browser_fallback_url=${encodeURIComponent(wa)};end`;
  }
  return wa;
}

// Where a link opens: an app link stays on this page (a new tab would be left
// blank), WhatsApp Web reuses one tab, wa.me gets a new one.
export function waTarget(url: string): string {
  if (url.startsWith("intent:")) return "_self";
  if (url.startsWith("https://web.whatsapp.com/")) return "salespal-wa";
  return "_blank";
}

export function openWa(url: string) {
  if (waTarget(url) === "_self") window.location.href = url;
  else window.open(url, waTarget(url));
}

// The target for a WhatsApp link made now.
export function waLinkTarget(): string {
  return waTarget(waUrl("", ""));
}
