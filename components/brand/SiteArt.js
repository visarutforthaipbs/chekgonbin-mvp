import Image from "next/image";

// THMW icon and graphic set (direction B, drawn for this site). Files: public/icons, public/graphics.
// All of it is decorative: the text beside it always says the same thing, so alt stays empty.

/** Tiled icon. name = file name in public/icons. Red tiles are only check-scam-ad and step-help. */
export function SiteIcon({ name, size = 40, className = "" }) {
  return <Image src={`/icons/${name}.svg`} alt="" width={size} height={size} unoptimized className={`shrink-0 ${className}`} />;
}

const GRAPHICS = {
  "home-check": [1076, 815],
  "women-abroad": [1200, 765],
  "emergency-help": [935, 530],
  "report-scam": [904, 608],
  "empty-state": [536, 432],
};

/** Illustration on white. Place it on a white surface (card, inset-list). */
export function SiteGraphic({ name, sizes = "(min-width: 768px) 420px, 80vw", className = "" }) {
  const [width, height] = GRAPHICS[name];
  return <Image src={`/graphics/${name}.webp`} alt="" width={width} height={height} sizes={sizes} className={`h-auto ${className}`} />;
}

const JOB_BY_TITLE = [
  [/ขับรถ/, "job-driver"],
  [/นวด|สปา/, "job-massage-spa"],
  [/แม่บ้าน|งานบ้าน|ทำความสะอาด/, "job-housekeeping"],
];
const JOB_BY_INDUSTRY = [
  [/ก่อสร้าง/, "job-construction"],
  [/เกษตร|ปศุสัตว์/, "job-farm"],
];

/** Icon for a permit, from its own job titles and industry. Anything unclear gets the general worker. */
export function jobIcon(r) {
  const title = r.positions.map((p) => p.title).join(" ");
  const industry = r.industry || "";
  const pick = (rules, text) => rules.find(([re]) => re.test(text))?.[1];
  return (
    pick(JOB_BY_TITLE, title) ||
    pick(JOB_BY_INDUSTRY, `${industry} ${title}`) ||
    (/^ช่างเชื่อม/.test(title) ? "job-welding" : null) ||
    (/ผลิต|สิ่งทอ|ต่อเรือ|รีไซเคิล/.test(`${industry} ${title}`) ? "job-factory" : "job-general")
  );
}
