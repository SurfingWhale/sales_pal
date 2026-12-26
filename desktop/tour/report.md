# Flow test report — 2026-12-26 11:02

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 37 / 88 ms | 34/35 clean |

All taps: 53, p75 37 ms, p95 73 ms, max 88 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (9801ms)
- ✓ sign up (2664ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1367ms)
- ✓ visit every place and tab (172302ms)
- ✓ open the things a seller opens all day (123918ms)
