import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink } from "lucide-react";
import { COUNTRIES, STAGES, getCountry, COUNTRIES_UPDATED, COSTS } from "@/data/countries";
import { ROUNDS, activeRounds, thaiDate } from "@/data/rounds";
import { RoundCard, TraineeIntro } from "@/components/rounds/RoundParts";
import { isTrainee, TRAINEE_LABEL } from "@/utils/permitType";
import { HotlineCard, FundCard, ShareRow, EmptyTab } from "@/components/journey/Parts";
import Flag from "@/components/brand/Flag";
import { SiteIcon } from "@/components/brand/SiteArt";
import { WORKFORCE } from "@/data/workforce";


export const revalidate = 86400;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCountry(slug);
  if (!c) return {};
  const title = `ไปทำงาน${c.name} — ทั้งเส้นทาง ก่อนไป อยู่ที่นั่น กลับบ้าน | Thai Migrant Watch`;
  const description = `${c.name}: ไปทางไหนได้บ้าง งานที่มีใบอนุญาต เช็กบริษัทก่อนจ่าย สิทธิจากกองทุนฯ และโทรใครเมื่อมีปัญหา — เราไม่ใช่ช่องทางสมัคร และไม่รับเงิน`;
  return {
    title,
    description,
    alternates: { canonical: `/countries/${c.slug}` },
    openGraph: { title, description, type: "website" },
  };
}

