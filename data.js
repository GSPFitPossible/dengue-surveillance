// ============================================================
//  data.js — Dengue Case Database (LocalStorage + seed data)
//  ต.หนองตาคง, อ.โป่งน้ำร้อน, จ.จันทบุรี
// ============================================================

// Base GPS center: Nong Ta Khong subdistrict area
const MAP_CENTER = [12.9580, 102.1910];

// Approximate GPS coordinates per village / location
// (Fine-tuned around Nong Ta Khong, Pong Nam Ron, Chanthaburi)
const VILLAGE_COORDS = {
  "1": [12.9620, 102.1870],
  "2": [12.9565, 102.1830],
  "3": [12.9610, 102.1950],
  "4": [12.9640, 102.2010],
  "5": [12.9490, 102.1880],
  "6": [12.9540, 102.1900],
  "7": [12.9500, 102.1940],
  "8": [12.9460, 102.1920],
  "9": [12.9580, 102.1960],
  "10": [12.9635, 102.1980],
  "11": [12.9650, 102.1850],
};

// Seed / initial case data
const SEED_CASES = [
  // ── xu69 ลำดับ 1-3 (ที่ไม่เคยเพิ่มไว้) ──
  {
    id: "case-xu1",
    name: "อ.ส.ท.พ.สุบิน เฉลิมเทวัญ",
    age: 25,
    village: "",
    type: "DF",
    onset: "2026-01-02",
    confirm: "2026-01-04",
    address: "กองร้อย คลองใหญ่",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "กองร้อยคลองโป่ง",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9580, lng: 102.1960,
    gpsEstimated: true,
    note: "xu69 ลำดับ 1 | อ.ส.ท.พ. ต.คลองใหญ่",
    status: "recovered"
  },
  {
    id: "case-xu2",
    name: "อ.ส.ท.พ.สุชาติ บ่าลาน",
    age: 26,
    village: "",
    type: "DF",
    onset: "2026-01-07",
    confirm: "2026-01-08",
    address: "กองร้อย คลองใหญ่",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "กองร้อยคลองโป่ง",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9580, lng: 102.1962,
    gpsEstimated: true,
    note: "xu69 ลำดับ 2 | อ.ส.ท.พ. ต.คลองใหญ่",
    status: "recovered"
  },
  {
    id: "case-xu3",
    name: "นายสมชาย ศรีรักษ์",
    age: 61,
    village: "5",
    type: "DF",
    onset: "2026-01-16",
    confirm: "2026-01-16",
    address: "25 มี.ค. ม.5 โป่งน้ำร้อน",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "ซอย 12 สิงหา",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9492, lng: 102.1880,
    gpsEstimated: true,
    note: "xu69 ลำดับ 3 | DX0 ม.5 โป่งน้ำร้อน",
    status: "recovered"
  },
  {
    id: "case-001",
    name: "นายอัมรินทร์ เอี่ยมพิทักษ์สกุล",
    age: 32,
    village: "6",
    type: "DF",
    onset: "2026-04-25",
    confirm: "2026-04-27",
    address: "บ้านเลขที่ 32 ม.6",
    hospital: "รพ.กรุงเทพ-จันทบุรี",
    school: "-",
    tel: "-",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9542, lng: 102.1905,
    note: "xu69 ลำดับ 4 | เคสแรกของปี 2569 ใน ต.หนองตาคง",
    status: "recovered"
  },
  {
    id: "case-002",
    name: "ด.ญ.ชิชญา ผ่านบุตร",
    age: null,
    village: "1",
    type: "DF",
    onset: "2026-04-29",
    confirm: "2026-04-30",
    address: "ม.1",
    hospital: "รพ.กรุงเทพ-จันทบุรี",
    school: "-",
    tel: "-",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9622, lng: 102.1868,
    note: "",
    status: "recovered"
  },
  {
    id: "case-003",
    name: "ด.ญ.ชนม์ณกานต์ การุณ",
    age: 4,
    village: "7",
    type: "DHF",
    onset: "2026-05-10",
    confirm: "2026-05-16",
    address: "100/4 ม.7 คลองตาซิ่ว",
    hospital: "Admit",
    school: "-",
    tel: "-",
    cluster: "คลองตาซิ่ว ม.7",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9502, lng: 102.1945,
    note: "ดัชนี DHF / Admit",
    status: "recovered"
  },
  {
    id: "case-004",
    name: "ด.ญ.วิภาดา เหลาซื่อ",
    age: 7,
    village: "7",
    type: "DF",
    onset: "2026-05-12",
    confirm: "2026-05-17",
    address: "บ้านสวน ม.7 คลองตาซิ่ว",
    hospital: "Admit",
    school: "-",
    tel: "-",
    cluster: "คลองตาซิ่ว ม.7",
    hrLink: "ชนม์ณกานต์ การุณ",
    wbc: null, plt: null, hct: null,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9505, lng: 102.1948,
    note: "บ้านห่างเคส 3 ในระยะ 50 เมตร",
    status: "recovered"
  },
  {
    id: "case-005",
    name: "นายเขต เพิน",
    age: 21,
    village: "7",
    type: "DF",
    onset: "2026-05-19",
    confirm: "2026-05-20",
    address: "บ้านสวน ม.7 คลองตาซิ่ว",
    hospital: "Admit",
    school: "-",
    tel: "-",
    cluster: "คลองตาซิ่ว ม.7",
    hrLink: "วิภาดา เหลาซื่อ",
    wbc: null, plt: null, hct: null,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9507, lng: 102.1950,
    note: "บ้านติดกันในระยะ 50 เมตรกับเคส 3, 4",
    status: "recovered"
  },
  {
    id: "case-006",
    name: "น.ส.เพชรสวรรค์ คำหนองยาง",
    age: 20,
    village: "6",
    type: "DF",
    onset: "2026-05-25",
    confirm: "2026-05-27",
    address: "95/1 ม.6 ซอยข้างอนามัย",
    hospital: "Admit",
    school: "กศน./สกร.",
    tel: "093-5984059",
    cluster: "ม.6",
    hrLink: "",
    wbc: 4150, plt: 187000, hct: 32.8,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9545, lng: 102.1908,
    note: "CI รัศมี 100 ม. = 0.5 (Day7), CI บ้าน = 0",
    ciHome: 0, ciRadius: 0.5,
    status: "recovered"
  },
  {
    id: "case-007",
    name: "ด.ช.เคน เพิน",
    age: 13,
    village: "7",
    type: "DF",
    onset: "2026-05-25",
    confirm: "2026-05-28",
    address: "บ้านสวน ม.7 คลองตาซิ่ว",
    hospital: "Admit",
    school: "รร.หนองตาคง ม.1/5",
    tel: "098-2355484",
    cluster: "คลองตาซิ่ว ม.7",
    hrLink: "เขต เพิน",
    wbc: 1920, plt: 141000, hct: 39.5,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9507, lng: 102.1952,
    note: "บ้านเดียวกับนายเขต เพิน, WBC ต่ำมาก",
    status: "active"
  },
  {
    id: "case-008",
    name: "ด.ช.ชนาธิป เนียมหอม",
    age: 10,
    village: "2",
    type: "R/O DF",
    onset: "2026-05-30",
    confirm: "2026-06-01",
    address: "17/3 ม.2",
    hospital: "Admit",
    school: "รร.บ้านคลองคต ป.5",
    tel: "-",
    cluster: "ม.2",
    hrLink: "",
    wbc: 2600, plt: 174000, hct: 35.2,
    ns1: "Neg", igm: "Neg", igg: "Neg",
    lat: 12.9568, lng: 102.1833,
    note: "TT=Pos, NS1=Neg, CI ที่บ้าน=0, CI รร.บ้านคลองคต=29.4 (สูงมาก!)",
    ciHome: 0, ciSchool: 29.4,
    status: "active"
  },
  {
    id: "case-009",
    name: "ด.ญ.พิชชานันท์ มาจุ่ม",
    age: 8,
    village: "2",
    type: "DF",
    onset: "2026-06-05",
    confirm: "2026-06-05",
    address: "26/6 ม.2 หมู่บ้านจางวาง (เลยร้านยายคำ 3 หลัง)",
    hospital: "Admit - มา รพ. 5 และ 6 มิ.ย. 69",
    school: "รร.บ้านจางวาง ป.3",
    tel: "092-3340731",
    cluster: "จางวาง ม.2",
    hrLink: "",
    wbc: 8450, plt: 414000, hct: 29.0,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9570, lng: 102.1838,
    note: "N 90.5 / L 5.7 / TT=Neg / NS1=Pos / IgM=Neg / IgG=Neg | บ้านอยู่ขวามือ บ้านชั้นเดียว ตรงข้ามอิฐแดง / สวนซอยเกษตรไทย เข้าไป 4 กม. เข้าซอยสะพานน้ำข้ามคลองสวนที่ 5 บ้านพี่กิ้ฟ",
    status: "active"
  },
  {
    id: "case-010",
    name: "น.ส.มนัสวี ทุมโพธิ์",
    age: 15,
    village: "2",
    type: "DF",
    onset: "2026-06-06",
    confirm: "2026-06-07",
    address: "17 ม.2 หมู่บ้านจางวาง (เลยร้านยายคำ 1 หลัง)",
    hospital: "มา รพ. 7 มิ.ย. 69 (DF ไม่ Admit)",
    school: "สกร. (ไม่ได้เดินทางไปเรียน)",
    tel: "063-4944973",
    cluster: "จางวาง ม.2",
    hrLink: "พิชชานันท์ มาจุ่ม",
    wbc: 4790, plt: 172000, hct: 33.3,
    ns1: "Pos", igm: "Neg", igg: "Neg",
    lat: 12.9572, lng: 102.1836,
    note: "N 70.6 / L 19.6 / TT=ไม่ได้ทำ / NS1=Pos / IgM=Neg / IgG=Neg | บ้านห่างจาก ด.ญ.พิชชานันท์ 1 หลัง (ประมาณ 10-15 เมตร)",
    status: "active"
  },

  // ── เคสใหม่จาก Excel (ลำดับ 22–33) เพิ่มเมื่อ ก.ค. 2569 ──
  {
    id: "case-011",
    name: "ด.ช.กรจักร์ ตันติเวชวุฒิ",
    age: 13,
    village: "2",
    type: "DF",
    onset: "2026-06-13",
    confirm: "2026-06-16",
    address: "103 ม.2 หนองตาคง",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "ม.1/4 หนองตาคง",
    tel: "",
    cluster: "จางวาง ม.2",
    hrLink: "มนัสวี ทุมโพธิ์",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9567, lng: 102.1832,
    gpsEstimated: false,
    note: "เคส 22 | ม.1/4 หนองตาคง",
    status: "recovered"
  },
  {
    id: "case-012",
    name: "นายสุวัฒน์ชัย จันเทศ",
    age: 28,
    village: "6",
    type: "DHF",
    onset: "2026-06-18",
    confirm: "2026-06-20",
    address: "36/2 ม.6 โป่งน้ำร้อน",
    hospital: "รพ.เมืองจันทบุรี (10664) Admit",
    school: "ฟาร์มรักหมูกะทะ",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9542, lng: 102.1902,
    gpsEstimated: true,
    note: "เคส 23 | DHF refer 10664",
    status: "recovered"
  },
  {
    id: "case-013",
    name: "นายสุรเดช เดชมนต์",
    age: 36,
    village: "7",
    type: "DF",
    onset: "2026-06-21",
    confirm: "2026-06-21",
    address: "23 ม.ค. ม.7 หนองตาคง",
    hospital: "รพ.สต.หนองตาคง (10838) Admit",
    school: "สวนทุเรียนอาชง",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9502, lng: 102.1942,
    gpsEstimated: true,
    note: "xu69 ลำดับ 15 | ม.7 หนองตาคง สวนทุเรียนอาชง",
    status: "recovered"
  },
  {
    id: "case-014",
    name: "นายณัฐปคัลภ์ โกฏิปภา",
    age: 22,
    village: "2",
    type: "DF",
    onset: "2026-07-09",
    confirm: "2026-07-09",
    address: "73 ม.2 หนองตาคง",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "เทศบาลตำบลเทพนิมิต",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9568, lng: 102.1836,
    gpsEstimated: true,
    note: "เคส 25",
    status: "active"
  },
  {
    id: "case-015",
    name: "น.ส.จิราภรณ์ จันทรส",
    age: 24,
    village: "2",
    type: "DF",
    onset: "2026-07-08",
    confirm: "2026-07-09",
    address: "33 ม.2 หนองตาคง",
    hospital: "รพ.เมืองจันทบุรี (10664) refer",
    school: "ร้านลุงดำการเกษตร",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9563, lng: 102.1829,
    gpsEstimated: true,
    note: "เคส 26 | DF refer",
    status: "active"
  },
  {
    id: "case-016",
    name: "น.ส.สุดารักษ์ วงค์เสาร์",
    age: 36,
    village: "5",
    type: "DF",
    onset: "2026-07-10",
    confirm: "2026-07-13",
    address: "18 ม.5 ทับไทร",
    hospital: "รพ.สต.หนองตาคง (10838) Admit",
    school: "ติดบ้านผู้ใหญ่",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9492, lng: 102.1883,
    gpsEstimated: true,
    note: "เคส 27 | ม.5 ทับไทร",
    status: "active"
  },
  {
    id: "case-017",
    name: "นายนันทพร มะกล่ำศรี",
    age: 33,
    village: "1",
    type: "DF",
    onset: "2026-07-10",
    confirm: "2026-07-13",
    address: "99/43 ม.1 หนองตาคง",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "CJ ปากทางคลองบอน",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9625, lng: 102.1875,
    gpsEstimated: true,
    note: "เคส 28",
    status: "active"
  },
  {
    id: "case-018",
    name: "นางบังอร เหลาผา",
    age: 56,
    village: "1",
    type: "DF",
    onset: "2026-07-12",
    confirm: "2026-07-16",
    address: "01 ม.ค. ม.1 หนองตาคง",
    hospital: "รพ.สต.หนองตาคง (10838) Admit",
    school: "ข้างโรงน้ำแข็ง",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9618, lng: 102.1872,
    gpsEstimated: true,
    note: "เคส 29",
    status: "active"
  },
  {
    id: "case-019",
    name: "นายสนธิ์ วงค์สุทธิ์",
    age: 61,
    village: "2",
    type: "DF",
    onset: "2026-07-11",
    confirm: "2026-07-16",
    address: "22 ก.พ. ม.2 ทับไทร",
    hospital: "รพ.เมืองจันทบุรี (10664) Admit",
    school: "ชาเทรียม",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9562, lng: 102.1828,
    gpsEstimated: true,
    note: "เคส 30 | ม.2 ทับไทร",
    status: "active"
  },
  {
    id: "case-020",
    name: "นางเล็ก บุญส่ง",
    age: 72,
    village: "8",
    type: "DF",
    onset: "2026-07-18",
    confirm: "2026-07-18",
    address: "84/24 ม.8 โป่งน้ำร้อน",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "ซอยศิริโชค",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9462, lng: 102.1922,
    gpsEstimated: true,
    note: "เคส 31 | ม.8 โป่งน้ำร้อน",
    status: "active"
  },
  {
    id: "case-021",
    name: "น.ส.กาญจนา สุดาเทพ",
    age: 35,
    village: "1",
    type: "DF",
    onset: "2026-07-17",
    confirm: "2026-07-20",
    address: "99/42 ม.1 หนองตาคง",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "HR นันทพร",
    tel: "",
    cluster: "",
    hrLink: "นันทพร มะกล่ำศรี",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9624, lng: 102.1874,
    gpsEstimated: true,
    note: "เคส 32 | สัมพันธ์กับนันทพร มะกล่ำศรี (HR)",
    status: "active"
  },
  {
    id: "case-022",
    name: "ด.ญ.ฐิติการณ์ จันคณา",
    age: 6,
    village: "5",
    type: "DF",
    onset: "2026-07-18",
    confirm: "2026-07-22",
    address: "123/7 ม.5 ทับไทร",
    hospital: "รพ.สต.หนองตาคง (10838)",
    school: "ป.1 บ้านดงจิก",
    tel: "",
    cluster: "",
    hrLink: "",
    wbc: null, plt: null, hct: null,
    ns1: "", igm: "", igg: "",
    lat: 12.9491, lng: 102.1881,
    gpsEstimated: true,
    note: "เคส 33 | ม.5 ทับไทร",
    status: "active"
  }
];

