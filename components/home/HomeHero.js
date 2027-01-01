import Link from "next/link";
import { ChevronRight, PhoneCall } from "lucide-react";
import { COUNTRIES } from "@/data/countries";
import { COUNTRIES as ROUND_COUNTRIES, activeRounds, headline, thaiDate } from "@/data/rounds";
import { splitBaht } from "@/components/rounds/RoundParts";
import { isTrainee, TRAINEE_LABEL } from "@/utils/permitType";
import Flag from "@/components/brand/Flag";
import { SiteGraphic, SiteIcon, jobIcon } from "@/components/brand/SiteArt";

const PILL =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-separator bg-surface px-3.5 text-callout font-medium text-label transition-colors hover:border-accent hover:bg-accent-tint hover:text-accent-ink active:bg-accent active:text-on-accent";

/** Countries with an active permit: our country pages first (in their set order), then the rest by permit count. */
function countriesWithJobs(rounds) {
  const permits = {};
  for (const r of rounds) permits[r.country] = (permits[r.country] || 0) + 1;
  const paged = COUNTRIES.filter((c) => permits[c.code]).map((c) => ({
    code: c.code,
    name: c.short || c.name,
    permits: permits[c.code],
    href: `/countries/${c.slug}`,
  }));
  const others = Object.keys(permits)
    .filter((code) => !COUNTRIES.some((c) => c.code === code))
    .map((code) => ({ code, name: ROUND_COUNTRIES[code].name, permits: permits[code], href: `/rounds?country=${code}` }))
    .sort((a, b) => b.permits - a.permits);
  return [...paged, ...others];
}

