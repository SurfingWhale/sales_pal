# Flow test report — 2027-01-01 01:48

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 27 / 64 ms | 35/36 clean |

All taps: 55, p75 27 ms, p95 55 ms, max 64 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (13426ms)
- ✓ sign up (2609ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1165ms)
- ✓ visit every place and tab (168487ms)
- ✓ open the things a seller opens all day (100049ms)
