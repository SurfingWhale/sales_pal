// Filling a script's {variables} (PRD-024). Pure, no imports, so the app (lib/templates.ts fillTemplate)
// and Akses AI (lib/mcp/tools.mjs siapkan_pesan) fill a message the exact same way.
//
// {var} fills in; a part in [square brackets] that holds a {var} disappears when that var is empty:
// "Halo {nama}![ Butuh {kebutuhan}[ {waktu}]?]". Brackets nest, innermost first; brackets around no
// {var} stay as typed. Outside brackets, a sentence whose word is empty is left out whole.
//   keys      the variables a script may use (lib/templates.ts VARIABLES)
//   fallback  what an empty variable says; only a name has a stand-in ("kak")

/** @param {string} body @param {Record<string, string | undefined>} data @param {readonly string[]} keys @param {Record<string, string>} fallback @returns {string} */
export function fillWith(body, data, keys, fallback) {
  const val = k => (data[k] || "").trim();
  const known = k => keys.includes(k.toLowerCase());
  const OPEN = "\u0001", CLOSE = "\u0002";
  // "kak{nama}" reads "kakLa Alcienda" otherwise (QA-4).
  let out = body.replace(/([a-zà-ÿ])\{nama\}/gi, "$1 {nama}");
  // "yang ini “{kebutuhan}”" quotes them: with no need read yet, their post's
  // own words are that quote. Outside quotes {kebutuhan} stays the need only.
  if (!val("kebutuhan") && val("post")) out = out.replace(/["“]\{kebutuhan\}["”]/gi, "{post}");
  for (let i = 0; i < 6; i++) {
    const next = out.replace(/\[([^[\]]*)\]/g, (_, inner) => {
      const ks = Array.from(inner.matchAll(/\{(\w+)\}/g), m => m[1].toLowerCase()).filter(known);
      if (!ks.length) return OPEN + inner + CLOSE;
      return ks.every(k => val(k)) ? inner : "";
    });
    if (next === out) break;
    out = next;
  }
  const empty = k => known(k) && !val(k.toLowerCase()) && !fallback[k.toLowerCase()];
  out = out.split(/(\n+)/).map(line => /^\n+$/.test(line) ? line
    : line.split(/(?<=[.!?…])\s+/).filter(sen => !Array.from(sen.matchAll(/\{(\w+)\}/g)).some(m => empty(m[1]))).join(" ")).join("");
  out = out.split(OPEN).join("[").split(CLOSE).join("]");
  out = out.replace(/\{(\w+)\}/g, (whole, k) => (known(k) ? val(k.toLowerCase()) || fallback[k.toLowerCase()] : whole));
  return out.replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").replace(/ +([,.!?])/g, "$1").trim();
}
