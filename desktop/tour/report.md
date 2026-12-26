# Flow test report — 2026-12-26 09:22

1/1 flows passed · 1280×900 · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 28 / 83 ms | 30/30 clean |

All taps: 53, p75 28 ms, p95 56 ms, max 83 ms.

## ✓ tour: every screen with a busy account

- ✓ sign up (2253ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1010ms)
- ✓ visit every place and tab (169010ms)
- ✓ open the things a seller opens all day (121051ms)
