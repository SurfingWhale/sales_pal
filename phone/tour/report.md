# Flow test report — 2026-12-30 23:57

0/1 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 0 | 0 / 0 ms | 3/4 clean |

All taps: 0, p75 0 ms, p95 0 ms, max 0 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✗ tour: every screen with a busy account

- **✗ landing page, tab icon and link preview are SalesPal's own** — page.setContent: Timeout 30000ms exceeded. · at `/icon-32.png` · screenshot `out/tour-every-screen-with-a-busy-account-1.png`
