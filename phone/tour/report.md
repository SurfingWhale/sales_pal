# Flow test report — 2026-12-26 10:36

1/1 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 26 / 68 ms | 34/35 clean |

All taps: 53, p75 26 ms, p95 54 ms, max 68 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (9492ms)
- ✓ sign up (2171ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1113ms)
- ✓ visit every place and tab (168688ms)
- ✓ open the things a seller opens all day (120648ms)
