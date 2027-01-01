import { ChevronRight } from "lucide-react";

/** Registered companies with a spelling close to what was typed. Offers a choice, never says they are the same company. */
export default function AgencySuggestions({ agencies, onPick, className = "" }) {
  if (!agencies.length) return null;
  return (
    <section aria-labelledby="agency-suggestions" className={`flex flex-col gap-2 text-left ${className}`}>
      <h3 id="agency-suggestions" className="text-callout font-bold text-label px-1">
        คุณหมายถึงบริษัทนี้ไหม
      </h3>
      <ul className="inset-list">
        {agencies.map((a) => (
          <li key={a.juristic_id || a.license_no || a.name_th}>
            <button type="button" onClick={() => onPick(a)} className="w-full min-h-14 px-4 py-3 flex items-center gap-3 text-left hover:bg-fill transition-colors">
              <span className="flex-1 min-w-0 flex flex-col">
                <span className="text-callout font-bold text-label">{a.name_th}</span>
                <span className="text-footnote text-label-2 tabular-nums">
                  {[a.license_no && `ใบอนุญาต ${a.license_no}`, a.province].filter(Boolean).join(" · ")}
                </span>
              </span>
              <ChevronRight size={20} className="shrink-0 text-accent-ink" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <p className="text-footnote text-caution-ink bg-caution-tint rounded-lg px-3 py-2">
        ชื่อคล้ายกันอาจเป็นคนละบริษัท มิจฉาชีพมักตั้งชื่อเลียนแบบ เทียบเลขใบอนุญาตและโทรถามเบอร์ทางการก่อนโอนเงิน
      </p>
    </section>
  );
}
