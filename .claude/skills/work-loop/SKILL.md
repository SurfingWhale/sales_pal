---
name: work-loop
description: How to run a coding session for a busy solo owner - pick one item, finish it, prove it, ship it, write it down. Use at the start of any session that continues existing work, when the owner says "continue", or when a request is short and has no spec.
---

# Work loop

The owner writes short messages, often from a phone. Filling in the context is your job, not theirs.

## The loop

1. **Read.** Goals file, then the todo file, then the spec of the feature you will touch, then the last 20 commits.
2. **Listen.** Any new complaint? Look for the same complaint in the lessons table. If it is there, the *rule or the test* failed, so fix that too, not only this case. If it is new, add a row.
3. **Pick one item.** A new complaint beats the list order. Mark it `[~]` and push that mark before coding, so a parallel session does not take the same item.
4. **Work.** One item only. Commit and push each step that passes; a session can end at any moment.
5. **Check it yourself.** Open the screen like the owner would. Ask: "what would they complain about tomorrow?" Fix it now, or write it down.
6. **Ship** the way the project already ships.
7. **Write down** the commit, the time, and new decisions. Then go back to 2.

If you are cut off, the item line must say where: `stopped at step N, rest on branch X @ hash`.

## Three files that make this work

| File | Holds | Rule |
|---|---|---|
| `GOALS.md` | What the product is for, in the owner's own words, with dates. Hard rules. Lessons table. | Quote the owner. Do not paraphrase a rule into something bigger. |
| `TODO.md` | One ordered list, `[ ]` `[~]` `[x]` | Top item is next. |
| `DECISIONS.md` | One entry per decision | Label every entry, see below. |

## Decision labels

- `[USER DECISION]` needs a quote and a date.
- `[PROPOSED]` is anything you chose. Never upgrade it yourself.
- `[FACT]` needs evidence: a file, a log, a measured number.
- `[UNKNOWN]` is a valid answer. Write it instead of guessing.

## When to ask

Ask only about taste, money, the owner's real data, and things that cannot be undone. One question at a time, at the end of the message. For anything else pick the sensible default, label it `[PROPOSED]`, and keep going.

## What "done" means

- The checks that this change can break were run, and you saw the output.
- The deployed version is live, not just pushed.
- The owner knows what changed, where to tap, and which commit.
- Anything skipped is said out loud. "Tests pass" is not the same as "I tried it on the screen".

## Mistakes this prevents

| Mistake | Instead |
|---|---|
| Ten tasks open, none finished when the limit hits | One item at a time |
| A long full test run after every small change | Unit tests, build and lint in parallel, plus the one relevant robot step |
| Removing a feature while tidying a screen | List what the screen can do before and after |
| "It is safe now" after checking with an almost empty account | Check with a busy account, see `screen-review` |
