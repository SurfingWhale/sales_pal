# Flow test report — 2026-12-26 10:37

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 34 / 89 ms | 34/35 clean |

All taps: 53, p75 34 ms, p95 72 ms, max 89 ms.

## HIG audit findings (2 unique)

- axe html-has-lang (serious): html — “” — first at *tour: every screen with a busy account → tour og-image*
- axe image-alt (critical): img — “” — first at *tour: every screen with a busy account → tour og-image*

## ✓ tour: every screen with a busy account

- ✓ landing page, tab icon and link preview are SalesPal's own (9667ms)
- ✓ sign up (2641ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1355ms)
- ✓ visit every place and tab (172204ms)
- ✓ open the things a seller opens all day (123294ms)
