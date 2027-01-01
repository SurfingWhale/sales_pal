# Flow test report — 2027-01-01 08:09

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 25 / 60 ms | 35/36 clean |

All taps: 55, p75 25 ms, p95 49 ms, max 60 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (12929ms)
- ✓ sign up (2057ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (741ms)
- ✓ visit every place and tab (166876ms)
- ✓ open the things a seller opens all day (98652ms)
