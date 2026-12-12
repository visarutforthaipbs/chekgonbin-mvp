// รอบที่เปิดรับ: one entry per DOE recruitment permit (หนังสืออนุญาตให้รับสมัครคนหางาน, จต.2).
//
// RULES FOR EDITING THIS FILE (Thai Migrant Watch house rules):
// - One permit = one entry. Never merge permits, even for the same country/employer.
// - Every value comes from the permit scan itself. Quote conditions verbatim (`quote`).
//   If the permit does not state something, use null and the UI says "ใบอนุญาตไม่ได้ระบุ".
//   Never fill a gap from news, comments or another permit.
// - The window is the agency's authorised recruiting period, NOT a guaranteed open
//   round. The UI always says "ใบอนุญาตให้รับสมัครได้ถึง … อาจปิดก่อนหากเต็ม".
// - Agency phone: only a number printed on THIS permit (`agency.phones`). Otherwise
//   leave it empty; the card links to the DOE registry entry via /agencies?q=.
// - Each entry is read by one reader and confirmed by a second (`verified`).
//   Do not add an entry without both.

export const ROUNDS_UPDATED = "2026-12-12";

const FEE_BAN = "ห้ามเรียกหรือรับค่าบริการ ค่าใช้จ่าย หรือผลประโยชน์ใด ๆ จากคนหางาน";
const doe = (id) => `https://www.doe.go.th/prd/download/download_by_pool_file/${id}`;

export const COUNTRIES = {
  IL: { name: "อิสราเอล" },
  RO: { name: "โรมาเนีย" },
  LT: { name: "ลิทัวเนีย" },
  TW: { name: "ไต้หวัน" },
  SG: { name: "สิงคโปร์" },
  SA: { name: "ซาอุดีอาระเบีย" },
  MY: { name: "มาเลเซีย" },
};

