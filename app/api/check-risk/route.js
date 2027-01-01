import { createAdminClient } from "@/utils/supabase/admin";
import { getClientIp, isRateLimited } from "@/utils/request";
import { NextResponse } from "next/server";
import { ilikeFilter } from "@/utils/agencyMatch";
import { droppedBefore } from "@/utils/agencyListing";

function normalizeText(text) {
  if (!text || typeof text !== "string") return "";
  return text.toLowerCase().trim();
}

// Strip common Thai company prefixes/suffixes for better fuzzy matching
function normalizeCompanyName(name) {
  if (!name) return "";
  return name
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

const TH_MONTHS = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];

// '11 ตุลาคม 2569' or ISO -> Date (UTC midnight); null when unreadable or empty.
function parseLicenseExpiry(value) {
  if (!value || typeof value !== "string") return null;
  const v = value.trim();
  const iso = v.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return new Date(Date.UTC(+iso[1], +iso[2] - 1, +iso[3]));
  const m = v.match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/);
  if (!m) return null;
  const mi = TH_MONTHS.indexOf(m[2]);
  if (mi < 0) return null;
  const y = +m[3] > 2400 ? +m[3] - 543 : +m[3];
  return new Date(Date.UTC(y, mi, +m[1]));
}

function isExpired(value) {
  const d = parseLicenseExpiry(value);
  if (!d) return false; // unknown expiry is not treated as expired
  const now = new Date();
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  return d < today;
}

function canonicalizeCompanyName(name) {
  if (!name || typeof name !== "string") return "";
  return name
    .toLowerCase()
    .replace(/บริษัทจัดหางาน/g, "")
    .replace(/บริษัท/g, "")
    .replace(/บจก\./g, "")
    .replace(/จำกัด/g, "")
    .replace(/จก\./g, "")
    .replace(/\(มหาชน\)/g, "")
    .replace(/กรุ๊ป|กรุ๊พ|กรู๊ป|group|grp\.?/g, "")
    // Keep only Thai, English and digits to neutralize spacing/punctuation variants.
    .replace(/[^\u0E00-\u0E7Fa-z0-9]/g, "")
    .trim();
}

function toLooseLikePattern(text) {
  const compact = (text || "").replace(/\s+/g, "").trim();
  if (compact.length < 4) return "";
  return compact.split("").join("%");
}

function detectSuspiciousPatterns(text) {
  if (!text) return [];
  const normalized = normalizeText(text);
  return ["รับเงินด่วน", "รวยเร็ว", "งานง่าย", "ได้เงินเร็ว", "ไม่ต้องลงทุน", "รับเงินทันที"]
    .filter((kw) => normalized.includes(normalizeText(kw)))
    .map((kw) => `พบคำที่น่าสงสัย: "${kw}"`);
}

