# Flow test report — 2027-01-01 01:47

1/1 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 21 / 54 ms | 35/36 clean |

All taps: 55, p75 21 ms, p95 45 ms, max 54 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (12840ms)
- ✓ sign up (1543ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (838ms)
- ✓ visit every place and tab (166014ms)
- ✓ open the things a seller opens all day (97675ms)
