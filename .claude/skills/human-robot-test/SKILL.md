---
name: human-robot-test
description: Browser tests that behave like a person - touch, scroll, type, change their mind, come back - instead of calling the page's code. Use when writing or reviewing Playwright/E2E tests, when the owner finds a bug the tests missed, or before shipping a screen with lists, menus, sheets or gestures.
---

# Human robot test

A test that clicks an element by selector can pass on a screen nobody can use. Playwright scrolls the element into view, waits for it, and clicks its centre. People do none of that.

## Safety first

Run against an emulator or a demo account. Never against real user data, not even "just to read".

## Act like a person

| Person does | Robot must do | Not this |
|---|---|---|
| Scrolls a menu with a finger or a wheel | `page.mouse.move` over the list, then `page.mouse.wheel`; touch events for a phone | `scrollIntoView`, setting `scrollTop` |
| Opens a dropdown and looks before typing | Scroll it first, pick the last item, then try typing | Type the exact name straight away |
| Swipes a card | Real touch start, several moves, end | Calling the swipe handler |
| Types with the keyboard open | Shrink the visible area and check that the field is still visible | Only `fill()` |
| Gets interrupted | Press back in the middle, then reopen | Always finishing the flow |
| Reads the result | Check the text on the screen, then reload and check again | Only checking that no error was thrown |

Use `.click()` with a selector for getting to the place under test. Use real input for the thing under test.

## Judge like a person

After each step, ask the page:

- Did what I touched move, open, or answer within about 100 ms?
- Is the thing I need covered by something else? Compare `document.elementFromPoint` with the element.
- Is anything cut off, wider than the screen, or smaller than a finger (44 px)?
- When I go back, am I where I was, with the same filter and scroll position?
- Did it say "saved"? Reload. Is it really there?

## Use a busy account

Most layout bugs only show with a lot of data. Seed long names, big numbers, 200 rows, zero rows, and one item that is overdue. A screen that looks fine with three rows is not tested.

## Sizes

Phone 390, small phone 320, laptop 1440. Check that text fits at 320 and that the laptop view is not a stretched phone.

## Keep it short

One named step per behaviour, runnable alone (`QA_ONLY=name`). A run that takes minutes will be skipped by everybody, including you.

## When the owner finds what the robot missed

1. Write the step that fails for the same reason they saw.
2. Watch it fail.
3. Fix the app. Watch it pass.
4. Search for the same pattern elsewhere. One unscrollable dropdown usually means a shared component, so every place using it is broken.

## Limits

An emulated phone is not a phone. Say so when it matters: momentum scrolling, the iOS keyboard and the notch need a real device.
