// Spelling help for company search. It only offers names for a person to compare; it never decides that two names are one company.

const PREFIXES = /บริษัท|จัดหางาน|บจก\.?|บจง\.?|จำกัด|จก\.|\(มหาชน\)|co\.?,? ?ltd\.?|limited|recruitment/g;
// Words shared by many firms. Alone they must not make two names look alike.
const COMMON = /อินเตอร์เนชั่นแนล|อินเตอร์เนชั่นเนล|international|กรุ๊ป|กรุ๊พ|กรุ๊บ|กรู๊ป|group|แมนเพาเวอร์|แมนเพาว์เวอร์|manpower|เซอร์วิส|service|ไทยแลนด์|thailand/g;
const TONES = /[\u0E47-\u0E4E]/g; // tone marks, the silent mark and ็ are what people miss most

const HIDDEN = /[\u200B-\u200D\uFEFF]/g; // invisible characters that come along when a name is copied from a chat

/** One PostgREST ilike filter. Quoted, because company names contain brackets and commas that would break the filter. */
export function ilikeFilter(column, pattern) {
  return `${column}.ilike."${pattern.replace(/[\\"]/g, "\\$&")}"`;
}

function clean(name) {
  return (name || "").normalize("NFC").toLowerCase().replace(HIDDEN, "").replace(PREFIXES, "").replace(/\s+/g, "");
}

function fold(text) {
  return text.replace(TONES, "").replace(/[^\u0E00-\u0E7Fa-z0-9]/g, "");
}

/** 1 = same letters, 0 = nothing in common (edit distance over the longer name). */
export function similarity(a, b) {
  if (!a || !b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return 1 - prev[b.length] / Math.max(a.length, b.length);
}

/** Registered companies whose name is spelled close to the query, closest first. */
export function suggestAgencies(query, agencies, limit = 3) {
  const q = clean(query);
  const whole = fold(q);
  const core = fold(q.replace(COMMON, ""));
  if (core.length < 4 || /^\d+$/.test(core)) return [];

  const ranked = agencies
    .map((agency) => {
      const score = Math.max(
        ...[agency.name_th, agency.name_en].map((name) => {
          const n = clean(name);
          const nCore = fold(n.replace(COMMON, ""));
          if (nCore.length < 3) return 0;
          return Math.min(1, similarity(core, nCore) * 0.8 + similarity(whole, fold(n)) * 0.2);
        })
      );
      return { agency, score };
    })
    .filter((x) => x.score >= 0.7)
    .sort((a, b) => b.score - a.score);
  return ranked
    .filter((x) => x.score >= ranked[0].score - 0.1)
    .slice(0, limit)
    .map((x) => x.agency);
}
