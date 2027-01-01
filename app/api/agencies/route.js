import { createAdminClient } from "@/utils/supabase/admin";
import { NextResponse } from "next/server";
import { ilikeFilter, suggestAgencies } from "@/utils/agencyMatch";
import { droppedBefore } from "@/utils/agencyListing";

function normalizeCompanySearch(text) {
  if (!text || typeof text !== "string") return "";
  return text
    .toLowerCase()
    .replace(/บริษัทจัดหางาน/g, "")
    .replace(/บริษัท/g, "")
    .replace(/บจก\./g, "")
    .replace(/จำกัด/g, "")
    .replace(/จก\./g, "")
    .replace(/\(มหาชน\)/g, "")
    .replace(/กรุ๊ป|กรุ๊พ|กรู๊ป|group|grp\.?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function toLooseLikePattern(text) {
  const compact = (text || "").replace(/\s+/g, "").trim();
  if (compact.length < 4) return "";
  return compact.split("").join("%");
}

function buildAgencySearchFilters(rawQuery) {
  const raw = (rawQuery || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  const normalized = normalizeCompanySearch(raw);
  const loose = toLooseLikePattern(normalized);
  const filters = new Set();

  const addTerm = (value) => {
    const v = (value || "").trim();
    if (!v) return;
    filters.add(ilikeFilter("name_th", `%${v}%`));
    filters.add(ilikeFilter("name_en", `%${v}%`));
  };

  addTerm(raw);
  addTerm(normalized);

  if (loose) {
    filters.add(ilikeFilter("name_th", `%${loose}%`));
    filters.add(ilikeFilter("name_en", `%${loose}%`));
  }

  // Keep license lookup direct and simple.
  if (raw) filters.add(ilikeFilter("license_no", `%${raw}%`));

  return [...filters].join(",");
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const all = searchParams.get("all") === "1";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
  const limit = 20;
  const offset = (page - 1) * limit;

  const supabase = createAdminClient();
  const { data: stamps, error: stampError } = await supabase
    .from("agencies")
    .select("scraped_at")
    .order("scraped_at", { ascending: false, nullsFirst: false });
  if (stampError) return NextResponse.json({ error: stampError.message }, { status: 500 });
  const cutoff = droppedBefore(stamps.map((s) => s.scraped_at));

  let query = supabase
    .from("agencies")
    .select(`
      juristic_id, name_th, name_en, license_no, province, phone, company_status, license_expiry,
      cap_amt, paid_amt, share_qty, share_vol, jp_stat_code, fiscal_year,
      total_asset, total_income, net_profit, total_equity,
      current_ratio, debt_to_equity, return_on_asset, return_on_equity,
      net_profit_margin, gross_profit_margin, business_size_code, company_age,
      committees, dbd_scraped_at
    `, { count: "exact" })
    .order("name_th");

  if (cutoff) query = query.gte("scraped_at", cutoff);

  if (!all) {
    query = query.range(offset, offset + limit - 1);
  }

  if (q) {
    query = query.or(buildAgencySearchFilters(q));
  }

  // A search for a company that left the DOE list must say so, not just find nothing.
  const [{ data, count, error }, { data: dropped }] = await Promise.all([
    query,
    q && cutoff
      ? supabase.from("agencies").select("name_th, license_no, scraped_at").lt("scraped_at", cutoff).or(buildAgencySearchFilters(q))
      : { data: [] },
  ]);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Nothing matched: offer registered names with a close spelling. The reader compares and decides.
  let suggestions = [];
  if (q && count === 0) {
    let listed = supabase.from("agencies").select("juristic_id, name_th, name_en, license_no, province, phone");
    if (cutoff) listed = listed.gte("scraped_at", cutoff);
    const { data: names } = await listed;
    suggestions = suggestAgencies(q, names ?? []);
  }

  return NextResponse.json({ suggestions, dropped: dropped ?? [], data: data ?? [], total: count ?? 0, page, limit, last_updated: stamps[0]?.scraped_at ?? null });
}
