// A daily read budget for the assistant, so it cannot use up the quota the app itself needs.
import { ToolError } from './mcp-server.mjs'

/** Firestore's free quota resets at midnight Pacific time. */
export const quotaDay = now => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(now)

export function createReadBudget({ db, daily = 15000, now = Date.now, collection = 'ai_usage' }) {
  /**
   * Runs load(meter). Call meter.need(n) BEFORE a read of about n documents: it refuses when the budget is too small.
   * Call meter.add(n) after a read. What was read is saved even when load() throws.
   * The count is approximate: two calls at the same moment can both start.
   */
  return async function withBudget(uid, load) {
    const ref = db.collection(collection).doc(uid), snap = await ref.get(), row = snap.exists ? snap.data() : {}
    const day = quotaDay(now()), before = row.day === day ? Number(row.used) || 0 : 0
    let used = 0
    const meter = {
      add: n => { used += n },
      need: n => { if (before + used + n > daily) throw new ToolError(`The assistant's reading budget for today is used up (${before + used} of ${daily}, this needs about ${n}).`) },
    }
    try { return await load(meter) }
    finally { if (used) await ref.set({ day, used: before + used }).catch(e => console.warn('read budget not saved', e?.message)) }
  }
}
