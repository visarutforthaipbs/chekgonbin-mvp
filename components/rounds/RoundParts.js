import Link from "next/link";
import Flag from "@/components/brand/Flag";
import TrackedLink from "@/components/TrackedLink";
import { SiteIcon, jobIcon } from "@/components/brand/SiteArt";
import { BadgeCheck, CalendarClock, FileText, Phone, ShieldAlert, ChevronRight } from "lucide-react";
import { COUNTRIES, COST_LABEL, thaiDate, positionsLabel, headline } from "@/data/rounds";
import { isTrainee, permitCode, TRAINEE_LABEL } from "@/utils/permitType";

const TONE = {
  safe: "bg-safe-tint text-safe-ink",
  caution: "bg-caution-tint text-caution-ink",
  danger: "bg-danger-tint text-danger-ink",
};

export function sexText(r) {
  if (r.sex === "male") return "เฉพาะผู้ชาย";
  if (r.sex === "female") return "เฉพาะผู้หญิง";
  if (r.sex === "any") return "รับทั้งชายและหญิง";
  return "ใบอนุญาตไม่ได้ระบุเพศ";
}

export function ageText(r) {
  if (r.ageMin != null && r.ageMax != null) return `${r.ageMin}–${r.ageMax} ปี`;
  if (r.ageMin != null) return `ไม่ต่ำกว่า ${r.ageMin} ปี (ไม่ได้ระบุอายุสูงสุด)`;
  if (r.ageMax != null) return `ไม่เกิน ${r.ageMax} ปี`;
  return "ใบอนุญาตไม่ได้ระบุเกณฑ์อายุ";
}

export function WindowLine({ r, className = "" }) {
  return (
    <p className={`flex items-start gap-2 text-footnote text-label-2 ${className}`}>
      <CalendarClock size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>
        ใบอนุญาตให้รับสมัครได้ถึง <span className="font-bold text-label">{thaiDate(r.windowEnd)}</span>{" "}
        <span className="whitespace-nowrap">อาจปิดก่อนหากเต็ม</span>
      </span>
    </p>
  );
}

