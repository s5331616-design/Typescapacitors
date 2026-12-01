export type CapacitorSource = { label: string; url: string };

export type CapacitorSubtype = {
  id: string;
  name: string;
  english: string;
  summary: string;
  exampleMarking: string;
  exampleMeaning: string;
  use: string;
  consideration: string;
};

export type CapacitorKind = {
  id: string;
  name: string;
  english: string;
  short: string;
  className: string;
  color: string;
  background: string;
  polarized: boolean;
  description: string;
  workingPrinciple: string;
  modelNote: string;
  identify: string;
  exampleMarking: string;
  exampleMeaning: string;
  use: string;
  advantage: string;
  inspection: string;
  caution: string;
  sources: CapacitorSource[];
  subtypes?: CapacitorSubtype[];
};

export const capacitorKinds: CapacitorKind[] = [
  {
    id: "aluminum",
    name: "مكثف ألمنيوم إلكتروليتي",
    english: "Aluminum Electrolytic Capacitor",
    short: "سعة كبيرة لتنعيم التغذية",
    className: "مستقطب غالباً",
    color: "#D37339",
    background: "#F8EBDD",
    polarized: true,
    description: "يستخدم طبقة أكسيد الألومنيوم عازلاً، وتوجد منه عبوات أسطوانية شعاعية وعبوات سطحية. أشهر استعماله ترشيح التغذية وتخزين شحنة مؤقتاً.",
    workingPrinciple: "يعمل أكسيد الألومنيوم الرقيق على سطح الأنود عازلاً بين القطبين؛ تتجمع الشحنة على جانبيه، بينما يلامس الإلكتروليت الفاصل والقطب المقابل.",
    modelNote: "النموذج يوضح بنية ملفوفة شائعة، وليس مخطط تصنيع أو مقياساً لأبعاد الطبقات.",
    identify: "غالباً علبة أسطوانية معدنية أو غلاف أسود/فضي، وقد يكون سطحياً صغيراً. لا يكفي الشكل وحده؛ افحص كتابة السعة والجهد وعلامة القطبية على جسم القطعة.",
    exampleMarking: "100 µF · 25 V",
    exampleMeaning: "السعة 100 ميكروفاراد والجهد المقنن 25 فولت مستمر. قد تضاف درجة الحرارة أو سلسلة المصنع على الجسم.",
    use: "تنعيم خرج مزوّدات الطاقة وفك تموج التغذية أو تخزين الشحنة لفترات قصيرة، بحسب تصنيف التيار والحرارة.",
    advantage: "يوفر سعة كبيرة نسبةً إلى الحجم والتكلفة في تطبيقات التغذية الشائعة.",
    inspection: "قبل الاستبدال طابق القطبية والسعة والجهد المقنن، وتحقق من تصنيف التموج والحرارة وESR المطلوب للدائرة.",
    caution: "لا تعكس القطبية ولا تتجاوز الجهد المقنن. موضع شريط القطبية وعلامة السالب يختلفان بين العبوات؛ اتبع الرمز المطبوع وورقة بيانات رقم القطعة.",
    sources: [
      { label: "KEMET · ورقة بيانات", url: "https://content.kemet.com/datasheets/KEM_A4057_ESS.pdf" },
      { label: "Panasonic · ورقة بيانات", url: "https://industrial.panasonic.com/cdbs/www-data/pdf/RDE0000/ABA0000C1181.pdf" },
    ],
  },
  {
    id: "tantalum",
    name: "مكثف تانتالوم",
    english: "Tantalum Capacitor",
    short: "صغير الحجم وكثافة سعته عالية",
    className: "مستقطب",
    color: "#C34F4B",
    background: "#F8E9E5",
    polarized: true,
    description: "مكثف إلكتروليتي صلب قطبي، شائع في اللوحات المدمجة حيث تلزم سعة جيدة ضمن حزمة صغيرة. تختلف تفاصيل البناء والوسم حسب السلسلة.",
    workingPrinciple: "يكسو أكسيد التنتالوم Ta₂O₅ الأنود المسامي، فيفصل كهربائياً الأنود عن مادة الكاثود؛ وتزيد المسام مساحة السطح الفعالة لتخزين الشحنة.",
    modelNote: "النموذج يمثل بناء MnO₂ شائعاً؛ توجد سلاسل أخرى بكاثود بوليمري موصل وبنية مختلفة.",
    identify: "غالباً جسم مصبوب صغير مستطيل بترمينالين سطحيين وقد يكون أصفر أو بنياً أو أسود. لا يثبت الشكل وحده أنه تنتالوم؛ تحقّق من رقم الجزء وورقته.",
    exampleMarking: "106",
    exampleMeaning: "في ترميز السعة الثلاثي: 10 × 10⁶ pF = 10 µF. هذا الرمز لا يحدد الجهد أو القطبية وحده.",
    use: "فك الاقتران والترشيح في الأجهزة واللوحات الإلكترونية المدمجة.",
    advantage: "كثافة سعة جيدة في حجم صغير؛ وتختلف خصائص الفقد والثبات حسب تقنية القطعة.",
    inspection: "طابق السعة والجهد والقطبية ورقم السلسلة؛ لا تستبدله اعتماداً على السعة وحدها، وتحقق من ملاءمة تيار الاندفاع للدائرة.",
    caution: "الجهد العكسي أو تجاوز الجهد المقنن قد يتلفه وقد يسبب احتراقه. لا تفترض أن الشريط يحدد الطرف نفسه في جميع المكثفات؛ اتبع وسم القطعة وورقة بياناتها.",
    sources: [
      { label: "KEMET · ورقة بيانات", url: "https://content.kemet.com/datasheets/KEM_T2021_TSM.pdf" },
      { label: "Analog Devices · دليل فني", url: "https://www.analog.com/media/en/training-seminars/design-handbooks/Practical-Power-Solutions/Section4.pdf" },
    ],
  },
  {
    id: "ceramic",
    name: "مكثف سيراميك",
    english: "Ceramic Capacitor",
    short: "فئات عازل للثبات أو السعة العالية",
    className: "غير مستقطب عادةً",
    color: "#338273",
    background: "#E4F0EB",
    polarized: false,
    description: "مكثف يستخدم مادة خزفية عازلة بين أقطاب معدنية. في مكثفات MLCC متعددة الطبقات توجد فئات عوازل مختلفة؛ أشهرها C0G/NP0 للثبات والفقد المنخفض وX7R للحصول على سعة أكبر ضمن حجم صغير.",
    workingPrinciple: "تتبادل صفائح الأقطاب المعدنية داخل الشريحة، وتفصل بينها طبقات رقيقة من الخزف العازل. ينشأ المجال الكهربائي بين الصفائح وتتخزن الشحنة على مساحات الطبقات المتعددة.",
    modelNote: "النموذجان يوضحان بناء MLCC وفئتي العازل بصورة تعليمية؛ لا يحددان مواصفات قطعة بعينها. لا يمكن معرفة C0G أو X7R من الشكل الخارجي وحده.",
    identify: "غالباً شريحة صغيرة مستطيلة متعددة الطبقات بنهايتين معدنيتين، وتكون غير مستقطبة عادةً. تتشابه أشكال فئات العازل، وقد لا تحمل القطعة قيمة مطبوعة؛ افحص رقم الجزء أو مخطط اللوحة وورقة البيانات.",
    exampleMarking: "101 · 104",
    exampleMeaning: "في ترميز الثلاث خانات: 101 يساوي 100 pF، و104 يساوي 100 nF. هذه أمثلة لقيمة السعة وليست رموزاً لفئة العازل؛ لا تستنتج C0G أو X7R منها.",
    use: "يستخدم C0G/NP0 غالباً في دوائر التوقيت والرنين والمرشحات الدقيقة، بينما يستخدم X7R كثيراً لفك الاقتران والترشيح في خطوط التغذية والدوائر العامة.",
    advantage: "حجم صغير وبناء متعدد الطبقات؛ يتيح C0G ثباتاً وفقداً منخفضين، بينما يوفر X7R عادةً سعة أكبر في حجم مماثل.",
    inspection: "طابق فئة العازل والسعة والتفاوت والجهد والعبوة. مع X7R تحقق من تغير السعة مع الحرارة وانخفاضها تحت انحياز DC وفق منحنى ورقة البيانات.",
    caution: "لا تستبدل C0G بـ X7R أو العكس اعتماداً على تشابه الشكل أو السعة المكتوبة فقط. تحقّق من رقم القطعة وورقة البيانات والجهد المقنن؛ فمكثفات MLCC المعتادة غير مستقطبة.",
    sources: [
      { label: "TDK · مواصفة فنية", url: "https://product.tdk.com/system/files/dam/doc/product/capacitor/ceramic/mlcc/specification/mlccspec_highreliability_en.pdf" },
      { label: "Murata · خصائص الحرارة", url: "https://article.murata.com/en-global/article/temperature-characteristics-electrostatic-capacitance" },
      { label: "KEMET · مواصفة X7R", url: "https://content.kemet.com/datasheets/KEM_C1096_MIL-PRF-32535_X7R.pdf" },
      { label: "Murata · مقارنة العوازل", url: "https://www.murata.com/en-global/support/faqs/capacitor/ceramiccapacitor/char/0017" },
    ],
    subtypes: [
      {
        id: "c0g",
        name: "C0G / NP0 · فئة أولى",
        english: "Class 1 Ceramic Dielectric (C0G / NP0)",
        summary: "ثبات عالٍ للسعة مع تغير الحرارة وفقد منخفض؛ تُختار عندما تكون الدقة والاستقرار أهم من السعة الكبيرة.",
        exampleMarking: "101",
        exampleMeaning: "مثال لترميز السعة: 101 = 100 pF. هذا الرقم لا يثبت أن العازل C0G؛ تحقّق من رقم الجزء.",
        use: "دوائر التوقيت والرنين والمرشحات التي تستفيد من سعة مستقرة.",
        consideration: "عادةً أقل تأثراً بانحياز DC من فئات Class 2؛ افحص التفاوت والجهد في ورقة البيانات.",
      },
      {
        id: "x7r",
        name: "X7R · فئة ثانية",
        english: "Class 2 Ceramic Dielectric (X7R)",
        summary: "يوفر سعة أكبر ضمن حجم صغير. يحدد X7R تغيراً حرارياً ضمن ±15% من −55 إلى +125°C في شروط القياس المحددة.",
        exampleMarking: "104",
        exampleMeaning: "مثال لترميز السعة: 104 = 100 nF. الرمز يوضح قيمة السعة ولا يحدد نوع العازل وحده.",
        use: "فك الاقتران وترشيح خطوط التغذية والدوائر الإلكترونية العامة.",
        consideration: "قد تنخفض السعة الفعلية مع انحياز DC؛ راجع منحنى الجهد المستمر والحرارة في ورقة بيانات القطعة.",
      },
    ],
  },
  {
    id: "film",
    name: "مكثف فيلم بولي بروبيلين",
    english: "Polypropylene Film Capacitor",
    short: "خسائر منخفضة للإشارات والنبضات",
    className: "غير مستقطب عادةً",
    color: "#6877AF",
    background: "#EBEDF7",
    polarized: false,
    description: "يستخدم طبقة فيلم بولي بروبيلين عازلة، ويأتي كثيراً في غلاف صندوقي أو أسطواني. يعرف بخسائره العازلية المنخفضة وملاءمته لبعض تطبيقات التردد والنبضات.",
    workingPrinciple: "يفصل فيلم البولي بروبيلين العازل بين طبقتين موصلتين؛ تتجمع شحنات متعاكسة على وجهي الفيلم، وقد تُلف الطبقات معاً في البناء الشائع.",
    modelNote: "الرسم يوضح فاصل الفيلم والطبقتين الموصلتين؛ تختلف طريقة الترسيب واللف بين سلاسل المنتجات.",
    identify: "غالباً صندوق بلاستيكي مستطيل أو عبوة شعاعية، وتظهر عليها السعة والجهد ونوع الاستخدام. قد تتشابه أغلفة الأفلام؛ اقرأ الوسم ورقم السلسلة.",
    exampleMarking: "0.1 µF · 630 VDC",
    exampleMeaning: "مثال مواصفة مطبوعة: سعة 0.1 ميكروفاراد وجهد تشغيل مصنف 630 فولت مستمر. انتبه للتمييز بين VDC وتصنيف AC.",
    use: "دوائر النبضات والترددات، وبعض تطبيقات القدرة أو تحسين معامل القدرة وفق تصنيف القطعة.",
    advantage: "فقد عازلي منخفض وأداء جيد في تطبيقات التردد أو النبضات المناسبة.",
    inspection: "اقرأ قيمة جهد AC/DC وفئة الأمان على الجسم. مكثف فيلم عادي ليس بديلاً عن مكثف سلامة X1/X2 مصنف لتوصيل خط الكهرباء.",
    caution: "لا تستخدم R71 أو مكثف فيلم عام عبر خط الكهرباء لمجرد تشابه السعة؛ اختر فئة الأمان المعتمدة نفسها، وطابق تصنيف الجهد والنبضات.",
    sources: [
      { label: "KEMET · R71 Polypropylene", url: "https://content.kemet.com/datasheets/KEM_F3030_R71.pdf" },
      { label: "TDK · دليل مكثفات الفيلم", url: "https://www.tdk-electronics.tdk.com/download/530754/480aeb04c789e45ef5bb9681513474ba/pdf-generaltechnicalinformation.pdf" },
    ],
  },
  {
    id: "super",
    name: "مكثف فائق (سوبركاب)",
    english: "Supercapacitor (EDLC)",
    short: "طاقة احتياطية للحظات",
    className: "قطبي غالباً",
    color: "#32828A",
    background: "#E3F0F1",
    polarized: true,
    description: "مكثف طبقة كهربائية مزدوجة EDLC يخزن طاقة كبيرة بالنسبة إلى مكثف تقليدي. يستخدم غالباً للاحتفاظ بالطاقة في دوائر DC منخفضة الجهد، وليس بديلاً مباشراً عن البطارية في كل تطبيق.",
    workingPrinciple: "تتجمع الأيونات عند واجهتي الكربون المسامي والإلكتروليت، مكوّنة طبقتين كهربائيتين مزدوجتين؛ لا يعتمد EDLC على تفاعل بطارية تقليدي أو عازل صلب بين القطبين.",
    modelNote: "النموذج تصوري وغير مقيّس، ويعرض الكربون المسامي والفاصل والإلكتروليت وواجهات تخزين الشحنة.",
    identify: "قد يأتي كعلبة شعاعية أو خلية سطحية أكبر من المكثف التقليدي، وعليه قيمة بوحدة F وجهد أقصى ووسم قطبية. الأشكال تختلف حسب السلسلة.",
    exampleMarking: "FYD0H105ZF · 5.5 V · 1.0 F",
    exampleMeaning: "في سلسلة KEMET FY، الرمز 0H يدل على 5.5 VDC، والرمز 105 يدل على 1.0 F وفق ترميز السلسلة.",
    use: "احتياط طاقة قصير الأمد لذاكرة أو متحكم مدمج في خط DC منخفض الجهد.",
    advantage: "يمكنه تقديم تخزين طاقة كبير وشحن/تفريغ متكرر في تطبيقات الاحتياط المحددة.",
    inspection: "قارن الجهد الأقصى وقطبية الطرفين والسعة وESR. لا تستخدمه كمكثف تموج رئيسي إذا كان ESR للقطعة لا يناسب تيار الدائرة.",
    caution: "لا تتجاوز جهد التشغيل الأقصى ولا تعكس القطبية. تختلف خصائص ESR والجهد بين السلاسل؛ اتبع ورقة بيانات الطراز قبل الاستبدال أو التوصيل التسلسلي.",
    sources: [
      { label: "KEMET · FY EDLC", url: "https://content.kemet.com/datasheets/kem_s6015_fy.pdf" },
    ],
  },
];