export async function POST(request) {
  try {
    const { agencyName, contactInfo, hasUpfrontFee, isSocialContact } =
      await request.json();

    if (!agencyName && !contactInfo && !hasUpfrontFee && !isSocialContact) {
      return NextResponse.json(
        { error: "กรุณากรอกข้อมูลอย่างน้อย 1 ช่อง" },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    const ip = getClientIp(request);

    // Rate limiting: max 30 checks per IP per hour
    if (await isRateLimited(supabase, ip, 30)) {
      return NextResponse.json(
        { error: "คุณตรวจสอบบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่" },
        { status: 429 }
      );
    }

    let score = 0;
    const reasons = [];
    const normalizedAgency  = normalizeText(agencyName);
    const normalizedContact = normalizeText(contactInfo);
    const normalizedCoreName = normalizeCompanyName(agencyName);

    // Suspicious keyword check
    if (agencyName) {
      const patterns = detectSuspiciousPatterns(agencyName);
      if (patterns.length > 0) { score += 15; reasons.push(...patterns); }
    }

    // Blacklist check — bidirectional fuzzy match pushed into Postgres via RPC.
    // The check_blacklist function handles both "blacklist name contains search term"
    // and "search term contains blacklist name", plus contacts array matching.
    let inBlacklist = false;
    try {
      const { data: blMatch, error: blErr } = await supabase.rpc("check_blacklist", {
        name_query:    normalizedCoreName ?? "",
        contact_query: normalizedContact  ?? "",
      });
      if (blErr) throw blErr;
      inBlacklist = blMatch === true;
    } catch (err) {
      console.error("Blacklist lookup failed:", err.message);
    }

    if (inBlacklist) {
      score += 50;
      reasons.push("ตรวจพบข้อมูลในฐานข้อมูลเฝ้าระวัง (Blacklist)");
    }

    // Whitelist check (Supabase agencies table)
    let inWhitelist = false;
    let expiredMatchOnly = false;
    let droppedMatchOnly = false;
    if (agencyName) {
      try {
        const canonicalInput = canonicalizeCompanyName(agencyName);
        const looseCorePattern = toLooseLikePattern(normalizedCoreName);
        const orFilters = [
          ilikeFilter("name_th", `%${normalizedCoreName}%`),
          ilikeFilter("name_en", `%${normalizedCoreName}%`),
          ilikeFilter("name_th", `%${agencyName}%`),
          ilikeFilter("name_en", `%${agencyName}%`),
        ];

        if (looseCorePattern) {
          orFilters.push(ilikeFilter("name_th", `%${looseCorePattern}%`));
          orFilters.push(ilikeFilter("name_en", `%${looseCorePattern}%`));
        }

        const [{ data: wlMatches }, { data: stamps }] = await Promise.all([
          supabase
            .from("agencies")
            .select("name_th, name_en, license_no, license_expiry, scraped_at")
            .or(orFilters.join(","))
            .limit(30),
          supabase.from("agencies").select("scraped_at"),
        ]);
        const cutoff = droppedBefore((stamps ?? []).map((s) => s.scraped_at));
        const isListed = (row) => !cutoff || Date.parse(row.scraped_at) >= Date.parse(cutoff);

        if (wlMatches && wlMatches.length > 0) {
          const matched = wlMatches.filter((row) => {
            const th = canonicalizeCompanyName(row.name_th || "");
            const en = canonicalizeCompanyName(row.name_en || "");
            if (!canonicalInput) return !!(th || en);
            return [th, en].some(
              (candidate) =>
                candidate &&
                (candidate.includes(canonicalInput) ||
                  canonicalInput.includes(candidate))
            );
          });
          // A name match only counts when DOE still lists the company and the licence has not expired.
          const listed = matched.filter(isListed);
          inWhitelist = listed.some((row) => !isExpired(row.license_expiry));
          expiredMatchOnly = !inWhitelist && listed.length > 0;
          droppedMatchOnly = matched.length > 0 && listed.length === 0;
        }
      } catch (err) {
        console.error("Whitelist lookup failed:", err.message);
      }
    }

    if (inWhitelist) {
      score -= 20;
      reasons.push("ตรวจพบชื่อบริษัทในรายชื่อผู้ได้รับอนุญาต (Whitelist)");
    } else if (expiredMatchOnly) {
      score += 15;
      reasons.push("พบชื่อบริษัทในรายชื่อ แต่วันหมดอายุใบอนุญาตในข้อมูลของเราผ่านมาแล้ว โปรดตรวจสอบกับกรมการจัดหางาน โทร 1694 ก่อนตัดสินใจ");
    } else if (droppedMatchOnly) {
      score += 15;
      reasons.push("ไม่พบบริษัทนี้ในรายชื่อล่าสุดของกรมการจัดหางาน ทั้งที่เคยมีชื่ออยู่ เราไม่ทราบสาเหตุ โทรถาม 1694 ก่อนจ่ายเงินหรือส่งเอกสาร");
    } else if (agencyName) {
      score += 15;
      reasons.push("ไม่พบชื่อบริษัทในรายชื่อผู้ได้รับอนุญาต (Whitelist) ที่เรามี");
    }

    if (hasUpfrontFee)   { score += 40; reasons.push("มีคนเรียกค่าสมัครหรือค่าบริการล่วงหน้า (ค่าดำเนินการ/ค่าหัว)"); }
    if (isSocialContact) { score += 10; reasons.push("การติดต่อเกิดขึ้นผ่านช่องทางโซเชียลมีเดียส่วนตัว"); }

    const riskLevel = score > 40 ? "high" : score > 10 ? "medium" : "low";
    const finalReasons = reasons.length > 0 ? reasons : ["ไม่พบความเสี่ยงที่เห็นได้ชัดเจน"];

    // Store submission (fire-and-forget)
    supabase.from("risk_checks").insert({
      agency_name:       agencyName || null,
      contact_info:      contactInfo || null,
      has_upfront_fee:   hasUpfrontFee,
      is_social_contact: isSocialContact,
      score,
      risk_level:        riskLevel,
      reasons:           finalReasons,
      in_whitelist:      inWhitelist,
      in_blacklist:      inBlacklist,
      ip_address:        ip,
    }).then(({ error }) => {
      if (error) console.error("Failed to store risk check:", error.message);
    });

    return NextResponse.json({ score, riskLevel, reasons: finalReasons });
  } catch (error) {
    console.error("Error in check-risk API:", error);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดในการประมวลผล" },
      { status: 500 }
    );
  }
}
