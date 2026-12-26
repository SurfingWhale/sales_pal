---
name: project-checkup
description: First pass over an existing app before changing anything. Finds the few problems that hurt users most and turns them into an ordered todo list. Use when starting on a project you have not worked on, or when the owner says "fix this app" without details.
---

# Project checkup

Read-only. The result is a short ordered list, not a rewrite.

## 1. Read what is already decided

README, CLAUDE.md, roadmap, decision records. Write down what is **on hold**: a held feature stays held until the owner says otherwise, even if you have a good template for it.

## 2. Search for the usual damage

Every hit is a candidate, not a bug. Open the code before you list it.

| Look for | Why | Search |
|---|---|---|
| Swallowed save errors | The app says "saved" and nothing was saved | `catch {}`, `.catch(() => {})` next to a write |
| Several writes in a row for one user action | Half of it can succeed | two or more `await updateDoc/setDoc` in one function |
| Live listeners without an error callback | Screen shows an empty list when the read was refused | `onSnapshot(` with only one callback |
| Whole-collection reads | Slow start, daily quota gone | `getDocs(collection(` and unfiltered listeners |
| The same number computed in two places | Two screens disagree | the word for that number: `total`, `balance`, `count` |
| Dates from `toISOString()` | Wrong day in the evening or early morning, depending on the timezone | `toISOString().slice(0, 10)` |
| Buttons that lead to another screen | No way back to where the user was | navigation calls outside the menu |

## 3. Walk the app

Use a busy test account and `human-robot-test`. On each screen answer three questions:

1. What question does this screen answer for the user?
2. What can they do here?
3. Can they get back?

A box that answers nothing and does nothing is a candidate to merge or remove.

## 4. Write the list

At most ten items, most painful first. Each has: what the user sees, where in the code, how you know, and which skill fixes it. Order:

1. Data that is lost or wrong
2. Actions that fail without saying so
3. Things that block a daily task
4. Looks and spacing
5. New features

Then start `work-loop` with item 1.
