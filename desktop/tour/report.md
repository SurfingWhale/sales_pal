# Flow test report — 2027-01-02 14:18

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 27 / 70 ms | 35/36 clean |

All taps: 55, p75 27 ms, p95 56 ms, max 70 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (13331ms)
- ✓ sign up (2077ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (969ms)
- ✓ visit every place and tab (168980ms)
- ✓ open the things a seller opens all day (99904ms)
