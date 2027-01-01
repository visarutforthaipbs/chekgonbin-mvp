import { Phone, TriangleAlert } from "lucide-react";

const date = (iso) =>
  new Date(iso).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" });

/** Companies that were on the DOE list and no longer are. We do not know why, so the text must not say a licence was revoked. */
export default function DroppedAgencies({ agencies, checkedAt, className = "" }) {
  if (!agencies.length) return null;
  return (
    <section aria-labelledby="dropped-agencies" className={`flex flex-col gap-3 rounded-2xl bg-caution-tint p-4 text-left ${className}`}>
      <h3 id="dropped-agencies" className="flex items-start gap-2 text-callout font-bold text-caution-ink">
        <TriangleAlert size={20} className="shrink-0 mt-0.5" aria-hidden="true" />
        ไม่อยู่ในรายชื่อล่าสุดของกรมการจัดหางาน
      </h3>
      <ul className="flex flex-col gap-2">
        {agencies.map((a) => (
          <li key={a.license_no || a.name_th} className="flex flex-col">
            <span className="text-callout font-bold text-label">{a.name_th}</span>
            <span className="text-footnote text-label-2 tabular-nums">
              {a.license_no && `ใบอนุญาต ${a.license_no} · `}เคยอยู่ในรายชื่อถึง {date(a.scraped_at)}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-callout text-label">
        {checkedAt && `ตรวจล่าสุด ${date(checkedAt)} `}เราไม่ทราบสาเหตุ โทรถามกรมการจัดหางานก่อนจ่ายเงินหรือส่งเอกสาร
      </p>
      <a href="tel:1694" className="btn btn-gray">
        <Phone size={18} aria-hidden="true" /> โทรถามกรมการจัดหางาน 1694
      </a>
    </section>
  );
}