export const ROUNDS = [
  // ───────────────────────── Israel ─────────────────────────
  {
    permit: "149/2569",
    slug: "149-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "Mashbir Yaakov Ltd.",
    employerPlace: "Be'er Sheva, Israel",
    agency: {
      name: "อี.พี.เอ. อินเตอร์เนชั่นแนล",
      license: "ต.1222/2562",
      search: "อี.พี.เอ",
      phones: ["098-829-9796", "080-078-5288", "098-289-5518"],
    },
    positions: [
      { title: "ช่างฉาบปูน", count: 36 },
      { title: "ช่างปูกระเบื้อง", count: 40 },
      { title: "ช่างเหล็ก", count: 31 },
      { title: "ช่างไม้", count: 36 },
      { title: "ช่างเชื่อม", count: 40 },
      { title: "โฟร์แมน", count: 40 },
    ],
    total: 223,
    sex: "male",
    sexQuote: "คนไทย (เพศชาย) อายุไม่ต่ำกว่า 25 ปี",
    ageMin: 25,
    ageMax: null,
    pay: [
      {
        label: "ทุกตำแหน่ง",
        main: "พื้นฐาน ไม่น้อยกว่า 6,443.85 เชเกล/เดือน",
        baht: "ประมาณ 72,412 บาท/เดือน",
        note: "ไม่รวมค่าล่วงเวลา · ใบนี้ใช้อัตรา 1 เชเกล = 11.23 บาท",
      },
    ],
    costs: [
      { item: "ที่พัก", who: "deduct", quote: "นายจ้างจัดหาที่พักให้โดยหักค่าใช้จ่ายตามที่กฎหมายกำหนด", ref: "ข้อ 5" },
      { item: "อาหาร", who: "worker", quote: "ค่าอาหารลูกจ้างเป็นผู้รับผิดชอบ", ref: "ข้อ 6" },
      { item: "ตั๋วเครื่องบินไป-กลับ", who: "worker", quote: "ค่าบัตรโดยสารเครื่องบินไป-กลับประเทศอิสราเอลลูกจ้างเป็นผู้รับผิดชอบ", ref: "ข้อ 7" },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 1 ปี (ต่ออายุได้สูงสุดถึง 5 ปี)",
      "ทำงานวันละ 8 ชั่วโมง สัปดาห์ละ 6 วัน",
      "ระยะเวลาทดลองงาน 3 เดือน",
    ],
    windowStart: "2026-10-09",
    windowEnd: "2026-12-07",
    issued: "2026-10-09",
    feeBan: FEE_BAN,
    source: { url: doe(150897), page: 1 },
    verified: "อ่านโดย thmw-content และ thmw-qa 24 ต.ค. 2569; ตรวจซ้ำโดย thmw-pm 27 ต.ค. 2569",
  },

  // ───────────────────────── Romania ─────────────────────────
  {
    permit: "148/2569",
    slug: "148-2569",
    country: "RO",
    channel: "private",
    industry: null,
    employer: "AYCW S.R.L.",
    employerPlace: "Bihor, Romania",
    agency: {
      name: "เอสพี ลีดเดอร์ อินเตอร์เนชั่นแนล กรุ๊ป",
      license: "ต.974/2543",
      search: "เอสพี ลีดเดอร์",
      phones: ["02-930-7214"],
    },
    positions: [{ title: "พนักงานทั่วไป", count: 400 }],
    total: 400,
    sex: null,
    ageMin: null,
    ageMax: null,
    pay: [{ label: "พนักงานทั่วไป", main: "4,050 เลอู/เดือน", baht: "ประมาณ 29,226.48 บาท/เดือน (ตามที่ใบนี้แปลงไว้)" }],
    costs: [
      { item: "อาหาร", who: "partial", quote: "นายจ้างจัดหาอาหารให้วันละ 1 มื้อ ในกรณีที่สามารถจัดหาได้ เช่น อาหารกลางวัน", ref: "ข้อ 4" },
      { item: "ที่พัก", who: "employer", quote: "นายจ้างจัดหาที่พักให้ลูกจ้างโดยไม่คิดมูลค่า", ref: "ข้อ 5" },
      { item: "ตั๋วเครื่องบินไป-กลับ", who: "employer", quote: "นายจ้างจัดหาบัตรโดยสารเครื่องบินไป-กลับให้ลูกจ้างโดยไม่คิดมูลค่า", ref: "ข้อ 6" },
    ],
    terms: ["สัญญาจ้าง 12 เดือน ต่ออายุได้สูงสุด 60 เดือน"],
    windowStart: "2026-10-09",
    windowEnd: "2026-12-07",
    issued: "2026-10-09",
    feeBan: FEE_BAN,
    source: { url: doe(150896), page: 1 },
    verified: "อ่านโดย thmw-qa และ thmw-content 22–23 ต.ค. 2569",
  },
  {
    permit: "150/2569",
    slug: "150-2569",
    country: "RO",
    channel: "private",
    industry: null,
    employer: "AYCW S.R.L.",
    employerPlace: "Bihor, Romania",
    agency: {
      name: "วินซ์ เพลสเมนท์",
      license: "ต.887/2539",
      search: "วินซ์ เพลสเมนท์",
      phones: ["081-931-5686"],
    },
    positions: [{ title: "คนงานทั่วไป", count: 400 }],
    total: 400,
    sex: null,
    ageMin: null,
    ageMax: null,
    pay: [{ label: "คนงานทั่วไป", main: "4,050 เลอู/เดือน", baht: "ประมาณ 29,686.50 บาท/เดือน (ตามที่ใบนี้แปลงไว้)" }],
    costs: [
      { item: "อาหาร", who: "partial", quote: "นายจ้างจัดอาหารให้วันละ 1 มื้อ ในกรณีที่สามารถจัดหาได้ เช่น อาหารกลางวัน", ref: "ข้อ 4" },
      { item: "ที่พัก", who: "employer", quote: "นายจ้างจัดที่พักให้โดยไม่คิดมูลค่า", ref: "ข้อ 5" },
      { item: "ตั๋วเครื่องบินไป-กลับ", who: "employer", quote: "นายจ้างจัดค่าบัตรโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า", ref: "ข้อ 6" },
    ],
    terms: ["สัญญาจ้าง 12 เดือน ต่ออายุได้สูงสุด 60 เดือน"],
    windowStart: "2026-10-09",
    windowEnd: "2026-12-07",
    issued: "2026-10-09",
    feeBan: FEE_BAN,
    source: { url: doe(150898), page: 1 },
    verified: "อ่านโดย thmw-qa และ thmw-content 22–23 ต.ค. 2569",
  },
  {
    permit: "151/2569",
    slug: "151-2569",
    country: "RO",
    channel: "private",
    industry: null,
    employer: "AYCW S.R.L.",
    employerPlace: "Bihor, Romania",
    agency: {
      name: "วี ดรากอน",
      license: "ต.980/2543",
      search: "วี ดรากอน",
      phones: ["02-530-9050"],
    },
    positions: [{ title: "พนักงานทั่วไป", count: 500 }],
    total: 500,
    sex: null,
    ageMin: null,
    ageMax: null,
    pay: [{ label: "พนักงานทั่วไป", main: "4,050 เลอู/เดือน", baht: "ประมาณ 29,403 บาท/เดือน (ใบนี้ใช้อัตรา 1 เลอู = 7.26 บาท)" }],
    costs: [
      { item: "อาหาร", who: "partial", quote: "ค่าอาหารนายจ้างจัดให้ 1 มื้อ (ในกรณีที่ทำได้ เช่น มื้อกลางวัน)", ref: "ข้อ 5" },
      { item: "ที่พัก", who: "employer", quote: "นายจ้างจัดหาที่พักให้โดยไม่คิดมูลค่า", ref: "ข้อ 4" },
      { item: "ตั๋วเครื่องบินไป-กลับ", who: "employer", quote: "ค่าบัตรโดยสารเครื่องบินไป-กลับ นายจ้างเป็นผู้รับผิดชอบ", ref: "ข้อ 6" },
    ],
    terms: ["สัญญาจ้าง 12 เดือน ต่ออายุได้สูงสุด 60 เดือน"],
    windowStart: "2026-10-09",
    windowEnd: "2026-12-07",
    issued: "2026-10-09",
    feeBan: FEE_BAN,
    source: { url: doe(150899), page: 1 },
    verified: "อ่านโดย thmw-qa และ thmw-content 22–23 ต.ค. 2569",
  },
  {
    permit: "152/2569",
    slug: "152-2569",
    country: "RO",
    channel: "private",
    industry: null,
    employer: "AYCW S.R.L.",
    employerPlace: "Bihor, Romania",
    agency: {
      name: "อุดรเวิลด์บริดจ์ อินเตอร์เนชั่นแนล",
      license: "ต.1215/2561",
      search: "อุดรเวิลด์",
      phones: ["042-115-586", "063-315-5695"],
    },
    positions: [{ title: "คนงานทั่วไป", count: 600 }],
    total: 600,
    sex: null,
    ageMin: null,
    ageMax: null,
    pay: [{ label: "คนงานทั่วไป", main: "4,050 เลอู/เดือน", baht: "ประมาณ 28,663.09 บาท/เดือน (ตามที่ใบนี้แปลงไว้)" }],
    costs: [
      { item: "อาหาร", who: "partial", quote: "นายจ้างจัดหาอาหารวันละ 1 มื้อ โดยไม่คิดค่าใช้จ่าย (สำหรับวันที่ทำงาน)", ref: "ข้อ 3" },
      { item: "ที่พัก", who: "employer", quote: "นายจ้างจัดหาที่พักให้โดยไม่คิดมูลค่า", ref: "ข้อ 4" },
      { item: "ตั๋วเครื่องบินไป-กลับ", who: "employer", quote: "นายจ้างจ่ายค่าบัตรโดยสารเครื่องบินเที่ยวไปและกลับ", ref: "ข้อ 5" },
    ],
    terms: ["สัญญาจ้าง 12 เดือน ต่ออายุได้สูงสุด 60 เดือน"],
    windowStart: "2026-10-09",
    windowEnd: "2026-12-07",
    issued: "2026-10-09",
    feeBan: FEE_BAN,
    source: { url: doe(150900), page: 1 },
    verified: "อ่านโดย thmw-qa และ thmw-content 22–23 ต.ค. 2569",
  },

  // ───────────────────────── Lithuania ─────────────────────────
  ...[
    {
      permit: "145/2569",
      id: 150893,
      employer: "UAB RNDV Group",
      industry: "ก่อสร้าง",
      positions: [{ title: "ช่างไฟฟ้า", count: 40 }],
      total: 40,
      pay: [{ label: "ช่างไฟฟ้า", main: "สุทธิ (หลังหักภาษี) 1,300 ยูโร/เดือน", baht: "ประมาณ 49,816 บาท/เดือน", note: "รวมก่อนหักภาษี 1,914.08 ยูโร (ประมาณ 73,347.55 บาท)" }],
    },
    {
      permit: "146/2569",
      id: 150894,
      employer: "UAB RNDV Ferrum",
      industry: "ต่อเรือ",
      positions: [
        { title: "ช่างประกอบโครงเรือ", count: 40 },
        { title: "ช่างเชื่อมโครงเรือ", count: 40 },
      ],
      total: 80,
      pay: [{ label: "ทั้ง 2 ตำแหน่ง", main: "หลังหักภาษี 1,500 ยูโร/เดือน", baht: "ประมาณ 57,480 บาท/เดือน", note: "ก่อนหักภาษี 2,256.06 ยูโร (ประมาณ 86,452 บาท)" }],
    },
    {
      permit: "147/2569",
      id: 150895,
      employer: "UAB RNDV Industries",
      industry: "ก่อสร้าง",
      positions: [
        { title: "ช่างตั้งนั่งร้าน", count: 30 },
        { title: "ช่างหุ้มฉนวน", count: 30 },
      ],
      total: 60,
      pay: [{ label: "ทั้ง 2 ตำแหน่ง", main: "หลังหักภาษี 1,300 ยูโร/เดือน", baht: "ประมาณ 49,816 บาท/เดือน", note: "รวมก่อนหักภาษี 1,914.08 ยูโร (ประมาณ 73,347.55 บาท)" }],
    },
  ].map((lt) => ({
    permit: lt.permit,
    slug: lt.permit.replace("/", "-"),
    country: "LT",
    channel: "private",
    industry: lt.industry,
    employer: lt.employer,
    employerPlace: "Klaipeda, Lithuania",
    agency: { name: "มาลินโด", license: "ต.8/2527", search: "มาลินโด", phones: ["02-676-9216", "085-531-6142", "091-036-2614", "081-234-3484"] },
    positions: lt.positions,
    total: lt.total,
    sex: "male",
    sexQuote: "(เพศชาย) ใต้ชื่อตำแหน่ง",
    ageMin: null,
    ageMax: null,
    pay: lt.pay,
    payNote: "ส่วนต่างระหว่างเงินเดือนรวมกับสุทธิ ใบเรียกว่าภาษี ควรถามบริษัทว่าหักอะไรบ้าง",
    costs: [
      { item: "ที่พัก", who: "employer-unclear", quote: "นายจ้างเป็นผู้จัดหาให้", ref: "สาระสำคัญของสัญญาจ้าง" },
      { item: "อาหาร", who: "in-pay", quote: "นายจ้างเป็นผู้จัดหาให้ (รวมอยู่ในเงินเดือนรวมแล้ว)", ref: "สาระสำคัญของสัญญาจ้าง" },
      { item: "ตั๋วเครื่องบินไป-กลับ", who: "unclear", quote: "นายจ้างให้ความช่วยเหลือในการจัดการตั๋วโดยสารเครื่องบินทั้งขาไปและขากลับเมื่อสิ้นสุดสัญญา", ref: "สาระสำคัญของสัญญาจ้าง" },
    ],
    terms: ["สัญญาจ้าง 2 ปี และสามารถต่อสัญญาได้", "ทำงานวันละ 8 ชั่วโมง สัปดาห์ละ 5 วัน", "ทดลองงาน 3 เดือน"],
    windowStart: "2026-10-09",
    windowEnd: "2026-12-07",
    issued: "2026-10-09",
    feeBan: FEE_BAN,
    source: { url: doe(lt.id), page: 1 },
    verified: "อ่านโดย thmw-qa และ thmw-content 22–23 ต.ค. 2569; ค่าจ้างใบ 147 ตรวจซ้ำโดย thmw-pm 27 ต.ค. 2569",
  })),
  // ───────────────────────── AUTO (permit-publish.py: primary read + GPU Thai-OCR check) ─────────────────────────
  {
    permit: "154/2569",
    slug: "154-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "WORK CONNEXT LTD.",
    employerPlace: "35 HA'MASGER STREET, TEL AVIV",
    agency: {
      name: "บีเจซี เวิร์ค คอนเน็กซ์",
      license: "ต.1302/2568",
      search: "บีเจซี",
      phones: ["063-271-9818"],
    },
    positions: [
      {
        title: "ช่างเหล็ก",
        count: 454,
      },
    ],
    total: 454,
    sex: null,
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "ช่างเหล็ก",
        main: "6,443.85 เชเกล/เดือน",
        baht: "ประมาณ 70,882.35 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยหักจากค่าจ้าง ตามที่กฎหมายแรงงานอิสราเอลกำหนด",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "อาหาร",
        who: "unclear",
        quote: "นายจ้างจัดหาห้องครัวและอุปกรณ์ประกอบอาหารให้ลูกจ้างโดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "unclear",
        quote: null,
        ref: null,
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 1 ปี ต่อสัญญาได้ 5 ปี",
      "ชั่วโมงการทำงาน 8 ชั่วโมงต่อวัน 6 วันต่อสัปดาห์ หรือทำงาน 9 ชั่วโมงต่อวัน 5 วันต่อสัปดาห์ (ไม่เกิน 58 ชั่วโมงต่อสัปดาห์)",
      "เงื่อนไขอื่นๆ เป็นไปตามกฎหมายแรงงานของรัฐอิสราเอล",
    ],
    windowStart: "2026-10-15",
    windowEnd: "2026-12-13",
    issued: "2026-10-15",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 26 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151208), page: 1 },
  },
  {
    permit: "141/2569",
    slug: "141-2569",
    country: "TW",
    channel: "private",
    industry: "การผลิต ผลิตภัณฑ์โลหะ",
    employer: "IN WIN DEVELOPMENT INC.",
    employerPlace: "NO.193 SEC 2 CHANGHSIN RD. SHAN BEE LI LUCHU DIST. TAOYUAN CITY, TAIWAN (R.O.C.)",
    agency: {
      name: "เอ็ม ที เวิร์ค",
      license: "ต.1210/2560",
      search: "เอ็ม ที เวิร์ค",
      phones: ["02-062-6475"],
    },
    positions: [
      {
        title: "คนงานผลิต ผลิตภัณฑ์โลหะ",
        count: 20,
      },
    ],
    total: 20,
    sex: "male",
    sexQuote: "(เพศชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานผลิต ผลิตภัณฑ์โลหะ",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหาร และที่พักให้โดยหักจากค่าจ้างของลูกจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าบัตรโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาของสัญญาจ้างงาน 3(สาม) ปี",
      "ไม่เกิน 8 ชั่วโมงต่อวัน และเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-10-06",
    windowEnd: "2026-12-04",
    issued: "2026-10-06",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 27 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(150587), page: 1 },
  },
  {
    permit: "143/2569",
    slug: "143-2569",
    country: "TW",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "CHUN YUAN CONSTRUCTION CO.,LTD.",
    employerPlace: "4F.-2.3, NO.502, FUXING N.RD., ZHONGSHAN DIST., TAIPEI CITY",
    agency: {
      name: "วินซ์ เพลสเมนท์",
      license: "ต.887/2539",
      search: "วินซ์",
      phones: ["02-949-9572"],
    },
    positions: [
      {
        title: "คนงานก่อสร้าง",
        count: 63,
      },
    ],
    total: 63,
    sex: "male",
    sexQuote: "(เพศชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานก่อสร้าง",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ใบนี้ระบุ: อัตราแลกเปลี่ยน 1 เหรียญไต้หวันเท่ากับ 1.13 บาท โดยประมาณ",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหารและที่พักให้โดยหักจากค่าจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และค่าบัตรโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาของสัญญาจ้างงาน 1(หนึ่ง) ปี 10(สิบ) เดือน",
      "ชั่วโมงการทำงานของลูกจ้างในแต่ละวันให้ขึ้นอยู่กับข้อกำหนดของนายจ้างแต่ไม่เกิน 8 ชั่วโมงต่อวันและเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่นๆเป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-10-07",
    windowEnd: "2026-12-05",
    issued: "2026-10-07",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 27 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(150590), page: 1 },
  },
  {
    permit: "153/2569",
    slug: "153-2569",
    country: "TW",
    channel: "private",
    industry: "สิ่งทอ",
    employer: "SUNTEX FIBER CO.,LTD.",
    employerPlace: "NO.91, BEIYUAN RD., HAUXIU VIL., HEMEI TOWNSHIP, CHANGHUA COUNTY, TAIWAN (R.O.C.)",
    agency: {
      name: "เถาหยวน ไต้หวัน",
      license: "ต.1187/2558",
      search: "เถาหยวน",
      phones: ["06-3546-6636"],
    },
    positions: [
      {
        title: "คนงานผลิตใยสังเคราะห์ (เพศชาย)",
        count: 4,
      },
      {
        title: "คนงานผลิตใยสังเคราะห์ (เพศหญิง)",
        count: 1,
      },
    ],
    total: 5,
    sex: "any",
    sexQuote: "คนงานผลิตใยสังเคราะห์ (เพศหญิง)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "ทั้ง 2 ตำแหน่ง",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหารและที่พักให้โดยหักจากค่าจ้างเดือนละ 2,500 เหรียญไต้หวัน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) นครราชสีมา",
      "ระยะเวลาของสัญญาจ้าง 3(สาม) ปี",
      "ชั่วโมงการทำงานปกติของลูกจ้างในแต่ละวันให้ขึ้นอยู่กับข้อกำหนดของนายจ้างแต่ต้องไม่เกินวันละ 8 ชั่วโมงและเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-10-12",
    windowEnd: "2026-12-10",
    issued: "2026-10-12",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 29 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(150903), page: 1 },
  },
  {
    permit: "155/2569",
    slug: "155-2569",
    country: "TW",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "CONTINENTAL ENGINEERING CORP.",
    employerPlace: "NO.95, SEC.2, DUNHUA S. RD., DA-AN DISTRICT, TAIPEI CITY 106",
    agency: {
      name: "ที.เอ็น.วาย.ไทร์นิตี้",
      license: "ต.1089/2548",
      search: "ที.เอ็น.วาย",
      phones: ["02-5308151", "02-5592359"],
    },
    positions: [
      {
        title: "กรรมกร",
        count: 120,
      },
    ],
    total: 120,
    sex: "male",
    sexQuote: "(ชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "กรรมกร",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหาร",
        who: "unclear",
        quote: "นายจ้างจัดหาอาหารให้ลูกจ้างอย่างน้อย 3 มื้อต่อวัน ซึ่งรวมทั้งในวันหยุดงานและในระหว่างการลาป่วย",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "ตกลงจัดหาที่พักอาศัยที่ปลอดภัยให้โดยหักจากค่าจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าบัตรโดยสารเครื่องบินไปกลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาของสัญญาจ้างงาน 3(สาม) ปี",
      "ชั่วโมงการทำงานของลูกจ้างในแต่ละวันให้ขึ้นอยู่กับข้อกำหนดของนายจ้างแต่ไม่เกิน 8 ชั่วโมงต่อวัน และเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-10-15",
    windowEnd: "2026-12-13",
    issued: "2026-10-15",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 28 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151209), page: 1 },
  },
  {
    permit: "156/2569",
    slug: "156-2569",
    country: "IL",
    channel: "private",
    industry: "การผลิตอาหาร",
    employer: "BROTHERS BAKERY TAAMIM LTD.",
    employerPlace: "20 SVARDLOV, GEDERA 7057222 INDUSTRIAL ZONE, ISRAEL",
    agency: {
      name: "เวิลด์ แม็ป",
      license: "ต.1172/2555",
      search: "เวิลด์",
      phones: ["02-1939036", "02-1939027", "092-2562351", "092-2596298", "062-5685598"],
    },
    positions: [
      {
        title: "พนักงานทั่วไป",
        count: 10,
      },
    ],
    total: 10,
    sex: "any",
    sexQuote: "พนักงานทั่วไป (ชาย/หญิง)",
    ageMin: 25,
    ageMax: 45,
    pay: [
      {
        label: "พนักงานทั่วไป",
        main: "6,443.85 เชเกล/เดือน",
        baht: "ประมาณ 70,882.35 บาท/เดือน",
        note: "ไม่รวมค่าล่วงเวลา · ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยจะหักจากเงินเดือนลูกจ้างไม่เกินกฎหมายกำหนด",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้จัดหาอาหารด้วยตนเอง",
        ref: "เงื่อนไขข้อ 5",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้รับผิดชอบค่าบัตรโดยสารเครื่องบินไป-กลับ",
        ref: "เงื่อนไขข้อ 6",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "อายุ 25-45 ปี",
      "ระยะเวลาการจ้างงาน 1 ปี (สามารถต่อสัญญาได้สูงสุด 5 ปี)",
      "ชั่วโมงการทำงาน ทำงานไม่เกิน 8 ชั่วโมงต่อวัน 6 วันต่อสัปดาห์ วันศุกร์วันทำงานสั้นลง 2 ชั่วโมง ชั่วโมงการทำงานปกติ 182 ชั่วโมงต่อเดือน ค่าล่วงเวลา เป็นไปตามที่กฎหมายกำหนด",
      "เงื่อนไขอื่นๆ เป็นไปตามกฎหมายแรงงานของรัฐอิสราเอล",
    ],
    windowStart: "2026-10-15",
    windowEnd: "2026-12-13",
    issued: "2026-10-15",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 31 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151210), page: 1 },
  },
  {
    permit: "142/2569",
    slug: "142-2569",
    country: "TW",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "CTCI CORPORATION",
    employerPlace: "NO. 89, SEC. 6, JHONGSHAN N. RD., SHIHLIN DIST., TAIPEI CITY 11155, TAIWAN (R.O.C.)",
    agency: {
      name: "ชินชัย อินเตอร์เนชั่นแนล",
      license: "ต.1161/2554",
      search: "ชินชัย",
      phones: ["02-1871114"],
    },
    positions: [
      {
        title: "คนงานก่อสร้าง",
        count: 300,
      },
    ],
    total: 300,
    sex: "male",
    sexQuote: "(ชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานก่อสร้าง",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหารและที่พักให้โดยหักจากค่าจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าบัตรโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาสัญญาจ้าง 2(สอง)",
      "ไม่เกิน 8 ชั่วโมงต่อวันและเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-10-06",
    windowEnd: "2026-12-04",
    issued: "2026-10-06",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 27 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(150589), page: 1 },
  },
  {
    permit: "144/2569",
    slug: "144-2569",
    country: "TW",
    channel: "private",
    industry: "การผลิต ผลิตภัณฑ์โลหะ",
    employer: "MING MING ALUMINUM CO.,LTD.",
    employerPlace: "NO.5-3, FUMEI RD., HOULI DIST., TAICHUNG CITY, TAIWAN, R.O.C.",
    agency: {
      name: "เถาหยวน",
      license: "ต.1166/2555",
      search: "เถาหยวน",
      phones: ["08-1819-6476"],
    },
    positions: [
      {
        title: "คนงานผลิต ผลิตภัณฑ์โลหะ",
        count: 9,
      },
    ],
    total: 9,
    sex: "male",
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานผลิต ผลิตภัณฑ์โลหะ",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหารและที่พักให้โดยหักจากค่าจ้างเดือนละ 2,500 เหรียญไต้หวัน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) อุดรธานี",
      "ระยะเวลาของสัญญาจ้าง 3(สาม) ปี",
      "ชั่วโมงการทำงานปกติของลูกจ้างในแต่ละวันให้ขึ้นอยู่กับข้อกำหนดของนายจ้างแต่ต้องไม่เกิน วันละ 8 ชั่วโมงและเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-10-07",
    windowEnd: "2026-12-05",
    issued: "2026-10-07",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 27 ต.ค. 2569; ผ่าน 25 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(150592), page: 1 },
  },
  {
    permit: "157/2569",
    slug: "157-2569",
    country: "IL",
    channel: "private",
    industry: "การรีไซเคิล",
    employer: "TAL OR KARADI GROUP LTD.",
    employerPlace: "HAD HALOM INDUSTRIAL ZONE, ASHDOD CITY, ISRAEL",
    agency: {
      name: "บ๊อสส์ดีไล้ท์ แมนพาวเวอร์",
      license: "ต.729/2534",
      search: "บ๊อสส์ดีไล้ท์",
      phones: ["02-1939185", "092-2562351", "092-2596298", "062-5685598"],
    },
    positions: [
      {
        title: "พนักงานทั่วไป",
        count: 6,
      },
    ],
    total: 6,
    sex: "any",
    sexQuote: "พนักงานทั่วไป (ชาย/หญิง)",
    ageMin: 25,
    ageMax: 45,
    pay: [
      {
        label: "พนักงานทั่วไป",
        main: "6,443.85 เชคเกล/เดือน",
        baht: "ประมาณ 70,109.08 บาท/เดือน",
        note: "ไม่รวมค่าล่วงเวลา · ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยจะหักจากเงินเดือนลูกจ้างไม่เกินกฎหมายกำหนด",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้จัดหาอาหารด้วยตนเอง",
        ref: "เงื่อนไขข้อ 5",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้รับผิดชอบค่าบัตรโดยสารเครื่องบินไป-กลับ",
        ref: "เงื่อนไขข้อ 6",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "อายุ 25-45 ปี",
      "ระยะเวลาการจ้างงาน 1 ปี (สามารถต่อสัญญาได้สูงสุด 5 ปี)",
      "ชั่วโมงการทำงาน ทำงานไม่เกิน 8 ชั่วโมงต่อวัน 6 วันต่อสัปดาห์ วันศุกร์วันทำงานสั้นลง 2 ชั่วโมง ชั่วโมงการทำงานปกติ 182 ชั่วโมงต่อเดือน ค่าล่วงเวลา เป็นไปตามที่กฎหมายกำหนด",
      "เงื่อนไขอื่นๆ เป็นไปตามกฎหมายแรงงานของรัฐอิสราเอล",
    ],
    windowStart: "2026-10-26",
    windowEnd: "2026-12-24",
    issued: "2026-10-26",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 6 พ.ย. 2569; ผ่าน 31 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151692), page: 1 },
  },
  {
    permit: "158/2569",
    slug: "158-2569",
    country: "SG",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "SCB CONSTRUCTION PTE LTD",
    employerPlace: "100 PASIR PANJANG ROAD #04-07, SINGAPORE 118518",
    agency: {
      name: "มาจู-จายา",
      license: "ต.683/2534",
      search: "มาจู",
      phones: ["043-472648"],
    },
    positions: [
      {
        title: "คนงานก่อสร้าง",
        count: 30,
      },
    ],
    total: 30,
    sex: null,
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานก่อสร้าง",
        main: "1,300 ดอลลาร์สิงคโปร์/เดือน",
        baht: "ประมาณ 34,060 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "employer",
        quote: "นายจ้างจัดที่พักให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 2",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ค่าอาหารลูกจ้างรับผิดชอบเอง",
        ref: "เงื่อนไขข้อ 2",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "unclear",
        quote: "นายจ้างจัดหาบัตรโดยสารเครื่องบิน ไป - กลับ ให้เมื่อทำงานครบตามสัญญาจ้าง",
        ref: "เงื่อนไขข้อ 5",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) ขอนแก่น",
      "ระยะเวลาจ้างงาน 2 (สอง) ปี",
      "ชั่วโมงการทำงาน 8 ชั่วโมงต่อวัน หรือ 44 ชั่วโมงต่อสัปดาห์ ทำงานล่วงเวลาได้รับค่าตอบแทน 1.5 เท่า ของอัตราจ้างพื้นฐาน",
      "การรักษาพยาบาลจากโรงพยาบาลที่บริษัทกำหนด โดยไม่เสียค่าใช้จ่าย",
      "เงื่อนไขอื่นๆเป็นไปตามกฎหมายแรงงานของประเทศสิงคโปร์",
    ],
    windowStart: "2026-10-30",
    windowEnd: "2026-12-28",
    issued: "2026-10-30",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 6 พ.ย. 2569; ผ่าน 29 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151693), page: 1 },
  },
  {
    permit: "163/2569",
    slug: "163-2569",
    country: "TW",
    channel: "private",
    industry: "การผลิต ผลิตภัณฑ์โลหะ",
    employer: "SHIN ZU SHING CO., LTD.",
    employerPlace: "NO.174, JUNYING ST., ZUNAN LI, SHULIN DIST., NEW TAIPEI CITY, TAIWAN R.O.C",
    agency: {
      name: "ที.เอ็น.วาย.ไทร์นิตี้",
      license: "ต.1089/2548",
      search: "ที.เอ็น.วาย",
      phones: ["02-5308151", "02-5592359"],
    },
    positions: [
      {
        title: "คนงานผลิต ผลิตภัณฑ์โลหะ",
        count: 54,
      },
    ],
    total: 54,
    sex: "male",
    sexQuote: "คนงานผลิต ผลิตภัณฑ์โลหะ (ชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานผลิต ผลิตภัณฑ์โลหะ",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหาร",
        who: "unclear",
        quote: "นายจ้างจัดหาอาหารให้ลูกจ้างอย่างน้อย 3 มื้อต่อวัน ซึ่งรวมทั้งในวันหยุดงานและในระหว่างการลาป่วย",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "ตกลงจัดหาที่พักอาศัยที่ปลอดภัยให้โดยหักจากค่าจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าบัตรโดยสารเครื่องบินไปกลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาของสัญญาจ้างงาน 3(สาม) ปี",
      "ชั่วโมงการทำงานของลูกจ้างในแต่ละวันให้ขึ้นอยู่กับข้อกำหนดของนายจ้างแต่ไม่เกิน 8 ชั่วโมงต่อวัน และเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-11-05",
    windowEnd: "2027-01-03",
    issued: "2026-11-05",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 11 พ.ย. 2569; ผ่าน 28 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151919), page: 1 },
  },
  {
    permit: "162/2569",
    slug: "162-2569",
    country: "SA",
    channel: "private",
    industry: "การบริการ",
    employer: "Human Resources Business Support Company",
    employerPlace: "Rawabi Tower, Prince Turkey Street, Opp. Movenpick Hotel, Al Khobar (Eastern Province) 31952, Saudi Arabia",
    agency: {
      name: "มาลินโด",
      license: "ต.8/2527",
      search: "มาลินโด",
      phones: ["02-676-9216"],
    },
    positions: [
      {
        title: "แม่บ้าน",
        count: 25,
      },
    ],
    total: 25,
    sex: "female",
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "แม่บ้าน",
        main: "2,500 ริยัลซาอุดีอาระเบีย/เดือน",
        baht: "ประมาณ 22,350 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "employer",
        quote: "นายจ้างเป็นผู้จัดหาให้",
        ref: "หมายเหตุ ที่พัก",
      },
      {
        item: "อาหาร",
        who: "employer",
        quote: "นายจ้างเป็นผู้จัดหาให้",
        ref: "หมายเหตุ อาหาร/ค่าอาหาร",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "นายจ้างเป็นผู้จัดหาตั๋วเครื่องบินไป-กลับให้",
        ref: "หมายเหตุ ค่าตั๋วเครื่องบิน",
      },
    ],
    terms: [
      "ระยะเวลาของสัญญาจ้าง : 1 ปี และสามารถต่อสัญญาได้",
      "ชั่วโมงการทำงาน : 8 ชั่วโมงต่อวัน /6 วันต่อสัปดาห์",
      "ค่าล่วงเวลา : เป็นไปตามกฎหมายแรงงานของประเทศซาอุดีอาระเบีย",
    ],
    windowStart: "2026-11-05",
    windowEnd: "2027-01-03",
    issued: "2026-11-05",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 11 พ.ย. 2569; ผ่าน 26 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151917), page: 1 },
  },
  {
    permit: "161/2569",
    slug: "161-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "NARKISIM CONSTRUCTION MANPOWER L.T.D",
    employerPlace: "BSR TOWERS, BUILDING C, 1 TOZERET HAARETZ, PETAH TIKVA, ISRAEL 4951734, ISRAEL",
    agency: {
      name: "เอ็น.ที.เค บิสซิเนส",
      license: "ต.1035/2544",
      search: "เอ็น.ที.เค",
      phones: ["02-5560638"],
    },
    positions: [
      {
        title: "คนงานทั่วไป",
        count: 100,
      },
    ],
    total: 100,
    sex: "male",
    sexQuote: "คนงานทั่วไป (ชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานทั่วไป",
        main: "6,443.85 เชคเกล/เดือน",
        baht: "ประมาณ 70,882.35 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้ โดยหักค่าจ้างจากลูกจ้างไม่เกินกฎหมายกำหนด",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ค่าอาหารลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ค่าบัตรโดยสารเครื่องบินไป-กลับประเทศอิสราเอล ลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "เงื่อนไขข้อ 6",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาการจ้างงาน 5(ห้า)ปี",
      "ทำงานวันละ 8ชั่วโมงต่อวัน สัปดาห์ละ 6วัน และทำงาน 9ชั่วโมงต่อวัน สัปดาห์ละ 5วัน ทำงาน 182ชั่วโมงต่อเดือน (ค่าล่วงเวลา 54 ชั่วโมงต่อเดือน รวมทำงาน 236 ชั่วโมงต่อเดือน)",
      "อื่นๆ เป็นไปตามกฎหมายแรงงานประเทศอิสราเอล",
    ],
    windowStart: "2026-11-05",
    windowEnd: "2027-01-03",
    issued: "2026-11-05",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 11 พ.ย. 2569; ผ่าน 28 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151915), page: 1 },
  },
  {
    permit: "160/2569",
    slug: "160-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "Atlas Foreign Construction Workers Ltd.",
    employerPlace: "Hathapahach 1a Beer Sheva, Israel",
    agency: {
      name: "อี.พี.เอ. อินเตอร์เนชั่นแนล",
      license: "ต.1222/2562",
      search: "อี.พี.เอ",
      phones: ["098-8299796", "080-0785288", "098-2895518"],
    },
    positions: [
      {
        title: "ช่างฉาบปูน",
        count: 22,
      },
      {
        title: "ช่างปูกระเบื้อง",
        count: 25,
      },
      {
        title: "ช่างเหล็ก",
        count: 18,
      },
      {
        title: "ช่างไม้",
        count: 20,
      },
      {
        title: "ช่างเชื่อม",
        count: 25,
      },
      {
        title: "โฟร์แมน",
        count: 25,
      },
    ],
    total: 135,
    sex: "male",
    sexQuote: "คนไทย (เพศชาย) อายุไม่ต่ำกว่า 25 ปี",
    ageMin: 25,
    ageMax: null,
    pay: [
      {
        label: "ทุกตำแหน่ง",
        main: "พื้นฐาน ไม่น้อยกว่า 6,443.85 เชเกล/เดือน",
        baht: "ประมาณ 70,598 บาท/เดือน",
        note: "ไม่รวมค่าล่วงเวลา · ใบนี้ใช้อัตรา 1 เชเกล = 10.96 บาท",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยหักค่าใช้จ่ายตามที่กฎหมายกำหนด",
        ref: "ข้อ 5",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ค่าอาหารลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "ข้อ 6",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ค่าบัตรโดยสารเครื่องบินไป-กลับประเทศอิสราเอลลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "ข้อ 7",
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 1 ปี (ต่ออายุได้สูงสุดถึง 5 ปี)",
      "ทำงานวันละ 8 ชั่วโมง ทำงานสัปดาห์ละ 6 วัน ทำงานปกติ 182 ชั่วโมงต่อเดือน (ค่าล่วงเวลา 54 ชั่วโมงต่อเดือน รวมทำงาน 236 ชั่วโมงต่อเดือน)",
      "ระยะเวลาทดลองงาน 3 เดือน",
    ],
    windowStart: "2026-11-05",
    windowEnd: "2027-01-03",
    issued: "2026-11-05",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 11 พ.ย. 2569; ผ่าน 40 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(151913), page: 1 },
  },
  {
    permit: "165/2569",
    slug: "165-2569",
    country: "SG",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "SOLAR GREEN ENTERPRISE PTE LTD",
    employerPlace: "NO.100 PASIR PANJANG ROAD,#04-07,SINGAPORE 118518",
    agency: {
      name: "ที.เอช.กรีน",
      license: "ต.1063/2546",
      search: "ที.เอช.กรีน",
      phones: ["02-5307910"],
    },
    positions: [
      {
        title: "คนงานก่อสร้าง",
        count: 30,
      },
    ],
    total: 30,
    sex: null,
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานก่อสร้าง",
        main: "1,300 ดอลลาร์สิงคโปร์/เดือน",
        baht: "ประมาณ 34,268 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "employer",
        quote: "นายจ้างจัดที่พักให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ลูกจ้างรับผิดชอบเอง",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "unclear",
        quote: "ค่าบัตรโดยสารเครื่องบินกรุงเทพฯ-สิงคโปร์เมื่อลงนามในสัญญาจ้างแล้วและบัตรโดยสารเครื่องบินเที่ยวกลับสิงคโปร์-กรุงเทพฯเมื่อครบสัญญาจ้าง",
        ref: "เงื่อนไขข้อ 5",
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน : -2(สอง)- ปี",
      "ชั่วโมงการทำงาน : 8 ชั่วโมงต่อวันหรือ 44 ชั่วโมงต่อสัปดาห์",
      "ค่ารักษาพยาบาล : จากโรงพยาบาลที่บริษัทกำหนดโดยไม่มีค่าใช้จ่าย",
      "ทดลองงาน 90 วัน",
      "เงื่อนไขอื่นๆให้เป็นไปตามกฎหมายแรงงานของประเทศสิงคโปร์",
    ],
    windowStart: "2026-11-16",
    windowEnd: "2027-01-14",
    issued: "2026-11-16",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 26 พ.ย. 2569; ผ่าน 29 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152408), page: 1 },
  },
  {
    permit: "166/2569",
    slug: "166-2569",
    country: "SA",
    channel: "private",
    industry: "การบริการ",
    employer: "Naqlin company Ltd. (Naqleen company Ltd.)",
    employerPlace: "KSA, JEDDAH",
    agency: {
      name: "กรุงเทพสุ้นฮวดเทรดดิ้ง",
      license: "ต.698/2534",
      search: "สุ้นฮวด",
      phones: ["02-9707544"],
    },
    positions: [
      {
        title: "พนักงานขับรถบรรทุกหนัก",
        count: 13,
      },
    ],
    total: 13,
    sex: null,
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "พนักงานขับรถบรรทุกหนัก",
        main: "2,062 ริยัลซาอุดีอาระเบีย/เดือน (เงินเดือนรวม)",
        baht: "ประมาณ 18,413 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "employer",
        quote: "บริษัทเป็นผู้จัดหาและรับผิดชอบค่าใช้จ่าย",
        ref: "สาระสำคัญของสัญญาจ้าง ที่พัก",
      },
      {
        item: "อาหาร",
        who: "employer",
        quote: "บริษัทจ่ายค่าอาหารให้ 450 SAR ต่อเดือน (ประมาณ 4,018 บาท)",
        ref: "สาระสำคัญของสัญญาจ้าง ค่าอาหาร",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "ค่าโดยสารเครื่องบินไป-กลับ บริษัทเป็นผู้รับผิดชอบค่าใช้จ่าย",
        ref: "สาระสำคัญของสัญญาจ้าง ค่าเดินทาง",
      },
    ],
    terms: [
      "ระยะเวลาของสัญญาจ้าง : สัญญาจ้าง 2 ปี (มีระยะเวลาทดลองงาน 90 วัน)",
      "เวลาทำงาน : ทำงาน 8 ชั่วโมง/วัน 6 วัน/สัปดาห์",
      "ค่ารักษาพยาบาล และประกันภัย : บริษัทเป็นผู้รับผิดชอบ",
    ],
    windowStart: "2026-11-17",
    windowEnd: "2027-01-15",
    issued: "2026-11-17",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 26 พ.ย. 2569; ผ่าน 26 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152409), page: 1 },
  },
  {
    permit: "167/2569",
    slug: "167-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "AZURE PEARLS LTD.",
    employerPlace: "18 JERUSALEM BOULEVARD ST, (BUILDING K), ASHDOD ISRAEL",
    agency: {
      name: "เวิลด์ แม็ป",
      license: "ต.1172/2555",
      search: "เวิลด์",
      phones: ["02-1939036", "02-1939027", "092-2562351", "092-2596298", "062-5685598"],
    },
    positions: [
      {
        title: "ช่างปูน",
        count: 50,
      },
      {
        title: "ช่างเหล็ก",
        count: 50,
      },
      {
        title: "ช่างทำงานที่สูง",
        count: 25,
      },
      {
        title: "ช่างติดตั้ง",
        count: 25,
      },
    ],
    total: 150,
    sex: "male",
    sexQuote: "อายุ 25-45 ปี เพศชาย",
    ageMin: 25,
    ageMax: 45,
    pay: [
      {
        label: "ทุกตำแหน่ง",
        main: "8,099.52 เชคเกลต่อเดือน",
        baht: "ประมาณ 86,259.88 บาทต่อเดือน",
        note: "สำหรับ 236 ชั่วโมงตามกฎหมายของรัฐอิสราเอล · ใบนี้ใช้อัตรา 1 เชเกล = 10.65 บาท",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยหักจากค่าจ้างตามที่กฎหมายแรงงานอิสราเอลกำหนด",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้จัดหาอาหารด้วยตนเอง",
        ref: "เงื่อนไขข้อ 5",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้รับผิดชอบค่าบัตรโดยสารเครื่องบินไป-กลับ",
        ref: "เงื่อนไขข้อ 6",
      },
    ],
    terms: [
      "อายุ 25-45 ปี เพศชาย",
      "ระยะเวลาการจ้างงาน : 1 ปี ต่อสัญญาได้ 5 ปี",
      "ชั่วโมงการทำงาน : 8 ชั่วโมงต่อวัน 6 วันต่อสัปดาห์ หากทำงาน 9 ชั่วโมงต่อวัน 5 วันต่อสัปดาห์ (ทำงานปกติ 182 ชั่วโมงต่อเดือน ค่าล่วงเวลา 54 ชั่วโมงต่อเดือน) รวมทำงาน 236 ชั่วโมงต่อเดือน",
      "เงื่อนไขอื่นๆ : เป็นไปตามกฎหมายแรงงานของรัฐอิสราเอล",
    ],
    windowStart: "2026-11-24",
    windowEnd: "2027-01-22",
    issued: "2026-11-24",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 1 ธ.ค. 2569; ผ่าน 36 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152500), page: 1 },
  },
  {
    permit: "168/2569",
    slug: "168-2569",
    country: "IL",
    channel: "private",
    industry: "การค้าและบริการ",
    employer: "Taaman Food Marketing Ltd.",
    employerPlace: "9 Atsmona St. Ma'ale Adummim",
    agency: {
      name: "เอส 1968",
      license: "ต.1250/2565",
      search: "เอส1968",
      phones: [],
    },
    positions: [
      {
        title: "คนงานทั่วไป",
        count: 20,
      },
    ],
    total: 20,
    sex: "any",
    sexQuote: "คนงานทั่วไป (ชาย-หญิง)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานทั่วไป",
        main: "6,443.85 เชคเกล/เดือน",
        baht: "ประมาณ 68,240.37 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยหักจากค่าจ้าง ได้ตามกฎหมายแรงงานอิสราเอลกำหนด",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ค่าอาหารลูกจ้างเป็นคนรับผิดชอบ",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ค่าบัตรโดยสารเครื่องบินไป-กลับลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "เงื่อนไขข้อ 5",
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 5 ปี กับอีก 3 เดือน",
      "ทำงานวันละ 8 ชั่วโมง สัปดาห์ละ 6 วัน ทำงานปกติ 182 ชั่วโมงต่อเดือน ค่าล่วงเวลาตามความจำเป็น",
      "เงื่อนไขอื่นๆเป็นไปตามกฎหมายแรงงานอิสราเอล",
    ],
    windowStart: "2026-11-24",
    windowEnd: "2027-01-22",
    issued: "2026-11-24",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 1 ธ.ค. 2569; ผ่าน 28 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152502), page: 1 },
  },
  {
    permit: "169/2569",
    slug: "169-2569",
    country: "TW",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "FAR EASTERN GENERAL CONTRACTOR INC.",
    employerPlace: "5F, NO.267, SEC.2, DUNHUA S. RD., DA' AN DIST., TAIPEI CITY, TAIWAN (R.O.C.)",
    agency: {
      name: "เถาหยวน ไต้หวัน",
      license: "ต.1187/2558",
      search: "เถาหยวน",
      phones: ["06-3546-6636"],
    },
    positions: [
      {
        title: "กรรมกร (ชาย)",
        count: 128,
      },
    ],
    total: 128,
    sex: "male",
    sexQuote: "(ชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "กรรมกร (ชาย)",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหารและที่พักให้โดยหักจากค่าจ้างเดือนละ 2,500 เหรียญไต้หวัน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) นครราชสีมา",
      "ระยะเวลาของสัญญาจ้าง 3(สาม) ปี",
      "ชั่วโมงการทำงานปกติของลูกจ้างในแต่ละวันให้ขึ้นอยู่กับข้อกำหนดของนายจ้างแต่ต้องไม่เกินวันละ 8 ชั่วโมงและเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-11-24",
    windowEnd: "2027-01-22",
    issued: "2026-11-24",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 1 ธ.ค. 2569; ผ่าน 27 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152504), page: 1 },
  },
  {
    permit: "173/2569",
    slug: "173-2569",
    country: "MY",
    channel: "private",
    industry: "การบริการ",
    employer: "THAI ODYSSEY GROUP SDN. BHD.",
    employerPlace: "UNIT 801, LEVEL 8, TROPICANA GARDEN OFFICE TOWER, NO.2A, PERSIARAN SURAN, TROPICANA INDAH, 47810, PETALING JAYA SELANGOR",
    agency: {
      name: "เซบา เอ็นเตอร์ไพร์ส",
      license: "ต.1020/2544",
      search: "เซบา",
      phones: ["02-5386646"],
    },
    positions: [
      {
        title: "พนักงานนวดสปา (เพศหญิงและเพศชาย)",
        count: 14,
      },
    ],
    total: 14,
    sex: "any",
    sexQuote: "(เพศหญิงและเพศชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "พนักงานนวดสปา",
        main: "เงินเดือน 2,600 ริงกิต/เดือน",
        baht: "ประมาณ 21,450 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "employer",
        quote: "นายจ้างจัดหาที่พักและจัดหารถรับส่งไป-กลับจากที่ทำงานไปยังที่พักให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขการจ้างงาน ข้อ 4",
      },
      {
        item: "อาหาร",
        who: "employer",
        quote: "นายจ้างจัดเตรียมอุปกรณ์เครื่องครัวและอาหารวันละ 3 มื้อ ให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขการจ้างงาน ข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "นายจ้างจ่ายค่าบัตรโดยสารเครื่องบินไป-กลับ ไทยถึงมาเลเซียและมาเลเซียถึงไทย(เมื่อสิ้นสุดสัญญาจ้าง)ให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขการจ้างงาน ข้อ 5",
      },
    ],
    terms: [
      "ระยะเวลาสัญญาจ้าง - 1 (หนึ่ง) ปี",
      "ชั่วโมงการทำงาน 7.5 ชั่วโมงต่อวัน ไม่รวมล่วงเวลา",
      "อื่นๆ เป็นตามที่กฎหมายแรงงานมาเลเซียกำหนด",
    ],
    windowStart: "2026-11-25",
    windowEnd: "2027-01-23",
    issued: "2026-11-25",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 1 ธ.ค. 2569; ผ่าน 28 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152508), page: 1 },
  },
  {
    permit: "171/2569",
    slug: "171-2569",
    country: "TW",
    channel: "private",
    industry: "การผลิต ซ่อมแซมและติดตั้งเครื่องจักรกลไฟฟ้าหรืออิเล็กทรอนิกส์",
    employer: "TAI HONG CIRCUIT INDUSTRIAL CO.,LTD.",
    employerPlace: "NO.81, KUANGFU RD., FENGSHAN VIL., HUKOU TOWNSHIP, HSINCHU COUNTY",
    agency: {
      name: "เอ็ม ที เวิร์ค",
      license: "ต.1210/2560",
      search: "เอ็ม ที เวิร์ค",
      phones: ["02-062-6475"],
    },
    positions: [
      {
        title: "คนงานผลิตชิ้นส่วนอิเล็กทรอนิกส์",
        count: 26,
      },
    ],
    total: 26,
    sex: "male",
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานผลิตชิ้นส่วนอิเล็กทรอนิกส์",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหาร และที่พักให้โดยหักจากค่าจ้างของลูกจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าบัตรโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ระยะเวลาของสัญญาจ้างงาน 3(สาม) ปี",
      "ไม่เกิน 8 ชั่วโมงต่อวัน และเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-11-25",
    windowEnd: "2027-01-23",
    issued: "2026-11-25",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 1 ธ.ค. 2569; ผ่าน 26 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152506), page: 1 },
  },
  {
    permit: "176/2569",
    slug: "176-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "FLYSHN LTD",
    employerPlace: "HATZORAN 4,NETANYA, ISRAEL",
    agency: {
      name: "วี ดรากอน",
      license: "ต.980/2543",
      search: "วี ดรากอน",
      phones: ["02-530-9050"],
    },
    positions: [
      {
        title: "ช่างเหล็ก",
        count: 25,
      },
      {
        title: "ช่างไม้",
        count: 25,
      },
      {
        title: "ช่างปูกระเบื้อง",
        count: 25,
      },
      {
        title: "ช่างปูน",
        count: 25,
      },
    ],
    total: 100,
    sex: null,
    sexQuote: null,
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "ทุกตำแหน่ง",
        main: "พื้นฐาน ไม่น้อยกว่า 6,443.85 เชคเกลต่อเดือน",
        baht: "ประมาณ 70,366.84 บาทต่อเดือน",
        note: "ไม่รวมค่าล่วงเวลา · ใบนี้ใช้อัตรา 1 เชคเกล = 10.92 บาท",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้โดยหักจากค่าจ้างได้ ตามกฎหมายแรงงานอิสราเอลกำหนด",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ค่าอาหารลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ค่าบัตรโดยสารเครื่องบินไป-กลับประเทศอิสราเอลลูกจ้างเป็นผู้รับผิดชอบ",
        ref: "เงื่อนไขข้อ 5",
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 1(หนึ่ง) ปี ขยายเวลาการจ้างงานเป็น 5 ปี",
      "ทำงาน 8 ชั่วโมงต่อวัน 6 วันต่อสัปดาห์ ทำงานปกติ 182 ชั่วโมงต่อเดือน (ค่าล่วงเวลา 54 ชั่วโมงต่อเดือน รวมทำงาน 236 ชั่วโมงต่อเดือน)",
      "เงื่อนไขอื่นๆเป็นไปตามกฎหมายแรงงานประเทศอิสราเอล",
    ],
    windowStart: "2026-12-02",
    windowEnd: "2027-01-30",
    issued: "2026-12-02",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 5 ธ.ค. 2569; ผ่าน 34 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152681), page: 1 },
  },
  {
    permit: "180/2569",
    slug: "180-2569",
    country: "IL",
    channel: "private",
    industry: "ผลิตภัณฑ์อิเล็กทรอนิกส์",
    employer: "Vishay-Israel Ltd",
    employerPlace: "Hatnufa 7, Petah Tikva",
    agency: {
      name: "แกรนด์ไอคอน อินเตอร์เนชั่นแนล",
      license: "ต.1308/2569",
      search: "แกรนด์ไอคอน",
      phones: [],
    },
    positions: [
      {
        title: "คนงานทั่วไป",
        count: 100,
      },
    ],
    total: 100,
    sex: "any",
    sexQuote: "(เพศชายและหญิง)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานทั่วไป",
        main: "6,443.85 เชคเกลต่อเดือน",
        baht: "ประมาณ 67,016.04 บาทต่อเดือน",
        note: "ใบนี้ใช้อัตรา 1 เชคเกล = 10.40 บาท ณ วันที่ 3 ธันวาคม 2569",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดหาที่พักให้ลูกจ้าง โดยจะหักเงินจากเงินเดือนลูกจ้างตามกฎหมายกำหนด",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ลูกจ้างจะต้องเป็นผู้รับผิดชอบค่าใช้จ่ายเกี่ยวกับอาหารและเครื่องดื่มด้วยตนเอง",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "ประกันสุขภาพ",
        who: "deduct",
        quote: "นายจ้างทำประกันสุขภาพให้ลูกจ้างตั้งแต่วันแรกที่เริ่มทำงาน โดยหักค่าธรรมเนียมจากลูกจ้างตามกฎหมายอิสราเอลกำหนด",
        ref: "เงื่อนไขข้อ 5",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ตั๋วเครื่องบินบริษัทจะให้การสนับสนุนในการจัดหาตั๋วเครื่องบินไป-กลับประเทศไทย แต่ค่าใช้จ่ายทั้งหมดพนักงานต้องชำระเอง",
        ref: "เงื่อนไขข้อ 6",
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 5 ปี 3 เดือน",
      "ชั่วโมงการทำงานปกติ 182 ชั่วโมงต่อเดือน และมีการทำงานล่วงเวลา (OT)",
    ],
    windowStart: "2026-12-04",
    windowEnd: "2027-02-01",
    issued: "2026-12-04",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 12 ธ.ค. 2569; ผ่าน 28 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152833), page: 1 },
  },
  {
    permit: "181/2569",
    slug: "181-2569",
    country: "TW",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "CTCI CORPORATION",
    employerPlace: "NO. 89, SEC. 6, JHONGSHAN N. RD., SHIHLIN DIST., TAIPEI CITY 11155, TAIWAN (R.O.C.)",
    agency: {
      name: "ชินชัย อินเตอร์เนชั่นแนล",
      license: "ต.1161/2554",
      search: "ชินชัย",
      phones: ["02-1871114"],
    },
    positions: [
      {
        title: "คนงานก่อสร้าง",
        count: 139,
      },
    ],
    total: 139,
    sex: "male",
    sexQuote: "(ชาย)",
    ageMin: null,
    ageMax: null,
    pay: [
      {
        label: "คนงานก่อสร้าง",
        main: "29,500 เหรียญไต้หวัน/เดือน",
        baht: "ประมาณ 33,335 บาท/เดือน",
        note: "ตัวเลขเงินบาทตามที่ใบนี้แปลงไว้",
      },
    ],
    costs: [
      {
        item: "อาหารและที่พัก",
        who: "deduct",
        quote: "นายจ้างจัดอาหารและที่พักให้โดยหักจากค่าจ้าง 2,500 เหรียญไต้หวันต่อเดือน (ประมาณ 2,825 บาทต่อเดือน)",
        ref: "เงื่อนไขข้อ 3",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "employer",
        quote: "และจ่ายค่าบัตรโดยสารเครื่องบินไป-กลับให้โดยไม่คิดมูลค่า",
        ref: "เงื่อนไขข้อ 3",
      },
    ],
    terms: [
      "พื้นที่จังหวัด (ระบุจังหวัดที่ผู้รับอนุญาตมีสำนักงานตั้งอยู่) กรุงเทพมหานคร",
      "ไม่เกิน 8 ชั่วโมงต่อวันและเมื่อรวมกันแล้วต้องไม่เกิน 40 ชั่วโมงต่อสัปดาห์",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานไต้หวัน",
    ],
    windowStart: "2026-12-04",
    windowEnd: "2027-02-01",
    issued: "2026-12-04",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 12 ธ.ค. 2569; ผ่าน 26 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152834), page: 1 },
  },
  {
    permit: "179/2569",
    slug: "179-2569",
    country: "IL",
    channel: "private",
    industry: "ก่อสร้าง",
    employer: "JAMINO MANPOWER LTD",
    employerPlace: "5 Ha-Gdud ha-Ivri St Ashdod, Postcode 7745511",
    agency: {
      name: "แกรนด์ไอคอน อินเตอร์เนชั่นแนล",
      license: "ต.1308/2569",
      search: "แกรนด์ไอคอน",
      phones: [],
    },
    positions: [
      {
        title: "คนงานก่อสร้างทั่วไป",
        count: 100,
      },
    ],
    total: 100,
    sex: "male",
    sexQuote: null,
    ageMin: 25,
    ageMax: 44,
    pay: [
      {
        label: "คนงานก่อสร้างทั่วไป",
        main: "6,443.85 เชคเกลต่อเดือน",
        baht: "ประมาณ 67,016.04 บาทต่อเดือน",
        note: "ใบนี้ใช้อัตรา 1 เชคเกล = 10.40 บาท ณ วันที่ 3 ธันวาคม 2569",
      },
    ],
    costs: [
      {
        item: "ที่พัก",
        who: "deduct",
        quote: "นายจ้างจะจัดหาที่พักอาศัยให้ (โดยจะหักจากเงินเดือนลูกจ้างไม่เกินกฎหมายกำหนด)",
        ref: "เงื่อนไขข้อ 4",
      },
      {
        item: "อาหาร",
        who: "worker",
        quote: "ลูกจ้างเป็นผู้จัดหาอาหารด้วยตนเอง",
        ref: "เงื่อนไขข้อ 5",
      },
      {
        item: "ตั๋วเครื่องบินไป-กลับ",
        who: "worker",
        quote: "ลูกจ้างรับผิดชอบค่าบัตรโดยสารเครื่องบินไป-กลับ",
        ref: "เงื่อนไขข้อ 6",
      },
    ],
    terms: [
      "ระยะเวลาการจ้างงาน 1 ปีต่อได้สูงสุด 5 ปี 3 เดือน",
      "ชั่วโมงการทำงานปกติ 182 ชั่วโมงต่อเดือน ทำงานล่วงเวลา 54 ชั่วโมงต่อเดือน รวม 236 ชั่วโมงต่อเดือน",
      "อายุ 25-44 ปี",
      "เงื่อนไขอื่น ๆ เป็นไปตามกฎหมายแรงงานของรัฐอิสราเอล",
    ],
    windowStart: "2026-12-04",
    windowEnd: "2027-02-01",
    issued: "2026-12-04",
    verified: "อ่านจากใบอนุญาตโดย thmw-pm และตรวจซ้ำด้วย Thai OCR (typhoon-ocr บน gpu01) 12 ธ.ค. 2569; ผ่าน 29 จุดตรวจ",
    feeBan: FEE_BAN,
    source: { url: doe(152832), page: 1 },
  },
];

