# Flow test report — 2026-12-31 00:01

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 55 | 27 / 66 ms | 35/36 clean |

All taps: 55, p75 27 ms, p95 58 ms, max 66 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (13302ms)
- ✓ sign up (2081ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1159ms)
- ✓ visit every place and tab (169402ms)
- ✓ open the things a seller opens all day (100294ms)
