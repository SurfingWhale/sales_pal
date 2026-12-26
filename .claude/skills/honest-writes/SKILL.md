---
name: honest-writes
description: Make every save, delete and bulk action tell the truth - no silent failures, no half-finished changes, a way to undo. Use when writing code that changes stored data, when a button says "saved" but nothing changed, or when reviewing catch blocks around database writes.
---

# Honest writes

The worst bug is a success message for something that did not happen. The user trusts it and finds out weeks later.

## Rules

1. **A write returns an outcome.** `{ ok: true }` or `{ ok: false, error }`. The caller must look at it. Add a lint rule or a unit test that fails when a result is ignored.
2. **The message comes after the outcome.** Never show "saved" before the database answered. Offline is its own state: "waiting for connection".
3. **One user action is one atomic write.** If approving a quote also closes the lead, both go into the same batch or transaction.
4. **Say how far a bulk action got.** "120 of 178 saved, 58 failed: daily limit reached", with a button to retry the 58.
5. **Say why in the user's words.** Permission, no connection, limit reached, changed by someone else. Not `FirebaseError: 7`.
6. **Undo beats "are you sure?"** Offer undo for a few seconds and keep deleted items in a bin. Ask first only when undo is impossible.
7. **Do not overwrite newer data.** Keep a revision number on each record. Send the one you read; refuse when it has changed.

## Shape

```js
export async function saveOutcome(write) {
  try { await write(); return { ok: true } }
  catch (error) { return { ok: false, error, reason: reasonFor(error) } }
}

const r = await saveOutcome(() => batch.commit())
if (!r.ok) return toast('error', `Not saved. ${r.reason}`)
toast('ok', 'Saved', { undo })
```

## An empty catch is allowed when

the write is truly optional (a counter, an activity line) **and** a comment says why losing it is fine. If a user would act on the missing data, it is not optional.

## Test it

- Make the database refuse the write. The screen must say it failed and keep what the user typed.
- Fail the second of two writes. Nothing may be half done.
- Save, reload, look again.
- Press the button twice quickly. One record.
