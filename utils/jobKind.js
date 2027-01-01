// Groups permits by kind of work, from the permit's own job titles and industry.

export const JOB_KINDS = [
  { value: "general", label: "โรงงานและงานทั่วไป" },
  { value: "build", label: "ก่อสร้างและงานช่าง" },
  { value: "service", label: "งานบริการ" },
];

export function jobKind(r) {
  const titles = r.positions.map((p) => p.title);
  const all = titles.join(" ");
  if (/ขับรถ|นวด|สปา|แม่บ้าน|งานบ้าน|บริบาล|ทำความสะอาด/.test(all)) return "service";
  if (/ก่อสร้าง|ต่อเรือ/.test(`${r.industry || ""} ${all}`) || titles.some((t) => t.startsWith("ช่าง"))) return "build";
  return "general";
}

/**
 * Open permits closest to one that has ended: same kind of work and same country first, then either one.
 * A permit for the other sex only is left out, and trainee permits are only compared with trainee permits. `open` comes from activeRounds().
 */
export function similarOpen(ended, open, limit = 3) {
  const kind = jobKind(ended);
  const clash = (a, b) => (a === "male" && b === "female") || (a === "female" && b === "male");
  return open
    .filter((r) => r.slug !== ended.slug && r.type === ended.type && !clash(ended.sex, r.sex))
    .map((r) => ({ r, score: (jobKind(r) === kind ? 3 : 0) + (r.country === ended.country ? 2 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.r.windowEnd.localeCompare(a.r.windowEnd) || b.r.total - a.r.total)
    .slice(0, limit)
    .map((x) => x.r);
}