export function CostList({ r, showQuote = false }) {
  return (
    <ul className="flex flex-col gap-2">
      {r.costs.map((c) => {
        const label = COST_LABEL[c.who];
        return (
          <li key={c.item} className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-callout font-medium text-label min-w-[7.5rem]">{c.item}</span>
              <span className={`inline-flex rounded-md px-2 py-0.5 text-footnote font-bold ${TONE[label.tone]}`}>{label.text}</span>
            </div>
            {showQuote && c.quote && (
              <p className="text-footnote text-label-2 pl-3 border-l-2 border-separator-strong">
                “{c.quote}” <span className="text-label-2">({c.ref})</span>
              </p>
            )}
            {showQuote && !c.quote && (
              <p className="text-footnote text-label-2 pl-3 border-l-2 border-separator-strong">ใบอนุญาตไม่ได้กล่าวถึงเรื่องนี้ ให้ถามบริษัทก่อนสมัคร</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The stored verification note names internal tools and bots; readers get the same facts without them. */
export function publicVerified(note = "") {
  return note.replace(/ ?โดย thmw-[a-z]+( และ thmw-[a-z]+)?/g, "").replace(/ ?\(typhoon-ocr[^)]*\)/g, "");
}

/** Short chip versions for the job-board card ("ไม่ระบุ" is explained in the page's "อ่านอย่างไร" box). */
export function sexShort(r) {
  if (r.sex === "male") return "ชายเท่านั้น";
  if (r.sex === "female") return "หญิงเท่านั้น";
  if (r.sex === "any") return "ชายและหญิง";
  return "ไม่ระบุเพศ";
}

export function ageShort(r) {
  if (r.ageMin != null && r.ageMax != null) return `อายุ ${r.ageMin}–${r.ageMax} ปี`;
  if (r.ageMin != null) return `อายุ ${r.ageMin} ปีขึ้นไป`;
  if (r.ageMax != null) return `อายุไม่เกิน ${r.ageMax} ปี`;
  return "ไม่ระบุอายุ";
}

/** "ประมาณ 29,226.48 บาท/เดือน (ตามที่ใบนี้แปลงไว้)" -> ["ประมาณ 29,226.48 บาท/เดือน", "(ตามที่ใบนี้แปลงไว้)"] */
export function splitBaht(raw = "") {
  const baht = raw.replace("บาทต่อเดือน", "บาท/เดือน"); // permits are stored with either wording
  const i = baht.indexOf("บาท/เดือน");
  if (i < 0) return [baht, ""];
  const cut = i + "บาท/เดือน".length;
  return [baht.slice(0, cut).trim(), baht.slice(cut).trim()];
}

export function Chip({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-fill px-2.5 py-1 text-footnote font-medium text-label whitespace-nowrap">
      {Icon && <Icon size={14} className="text-label-2" aria-hidden="true" />}
      {children}
    </span>
  );
}

// Card summary of who pays, worst news for the worker first. Full wording and quotes are on the permit page.
const COST_GROUPS = [
  { who: ["worker"], label: "คนงานจ่ายเอง", tone: "text-danger-ink" },
  { who: ["deduct"], label: "จัดให้แต่หักค่าใช้จ่าย", tone: "text-caution-ink" },
  { who: ["partial"], label: "นายจ้างจัดให้บางส่วน", tone: "text-caution-ink" },
  { who: ["in-pay"], label: "รวมในเงินเดือนแล้ว", tone: "text-caution-ink" },
  { who: ["unclear", "employer-unclear"], label: "ใบไม่ได้บอกว่าใครจ่าย", tone: "text-caution-ink" },
  { who: ["employer"], label: "นายจ้างจัดให้", tone: "text-safe-ink" },
];

export function costSummary(r) {
  return COST_GROUPS.map((g) => ({
    label: g.label,
    tone: g.tone,
    items: r.costs.filter((c) => g.who.includes(c.who)).map((c) => c.item.replace("ตั๋วเครื่องบินไป-กลับ", "ตั๋วไป-กลับ")),
  })).filter((g) => g.items.length > 0);
}

/** A trainee's pay is not the headline figure alone: month 1 is an allowance, and insurance and housing come off every month after. */
export function TraineePay({ r }) {
  if (!isTrainee(r)) return null;
  return (
    <>
      <p className="text-footnote text-label-2">ค่าจ้างตั้งแต่เดือนที่ 2 ก่อนหัก</p>
      <ul className="mt-1 flex flex-col gap-0.5 text-footnote text-label tabular-nums">
        {r.deduct && (
          <li>
            <span className="font-bold text-caution-ink">หักทุกเดือน</span> <span className="whitespace-nowrap">{r.deduct.baht}</span>
          </li>
        )}
        {r.pay[1] && (
          <li>
            <span className="font-bold text-caution-ink">เดือนแรก</span> ได้เบี้ยเลี้ยง <span className="whitespace-nowrap">{splitBaht(r.pay[1].baht)[0]}</span>
          </li>
        )}
      </ul>
    </>
  );
}

/** Heading + plain explanation for the trainee group, so nobody takes it for an ordinary job. */
export function TraineeIntro({ id, count, places }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="text-title2 font-bold text-label tracking-tight">{TRAINEE_LABEL}</h2>
      <p className="text-callout font-bold text-label tabular-nums">
        {count} ใบอนุญาต · รวม {places.toLocaleString("th-TH")} อัตรา
      </p>
      <p className="text-callout text-label-2">
        ไปตามโครงการฝึกปฏิบัติงานด้านเทคนิค ไม่ใช่งานจ้างทั่วไป เดือนแรกได้เบี้ยเลี้ยง เริ่มได้ค่าจ้างเดือนที่ 2 และบริษัทเรียกค่าบริการได้ไม่เกินอัตราที่กำหนด
      </p>
    </div>
  );
}

/** Job-board card used in the /rounds grid and on country pages. The whole card opens the permit page. */
export function RoundCard({ r, verdict }) {
  const c = COUNTRIES[r.country];
  const [bahtMain] = splitBaht(r.pay[0].baht);
  return (
    <article
      className="card relative h-full flex flex-col gap-2 p-4 transition-[border-color,box-shadow] hover:border-separator-strong hover:shadow-sm focus-within:border-accent"
      aria-labelledby={`round-${r.slug}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-footnote font-bold text-label min-w-0">
          <Flag code={r.country} size={16} />
          <span className="truncate">{c.name}</span>
        </p>
        <span className="shrink-0 text-caption font-medium text-label-2 tabular-nums">{permitCode(r)} {r.permit}</span>
      </div>

      <div className="flex items-start gap-3">
        <SiteIcon name={jobIcon(r)} size={48} />
        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
          <div className="flex items-start justify-between gap-2">
            <h2 id={`round-${r.slug}`} className="text-headline font-bold text-label text-balance">
              <Link href={`/rounds/${r.slug}`} className="after:absolute after:inset-0 after:rounded-[inherit]">
                {headline(r)}
              </Link>
            </h2>
            <ChevronRight size={20} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
          </div>
          <p className="text-title3 font-bold text-label tabular-nums">
            {bahtMain.replace(/บาท\/เดือน$/, "")}
            {bahtMain.endsWith("บาท/เดือน") && <span className="whitespace-nowrap">บาท/เดือน</span>}
          </p>
          <TraineePay r={r} />
        </div>
      </div>

      <p className="text-footnote text-label-2">
        <span className="whitespace-nowrap tabular-nums">{r.total.toLocaleString("th-TH")} อัตรา</span>
        {" · "}
        <span className="whitespace-nowrap">{sexShort(r)}</span>
        {" · "}
        <span className="whitespace-nowrap">{ageShort(r)}</span>
      </p>

      <p className="text-footnote text-label">
        {costSummary(r).map((g, i) => (
          <span key={g.label}>
            {i > 0 && " · "}
            <span className={`font-bold whitespace-nowrap ${g.tone}`}>{g.label}</span> {g.items.join(", ")}
          </span>
        ))}
      </p>

      {verdict && (
        <p
          className={`rounded-lg px-3 py-2 text-footnote font-bold ${
            verdict.status === "no" ? TONE.danger : verdict.status === "ask" ? TONE.caution : TONE.safe
          }`}
        >
          {verdict.status === "fit"
            ? "ตรงเงื่อนไขที่ใบอนุญาตระบุ"
            : `${verdict.status === "no" ? "ไม่ตรงเงื่อนไข" : "ต้องถามบริษัทก่อน"}: ${verdict.reasons.join(" · ")}`}
        </p>
      )}

      <WindowLine r={r} className="mt-auto" />
    </article>
  );
}

/** Shown on a permit whose window has ended: the closest permits that are still within theirs. */
export function SimilarRounds({ from, rounds, sameCountry }) {
  const country = COUNTRIES[from.country].name;
  return (
    <section aria-labelledby="similar-heading" className="card overflow-hidden">
      <h2 id="similar-heading" className="px-4 md:px-5 pt-4 pb-2 text-headline font-bold text-label">
        {rounds.length > 0 ? "งานใกล้เคียงที่ยังอยู่ในช่วงรับสมัคร" : "ตอนนี้ไม่มีงานใกล้เคียงที่อยู่ในช่วงรับสมัคร"}
      </h2>
      <ul className="divide-y divide-separator">
        {rounds.map((r) => (
          <li key={r.slug}>
            <TrackedLink
              href={`/rounds/${r.slug}`}
              event="similar_permit_click"
              params={{ from: from.slug, to: r.slug }}
              className="min-h-14 px-4 md:px-5 py-3 flex items-center gap-3 hover:bg-fill transition-colors"
            >
              <SiteIcon name={jobIcon(r)} size={44} />
              <span className="flex-1 min-w-0 flex flex-col">
                <span className="text-callout font-bold text-label">{headline(r)}</span>
                <span className="text-callout text-label tabular-nums">{splitBaht(r.pay[0].baht)[0]}</span>
                <span className="text-footnote text-label-2">
                  <Flag code={r.country} size={12} className="align-[-1px] mr-1" />
                  {COUNTRIES[r.country].name}
                  {r.industry ? ` · ${r.industry}` : ""} · <span className="whitespace-nowrap">{r.total.toLocaleString("th-TH")} อัตรา</span> ·{" "}
                  <span className="whitespace-nowrap">ถึง {thaiDate(r.windowEnd)}</span> <span className="whitespace-nowrap">อาจปิดก่อนหากเต็ม</span>
                </span>
              </span>
              <ChevronRight size={20} className="shrink-0 text-accent-ink" aria-hidden="true" />
            </TrackedLink>
          </li>
        ))}
      </ul>
      <div className="p-3 md:px-5 border-t border-separator">
        <Link href={sameCountry > 0 ? `/rounds?country=${from.country}` : "/rounds"} className="btn btn-tinted w-full">
          {sameCountry > 0 ? `ดูงาน${country}ทั้งหมด ${sameCountry} ใบอนุญาต` : "ดูงานมีใบอนุญาตทั้งหมด"}
        </Link>
      </div>
    </section>
  );
}

/** จต.2ข only. The permit gives no amount, so neither do we. */
function TraineeFeeNotice({ quote }) {
  return (
    <div className="rounded-2xl bg-caution-tint p-4 flex gap-3">
      <ShieldAlert size={22} className="shrink-0 mt-0.5 text-caution-ink" aria-hidden="true" />
      <div className="flex flex-col gap-2">
        <p className="text-callout font-bold text-caution-ink">ใบนี้ให้บริษัทเรียกค่าบริการได้ แต่ไม่เกินอัตราที่กำหนด</p>
        <ul className="flex flex-col gap-1 text-callout text-label">
          <li>• เรียกล่วงหน้าได้ไม่เกิน 30 วันก่อนเดินทาง</li>
          <li>• ต้องออกใบรับเงินให้ (แบบ จง. 37)</li>
          <li>
            • ใบอนุญาตไม่ได้บอกว่าอัตราเท่าไร ก่อนจ่าย โทรถามกรมการจัดหางาน{" "}
            <a href="tel:1694" className="font-bold text-accent-ink underline underline-offset-2">1694</a>
          </li>
        </ul>
        {quote && <p className="text-footnote text-label-2 pl-3 border-l-2 border-separator-strong">“{quote}” (ข้อ 3.2)</p>}
      </div>
    </div>
  );
}

/** What the permit says about fees. The ban is only true for จต.2. */
export function FeeNotice({ r }) {
  return isTrainee(r) ? <TraineeFeeNotice quote={r.feeNote} /> : <FeeBanNotice text={r.feeBan} />;
}

export function FeeBanNotice({ text }) {
  return (
    <div className="rounded-2xl bg-danger-tint text-danger-ink p-4 flex gap-3">
      <ShieldAlert size={22} className="shrink-0 mt-0.5" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        <p className="text-callout font-bold">ใบอนุญาตเขียนไว้ว่า “{text}”</p>
        <p className="text-footnote">
          ถ้ามีคนเรียกค่าสมัครหรือค่าบริการ อย่าเพิ่งโอน โทรเช็กก่อนที่สายด่วน{" "}
          <a href="tel:1506" className="font-bold underline underline-offset-2">1506 กด 2</a>
        </p>
      </div>
    </div>
  );
}

export function SourceLink({ r }) {
  return (
    <a
      href={r.source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-gray justify-start"
    >
      <FileText size={18} aria-hidden="true" />
      เปิดใบอนุญาตตัวจริง (กรมการจัดหางาน, หน้า {r.source.page})
    </a>
  );
}

export function AgencyBlock({ r }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-callout text-label">
        <span className="font-bold">{r.agency.name}</span> จำกัด
      </p>
      <p className="inline-flex items-center gap-1.5 text-footnote text-label-2">
        <BadgeCheck size={16} className="text-safe-ink" aria-hidden="true" />
        ใบอนุญาตจัดหางาน <span className="font-medium text-label tabular-nums">{r.agency.license}</span>
      </p>
      {r.agency.phones.length > 0 ? (
        <div className="flex flex-col gap-1.5">
          <p className="text-footnote text-label-2">เบอร์ที่พิมพ์อยู่ในใบอนุญาตฉบับนี้</p>
          <div className="flex flex-wrap gap-2">
            {r.agency.phones.map((p) => (
              <TrackedLink
                key={p}
                href={`tel:${p.replace(/\D/g, "")}`}
                event="permit_phone_click"
                params={{ permit: r.slug, country: r.country, license_no: r.agency.license }}
                className="btn bg-safe-tint text-safe-ink tabular-nums"
              >
                <Phone size={18} aria-hidden="true" />
                {p}
              </TrackedLink>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-footnote text-label-2">ใบอนุญาตฉบับนี้ไม่ได้พิมพ์เบอร์ของบริษัท ดูเบอร์ทางการได้ในรายชื่อบริษัทด้านล่าง</p>
      )}
      <TrackedLink
        href={`/agencies?q=${encodeURIComponent(r.agency.search)}`}
        event="permit_agency_check"
        params={{ permit: r.slug, country: r.country, license_no: r.agency.license }}
        className="btn btn-tinted justify-start"
      >
        <BadgeCheck size={18} aria-hidden="true" />
        เช็กบริษัทนี้ในรายชื่อกรมการจัดหางาน
      </TrackedLink>
    </div>
  );
}