function Source({ href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-footnote font-medium text-accent-ink"
    >
      ที่มา
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}

function Stat({ stat }) {
  return (
    <div className="card p-5 flex flex-col gap-1">
      <p className="text-large font-bold text-label tracking-tight tabular-nums leading-none">{stat.value}</p>
      <p className="text-callout text-label-2">{stat.label}</p>
      <Source href={stat.source} />
    </div>
  );
}

/** Monthly DOE estimate of Thai workers still working in the country (scripts/sync-workforce.py). */
function Workforce({ code, name }) {
  const w = WORKFORCE.byCountry[code];
  if (!w) return null;
  const diff = w.prev == null ? null : w.count - w.prev;
  const n = (x) => x.toLocaleString("th-TH");
  return (
    <div className="card p-5 flex flex-col gap-1">
      <p className="text-large font-bold text-label tracking-tight tabular-nums leading-none">
        {n(w.count)} <span className="text-title3">คน</span>
      </p>
      <p className="text-callout text-label-2">
        คนไทยที่คาดว่ายังทำงานอยู่ใน{name} ตามประมาณการของกรมการจัดหางาน
        {" · "}
        <span className="whitespace-nowrap">มากเป็นอันดับ {w.rank} จาก {WORKFORCE.countries} ประเทศ</span>
      </p>
      <p className="text-footnote text-label-2 tabular-nums">
        {diff == null
          ? null
          : diff === 0
            ? `เท่ากับข้อมูลวันที่ ${thaiDate(WORKFORCE.prevDate)} · `
            : `${diff > 0 ? "เพิ่มขึ้น" : "ลดลง"} ${n(Math.abs(diff))} คน จากข้อมูลวันที่ ${thaiDate(WORKFORCE.prevDate)} · `}
        ดึงจากแดชบอร์ดของกรมการจัดหางานเมื่อ {thaiDate(WORKFORCE.date)}
      </p>
      <Source href={WORKFORCE.source} />
    </div>
  );
}

export default async function CountryPage({ params }) {
  const { slug } = await params;
  const c = getCountry(slug);
  if (!c) notFound();
  const rounds = activeRounds()
    .filter((r) => r.country === c.code)
    .sort((a, b) => a.windowEnd.localeCompare(b.windowEnd));
  const jobs = rounds.filter((r) => !isTrainee(r));
  const trainees = rounds.filter(isTrainee);
  const first = jobs.length > 4 ? jobs.slice(0, 3) : jobs;
  const rest = jobs.slice(first.length);
  const tabs = [
    ...(jobs.length > 0 ? [{ id: "jobs", label: `งานตอนนี้ (${jobs.length})` }] : []),
    ...(trainees.length > 0 ? [{ id: "trainee", label: `${TRAINEE_LABEL} (${trainees.length})` }] : []),
    ...STAGES.filter((s) => s.ready !== false),
  ];
  const shareTitle = `ไปทำงาน${c.name} ดูทั้งเส้นทางก่อนโอนเงิน — Thai Migrant Watch`;

  return (
    <div className="w-full">
      {/* Title band */}
      <header className="mx-auto max-w-5xl px-4 md:px-6 pt-8 md:pt-14 flex flex-col gap-2">
        <p className="text-footnote text-label-2">
          <Link href="/" className="text-accent-ink underline underline-offset-2">ประเทศ</Link> › {c.name}
        </p>
        <h1 className="flex items-center gap-3 text-title1 md:text-large font-bold text-label tracking-tight">
          <Flag code={c.code} size={28} className="mt-0.5" />
          <span>ไปทำงาน{c.name}</span>
        </h1>
        <p className="text-body text-label-2">{c.jobs}</p>
      </header>

      {/* Journey tabs — compact: horizontal segmented control; regular: left rail in 3 phases */}
      <nav
        aria-label="ขั้นตอนการเดินทาง"
        className="glass sticky top-14 md:top-16 z-30 border-b border-[var(--glass-edge)] mt-5"
      >
        <ul className="mx-auto max-w-5xl flex gap-1 overflow-x-auto pl-4 pr-12 md:px-6 py-2 [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_82%,transparent)] md:[mask-image:none]">
          {tabs.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex min-h-11 items-center rounded-[10px] px-3.5 text-callout font-medium text-label-2 hover:bg-fill hover:text-label whitespace-nowrap"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-5xl px-4 md:px-6 py-8 md:py-12 grid gap-12 md:grid-cols-[1fr_minmax(0,672px)_1fr]">
        <div className="hidden md:block" aria-hidden="true" />
        <div className="flex flex-col gap-12">
          {/* งานมีใบอนุญาตตอนนี้ — first, because it is what most visitors came for */}
          {jobs.length > 0 && (
            <section id="jobs" aria-labelledby="jobs-h" className="scroll-mt-32 flex flex-col gap-4">
              <h2 id="jobs-h" className="flex items-center gap-3 text-title2 font-bold text-label tracking-tight"><SiteIcon name="check-permit" size={40} /><span>งานมีใบอนุญาตตอนนี้ ({jobs.length})</span></h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {first.map((r) => (
                  <li key={r.slug}>
                    <RoundCard r={r} />
                  </li>
                ))}
              </ul>
              {rest.length > 0 && (
                <details className="group">
                  <summary className="btn btn-gray w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">ดูใบอนุญาตอีก {rest.length} ใบ</span>
                    <span className="hidden group-open:inline">ย่อรายการ</span>
                  </summary>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {rest.map((r) => (
                      <li key={r.slug}>
                        <RoundCard r={r} />
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          )}

          {trainees.length > 0 && (
            <section id="trainee" aria-labelledby="trainee-h" className="scroll-mt-32 flex flex-col gap-4">
              <TraineeIntro id="trainee-h" count={trainees.length} places={trainees.reduce((s, r) => s + r.total, 0)} />
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainees.map((r) => (
                  <li key={r.slug}>
                    <RoundCard r={r} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Known risk in this country: right under the jobs, before anything else */}
          {c.risk ? (
            <div className="rounded-[16px] bg-danger-tint p-5 flex flex-col gap-1">
              <p className="text-body font-medium text-danger-ink">{c.risk.text}</p>
              <Source href={c.risk.source} />
            </div>
          ) : null}

          {/* ไปทางไหนได้บ้าง */}
          <section id="routes" aria-labelledby="routes-h" className="scroll-mt-32 flex flex-col gap-4">
            <h2 id="routes-h" className="flex items-center gap-3 text-title2 font-bold text-label tracking-tight"><SiteIcon name="step-routes" size={40} /><span>ไปทางไหนได้บ้าง</span></h2>
            <ul className="inset-list">
              {c.routes.map((r) => (
                <li key={r} className="flex min-h-12 items-center px-5 text-body text-label">{r}</li>
              ))}
            </ul>
            {rounds.length === 0 && (
              <p className="text-callout text-label-2">
                ตอนนี้ไม่มีใบอนุญาตรับสมัครไป{c.name}ในรายการของเรา —{" "}
                <Link href="/rounds" className="text-accent-ink underline underline-offset-2">ดูงานมีใบอนุญาตทั้งหมด</Link>
              </p>
            )}
          </section>

          {/* เช็กก่อนจ่าย */}
          <section id="pay" aria-labelledby="pay-h" className="scroll-mt-32 flex flex-col gap-4">
            <h2 id="pay-h" className="flex items-center gap-3 text-title2 font-bold text-label tracking-tight"><SiteIcon name="step-pay" size={40} /><span>เช็กก่อนจ่าย</span></h2>
            <blockquote className="rounded-[16px] bg-surface-2 p-5 text-body text-label">
              ใบอนุญาตรับสมัครงานทั่วไป (จต.2) เขียนไว้ว่า “ห้ามเรียกหรือรับค่าบริการ ค่าใช้จ่าย หรือผลประโยชน์ใด ๆ จากคนหางาน”
              <span className="block mt-1 text-footnote text-label-2">ค่าเดินทางที่คนงานออกเอง (เช่น ตั๋วเครื่องบิน) เป็นคนละเรื่องกัน — ดูในใบอนุญาตแต่ละฉบับ</span>
            </blockquote>
            {c.code === "JP" && (
              <p className="rounded-[16px] bg-caution-tint p-5 text-body text-label">
                <span className="font-bold text-caution-ink">ใบอนุญาตฝึกงานญี่ปุ่น (จต.2ข) ไม่เหมือนกัน</span> บริษัทเรียกค่าบริการได้ไม่เกินอัตราที่กำหนด
                ล่วงหน้าไม่เกิน 30 วันก่อนเดินทาง และต้องออกใบรับเงิน ก่อนจ่าย โทรถามอัตราที่{" "}
                <a href="tel:1694" className="font-bold text-accent-ink underline underline-offset-2">1694</a>
              </p>
            )}
            <div className="inset-list">
              <p className="px-5 pt-4 pb-1 text-headline font-bold text-label">ถ้ามีคนเรียกค่าสมัครหรือค่าบริการ — เก็บหลักฐานก่อน</p>
              {["สลิปโอนเงิน / หลักฐานการจ่าย", "แชตทั้งหมด (LINE, Messenger) — แคปหน้าจอ", "ชื่อเพจ / ลิงก์ / เบอร์ที่ติดต่อมา", "สัญญาหรือเอกสารที่ให้เซ็น", "สำเนาบัตรประชาชน/พาสปอร์ตที่ส่งให้เขา"].map((t) => (
                <p key={t} className="flex min-h-12 items-center px-5 text-body text-label">{t}</p>
              ))}
            </div>
            <div className="inset-list">
              <p className="px-5 pt-4 pb-1 text-headline font-bold text-label">ค่าเดินทางจริงที่มีคนสำรวจไว้</p>
              {COSTS.map((x) => (
                <div key={x.route} className="flex min-h-12 items-center justify-between gap-3 px-5 py-2 text-callout">
                  <span className="text-label">{x.route}{x.note ? <span className="block text-footnote text-label-2">{x.note}</span> : null}</span>
                  <a href={x.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-label tabular-nums whitespace-nowrap underline decoration-separator-strong underline-offset-4">{x.amount}</a>
                </div>
              ))}
            </div>
            <Link href="/#check" className="btn btn-prominent w-full">
              เช็กชื่อบริษัทกับทะเบียนกรมการจัดหางาน
              <ChevronRight size={20} aria-hidden="true" />
            </Link>
          </section>

          {/* ไปแล้วได้อะไร */}
          <section id="worth" aria-labelledby="worth-h" className="scroll-mt-32 flex flex-col gap-4">
            <h2 id="worth-h" className="flex items-center gap-3 text-title2 font-bold text-label tracking-tight"><SiteIcon name="step-gain" size={40} /><span>ไปแล้วได้อะไร</span></h2>
            <Workforce code={c.code} name={c.name} />
            {c.stat ? <Stat stat={c.stat} /> : null}
            {!c.stat && !WORKFORCE.byCountry[c.code] ? <EmptyTab what="ค่าจ้าง" /> : null}
          </section>

          {/* เตรียมตัว */}
          <section id="prepare" aria-labelledby="prepare-h" className="scroll-mt-32 flex flex-col gap-4">
            <h2 id="prepare-h" className="flex items-center gap-3 text-title2 font-bold text-label tracking-tight"><SiteIcon name="step-prepare" size={40} /><span>เตรียมตัว</span></h2>
            <FundCard />
          </section>

          {/* มีปัญหาโทรใคร */}
          <section id="help" aria-labelledby="help-h" className="scroll-mt-32 flex flex-col gap-4">
            <h2 id="help-h" className="flex items-center gap-3 text-title2 font-bold text-label tracking-tight"><SiteIcon name="step-help" size={40} /><span>มีปัญหาโทรใคร</span></h2>
            {c.abroad?.length ? <HotlineCard title={`โทรได้เลย (ใน${c.short || c.name})`} extra={c.abroad} /> : null}
            {c.emergencyLocal ? <p className="text-callout text-label-2">เหตุด่วนในพื้นที่: {c.emergencyLocal}</p> : null}
            {c.abroadNote ? <p className="text-callout text-label-2">{c.abroadNote}</p> : null}
            <HotlineCard title="โทรกลับไทย" />
            <p className="text-footnote text-label-2">
              เบอร์ทั้งหมดคัดจากเว็บไซต์สถานทูต/กงสุล และหน้า “สำนักงานแรงงานในต่างประเทศ” ของกระทรวงแรงงาน ณ {thaiDate(COUNTRIES_UPDATED)} — กดที่แต่ละเบอร์เพื่อโทร
            </p>
          </section>

          <Link href="/women" className="flex min-h-14 items-center justify-between gap-3 rounded-[16px] bg-surface-2 px-5 text-body text-label hover:bg-fill">
            <span>ผู้หญิงไปทำงานต่างประเทศ — สัญญาณที่ต้องดูก่อนโอน</span>
            <ChevronRight size={20} className="text-accent-ink shrink-0" aria-hidden="true" />
          </Link>
          <ShareRow title={shareTitle} />
          <p className="text-footnote text-label-2">
            เราไม่ใช่ช่องทางสมัคร และไม่รับเงิน · ข้อมูล ณ {thaiDate(COUNTRIES_UPDATED)}
          </p>
        </div>
        <div className="hidden md:block" aria-hidden="true" />
      </main>
    </div>
  );
}
