---
name: screen-review
description: Review or build a screen so it is calm, readable and useful on phone and laptop - spacing, long lists, sticky headings, type sizes, empty boxes. Use before shipping UI, when the owner says a screen looks messy, cramped, empty or "just a list", and when a screen keeps getting new buttons.
---

# Screen review

The project's own design rules win over this file. Use this where they are silent.

## Start with the job

Write one line: "On this screen the user finds out ___ and can ___." Then:

- One main button per screen.
- Every box must answer a question or do something. Otherwise merge it or remove it.
- Never remove something the owner likes while tidying. List the features before and after.

## Lists

- A list that can grow does not make the page grow. Show a few, then "Show 12 more", or give it a fixed-height area.
- Hide zero and empty rows behind one line that says how many there are.
- Group headings stick while you scroll, so the user always knows which part they are in. With more than three groups, add a jump rail that highlights the current one.
- Opening an item and coming back returns to the same scroll position.

### Making sticky headings work

- An ancestor with `overflow: hidden` breaks `position: sticky`. Use `overflow: clip`.
- Offset the heading by the bar above it, plus the phone's safe area.
- If the bar above hides on scroll, tie the offset to its *visible* height.
- When the app scrolls by itself (a jump), pause the hide-on-scroll logic or they fight.
- Do not define components inside a component that re-renders on scroll. The rows remount and flicker.

## Type

| Text | Phone |
|---|---|
| Row name | 14 px, medium |
| Row amount | 13 px, semibold, `tabular-nums`, no wrapping |
| Label | 11 px at least |
| Screen's main number | one size, once per screen |

If a table feels heavy, the usual cause is not size but weight: name and number are both bold. Make one of them lighter. Never shrink text to make things fit; show less instead.

## Space

- Boxes in the same row have the same height.
- One card style, one radius, one gap size. Do not invent a new one per screen.
- On a laptop, use the width: a second column or a table, not a stretched phone. Check again with the side menu collapsed.

## Colour

- Colour means something (in, out, warning) or it is the brand colour. Nothing else.
- Before removing a colour, find out what it tells the user.
- Dark text on coloured fills, unless white passes contrast.

## Touch and reading

- 44 px targets, 40 px inside a compact card. 16 px in input fields, or iOS zooms in.
- The field being typed in stays above the keyboard.
- Long text ends in "…" and opens on tap.
- Buttons name their action: "Delete 3 rows", not "OK".
- Longer explanations go behind a "?", and each fact appears once per page.

## Before you ship

Look at it at 390, 320 and 1440 px, light and dark, with a busy account and an empty one. Then use `human-robot-test` for anything that scrolls or opens.
