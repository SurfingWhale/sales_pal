# Flow test report — 2026-12-26 08:38

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 35 / 89 ms | 29/30 clean |

All taps: 53, p75 35 ms, p95 69 ms, max 89 ms.

## HIG audit findings (4 unique)

- axe color-contrast (serious): div:nth-child(3) > div:nth-child(1) > span:nth-child(1) — “Warm” — first at *tour: every screen with a busy account → tour Insights (/insights)*
- axe color-contrast (serious): div:nth-child(4) > div:nth-child(1) > span:nth-child(1) — “Hot” — first at *tour: every screen with a busy account → tour Insights (/insights)*
- axe color-contrast (serious): div:nth-child(4) > div:nth-child(3) > div > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) — “60%” — first at *tour: every screen with a busy account → tour Insights (/insights)*
- axe color-contrast (serious): div:nth-child(5) > div:nth-child(1) > span:nth-child(1) — “Closed” — first at *tour: every screen with a busy account → tour Insights (/insights)*

## ✓ tour: every screen with a busy account

- ✓ sign up (2782ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1325ms)
- ✓ visit every place and tab (172522ms)
- ✓ open the things a seller opens all day (123556ms)