// What each `who` value means, worded for workers. Never say "ฟรี".
export const COST_LABEL = {
  employer: { text: "นายจ้างจัดให้ตามใบอนุญาต", tone: "safe" },
  partial: { text: "นายจ้างจัดให้บางส่วน", tone: "caution" },
  deduct: { text: "นายจ้างจัดให้ แต่หักค่าใช้จ่าย", tone: "caution" },
  "in-pay": { text: "รวมอยู่ในเงินเดือนรวม", tone: "caution" },
  "employer-unclear": { text: "นายจ้างจัดหาให้ ใบไม่ได้บอกว่าใครจ่าย", tone: "caution" },
  unclear: { text: "ใบไม่ได้บอกว่าใครจ่าย", tone: "caution" },
  worker: { text: "คนงานจ่ายเอง", tone: "danger" },
};

const TH_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];

/** "2026-12-07" -> "7 ธ.ค. 2569" */
export function thaiDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${TH_MONTHS[m - 1]} ${y + 543}`;
}

/** Today's date in Thailand as YYYY-MM-DD. */
export function todayBangkok(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(now);
}

/** Rounds whose permit window has not ended yet. */
export function activeRounds(today = todayBangkok()) {
  return ROUNDS.filter((r) => r.windowEnd >= today);
}

export function getRound(slug) {
  return ROUNDS.find((r) => r.slug === slug) || null;
}

export function positionsLabel(r) {
  return r.positions.map((p) => p.title).join(" · ");
}

/** Short headline: job titles, or "งานก่อสร้าง 6 ตำแหน่ง" when there are more than 2. */
export function headline(r) {
  if (r.positions.length > 2 && r.industry) return `งาน${r.industry} ${r.positions.length} ตำแหน่ง`;
  return positionsLabel(r);
}

/**
 * Check one person against one permit.
 * Returns { status: "fit" | "ask" | "no", reasons: string[] }.
 * "no"  = the permit's own wording rules this person out.
 * "ask" = the permit doesn't say, so ask the agency before applying.
 * Never turns a missing value into a yes or a no.
 */
export function checkEligibility(r, { sex, age }) {
  const no = [];
  const ask = [];

  if (sex) {
    if (r.sex === "male" && sex === "female") no.push("ใบอนุญาตรับเฉพาะผู้ชาย");
    else if (r.sex == null) ask.push("ใบอนุญาตไม่ได้ระบุเพศ");
  }

  const a = Number(age);
  if (age !== "" && age != null && Number.isFinite(a)) {
    if (r.ageMin != null && a < r.ageMin) no.push(`ใบอนุญาตกำหนดอายุไม่ต่ำกว่า ${r.ageMin} ปี`);
    else if (r.ageMax != null && a > r.ageMax) no.push(`ใบอนุญาตกำหนดอายุไม่เกิน ${r.ageMax} ปี`);
    else if (r.ageMin == null && r.ageMax == null) ask.push("ใบอนุญาตไม่ได้ระบุเกณฑ์อายุ");
    else if (r.ageMax == null) ask.push("ใบอนุญาตไม่ได้ระบุอายุสูงสุด");
  }

  if (no.length) return { status: "no", reasons: no };
  if (ask.length) return { status: "ask", reasons: ask };
  return { status: "fit", reasons: [] };
}
