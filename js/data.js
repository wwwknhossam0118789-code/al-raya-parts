const RAYA_PRODUCTS = [
  {
    id: "K1006550C MAIN PUMP",
    name: "طلمبة هيدروليك  (Main Hydaulic Pump KAWASAKI)",
    category: "hydraulic",
    categoryAr: "قطع غيار الهيدروليك",
    brand: "KAWASAKI / VOLVO / DOOSAN ",
    altCodes: ["2401-9234", "K9001245"], 
    models: "DX 300",
    sku: "K5V140DTP / K1006550C MAIN PUMP",
    origin: "كوري",
    desc: "طلمبة هيدروليك رئيسية عالية الكفاءة للحفارات الكورية، مصممة لتحمل ضغوط العمل الشاقة في المحاجر ومواقع الحفر.",
    specs: ["ضغط تشغيل عالي", "مطابقة لمواصفات OEM", "متوفرة كاملة أو أجزاء داخلية"],
    image: "image/pump1.jpg",
    images: ["image/pump1.jpg", "image/pump2.jpg", "image/pump3.jpg"],

  },
  {
    id: "HYD-SEAL-220",
    name: "أطقم سيل وحشاوي بساتم (Piston Seal Kits)",
    category: "hydraulic",
    categoryAr: "قطع غيار الهيدروليك",
    brand: "VOLVO / DOOSAN",
    models: "EC210B / EC240 / DX225",
    sku: "SK-220-BOOM",
    origin: "كوري (NOK / Hallite)",
    desc: "أطقم سيل متكاملة لبساتم البوم والذراع والباكت مقاومة للحرارة العالية والضغط الهيدروليكي المستمر.",
    specs: ["خامات مقاومة للتآكل", "تشمل O-Rings و Wipers", "تغليف محكم برقم القطعة"]
  },
  {
    id: "HYD-BRG-MBS",
    name: "بلي طلمبات هيدروليك ياباني (Pump Bearings)",
    category: "hydraulic",
    categoryAr: "قطع غيار الهيدروليك",
    brand: "HYUNDAI / SAMSUNG",
    models: "R220LC / SE210",
    sku: "MBS-BRG-K3V",
    origin: "بلي ياباني MBS - تغليف كوري",
    desc: "رولمان بلي عالي الدقة لطلمبات الهيدروليك K3V و K5V لضمان نعومة الدوران وتقليل الاحتكاك الداخلي.",
    specs: ["تصنيع ياباني MBS", "تغليف كوري Monrol", "عمر تشغيلي طويل"]
  },
  {
    id: "UND-ROL-210",
    name: "رولر سفلي للجنزير (Track Bottom Roller)",
    category: "undercarriage",
    categoryAr: "العفشة والجنزير",
    brand: "HYUNDAI / VOLVO",
    models: "R210-7 / R220-9 / EC210",
    sku: "TR-81N6-11010",
    origin: "كوري / صيني درجة أولى",
    desc: "رولر جنزير سفلي مصنوع من الصلب المقسى مع جلب برونز وسيل مزدوج لمنع تسرب الزيوت ودخول الأتربة.",
    specs: ["صلب معالج حرارياً", "سيل مزدوج مانع للأتربة", "جاهز للتركيب المباشر"]
  },
  {
    id: "BUC-TTH-2713",
    name: "أسنان وجوانب كبشة (Bucket Teeth & Side Cutters)",
    category: "bucket",
    categoryAr: "أجزاء الكبشة",
    brand: "DOOSAN / DAEWOO",
    models: "DH220 / DX225 / S220",
    sku: "2713-1059L / 2713-1217",
    origin: "سباكة دقيقة مقاومة للنحر",
    desc: "أسنان كبشة صخرية وجوانب حماية (Side Cutters) مع البنوز والتيل، مخصصة لأعمال الحفر الصخري والتربة الصلبة.",
    specs: ["صلابة عالية ضد النحر", "تشمل البنز والقفل", "متوفرة مقاسات متعددة"]
  },
  {
    id: "BRK-PST-SOOSAN",
    name: "بستم وأطقم سيل شاكوش تكسير (Breaker Piston & Seals)",
    category: "breaker",
    categoryAr: "شواكيش التكسير",
    brand: "SOOSAN / FURUKAWA",
    models: "SB70 / SB81 / F22",
    sku: "SB81-PST-KIT",
    origin: "كوري",
    desc: "مكونات شواكيش التكسير الهيدروليكية تشمل البستم، الجلب، وأطقم السيل الكاملة لتحمل الصدمات المتكررة.",
    specs: ["دقة خراطة عالية", "سيل مقاوم للحرارة والضغط", "متوافق مع شواكيش سوزان وفوروكاوا"]
  },
  {
    id: "ENG-OVH-6BT",
    name: "طقم عمرة محرك كامل (Engine Overhaul Rebuild Kit)",
    category: "engine",
    categoryAr: "قطع غيار المحركات",
    brand: "HYUNDAI / DOOSAN",
    models: "Cummins 6BT / DB58",
    sku: "ENG-DB58-KIT",
    origin: "كوري / OEM",
    desc: "طقم عمرة متكامل يشمل البساتم، الشميزات، الشنابر، السبايك، وطقم الجوانات الكامل لمحركات الحفارات.",
    specs: ["مكونات متطابقة القياس", "جوان وش سلندر معزز", "متاح بالطلب السريع"]
  },
  {
    id: "HYD-JOY-PRC",
    name: "صوابع ملوينة هيدروليك (Hydraulic Joystick Pushers)",
    category: "hydraulic",
    categoryAr: "قطع غيار الهيدروليك",
    brand: "DOOSAN / VOLVO / HYUNDAI",
    models: "جميع موديلات الحفارات الكورية",
    sku: "JOY-PSH-04",
    origin: "صيني P.R.C (جودة عالية)",
    desc: "صوابع تحكم هيدروليكية (Joystick Pushers) دقيقة الاستجابة لضمان سلاسة حركة ذراع الحفار بدون تهريب.",
    specs: ["منشأ P.R.C معتمد", "استجابة تحكم فورية", "متوفرة بالقطعة أو الطقم"]
  }
];

const RAYA_BRANDS = [
  { name: "VOLVO", ar: "فولفو", focus: "حفارات ولوادر (EC210 / EC240 / EC290)" },
  { name: "DOOSAN", ar: "دوسان", focus: "حفارات سلسلة DH و DX" },
  { name: "HYUNDAI", ar: "هيونداي", focus: "حفارات سلسلة Robex R210 / R220" },
  { name: "SAMSUNG", ar: "سامسونج", focus: "حفارات سلسلة SE210 / SE240" },
  { name: "DAEWOO", ar: "دايو", focus: "حفارات Solar S220 / S250" },
  { name: "KOMATSU", ar: "كوماتسو", focus: "حفارات PC200 / PC300" },
  { name: "CATERPILLAR", ar: "كاتربيلر", focus: "معدات الحفر والتحميل 320 / 330" },
  { name: "HITACHI", ar: "هيتاشي", focus: "حفارات EX200 / ZX200" }
];