export const UNIT_FACTORS: Record<string, number> = {
  pF: 1e-12,
  nF: 1e-9,
  "µF": 1e-6,
  mF: 1e-3,
  F: 1,
};

export type DecodeResult = {
  picoFarads: number;
  microFarads: number;
  tolerance: string | null;
};

const TOLERANCES: Record<string, string> = {
  F: "±1%",
  G: "±2%",
  J: "±5%",
  K: "±10%",
  M: "±20%",
};

export function decodeCapacitorMarking(input: string): DecodeResult | null {
  const normalized = input
    .trim()
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .toUpperCase();
  const match = normalized.match(/^(\d{3})([A-Z])?$/);
  if (!match) return null;
  const [significant, multiplier] = [Number(match[1].slice(0, 2)), Number(match[1][2])];
  const picoFarads = significant * 10 ** multiplier;
  if (!Number.isFinite(picoFarads) || picoFarads <= 0) return null;
  return {
    picoFarads,
    microFarads: picoFarads / 1_000_000,
    tolerance: match[2] ? TOLERANCES[match[2]] ?? null : null,
  };
}

export function convertCapacitance(value: number, from: string, to: string): number | null {
  const fromFactor = UNIT_FACTORS[from];
  const toFactor = UNIT_FACTORS[to];
  if (!Number.isFinite(value) || value < 0 || !fromFactor || !toFactor) return null;
  const result = (value * fromFactor) / toFactor;
  return Number.isFinite(result) ? Number(result.toPrecision(12)) : null;
}

export function formatNumber(value: number, maximumFractionDigits = 4): string {
  if (!Number.isFinite(value)) return "—";
  const significantDigits = Math.max(3, Math.min(10, maximumFractionDigits + 3));
  return new Intl.NumberFormat("en-US", {
    maximumSignificantDigits: significantDigits,
    useGrouping: true,
  }).format(value);
}
