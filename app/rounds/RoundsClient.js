"use client";

import { SiteGraphic } from "@/components/brand/SiteArt";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { activeRounds, checkEligibility, COUNTRIES, ROUNDS_UPDATED, thaiDate } from "@/data/rounds";
import { RoundCard, TraineeIntro } from "@/components/rounds/RoundParts";
import { trackEvent } from "@/utils/analytics";
import { JOB_KINDS, jobKind } from "@/utils/jobKind";
import { isTrainee, TRAINEE_LABEL } from "@/utils/permitType";

const SEX_OPTIONS = [
  { value: "", label: "ไม่ระบุ" },
  { value: "male", label: "ชาย" },
  { value: "female", label: "หญิง" },
];

function Segmented({ label, options, value, onChange, name, scroll = false }) {
  return (
    <fieldset className="flex flex-col gap-1.5 min-w-0">
      <legend className={scroll ? "sr-only" : "text-footnote font-bold text-label-2 mb-1.5"}>{label}</legend>
      <div
        className={
          scroll
            ? "flex gap-2 overflow-x-auto -mx-4 px-4 py-1 md:mx-0 md:px-0 md:flex-wrap [scrollbar-width:none]"
            : "inline-flex flex-wrap gap-2"
        }
        role="radiogroup"
      >
        {options.map((o) => {
          const active = value === o.value;
          return (
            <button
              key={o.value || "all"}
              type="button"
              role="radio"
              aria-checked={active}
              name={name}
              onClick={() => onChange(o.value)}
              className={`btn shrink-0 ${active ? "btn-prominent" : "btn-gray"}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

// ?country=SA&kind=general preselects the filters (shared links, links from other pages). Read on the client so the page stays static.
const noSubscribe = () => () => {};
const countryFromUrl = () => new URLSearchParams(window.location.search).get("country") || "";
const kindFromUrl = () => new URLSearchParams(window.location.search).get("kind") || "";

// Keep the address in step, so a refresh or a shared link shows the same list.
// Called on the prototype because Google Analytics wraps history.replaceState and would count a page view per tap.
function syncUrl(country, kind) {
  const q = new URLSearchParams({ ...(country && { country }), ...(kind && { kind }) }).toString();
  History.prototype.replaceState.call(window.history, window.history.state, "", q ? `/rounds?${q}` : "/rounds");
}

export default function RoundsClient() {
  const [sex, setSex] = useState("");
  const [age, setAge] = useState("");
  const [pickedCountry, setCountry] = useState(null);
  const urlCountry = useSyncExternalStore(noSubscribe, countryFromUrl, () => "");
  const [pickedKind, setKind] = useState(null);
  const urlKind = useSyncExternalStore(noSubscribe, kindFromUrl, () => "");
  const [sort, setSort] = useState("end");
  const [eligOpen, setEligOpen] = useState(false);

  const rounds = useMemo(() => activeRounds(), []);
  const countryOptions = useMemo(() => {
    const codes = [...new Set(rounds.map((r) => r.country))];
    return [{ value: "", label: "ทุกประเทศ" }, ...codes.map((c) => ({ value: c, label: COUNTRIES[c].name }))];
  }, [rounds]);

  const wanted = pickedCountry ?? urlCountry;
  const country = countryOptions.some((o) => o.value === wanted) ? wanted : "";

  const kindOptions = [
    { value: "", label: "ทุกแบบ" },
    ...JOB_KINDS.filter((k) => rounds.some((r) => jobKind(r) === k.value)),
    ...(rounds.some(isTrainee) ? [{ value: "trainee", label: TRAINEE_LABEL }] : []),
  ];
  const wantedKind = pickedKind ?? urlKind;
  const kind = kindOptions.some((o) => o.value === wantedKind) ? wantedKind : "";

  const filtering = sex !== "" || age !== "";
  const results = useMemo(() => {
    const list = rounds
      .filter((r) => (!country || r.country === country) && (!kind || (kind === "trainee" ? isTrainee(r) : jobKind(r) === kind)))
      .map((r) => ({ r, verdict: filtering ? checkEligibility(r, { sex, age }) : null }));
    const order = { fit: 0, ask: 1, no: 2 };
    const by = {
      end: (a, b) => a.r.windowEnd.localeCompare(b.r.windowEnd) || b.r.total - a.r.total,
      places: (a, b) => b.r.total - a.r.total,
    }[sort];
    return [...list].sort((a, b) => (filtering ? order[a.verdict.status] - order[b.verdict.status] : 0) || by(a, b));
  }, [rounds, country, kind, sex, age, filtering, sort]);

  const shown = results.filter((x) => !x.verdict || x.verdict.status !== "no");
  const ruledOut = results.filter((x) => x.verdict && x.verdict.status === "no");
  const jobs = shown.filter((x) => !isTrainee(x.r));
  const trainees = shown.filter((x) => isTrainee(x.r));
  const sumPlaces = (list) => list.reduce((s, x) => s + x.r.total, 0);

  const onAge = (v) => {
    const clean = v.replace(/\D/g, "").slice(0, 2);
    setAge(clean);
  };

  const track = (field, value) => trackEvent("rounds_filter", { field, value });

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full max-w-6xl px-4 md:px-6 pt-8 md:pt-14 pb-12 md:pb-20 flex flex-col gap-5 md:gap-6">
        <header className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-title1 md:text-large font-bold text-label tracking-tight">งานต่างประเทศ<wbr />ที่มี<span className="whitespace-nowrap">ใบอนุญาต</span></h1>
          <p className="text-body text-label-2">
            งานต่างประเทศที่กรมการจัดหางานออกใบอนุญาตให้รับสมัคร อ่านจากใบอนุญาตตัวจริงทีละฉบับ · <span className="whitespace-nowrap">อัปเดต {thaiDate(ROUNDS_UPDATED)}</span>
          </p>
          <p className="text-footnote text-label-2">
            Thai Migrant Watch ไม่ใช่ช่องทางสมัครงาน และไม่รับเงินจากใคร สมัครผ่านบริษัทที่ระบุในใบอนุญาตเท่านั้น
          </p>
        </header>

        {countryOptions.length > 2 && (
          <Segmented
            scroll
            label="ประเทศ"
            name="country"
            options={countryOptions}
            value={country}
            onChange={(v) => {
              setCountry(v);
              syncUrl(v, kind);
              track("country", v || "all");
            }}
          />
        )}

        {kindOptions.length > 2 && (
          <Segmented
            scroll
            label="ลักษณะงาน"
            name="kind"
            options={kindOptions}
            value={kind}
            onChange={(v) => {
              setKind(v);
              syncUrl(country, v);
              track("kind", v || "all");
            }}
          />
        )}

        <section aria-labelledby="eligibility-heading" className="card overflow-hidden md:p-5 md:flex md:flex-wrap md:items-end md:gap-x-8 md:gap-y-4">
          <h2 id="eligibility-heading" className="text-headline font-bold text-label md:basis-full">
            <button
              type="button"
              aria-expanded={eligOpen}
              aria-controls="eligibility-fields"
              onClick={() => setEligOpen((o) => !o)}
              className="md:hidden w-full min-h-14 px-4 flex items-center justify-between gap-3 text-left"
            >
              <span>
                ฉันสมัครได้ไหม
                <span className="block text-footnote font-normal text-label-2">
                  {filtering ? "กำลังเทียบกับเพศ/อายุที่ใส่ไว้" : "ใส่เพศและอายุ เพื่อเทียบกับใบอนุญาต"}
                </span>
              </span>
              <ChevronDown size={20} className={`shrink-0 text-accent-ink transition-transform ${eligOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <span className="hidden md:block">ฉันสมัครได้ไหม</span>
          </h2>
          <div id="eligibility-fields" className={`${eligOpen ? "flex" : "hidden"} md:flex flex-wrap items-end gap-x-8 gap-y-4 px-4 pb-4 md:p-0`}>
            <Segmented
              label="เพศ"
              name="sex"
              options={SEX_OPTIONS}
              value={sex}
              onChange={(v) => {
                setSex(v);
                track("sex", v || "none");
              }}
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="age" className="text-footnote font-bold text-label-2">
                อายุ (ปี)
              </label>
              <input
                id="age"
                inputMode="numeric"
                pattern="[0-9]*"
                value={age}
                onChange={(e) => onAge(e.target.value)}
                onBlur={() => age && track("age", age)}
                placeholder="เช่น 35"
                className="field bg-surface-2 max-w-[10rem] tabular-nums"
                autoComplete="off"
              />
            </div>
            <p className="basis-full text-footnote text-label-2">ข้อมูลไม่ถูกส่งหรือเก็บไว้ที่ใด</p>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-callout font-bold text-label" aria-live="polite">
          {rounds.length === 0
            ? "ตอนนี้ไม่มีใบอนุญาตที่เราอ่านแล้วและยังอยู่ในช่วงรับสมัคร ใบใหม่จะขึ้นที่นี่หลังตรวจจากใบอนุญาตตัวจริง"
            : jobs.length > 0
              ? `${jobs.length} ใบอนุญาต · รวม ${sumPlaces(jobs).toLocaleString("th-TH")} อัตรา${filtering ? " ที่ไม่ขัดกับเงื่อนไขของคุณ" : ""}`
              : trainees.length > 0
                ? `มีเฉพาะ${TRAINEE_LABEL} ${trainees.length} ใบอนุญาต`
                : "ไม่มีใบอนุญาตที่ตรงกับเงื่อนไขของคุณในตอนนี้"}
          {jobs.length > 0 && trainees.length > 0 && (
            <a href="#trainee" className="flex min-h-11 items-center font-medium text-accent-ink underline underline-offset-2">
              และ{TRAINEE_LABEL} {trainees.length} ใบอนุญาต ดูด้านล่าง
            </a>
          )}
        </p>
          {shown.length > 1 && (
            <label className="inline-flex items-center gap-2 text-footnote text-label-2">
              เรียงตาม
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  track("sort", e.target.value);
                }}
                className="field bg-surface w-auto py-2 text-callout"
              >
                <option value="end">วันสุดท้ายของใบอนุญาตใกล้สุด</option>
                <option value="places">รับคนมากสุด</option>
              </select>
            </label>
          )}
        </div>

        {shown.length === 0 && (
          <div className="card flex justify-center p-6">
            <SiteGraphic name="empty-state" sizes="160px" className="w-[160px]" />
          </div>
        )}

        {jobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
            {jobs.map(({ r, verdict }) => (
              <RoundCard key={r.slug} r={r} verdict={verdict} />
            ))}
          </div>
        )}

        {trainees.length > 0 && (
          <section id="trainee" aria-labelledby="trainee-h" className="scroll-mt-20 flex flex-col gap-4 pt-4">
            <TraineeIntro id="trainee-h" count={trainees.length} places={sumPlaces(trainees)} />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
              {trainees.map(({ r, verdict }) => (
                <RoundCard key={r.slug} r={r} verdict={verdict} />
              ))}
            </div>
          </section>
        )}

        {ruledOut.length > 0 && (
          <details className="card overflow-hidden">
            <summary className="min-h-11 px-4 md:px-5 flex items-center text-callout font-bold text-label-2 cursor-pointer hover:bg-fill">
              ไม่ตรงเงื่อนไขในใบอนุญาต ({ruledOut.length} ฉบับ)
            </summary>
            <div className="p-3 md:p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 bg-surface-2">
              {ruledOut.map(({ r, verdict }) => (
                <RoundCard key={r.slug} r={r} verdict={verdict} />
              ))}
            </div>
          </details>
        )}

        <section className="card p-4 md:p-5 flex flex-col gap-2 text-footnote text-label-2 max-w-3xl">
          <h2 className="text-callout font-bold text-label">อ่านอย่างไร</h2>
          <p>• “ใบอนุญาตไม่ได้ระบุ” แปลว่าใบไม่ได้เขียนเรื่องนั้นไว้ ไม่ได้แปลว่ารับทุกคน ให้ถามบริษัทก่อนสมัคร</p>
          <p>• วันที่บนการ์ดคือช่วงที่บริษัทได้รับอนุญาตให้รับสมัคร รอบอาจเต็มและปิดก่อน</p>
          <p>• ค่าเงินบาทเป็นตัวเลขที่กรมฯ แปลงไว้ในแต่ละใบ อัตราจริงตอนรับเงินอาจต่างไป</p>
          <p>
            • สงสัยอะไร โทรสายด่วน{" "}
            <a href="tel:1694" className="font-bold text-accent-ink underline underline-offset-2">1694</a> กรมการจัดหางาน หรือ{" "}
            <a href="tel:1506" className="font-bold text-accent-ink underline underline-offset-2">1506 กด 2</a> กระทรวงแรงงาน
          </p>
        </section>
      </div>
    </div>
  );
}
