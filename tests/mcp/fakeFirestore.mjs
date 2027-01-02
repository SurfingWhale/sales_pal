// A small in-memory stand-in for the Firestore Admin API that lib/mcp/*.mjs uses:
// collection/doc refs, get/set/create/update/delete, where("==").get(), and
// runTransaction (reads before writes, all-or-nothing). Never talks to a network.
import crypto from "node:crypto";

const copy = v => (v === undefined ? undefined : structuredClone(v));
const autoId = () => crypto.randomBytes(15).toString("base64url").replace(/[^A-Za-z0-9]/g, "").padEnd(20, "x").slice(0, 20);

export function fakeDb() {
  const store = new Map();
  const snap = (ref, data) => ({ id: ref.id, ref, exists: data !== undefined, data: () => copy(data) });
  const kids = path => [...store.keys()].filter(k => k.startsWith(path + "/") && !k.slice(path.length + 1).includes("/")).sort();

  function docRef(path) {
    const id = path.split("/").pop();
    return {
      path, id, parent: { id: path.split("/").slice(-2, -1)[0], path: path.split("/").slice(0, -1).join("/") },
      collection: name => colRef(`${path}/${name}`),
      get: async () => snap(docRef(path), store.get(path)),
      set: async d => { store.set(path, copy(d)); },
      create: async d => { if (store.has(path)) throw new Error(`ALREADY_EXISTS ${path}`); store.set(path, copy(d)); },
      update: async d => { if (!store.has(path)) throw new Error(`NOT_FOUND ${path}`); store.set(path, { ...store.get(path), ...copy(d) }); },
      delete: async () => { store.delete(path); },
    };
  }
  function query(path, filters) {
    return {
      path, isQuery: true,
      where: (f, op, v) => { if (op !== "==") throw new Error("fake: only =="); return query(path, [...filters, [f, v]]); },
      get: async () => {
        const docs = kids(path).filter(k => filters.every(([f, v]) => store.get(k)?.[f] === v)).map(k => snap(docRef(k), store.get(k)));
        return { docs, empty: !docs.length, size: docs.length };
      },
    };
  }
  function colRef(path) {
    return { ...query(path, []), doc: id => docRef(`${path}/${id || autoId()}`) };
  }

  return {
    store,
    collection: name => colRef(name),
    async runTransaction(fn) {
      const writes = [];
      let wrote = false;
      const read = () => { if (wrote) throw new Error("fake: Firestore transactions require all reads before writes"); };
      const trx = {
        get: async r => { read(); return r.isQuery ? r.get() : snap(r, store.get(r.path)); },
        getAll: async (...refs) => { read(); return refs.map(r => snap(r, store.get(r.path))); },
        set: (r, d) => { wrote = true; writes.push(() => store.set(r.path, copy(d))); },
        create: (r, d) => { wrote = true; writes.push(() => { if (store.has(r.path)) throw new Error(`ALREADY_EXISTS ${r.path}`); store.set(r.path, copy(d)); }); },
        update: (r, d) => { wrote = true; writes.push(() => { if (!store.has(r.path)) throw new Error(`NOT_FOUND ${r.path}`); store.set(r.path, { ...store.get(r.path), ...copy(d) }); }); },
        delete: r => { wrote = true; writes.push(() => store.delete(r.path)); },
      };
      const out = await fn(trx);
      const before = new Map([...store].map(([k, v]) => [k, copy(v)]));
      try { for (const w of writes) w(); } catch (e) { store.clear(); for (const [k, v] of before) store.set(k, v); throw e; }
      return out;
    },
  };
}
