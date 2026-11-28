export type Language = 'en' | 'ur';
export type CurrencyCode = 'PKR' | 'USD' | 'AED' | 'GBP';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromPkr: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  PKR: { code: 'PKR', symbol: '₨', rateFromPkr: 1, label: 'PKR ₨' },
  USD: { code: 'USD', symbol: '$', rateFromPkr: 1 / 278.5, label: 'USD $' },
  AED: { code: 'AED', symbol: 'د.إ', rateFromPkr: 1 / 75.8, label: 'AED د.إ' },
  GBP: { code: 'GBP', symbol: '£', rateFromPkr: 1 / 352.0, label: 'GBP £' },
};

export function formatCurrency(pkrAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = pkrAmount * cfg.rateFromPkr;
  if (currency === 'PKR') {
    return `${cfg.symbol} ${Math.round(converted).toLocaleString('en-PK')}`;
  }
  return `${cfg.symbol} ${converted.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export const BUSINESS_INFO = {
  name: 'Shaheen Enterprise (Pvt.) Ltd',
  shortName: 'Shaheen Enterprise',
  urduName: 'شاہین انٹرپرائز (پرائیویٹ) لمیٹڈ',
  tagline: 'A Pioneer Solar Company in Pakistan',
  established: '1998',
  category: 'Solar Energy Equipment Supplier & EPC Solutions',
  address: '1/6-E Block-6 P.E.C.H.S, Mohtarma Laeeq Begum Road, Main Shahra-e-Faisal, Block B, Karachi, 75350, Sindh, Pakistan',
  shortAddress: '1/6-E Block-6 P.E.C.H.S, Main Shahra-e-Faisal, Karachi',
  plusCode: 'V355+FR Block B, Sindhi Muslim CHS (SMCHS), Karachi',
  phoneDisplay: '+92 300 9271169',
  phoneHref: 'tel:+923009271169',
  whatsappNumber: '923009271169',
  googleMapsUrl: 'https://maps.app.goo.gl/W1AxqMF2ubunvLpR9',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Shaheen+Enterprise+(Pvt.)+Ltd+1%2F6-E+Block-6+PECHS+Karachi&t=&z=16&ie=UTF8&iwloc=&output=embed',
  coordinates: { lat: 24.858737, lng: 67.0595709 },
  rating: 4.3,
  reviewCount: 25,
  hours: [
    { day: 'Monday', time: '9:00 AM – 6:00 PM', open: true },
    { day: 'Tuesday', time: '9:00 AM – 6:00 PM', open: true },
    { day: 'Wednesday', time: '9:00 AM – 6:00 PM', open: true },
    { day: 'Thursday', time: '9:00 AM – 6:00 PM', open: true },
    { day: 'Friday', time: '9:00 AM – 6:00 PM', open: true },
    { day: 'Saturday', time: '9:00 AM – 6:00 PM', open: true },
    { day: 'Sunday', time: 'Closed', open: false },
  ],
  deliveryCities: [
    'Karachi',
    'Lahore',
    'Islamabad',
    'Rawalpindi',
    'Multan',
    'Faisalabad',
    'Burewala',
    'Vehari',
    'Sahiwal',
    'Hyderabad',
    'Sukkur',
    'Peshawar',
    'Quetta',
    'All Pakistan',
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface SolarProject {
  id: string;
  title: string;
  location: string;
  capacity: string;
  systemType: string;
  panelsInstalled: string;
  inverterUsed: string;
  batteryBackup: string;
  netMeteringStatus: string;
  monthlyOutput: string;
  monthlySavingsPkr: number;
  image: string;
  quoteSize: string;
  quoteType: string;
}

export const COMPLETED_PROJECTS: SolarProject[] = [
  {
    id: 'clifton-10kw',
    title: '10kW Hybrid Residential Solar System',
    location: 'Clifton Block 4, Karachi',
    capacity: '10 kW',
    systemType: 'Hybrid with Battery',
    panelsInstalled: '18× Longi Hi-MO 6 585W Bifacial Panels',
    inverterUsed: 'Inverex Nitrox 10kW Hybrid IP65',
    batteryBackup: '1× 5.12kWh 51.2V LiFePO4 Lithium Wall Battery',
    netMeteringStatus: 'K-Electric Green Meter Approved & Active',
    monthlyOutput: '1,350+ Units/Month · Zero Electricity Bill',
    monthlySavingsPkr: 82000,
    image: '/src/assets/images/project_clifton_10kw_hybrid_1795773672110.jpg',
    quoteSize: '10 kW',
    quoteType: 'Hybrid with Lithium/Tubular Battery',
  },
  {
    id: 'pechs-15kw',
    title: '15kW Commercial Office Rooftop Array',
    location: 'Block-6 P.E.C.H.S, Shahra-e-Faisal, Karachi',
    capacity: '15 kW',
    systemType: 'Three-Phase On-Grid',
    panelsInstalled: '26× Jinko Tiger Neo N-Type 585W Bifacial',
    inverterUsed: 'Solis 15kW Three-Phase On-Grid IP66',
    batteryBackup: 'Grid-Tied Daytime Commercial Load',
    netMeteringStatus: 'AEDB Certified Net Metering Active',
    monthlyOutput: '2,050+ Units/Month · 92% Daytime Offset',
    monthlySavingsPkr: 138000,
    image: '/src/assets/images/project_pechs_15kw_commercial_1795773673159.jpg',
    quoteSize: '15 kW',
    quoteType: 'On-Grid Net Metering',
  },
  {
    id: 'dha-20kw',
    title: '20kW Villa Solar Carport & Net-Metering',
    location: 'DHA Phase 6, Karachi',
    capacity: '20 kW',
    systemType: 'Hybrid Dual-Inverter',
    panelsInstalled: '34× Canadian Solar TOPBiHiKu6 590W N-Type',
    inverterUsed: '2× Inverex Nitrox 10kW Hybrid IP65 Parallel',
    batteryBackup: '10.24kWh Modular Lithium LiFePO4 Bank',
    netMeteringStatus: 'Green Meter Export Active (5-Year Record)',
    monthlyOutput: '2,700+ Units/Month · Export Credit Surplus',
    monthlySavingsPkr: 172000,
    image: '/src/assets/images/project_dha_20kw_netmeter_1795773672788.jpg',
    quoteSize: '20 kW+',
    quoteType: 'Hybrid with Lithium/Tubular Battery',
  },
  {
    id: 'gadap-25kw',
    title: '25kW Agricultural Solar Tube Well System',
    location: 'Gadap Town & Malir Agricultural Belt, Sindh',
    capacity: '25 kW',
    systemType: 'VFD Solar Pumping',
    panelsInstalled: '44× Longi Hi-MO 7 585W Bifacial Ground-Mount',
    inverterUsed: 'Heavy-Duty 25kW IP65 Solar Pump VFD Drive',
    batteryBackup: 'Direct DC-to-AC Pumping (Zero Diesel Cost)',
    netMeteringStatus: 'Off-Grid Agricultural Independence',
    monthlyOutput: '3,400+ Units Equivalent · Saves ₨ 210,000 Diesel/Mo',
    monthlySavingsPkr: 210000,
    image: '/src/assets/images/project_gadap_25kw_tubewell_1795773672995.jpg',
    quoteSize: '20 kW+',
    quoteType: 'Agricultural Tube Well',
  },
];

export type ProductCategory = 'all' | 'panels' | 'inverters' | 'batteries' | 'packages';

export interface SolarProduct {
  id: string;
  category: Exclude<ProductCategory, 'all' | 'packages'>;
  brand: string;
  name: string;
  specLine: string;
  warranty: string;
  pricePkr: number;
  unitLabel: string;
  rateNote: string;
  image: string;
}

export const SOLAR_PRODUCTS: SolarProduct[] = [
  {
    id: 'jinko-585',
    category: 'panels',
    brand: 'Jinko Solar',
    name: 'Jinko Tiger Neo N-Type 585W Bifacial',
    specLine: 'N-Type TOPCon · A-Grade with Document Verification · 22.65% Efficiency',
    warranty: '12-Yr Product · 25-Yr Linear Output Warranty',
    pricePkr: 19300,
    unitLabel: 'per panel',
    rateNote: '₨ 33 / Watt',
    image: '/src/assets/images/product_jinko_panel_1795773675535.jpg',
  },
  {
    id: 'longi-600',
    category: 'panels',
    brand: 'LONGi Solar',
    name: 'Longi Hi-MO 7 600W Bifacial Dual-Glass',
    specLine: 'HPDC Cell Technology · Anti-PID · High Heat Tolerance for Sindh/Punjab',
    warranty: '12-Yr Product · 25-Yr Linear Output Warranty',
    pricePkr: 20400,
    unitLabel: 'per panel',
    rateNote: '₨ 34 / Watt',
    image: '/src/assets/images/product_longi_panel_1795773674400.jpg',
  },
  {
    id: 'canadian-590',
    category: 'panels',
    brand: 'Canadian Solar',
    name: 'Canadian Solar TOPBiHiKu6 590W N-Type',
    specLine: 'Tier-1 Dual-Glass Bifacial · Low Temperature Coefficient (-0.29%/°C)',
    warranty: '12-Yr Material · 30-Yr Bifacial Power Warranty',
    pricePkr: 19470,
    unitLabel: 'per panel',
    rateNote: '₨ 33 / Watt',
    image: '/src/assets/images/product_canadian_panel_1795773675024.jpg',
  },
  {
    id: 'inverex-nitrox-10kw',
    category: 'inverters',
    brand: 'Inverex',
    name: 'Inverex Nitrox 10kW Hybrid IP65 Inverter',
    specLine: 'Three-Phase Dual MPPT · Smart Load Management · Wi-Fi Monitoring',
    warranty: '5-Year Official Pakistan Warranty',
    pricePkr: 385000,
    unitLabel: 'per unit',
    rateNote: 'IP65 Weatherproof',
    image: '/src/assets/images/product_hybrid_inverter_1795773675917.jpg',
  },
  {
    id: 'solis-15kw-ongrid',
    category: 'inverters',
    brand: 'Solis / Knox',
    name: 'Solis 15kW Three-Phase On-Grid Inverter',
    specLine: '98.7% Max Efficiency · Wide MPPT Range · AEDB Net-Metering Approved',
    warranty: '5-Year Official Warranty (Extendable to 10 Yrs)',
    pricePkr: 275000,
    unitLabel: 'per unit',
    rateNote: 'Net-Metering Ready',
    image: '/src/assets/images/product_ongrid_inverter_1795773676545.jpg',
  },
  {
    id: 'lithium-5kwh',
    category: 'batteries',
    brand: 'Inverex / Narada',
    name: '5.12kWh (51.2V 100Ah) Wall Lithium LiFePO4',
    specLine: '6,000+ Deep Cycles @ 80% DoD · Built-in Smart BMS · CAN/RS485 Sync',
    warranty: '5-Year Official Replacement Warranty',
    pricePkr: 285000,
    unitLabel: 'per unit',
    rateNote: 'LiFePO4 Grade-A',
    image: '/src/assets/images/product_lithium_wall_battery_1795773676043.jpg',
  },
  {
    id: 'lithium-10kwh',
    category: 'batteries',
    brand: 'Knox / Narada',
    name: '10.24kWh (51.2V 200Ah) Modular Lithium Bank',
    specLine: 'Heavy-Duty Rack Cabinet · Runs 2× 1.5-Ton Inverter ACs Overnight',
    warranty: '5-Year Official Warranty',
    pricePkr: 540000,
    unitLabel: 'per bank',
    rateNote: '10.24 kWh Storage',
    image: '/src/assets/images/product_lithium_rack_battery_1795773676097.jpg',
  },
  {
    id: 'tubular-tx2500',
    category: 'batteries',
    brand: 'Phoenix / Osaka',
    name: 'Tall Tubular Solar Battery 200Ah (TX-2500)',
    specLine: 'Deep-Cycle Gauntlet Plate · Built for Pakistani Load-Shedding Cycles',
    warranty: '18-Month Manufacturer Warranty',
    pricePkr: 68500,
    unitLabel: 'per battery',
    rateNote: 'Deep-Cycle Lead Acid',
    image: '/src/assets/images/product_tubular_battery_1795773808604.jpg',
  },
];

export interface TurnkeyPackage {
  id: string;
  title: string;
  capacity: string;
  systemType: string;
  pricePkr: number;
  panelsSpec: string;
  inverterSpec: string;
  batterySpec: string;
  mountingAndWiring: string;
  monthlyUnits: string;
  idealFor: string;
}

export const TURNKEY_PACKAGES: TurnkeyPackage[] = [
  {
    id: 'pkg-6kw-hybrid',
    title: '6kW Smart Home Hybrid Package',
    capacity: '6 kW',
    systemType: 'Hybrid + Backup',
    pricePkr: 945000,
    panelsSpec: '10× Jinko N-Type 585W Bifacial Panels',
    inverterSpec: 'Inverex Nitrox 6kW IP65 Hybrid Inverter',
    batterySpec: '1× 5.12kWh LiFePO4 Lithium Wall Battery',
    mountingAndWiring: 'Galvanized L2 Structure, DC/AC Breakers & Earthing',
    monthlyUnits: '720 – 820 Units / Month',
    idealFor: '2× 1.5-Ton Inverter ACs, Fridge, Lights & Fans',
  },
  {
    id: 'pkg-10kw-netmeter',
    title: '10kW Complete Net-Metered System',
    capacity: '10 kW',
    systemType: 'On-Grid Green Meter',
    pricePkr: 1080000,
    panelsSpec: '18× Longi Hi-MO 6/7 585W Bifacial Panels',
    inverterSpec: 'Solis / Knox 10kW Three-Phase On-Grid',
    batterySpec: 'Grid Export (Optional Lithium Add-On)',
    mountingAndWiring: 'Elevated GI Structure, SPD Protection & Green Meter Filing',
    monthlyUnits: '1,250 – 1,400 Units / Month',
    idealFor: '3–4 Inverter ACs · Cuts ₨ 75,000–85,000/mo Bills',
  },
  {
    id: 'pkg-15kw-hybrid-pro',
    title: '15kW Villa & Commercial Hybrid Pro',
    capacity: '15 kW',
    systemType: 'Hybrid + Net Metering',
    pricePkr: 1990000,
    panelsSpec: '26× Canadian Solar 590W Dual-Glass N-Type',
    inverterSpec: 'Inverex / Knox 15kW Three-Phase Hybrid IP65',
    batterySpec: '10.24kWh Modular Lithium Storage Bank',
    mountingAndWiring: 'Heavy Gauge 14G GI Frame, Dual Earthing & AEDB File',
    monthlyUnits: '1,950 – 2,150 Units / Month',
    idealFor: '5–6 ACs, Water Pumps & Full Outage Immunity',
  },
];

export interface GoogleReview {
  id: string;
  reviewer: string;
  rating: number;
  timeAgo: string;
  reviewCountLabel: string;
  text: string;
  avatar: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-aleena',
    reviewer: 'Aleena Kamran',
    rating: 5,
    timeAgo: '11 months ago',
    reviewCountLabel: 'Verified Google Review · 2 reviews',
    text: 'Excellent work, highly recommended.',
    avatar: '/src/assets/images/avatar_aleena_kamran_1795773676605.jpg',
  },
  {
    id: 'rev-ridae',
    reviewer: 'Ridae Zehra',
    rating: 5,
    timeAgo: '3 years ago',
    reviewCountLabel: 'Verified Google Review',
    text: 'Best professional work, solar service company in Pakistan is Shaheen Enterprise Pvt Ltd — a pioneer company.',
    avatar: '/src/assets/images/avatar_ridae_zehra_1795773808607.jpg',
  },
  {
    id: 'rev-wasiq',
    reviewer: 'Wasiq Rafiq',
    rating: 5,
    timeAgo: '3 years ago',
    reviewCountLabel: 'Verified Google Review',
    text: 'Shaheen Enterprise is a good company of solar — best rates and workmanship best.',
    avatar: '/src/assets/images/avatar_wasiq_rafiq_1795773677643.jpg',
  },
  {
    id: 'rev-maha',
    reviewer: 'Maha Ikram',
    rating: 5,
    timeAgo: '6 years ago',
    reviewCountLabel: 'Verified Google Review',
    text: 'One of the best solar companies which gives best services in all over Pakistan. Provide quality products and services within least time. Good going. Keep it up.',
    avatar: '/src/assets/images/avatar_maha_ikram_1795773787265.jpg',
  },
  {
    id: 'rev-durre',
    reviewer: 'Durre Rizvi',
    rating: 5,
    timeAgo: '6 years ago',
    reviewCountLabel: 'Verified Google Review',
    text: 'Best solar energy company in Karachi, Pakistan — the name of trust, Shaheen Enterprise.',
    avatar: '/src/assets/images/avatar_durre_rizvi_1795773809144.jpg',
  },
];

export const TRANSLATIONS = {
  en: {
    nav: {
      projects: 'Projects',
      catalog: 'Catalog',
      calculator: 'Calculator',
      reviews: 'Reviews',
      location: 'Location',
      cta: 'Get Free Quote',
    },
    hero: {
      kicker: 'PECHS Block-6, Shahra-e-Faisal, Karachi · 4.3★ (25 Google Reviews) · Since 1998',
      headline: 'Eliminate Heavy Electricity Bills Across Pakistan',
      subheadline:
        'Shaheen Enterprise (Pvt.) Ltd engineers Tier-1 residential hybrid, commercial on-grid, net-metered, and agricultural tube well solar systems—backed by nationwide equipment delivery.',
      primaryCta: 'Explore Completed Projects',
      secondaryCta: 'Check Panel & Battery Prices',
      callLabel: 'Call Office',
      whatsappLabel: 'WhatsApp Quote',
      deliveryNote: 'Nationwide Delivery All Over Pakistan',
    },
    sections: {
      projectsTitle: 'Completed Solar Installations & Projects',
      projectsSub:
        'Verified residential, commercial, and agricultural solar deployments across Karachi and Sindh engineered for zero-bill performance.',
      catalogTitle: 'Solar Panels, Inverters & Batteries Store',
      catalogSub:
        'Current Pakistani market rates in PKR with document-verified Tier-1 A-Grade panels and nationwide courier & cargo dispatch.',
      calculatorTitle: 'Solar System & Bill Savings Calculator',
      calculatorSub:
        'Calculate the exact kW capacity, panel count, and monthly savings tailored to your Pakistani household or commercial load.',
      reviewsTitle: 'Verified Google Maps Client Reviews',
      reviewsSub:
        '4.3 out of 5 stars across 25 verified reviews on Google Maps for Shaheen Enterprise (Pvt.) Ltd, Karachi.',
      quoteTitle: 'Request Free Site Survey & WhatsApp Quote',
      quoteSub:
        'Share your city, load requirements, or equipment needs. Our Karachi engineering desk responds directly on WhatsApp.',
      locationTitle: 'Visit Our Office & Warehouse',
      locationSub:
        'Located on Mohtarma Laeeq Begum Road, Block-6 P.E.C.H.S, Main Shahra-e-Faisal, Karachi.',
    },
  },
  ur: {
    nav: {
      projects: 'منصوبے',
      catalog: 'اسٹور',
      calculator: 'کیلکولیٹر',
      reviews: 'آراء',
      location: 'مقام',
      cta: 'مفت کوٹیشن',
    },
    hero: {
      kicker: 'پی ای سی ایچ ایس بلاک 6، شاہراہِ فیصل، کراچی · 4.3★ (25 گوگل ریویوز) · 1998 سے',
      headline: 'بھاری بجلی کے بلوں سے ہمیشہ کے لیے نجات حاصل کریں',
      subheadline:
        'شاہین انٹرپرائز (پرائیویٹ) لمیٹڈ پاکستان بھر میں رہائشی ہائبرڈ، کمرشل آن گرڈ، نیٹ میٹرنگ اور زرعی ٹیوب ویل سولر سسٹمز کی مکمل تنصیب اور تمام شہروں میں ڈیلیوری فراہم کرتا ہے۔',
      primaryCta: 'مکمل سولر منصوبے دیکھیں',
      secondaryCta: 'پینلز اور بیٹری کی قیمتیں',
      callLabel: 'دفتر کال کریں',
      whatsappLabel: 'واٹس ایپ کوٹیشن',
      deliveryNote: 'پاکستان بھر میں ڈیلیوری دستیاب ہے',
    },
    sections: {
      projectsTitle: 'مکمل شدہ سولر پراجیکٹس',
      projectsSub:
        'کراچی اور سندھ بھر میں نصب شدہ رہائشی، کمرشل اور زرعی سولر سسٹمز کی مکمل تفصیلات۔',
      catalogTitle: 'سولر پینلز، انورٹرز اور بیٹریاں اسٹور',
      catalogSub:
        'پاکستانی مارکیٹ کے مطابق تازہ ترین قیمتیں اور ملک بھر میں محفوظ ڈیلیوری۔',
      calculatorTitle: 'سولر سسٹم اور بچت کیلکولیٹر',
      calculatorSub:
        'اپنے ماہانہ بجلی کے بل یا گھریلو آلات کے مطابق درست سولر سسٹم کا اندازہ لگائیں۔',
      reviewsTitle: 'گوگل میپس پر صارفین کے تصدیق شدہ تبصرے',
      reviewsSub:
        'شاہین انٹرپرائز کراچی کے لیے گوگل میپس پر 25 صارفین کی جانب سے 4.3 اسٹار ریٹنگ۔',
      quoteTitle: 'مفت سائٹ سروے اور واٹس ایپ کوٹیشن حاصل کریں',
      quoteSub:
        'اپنا شہر اور سسٹم کی تفصیلات درج کریں، ہماری انجینئرنگ ٹیم فوراً واٹس ایپ پر رابطہ کرے گی۔',
      locationTitle: 'ہمارا دفتر اور ویئر ہاؤس وزٹ کریں',
      locationSub: '1/6-E بلاک 6 پی ای سی ایچ ایس، مین شاہراہِ فیصل، کراچی۔',
    },
  },
} as const;
