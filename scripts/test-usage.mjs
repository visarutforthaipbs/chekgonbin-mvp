// Company-name suggestions, job kinds and "similar open permits". Run: npm run test:usage
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const load = (p) => import("data:text/javascript;base64," + Buffer.from(readFileSync(new URL(p, import.meta.url), "utf8")).toString("base64"));
const { suggestAgencies } = await load("../utils/agencyMatch.js");
const { jobKind, similarOpen, JOB_KINDS } = await load("../utils/jobKind.js");
const { ROUNDS, activeRounds } = await load("../data/rounds.js");

// Names as registered with the DOE.
const A = ["เอ็มพล็อท", "เบสท์ คิงด้อม อินเตอร์กรุ๊ป", "บางกอก วินนิ่ง กรุ๊พ", "มีร่าห์ บิซซิเนส กรุ๊ป", "วินซ์ เพลสเมนท์", "เซบา เอ็นเตอร์ไพร์ส", "วี ดรากอน", "คันทรี่ อินเตอร์เนชั่นแนล"]
  .map((n) => ({ name_th: `บริษัทจัดหางาน ${n} จำกัด`, name_en: "" }));
const first = (q) => suggestAgencies(q, A)[0]?.name_th || "";
for (const [typed, want] of [
  ["เอ็มพล็อค", "เอ็มพล็อท"], ["บริษัท เบสท์ คิงด้อมอินเตอร์กรุ๊บ", "เบสท์ คิงด้อม"], ["บริษัท มิร่า บิซซิเนส กรุ๊ป", "มีร่าห์"],
  ["บริษัทจัดหางานวินช์เพลสเมนท์", "วินซ์"], ["บริษัทเซบา เอ็นเตอร์ไพรส์ จำกัด", "เซบา"], ["วีดากอน", "วี ดรากอน"],
]) assert.ok(first(typed).includes(want), `${typed} -> ${first(typed) || "nothing"}`);
// Shared words alone, other firms, numbers and short text must not produce a suggestion.
for (const q of ["สยามทองคำ อินเตอร์เนชั่นแนล", "อินเตอร์เนชั่นแนล", "ทดสอบบริษัทอื่น", "0812345678", "วี", ""]) assert.deepEqual(suggestAgencies(q, A), [], q);

const g = (s) => ROUNDS.find((r) => r.slug === s);
const kinds = new Set(JOB_KINDS.map((k) => k.value));
for (const r of ROUNDS) assert.ok(kinds.has(jobKind(r)), r.slug);
for (const [slug, kind] of [["156-2569", "general"], ["161-2569", "build"], ["187-2569", "build"], ["162-2569", "service"], ["166-2569", "service"], ["180-2569", "general"]]) assert.equal(jobKind(g(slug)), kind, slug);

const open = activeRounds("2027-01-01");
assert.deepEqual(similarOpen(g("156-2569"), open).map((r) => [r.country, jobKind(r)]), [["IL", "general"], ["IL", "general"], ["IL", "general"]]);
for (const r of ROUNDS) for (const s of similarOpen(r, open)) {
  assert.ok(s.windowEnd >= "2027-01-01" && s.slug !== r.slug, r.slug);
  assert.ok(!(r.sex === "male" && s.sex === "female") && !(r.sex === "female" && s.sex === "male"), r.slug);
}
assert.deepEqual(similarOpen(g("156-2569"), []), []);
// Trainee permits (จต.2ข): own code, own fee rule, never offered as "similar" to an ordinary job or the reverse.
const { isTrainee, permitCode } = await load("../utils/permitType.js");
const trainee = (slug, title) => ({ ...g("156-2569"), slug, type: "trainee", country: "JP", sex: null, windowEnd: "2027-02-20", industry: null, positions: [{ title, count: 3 }] });
const care = trainee("t-care", "งานบริบาล");
const clean = trainee("t-clean", "งานทำความสะอาดอาคาร");
for (const t of [care, clean]) {
  assert.equal(jobKind(t), "service");
  assert.equal(permitCode(t), "จต.2ข");
}
assert.equal(permitCode(g("156-2569")), "จต.2");
assert.deepEqual(similarOpen(care, [...open.filter((r) => !isTrainee(r)), clean]).map((r) => r.slug), ["t-clean"]);
for (const r of ROUNDS.filter((x) => !isTrainee(x))) assert.ok(!similarOpen(r, [...open, care, clean]).some(isTrainee), r.slug);
// Companies that left the DOE list.
const { droppedBefore } = await load("../utils/agencyListing.js");
const now = "2027-01-01T02:46:10+00:00";
const list = (n, ...old) => [...Array(n).fill(now), ...old];
const gone = "2026-12-23T02:45:31+00:00";
const cut = droppedBefore(list(152, gone));
assert.ok(cut && Date.parse(gone) < Date.parse(cut) && Date.parse(now) >= Date.parse(cut));
assert.equal(droppedBefore(list(152, "2026-12-30T02:46:00+00:00")), null, "two missed refreshes are not enough");
assert.ok(droppedBefore(list(152, "2026-12-29T02:47:00+00:00")), "three missed refreshes are");
assert.equal(droppedBefore(list(122, ...Array(30).fill(gone))), null, "a lost page must drop nobody");
assert.equal(droppedBefore(list(152)), null);
assert.equal(droppedBefore([]), null);
console.log("usage tests pass");
