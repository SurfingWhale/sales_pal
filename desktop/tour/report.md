# Flow test report — 2026-12-31 01:48

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 34 / 88 ms | 35/36 clean |

All taps: 55, p75 34 ms, p95 73 ms, max 88 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (14014ms)
- ✓ sign up (2621ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1432ms)
- ✓ visit every place and tab (172661ms)
- ✓ open the things a seller opens all day (102832ms)