// CI data
const CI_DATA = [
  { location: "บ้านเพชรสวรรค์ (ม.6)", ciHome: 0, ciRadius: 0.5, date: "2/6/69", note: "Day 7" },
  { location: "รร.บ้านคลองคต (ม.2)", ciHome: 0, ciSchool: 29.4, date: "2/6/69", note: "เคสชนาธิป - สูงมาก!" },
  { location: "บ้านชนาธิป (ม.2)", ciHome: 0, ciRadius: null, date: "2/6/69", note: "หลังปรับมาตรการ" },
];

// Activity log
const ACTIVITIES = [
  {
    date: "7/6/69",
    text: "แจ้งเคสใหม่: น.ส.มนัสวี ทุมโพธิ์ ม.2 (DF) บ้านห่างจากพิชชานันท์ 1 หลัง — เข้าข่าย Cluster จางวาง"
  },
  {
    date: "6/6/69",
    text: "แจ้งเคสใหม่: ด.ญ.พิชชานันท์ มาจุ่ม ม.2 (DF Admit) เรียน รร.บ้านจางวาง ป.3"
  },
  {
    date: "2/6/69",
    text: "ลงพื้นที่ควบคุมโรคเคสชนาธิป — ขอบคุณนายกบุญเลี้ยง นนทรัตน์, เทศบาลตำบลหนองตาคง, สาธารณสุขอำเภอ, อสม.ม.7 และ อสม.ม.2"
  },
  {
    date: "2/6/69",
    text: "CI บ้านเพชรสวรรค์ Day7 = 0 (pass) | CI รัศมี 100 ม. = 0.5 | CI รร.บ้านคลองคต = 29.4 (อันตราย!)"
  },
  {
    date: "2/6/69",
    text: "พ่นยาควบคุมโรค ม.6 ในวันที่พบเคส — ดำเนินมาตรการ 3-3-1"
  },
  {
    date: "28/5/69",
    text: "แจ้งเคส ด.ช.เคน เพิน ม.7 (DF Admit) — WBC 1920, PLT 141000, NS1 Pos | บ้านเดียวกับนายเขต เพิน"
  },
  {
    date: "27/5/69",
    text: "แจ้งเคส น.ส.เพชรสวรรค์ คำหนองยาง ม.6 (DF) — เริ่มป่วย 25/5 บ้านซอยข้างอนามัย"
  },
];

