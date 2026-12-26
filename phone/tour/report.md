# Flow test report — 2026-12-26 09:22

1/1 flows passed · 390×844 phone · production build · emulators (project `demo-salespal`)

## How it feels

| Flow | Taps | Tap → next frame p75 / max | HIG audit |
|---|---:|---|---|
| tour: every screen with a busy account | 53 | 28 / 71 ms | 30/30 clean |

All taps: 53, p75 28 ms, p95 57 ms, max 71 ms.

## ✓ tour: every screen with a busy account

- ✓ sign up (2211ms)
- ✓ seed a production-size account (200 leads, 40 quotes, 50 invoices, 60 prospects) (1147ms)
- ✓ visit every place and tab (169377ms)
- ✓ open the things a seller opens all day (120789ms)
