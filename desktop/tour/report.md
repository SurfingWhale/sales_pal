# Flow test report — 2027-01-01 07:48

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 31 / 67 ms | 35/36 clean |

All taps: 55, p75 31 ms, p95 61 ms, max 67 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (13487ms)
- ✓ sign up (2069ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1161ms)
- ✓ visit every place and tab (169077ms)
- ✓ open the things a seller opens all day (100578ms)
