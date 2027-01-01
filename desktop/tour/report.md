# Flow test report — 2027-01-01 07:28

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 26 / 62 ms | 35/36 clean |

All taps: 55, p75 26 ms, p95 53 ms, max 62 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (13243ms)
- ✓ sign up (2086ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (730ms)
- ✓ visit every place and tab (167878ms)
- ✓ open the things a seller opens all day (99882ms)
