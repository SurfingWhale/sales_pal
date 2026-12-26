// Writes by an assistant: checked first, all or nothing, written together with their history, and undoable.
import { ToolError } from './mcp-server.mjs'

export const MAX_ROWS = 50
const no = message => { throw new ToolError(message) }
const isId = v => typeof v === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(v)
const revOf = r => Number(r?._rev) || 0
const has = (o, k) => Object.hasOwn(o, k) && o[k] !== undefined

/**
 * @param {object} o
 * @param {object} o.db          Firestore admin instance
 * @param {string} o.collection  records live in users/{uid}/{collection}
 * @param {Record<string, (value: any) => boolean>} o.fields  only these can be changed, and only to values that pass
 * @param {(record: object) => string} [o.locked]  return a reason when this record may not be touched
 * @param {any} o.serverTime     FieldValue.serverTimestamp()
 * @param {any} o.removeField    FieldValue.delete()
 */
export function createChangeLog({ db, collection, fields, locked = () => '', serverTime, removeField, now = Date.now }) {
  const guard = r => { const why = locked(r); if (why) no(why) }
  const stamp = rev => ({ _rev: rev, _updatedAt: serverTime })

  function planOne(change, current) {
    const { id, rev, set, remove } = change
    if (!current) no(`Record ${id} was not found.`)
    if (Number(rev) !== revOf(current)) no(`Record ${id} changed since you read it. Read it again.`)
    guard(current)
    if (remove === true) {
      if (set !== undefined) no(`Record ${id}: send "set" or "remove", not both.`)
      return { kind: 'remove', id, before: current }
    }
    const keys = Object.keys(set && typeof set === 'object' ? set : {})
    if (!keys.length) no(`Record ${id}: nothing to change.`)
    for (const k of keys) {
      if (!Object.hasOwn(fields, k)) no(`Field "${k}" cannot be changed here.`)
      if (!fields[k](set[k])) no(`Record ${id}: the value for "${k}" is not valid.`)
    }
    guard({ ...current, ...set })   // e.g. moving a record into a closed month
    return { kind: 'edit', id, rev: revOf(current) + 1, to: set, from: Object.fromEntries(keys.filter(k => has(current, k)).map(k => [k, current[k]])), added: keys.filter(k => !has(current, k)) }
  }

  /** changes: [{ id, rev, set: {...} } | { id, rev, remove: true }]. dryRun returns the plan and writes nothing. */
  async function apply({ uid, by = 'AI' }, { changes, reason, dryRun = false }) {
    if (!Array.isArray(changes) || !changes.length) no('No changes were sent.')
    if (changes.length > MAX_ROWS) no(`At most ${MAX_ROWS} records at a time.`)
    if (!changes.every(c => isId(c?.id))) no('A record id is not valid.')
    if (new Set(changes.map(c => c.id)).size !== changes.length) no('The same record was sent twice.')
    if (typeof reason !== 'string' || !reason.trim()) no('Say in one sentence why.')
    const user = db.collection('users').doc(uid), col = user.collection(collection), log = user.collection('aiChanges').doc()
    return db.runTransaction(async trx => {
      const docs = await trx.getAll(...changes.map(c => col.doc(c.id)))
      const items = changes.map((c, i) => planOne(c, docs[i].exists ? docs[i].data() : null))   // everything is checked before the first write
      if (dryRun) return { dry_run: true, plan: items }
      for (const it of items) {
        if (it.kind === 'edit') trx.update(col.doc(it.id), { ...it.to, ...stamp(it.rev) })
        else {
          trx.create(user.collection('trash').doc(`${log.id}_${it.id}`), { collection, id: it.id, data: it.before, changeId: log.id, deletedAt: serverTime })
          trx.delete(col.doc(it.id))
        }
      }
      noteGone(trx, user, items.filter(i => i.kind === 'remove').map(i => i.id))
      trx.create(log, { at: now(), by, reason: reason.trim().slice(0, 200), count: items.length, items })
      return { change_id: log.id, edited: items.filter(i => i.kind === 'edit').length, removed: items.filter(i => i.kind === 'remove').length }
    })
  }
  // Clients that only listen to "what changed" cannot see a delete. See the delta-reads skill.
  const noteGone = (trx, user, ids) => { if (ids.length) trx.create(user.collection('gone').doc(), { collection, ids, _updatedAt: serverTime }) }

  /** Used by the undo tool AND by the undo button in the app. Refuses when something changed afterwards. */
  async function undo({ uid }, changeId) {
    if (!isId(changeId)) no('The change id is not valid.')
    const user = db.collection('users').doc(uid), col = user.collection(collection), log = user.collection('aiChanges').doc(changeId)
    return db.runTransaction(async trx => {
      const snap = await trx.get(log)
      if (!snap.exists) no('That change was not found.')
      const { items, undoneAt } = snap.data()
      if (undoneAt) no('That change was already undone.')
      const docs = await trx.getAll(...items.map(i => col.doc(i.id)))
      items.forEach((it, i) => {
        const current = docs[i].exists ? docs[i].data() : null
        if (it.kind === 'remove') { if (current) no(`Record ${it.id} was already restored.`); guard(it.before); return }
        if (!current) no(`Record ${it.id} no longer exists.`)
        if (revOf(current) !== it.rev) no(`Record ${it.id} was changed afterwards, so it stays as it is.`)
        guard(current); guard({ ...current, ...it.from })
      })
      for (const it of items) {
        if (it.kind === 'edit') trx.update(col.doc(it.id), { ...it.from, ...Object.fromEntries(it.added.map(k => [k, removeField])), ...stamp(it.rev + 1) })
        else {
          trx.create(col.doc(it.id), { ...it.before, ...stamp(revOf(it.before) + 1) })
          trx.delete(user.collection('trash').doc(`${changeId}_${it.id}`))
        }
      }
      trx.update(log, { undoneAt: now() })
      return { undone: items.length }
    })
  }

  async function history({ uid }, limit = 30) {
    const snap = await db.collection('users').doc(uid).collection('aiChanges').orderBy('at', 'desc').limit(limit).get()
    return snap.docs.map(d => { const c = d.data(); return { id: d.id, at: new Date(c.at).toISOString(), by: c.by, reason: c.reason, count: c.count, undone: !!c.undoneAt } })
  }

  return { apply, undo, history }
}