// Home hero — server component. One question, one emergency action, jobs open now, three checks.
// HIG: one prominent (filled accent) action per view = the country pills' selected
// state; the red button is red by ROLE (danger), not a second accent.
export default function HomeHero() {
  const rounds = activeRounds().sort((a, b) => a.windowEnd.localeCompare(b.windowEnd) || b.total - a.total);
  const places = rounds.reduce((sum, r) => sum + r.total, 0);
  const withJobs = countriesWithJobs(rounds);
  const withoutJobs = COUNTRIES.filter((c) => !rounds.some((r) => r.country === c.code));

  return (
    <div className="w-full max-w-2xl mx-auto px-4 md:px-6 pt-10 md:pt-20 flex flex-col gap-8 md:gap-10">
      <header className="flex flex-col gap-3 md:items-center md:text-center">
        <h1 className="text-display md:text-[64px] md:leading-[1.05] font-bold text-label tracking-[-0.022em] text-balance">
          อยากไปทำงาน
          <br />
          ประเทศไหน?
        </h1>
        <p className="text-body text-label-2 md:max-w-md text-balance">
          เลือกประเทศ แล้วดูทั้ง<span className="whitespace-nowrap">เส้นทาง</span> ตั้งแต่สมัครจนกลับบ้าน
        </p>
      </header>

      <nav aria-labelledby="jobs-by-country" className="flex flex-col gap-3">
        <h2 id="jobs-by-country" className="text-footnote font-bold text-label-2 md:text-center">
          ประเทศที่มีงานตอนนี้ <span className="font-normal">(ตัวเลข = จำนวนใบอนุญาต)</span>
        </h2>
        <ul className="flex flex-wrap gap-2 md:justify-center">
          {withJobs.map((c) => (
            <li key={c.code}>
              <Link href={c.href} className={PILL}>
                <Flag code={c.code} size={16} />
                {c.name}
                <span className="font-bold tabular-nums text-accent-ink">{c.permits}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/rounds"
              className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-callout font-medium text-accent-ink hover:bg-fill"
            >
              งานทุกประเทศ
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </nav>

      {/* The emergency path — the only red fill on the site */}
      <Link
        href="/emergency"
        className="btn btn-lg w-full bg-danger-fill text-white hover:opacity-90 focus-visible:outline-danger-fill"
      >
        <PhoneCall size={24} aria-hidden="true" />
        ฉันอยู่ต่างประเทศแล้ว มีปัญหา
      </Link>

      {rounds.length > 0 && (
        <section aria-labelledby="jobs-now" className="inset-list">
          <div className="px-5 pt-4 pb-3 flex flex-col gap-0.5">
            <h2 id="jobs-now" className="text-headline font-bold text-label">งานมีใบอนุญาตตอนนี้</h2>
            <p className="text-callout text-label-2 tabular-nums">
              {rounds.length} ใบอนุญาต · รวม {places.toLocaleString("th-TH")} อัตรา · ใกล้ครบกำหนดก่อน
            </p>
          </div>
          {rounds.slice(0, 3).map((r) => (
            <Link key={r.slug} href={`/rounds/${r.slug}`} className="flex items-center gap-3 px-5 py-3 hover:bg-fill">
              <SiteIcon name={jobIcon(r)} size={44} />
              <span className="flex-1 min-w-0 flex flex-col gap-0.5">
                <span className="flex items-center gap-2 text-body font-bold text-label">
                  <Flag code={r.country} size={14} />
                  {headline(r)}
                </span>
                <span className="text-callout text-label tabular-nums">{splitBaht(r.pay[0].baht)[0]}</span>
                {isTrainee(r) && <span className="text-footnote font-bold text-caution-ink">{TRAINEE_LABEL} · ค่าจ้างตั้งแต่เดือนที่ 2 ก่อนหัก</span>}
                <span className="text-footnote text-label-2">
                  ใบอนุญาตให้รับสมัครได้ถึง <span className="whitespace-nowrap">{thaiDate(r.windowEnd)}</span>{" "}
                  <span className="whitespace-nowrap">อาจปิดก่อนหากเต็ม</span>
                </span>
              </span>
              <ChevronRight size={18} className="shrink-0 text-accent-ink" aria-hidden="true" />
            </Link>
          ))}
          <Link href="/rounds" className="flex min-h-14 items-center justify-between gap-3 px-5 text-body font-bold text-accent-ink hover:bg-fill">
            ดูงานทั้งหมด {rounds.length} ใบอนุญาต
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        </section>
      )}

      {withoutJobs.length > 0 && (
        <nav aria-labelledby="other-countries" className="flex flex-col gap-3">
          <h2 id="other-countries" className="text-footnote font-bold text-label-2 md:text-center">
            ข้อมูลประเทศอื่น <span className="font-normal">(ยังไม่มีใบอนุญาตในรายการตอนนี้)</span>
          </h2>
          <ul className="flex flex-wrap gap-2 md:justify-center">
            {withoutJobs.map((c) => (
              <li key={c.code}>
                <Link href={`/countries/${c.slug}`} className={PILL}>
                  <Flag code={c.code} size={16} />
                  {c.short || c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section aria-labelledby="three-checks" className="inset-list">
        <div className="flex justify-center px-5 pt-5">
          <SiteGraphic name="home-check" sizes="300px" className="w-[260px] md:w-[300px]" />
        </div>
        <h2 id="three-checks" className="px-5 pt-3 pb-1 text-headline font-bold text-label !border-0">
          ก่อนโอนเงินให้ใคร เช็ก 3 อย่างนี้ก่อน
        </h2>
        {[
          { icon: "check-company", text: "บริษัทมีใบอนุญาตไหม", cta: "ค้นหาชื่อบริษัท", href: "#check" },
          { icon: "check-permit", text: "งานนี้มีใบอนุญาตไหม", cta: "ดูงานมีใบอนุญาต", href: "/rounds" },
          { icon: "check-scam-ad", text: "โฆษณาแบบนี้ = หลอก", cta: "ดูสัญญาณเตือน", href: "#scam-signals" },
        ].map((row) => (
          <Link
            key={row.icon}
            href={row.href}
            className="flex min-h-14 items-center gap-3 px-5 text-body text-label hover:bg-fill"
          >
            <SiteIcon name={row.icon} size={44} />
            <span className="flex-1 flex flex-col py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <span>{row.text}</span>
              <span className="inline-flex items-center gap-0.5 text-callout font-medium text-accent-ink whitespace-nowrap">
                {row.cta}
                <ChevronRight size={18} aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </section>

      <Link href="/women" className="flex min-h-14 items-center justify-between gap-3 rounded-[16px] bg-surface-2 px-5 text-body text-label hover:bg-fill">
        <span>ผู้หญิงไปทำงานต่างประเทศ — 4 สัญญาณก่อนโอน</span>
        <ChevronRight size={20} className="text-accent-ink shrink-0" aria-hidden="true" />
      </Link>

      <p className="text-footnote text-label-2 md:text-center">
        เราไม่ใช่ช่องทางสมัคร และไม่รับเงิน · ข้อมูลจากใบอนุญาตและประกาศของกรมการจัดหางาน
      </p>
    </div>
  );
}