// Cluster definitions
const CLUSTERS = [
  {
    name: "คลองตาซิ่ว ม.7",
    color: "#ff4d6d",
    cases: ["case-003","case-004","case-005","case-007"],
    description: "4 เคส บ้านใกล้กัน ระยะ 50 เมตร — เคส 3,4,5,7 วงเดียวกัน"
  },
  {
    name: "จางวาง ม.2",
    color: "#b5179e",
    cases: ["case-009","case-010"],
    description: "2 เคสใหม่ มิ.ย.69 บ้านห่างกัน 1 หลัง — ต้องเฝ้าระวัง รร.บ้านจางวาง"
  },
];

// Village summary (อัปเดตอัตโนมัติจาก SEED_CASES)
function computeVillageSummary() {
  const summary = {};
  SEED_CASES.forEach(c => {
    if (c.village) summary[c.village] = (summary[c.village] || 0) + 1;
  });
  return summary;
}
const VILLAGE_SUMMARY = computeVillageSummary();

// ====================================================
//  LocalStorage helpers
// ====================================================
// v4: รีเซ็ตเมื่อเพิ่มเคสจาก xu69 และลบข้อมูล Sheet1
const LS_KEY = "dengue_cases_2569_v4";

function loadCases() {
  try {
    const stored = localStorage.getItem(LS_KEY);
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  // Return seed data on first load
  saveCases(SEED_CASES);
  return SEED_CASES;
}

function saveCases(cases) {
  localStorage.setItem(LS_KEY, JSON.stringify(cases));
}

function getCaseById(id) {
  return loadCases().find(c => c.id === id);
}

function upsertCase(caseData) {
  let cases = loadCases();
  const idx = cases.findIndex(c => c.id === caseData.id);
  if (idx >= 0) {
    cases[idx] = caseData;
  } else {
    cases.push(caseData);
  }
  saveCases(cases);
}

function deleteCase(id) {
  let cases = loadCases().filter(c => c.id !== id);
  saveCases(cases);
}

function generateId() {
  return "case-" + Date.now().toString(36);
}
