# Flow test report — 2026-12-31 00:00

1/1 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 24 / 56 ms | 35/36 clean |

All taps: 55, p75 24 ms, p95 47 ms, max 56 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (13056ms)
- ✓ sign up (1562ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1008ms)
- ✓ visit every place and tab (166353ms)
- ✓ open the things a seller opens all day (98178ms)
