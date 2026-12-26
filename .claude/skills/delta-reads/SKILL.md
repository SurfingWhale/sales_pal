---
name: delta-reads
description: Stop an app from re-reading its whole database - read only what changed, keep a verified copy, and stay usable when a daily quota runs out. Use when an app on Firestore or another pay-per-read store is slow to open, hits RESOURCE_EXHAUSTED, or needs to feed an AI connector.
---

# Delta reads

Firestore charges per document read. 5,000 records opened ten times a day is 50,000 reads, which was the whole free daily allowance when this was written. Check the current limit.

## Measure first

Count documents per screen and per action before changing anything. The expensive one is often not the one you suspect.

## Read only what changed

Every write, from every path, does this:

- sets `_updatedAt` to the **server** time
- increases `_rev` by one
- on delete, also writes `{ ids, _updatedAt }` to a "gone" collection

The client keeps a local copy, then listens to `_updatedAt > newest I have, minus 5 minutes`, plus the gone list. Apply deletes first, then changes, so a restored record survives.

The weak point is one forgotten write path. Guard it with a unit test that scans the source for writes without `_updatedAt`.

## Verify the copy

After merging, compare the number of records and the sum of `_rev` with the server's aggregate queries. These are cheap. If they differ, do a full read and rebuild the copy. A forgotten `_updatedAt` then costs money, but does not show wrong numbers.

Also rebuild when the copy is a week old or fails to parse.

## Feeding a server or an AI

Store all records, compressed, in a few documents (1 MB limit each). All parts carry the same generation id, so a half-written copy is detected. Next read: the parts, plus the changes, plus the check.

## When the quota runs out

- Say so, with the time it comes back. Never a spinner or an empty list.
- Keep showing the local copy, marked as not fresh.
- Give background jobs and AI their own smaller daily budget, so they cannot lock the owner out of the app. See `templates/read-budget.mjs` in the `mcp-connector` skill.
- Refuse an expensive read **before** starting it, not halfway.
