# Flow test report — 2026-12-26 10:36

1/1 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 22 / 59 ms | 34/35 clean |

All taps: 53, p75 22 ms, p95 49 ms, max 59 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (9336ms)
- ✓ sign up (2319ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (640ms)
- ✓ visit every place and tab (166550ms)
- ✓ open the things a seller opens all day (119272ms)
