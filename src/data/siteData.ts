export const BRAND = {
  name: 'Superman Solar System Green Energy',
  shortName: 'Superman Solar System',
  taglineBn: 'আপনার নির্ভরযোগ্য সৌর বিদ্যুৎ সমাধান',
  taglineEn: 'Your Trusted Partner for Reliable Solar Energy Solutions.',
  address: 'বিনোদপুর নিউ কলোনি, ৭৭০০ রাজবাড়ি, বাংলাদেশ',
  phoneDisplay: '01911-210474',
  phoneHref: 'tel:+8801911210474',
  whatsappNumber: '8801911210474',
  whatsappDisplay: '01911-210474',
  facebookUrl: 'https://www.facebook.com/search/top?q=Superman%20Solar%20System%20Green%20Energy',
  facebookLabel: 'Superman Solar System Green Energy',
  email: 'supermansolar75614@gmail.com',
  hours: 'শনিবার – বৃহস্পতিবার, সকাল ৯:০০ – রাত ৮:০০',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Binodpur+New+Colony,+Rajbari+7700,+Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Binodpur+New+Colony+Rajbari+7700+Bangladesh',
  logoBanner: '/assets/brand/superman_solar_banner.png',
  logoRound: '/assets/brand/superman_solar_logo.png',
  heroVideo: '/assets/hero_solar_showcase.mp4',
} as const;

export const ASSETS = {
  heroRooftop: '/src/assets/images/hero_solar_installation_1798534382965.jpg',
  solarPanels: '/src/assets/images/product_solar_panels_1798534384084.jpg',
  solarBattery: '/src/assets/images/product_solar_battery_1798534382624.jpg',
  hybridInverter: '/src/assets/images/product_hybrid_inverter_1798534384263.jpg',
  commercialRooftop: '/src/assets/images/project_commercial_rooftop_1798534383367.jpg',
  technicianInstall: '/src/assets/images/service_technician_install_1798534384035.jpg',
  // Uploaded authentic product photos
  hamkoPowerHouse: '/assets/products/hamko_powerhouse.jpg',
  rahimafroozBattery: '/assets/products/rahimafrooz_battery.jpg',
  mpptControllerReal: '/assets/products/mppt_controller_real.jpg',
  lifepo4Cell: '/assets/products/lifepo4_32700_cell.jpg',
  lifepo4BulkPack: '/assets/products/lifepo4_bulk_pack.jpg',
  solarPanelReal: '/assets/products/solar_panel_real.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
  image: string;
  iconName: 'sun' | 'battery' | 'home' | 'building' | 'zap' | 'wrench';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'panel-install',
    number: '০১',
    title: 'সোলার প্যানেল ইনস্টলেশন',
    description:
      'ছাদের অবস্থান ও সূর্যের কোণ বিশ্লেষণ করে মজবুত অ্যালুমিনিয়াম স্ট্রাকচারে নিরাপদ ও দীর্ঘস্থায়ী প্যানেল স্থাপন।',
    highlight: 'মজবুত মাউন্টিং ও নিখুঁত ওয়্যারিং',
    image: ASSETS.technicianInstall,
    iconName: 'sun',
  },
  {
    id: 'battery-solution',
    number: '০২',
    title: 'সোলার ব্যাটারি ও LiFePO4 সলিউশন',
    description:
      'দীর্ঘ সময় ব্যাকআপ ও নিরাপদ চার্জিংয়ের জন্য HAMKO/টিউবুলার ব্যাটারি এবং আধুনিক ৩.২V ৩২৭০০ LiFePO4 লিথিয়াম প্যাক সেটআপ।',
    highlight: 'দীর্ঘ ব্যাকআপ ও সুরক্ষা সার্কিট',
    image: ASSETS.solarBattery,
    iconName: 'battery',
  },
  {
    id: 'home-solar',
    number: '০৩',
    title: 'হোম সোলার সিস্টেম',
    description:
      'ফ্যান, লাইট, টিভি, ওয়াইফাই রাউটার ও ফ্রিজ চালানোর জন্য বাসা-বাড়ির উপযোগী সম্পূর্ণ সোলার প্যাকেজ।',
    highlight: 'নিরবচ্ছিন্ন ঘরোয়া বিদ্যুৎ',
    image: ASSETS.heroRooftop,
    iconName: 'home',
  },
  {
    id: 'commercial-solar',
    number: '০৪',
    title: 'কমার্শিয়াল সোলার সিস্টেম',
    description:
      'দোকান, অফিস, স্কুল, ক্লিনিক ও ব্যবসা প্রতিষ্ঠানের বিদ্যুৎ বিল কমাতে বড় ক্ষমতার অন-গ্রিড ও হাইব্রিড সিস্টেম।',
    highlight: 'মাসিক বিদ্যুৎ বিল সাশ্রয়',
    image: ASSETS.commercialRooftop,
    iconName: 'building',
  },
  {
    id: 'ips-inverter',
    number: '০৫',
    title: 'IPS ও ইনভার্টার সলিউশন',
    description:
      'সোলার হাইব্রিড ইনভার্টার, পিওর সাইন ওয়েভ IPS এবং ডিজিটাল LCD MPPT চার্জ কন্ট্রোলার সেটআপ ও কনফিগারেশন।',
    highlight: 'বিদ্যুৎ সরঞ্জামের নিরাপদ সুরক্ষা',
    image: ASSETS.hybridInverter,
    iconName: 'zap',
  },
  {
    id: 'maintenance',
    number: '০৬',
    title: 'সোলার সিস্টেম মেইনটেন্যান্স',
    description:
      'প্যানেল পরিষ্কারকরণ, ব্যাটারি হেলথ চেক, সংযোগ পরীক্ষা এবং পুরনো সোলার সিস্টেমের দ্রুত সার্ভিসিং।',
    highlight: 'অভিজ্ঞ টেকনিক্যাল সাপোর্ট',
    image: ASSETS.solarPanels,
    iconName: 'wrench',
  },
];

export type ProductCategory = 'all' | 'battery' | 'lithium' | 'panel' | 'inverter';

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  nameBn: string;
  nameEn: string;
  shortDesc: string;
  samplePrice: string;
  unitNote: string;
  image: string;
  specs: { label: string; value: string }[];
  suitableFor: string;
  warranty: string;
}

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'সব পণ্য' },
  { id: 'battery', label: 'সোলার ব্যাটারি' },
  { id: 'lithium', label: 'লিথিয়াম ও ৩২৭০০ সেল' },
  { id: 'panel', label: 'সোলার প্যানেল' },
  { id: 'inverter', label: 'ইনভার্টার ও কন্ট্রোলার' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'hamko-powerhouse',
    category: 'battery',
    nameBn: 'HAMKO পাওয়ার হাউজ সোলার ব্যাটারি',
    nameEn: 'HAMKO Power House (12V Deep-Cycle)',
    shortDesc: 'লো-মেইনটেন্যান্স হেভি-ডিউটি টিউবুলার ব্যাটারি, যা দীর্ঘ লোডশেডিংয়ে নির্ভরযোগ্য IPS ও সোলার ব্যাকআপ দেয়।',
    samplePrice: '৳ ২৬,৫০০',
    unitNote: 'নমুনা মূল্য (২০০Ah ভিত্তিক)',
    image: ASSETS.hamkoPowerHouse,
    specs: [
      { label: 'ভোল্টেজ', value: '১২ ভোল্ট' },
      { label: 'ক্যাপাসিটি অপশন', value: '১০০Ah / ১৫০Ah / ২০০Ah' },
      { label: 'ধরন', value: 'লো-মেইনটেন্যান্স সোলার/IPS' },
      { label: 'হ্যান্ডেল ও বডি', value: 'মজবুত গ্রিন-টপ ক্যাসিং' },
    ],
    suitableFor: 'বাসা-বাড়ি, দোকান, অফিস IPS এবং হোম সোলার ব্যাকআপ সিস্টেম।',
    warranty: '২৪–৩০ মাস ওয়ারেন্টি (নমুনা তথ্য)',
  },
  {
    id: 'rahimafrooz-solar-battery',
    category: 'battery',
    nameBn: 'লাল-টপ টিউবুলার সোলার ব্যাটারি',
    nameEn: 'Solar Tubular Battery (Red-Top 12V)',
    shortDesc: 'সোলার চার্জিংয়ের জন্য বিশেষভাবে তৈরি দীর্ঘস্থায়ী টিউবুলার প্লেট ব্যাটারি, দ্রুত চার্জ ও কম পানি খরচ।',
    samplePrice: '৳ ২২,৫০০',
    unitNote: 'নমুনা মূল্য (১৩০Ah–১৫০Ah)',
    image: ASSETS.rahimafroozBattery,
    specs: [
      { label: 'সিস্টেম ভোল্টেজ', value: '১২ ভোল্ট' },
      { label: 'ক্যাপাসিটি রেঞ্জ', value: '১০০Ah / ১৩০Ah / ১৫০Ah' },
      { label: 'প্রযুক্তি', value: 'সোলার ডিপ-সাইকেল' },
      { label: 'আবেদন', value: 'সোলার + গ্রিড হাইব্রিড' },
    ],
    suitableFor: 'নিয়মিত ফ্যান, লাইট, টিভি ও ওয়াইফাই রাউটার ব্যাকআপ।',
    warranty: '২৪–৩৬ মাস ওয়ারেন্টি (নমুনা তথ্য)',
  },
  {
    id: 'lifepo4-32700-single',
    category: 'lithium',
    nameBn: '৩.২V ৩২৭০০ LiFePO4 লিথিয়াম সেল',
    nameEn: '3.2V 32700 LiFePO4 Battery Cell (6Ah)',
    shortDesc: 'উচ্চ মানের নীল সিলিন্ড্রিক্যাল LiFePO4 সেল — হালকা ওজন, নিরাপদ কেমিস্ট্রি ও দীর্ঘ চার্জ সাইকেল লাইফ।',
    samplePrice: '৳ ৩৮০',
    unitNote: 'নমুনা মূল্য (প্রতি পিস)',
    image: ASSETS.lifepo4Cell,
    specs: [
      { label: 'নমিনাল ভোল্টেজ', value: '৩.২ ভোল্ট' },
      { label: 'ক্যাপাসিটি', value: '৬.০Ah (৬০০০mAh)' },
      { label: 'ফরম্যাট', value: '৩২৭০০ (QR ভেরিফায়েড ব্যাচ)' },
      { label: 'সাইকেল লাইফ', value: '২০০০+ চার্জ সাইকেল' },
    ],
    suitableFor: 'কাস্টম ১২V / ২৪V / ৪৮V সোলার লিথিয়াম ব্যাটারি প্যাক, DC ফ্যান ও মিনি IPS।',
    warranty: 'সেল টেস্টিং গ্যারান্টি (নমুনা তথ্য)',
  },
  {
    id: 'lifepo4-32700-bulk',
    category: 'lithium',
    nameBn: 'LiFePO4 ৩২৭০০ বাল্ক সেল প্যাক (DIY ব্যাংক)',
    nameEn: 'LiFePO4 32700 Bulk Box Pack',
    shortDesc: 'বড় লিথিয়াম ব্যাটারি ব্যাংক, সোলার স্ট্রিট লাইট বা ই-বাইক/ইনভার্টার প্রজেক্টের জন্য পাইকারি ও কার্টন প্যাক।',
    samplePrice: '৳ ১৪,৫০০',
    unitNote: 'নমুনা মূল্য (৪০ পিস প্যাক)',
    image: ASSETS.lifepo4BulkPack,
    specs: [
      { label: 'প্যাকেজ পরিমাণ', value: '২০ / ৪০ / ৮০ পিস অপশন' },
      { label: 'ভোল্টেজ ম্যাচিং', value: 'IR ও ভোল্টেজ ব্যালেন্সড' },
      { label: 'ব্যবহার', value: '১২V–৪৮V BMS প্যাক তৈরিতে' },
      { label: 'ওজন সুবিধা', value: 'লিড-অ্যাসিডের তুলনায় অনেক হালকা' },
    ],
    suitableFor: 'দীর্ঘস্থায়ী ১২V ১০০Ah লিথিয়াম প্যাক, সোলার হোম স্টোরেজ ও টেকনিশিয়ান প্রজেক্ট।',
    warranty: 'ব্যাচ কোয়ালিটি চেক (নমুনা তথ্য)',
  },
  {
    id: 'lifepo4-12v-pack',
    category: 'lithium',
    nameBn: '১২V ১০০Ah লিথিয়াম সোলার ব্যাটারি প্যাক',
    nameEn: '12V 100Ah LiFePO4 Solar Pack (BMS)',
    shortDesc: 'বিল্ট-ইন স্মার্ট BMS সুরক্ষাসহ রেডি-টু-ইউজ লিথিয়াম প্যাক — দ্রুত চার্জিং ও দীর্ঘ ৮–১০ বছরের আয়ুষ্কাল।',
    samplePrice: '৳ ৩২,০০০',
    unitNote: 'নমুনা মূল্য',
    image: ASSETS.solarBattery,
    specs: [
      { label: 'ভোল্টেজ / ক্যাপাসিটি', value: '১২.৮V · ১০০Ah' },
      { label: 'সুরক্ষা', value: 'বিল্ট-ইন ওভারচার্জ BMS' },
      { label: 'চার্জিং গতি', value: 'দ্রুত সোলার চার্জিং সাপোর্ট' },
      { label: 'মেইনটেন্যান্স', value: 'সম্পূর্ণ পানি-মুক্ত (শূন্য রক্ষণাবেক্ষণ)' },
    ],
    suitableFor: 'আধুনিক ফ্ল্যাট বাসা, কম্পিউটার সেটআপ ও দীর্ঘমেয়াদি সোলার সিস্টেম।',
    warranty: '৩–৫ বছর রিপ্লেসমেন্ট/সার্ভিস (নমুনা তথ্য)',
  },
  {
    id: 'battery-12v-deep',
    category: 'battery',
    nameBn: '১২ ভোল্ট সোলার ডিপ-সাইকেল ব্যাটারি',
    nameEn: '12V Deep-Cycle Solar Battery',
    shortDesc: 'প্রতিদিনের সোলার চার্জ-ডিসচার্জ চক্রের জন্য তৈরি মজবুত কপার-টার্মিনাল ডিপ-সাইকেল ব্যাটারি।',
    samplePrice: '৳ ১৯,৫০০',
    unitNote: 'নমুনা মূল্য (১০০Ah ভিত্তিক)',
    image: ASSETS.solarBattery,
    specs: [
      { label: 'ভোল্টেজ', value: '১২ ভোল্ট' },
      { label: 'ক্যাপাসিটি অপশন', value: '১০০Ah / ১৫০Ah / ২০০Ah' },
      { label: 'প্রযুক্তি', value: 'ডিপ-সাইকেল টিউবুলার' },
      { label: 'টার্মিনাল', value: 'হেভি-ডিউটি ব্রাস/কপার' },
    ],
    suitableFor: 'ছোট ও মাঝারি হোম সোলার সিস্টেম এবং ১২V সিঙ্গেল ব্যাটারি IPS।',
    warranty: '২৪–৩৬ মাস ওয়ারেন্টি (নমুনা তথ্য)',
  },
  {
    id: 'battery-24v-bank',
    category: 'battery',
    nameBn: '২৪ ভোল্ট সোলার ব্যাটারি ব্যাংক',
    nameEn: '24V Solar Battery Bank (2×12V)',
    shortDesc: 'বেশি লোড ও সারারাত ব্যাকআপের জন্য ২৪V সিরিজ-কানেক্টেড ডুয়াল ব্যাটারি ব্যাংক সমাধান।',
    samplePrice: '৳ ৪২,০০০',
    unitNote: 'নমুনা মূল্য (২টি ব্যাটারি সেট)',
    image: ASSETS.solarBattery,
    specs: [
      { label: 'সিস্টেম ভোল্টেজ', value: '২৪ ভোল্ট' },
      { label: 'কনফিগারেশন', value: '২ × ১২V ডিপ-সাইকেল' },
      { label: 'চার্জিং সাপোর্ট', value: 'MPPT / হাইব্রিড ইনভার্টার' },
      { label: 'রক্ষণাবেক্ষণ', value: 'সহজ ওয়াটার লেভেল মনিটরিং' },
    ],
    suitableFor: '৩-৪ বেডরুমের বাসা, দোকান, ক্লিনিক ও দীর্ঘ ব্যাকআপ অফিস।',
    warranty: '২৪–৩৬ মাস ওয়ারেন্টি (নমুনা তথ্য)',
  },
  {
    id: 'mppt-lcd-real',
    category: 'inverter',
    nameBn: 'MPPT ডিজিটাল সোলার চার্জ কন্ট্রোলার',
    nameEn: 'MPPT LCD Charge Controller (12V/24V)',
    shortDesc: 'বড় LCD ডিসপ্লে (১২.৬V রিয়েল-টাইম ভোল্টেজ রিডিং), ৩-বাটন সেটিংস ও নিরাপদ লোড আউটপুট নিয়ন্ত্রণ।',
    samplePrice: '৳ ২,৯৫০',
    unitNote: 'নমুনা মূল্য (৩০A রেফারেন্স)',
    image: ASSETS.mpptControllerReal,
    specs: [
      { label: 'ডিসপ্লে', value: 'রিয়েল-টাইম ভোল্টেজ ও লোড LCD' },
      { label: 'ভোল্টেজ সাপোর্ট', value: '১২V / ২৪V অটো-ডিটেক্ট' },
      { label: 'সুরক্ষা', value: 'ওভারচার্জ ও রিভার্স পোলারিটি' },
      { label: 'নিয়ন্ত্রণ', value: '৩-বাটন সহজ কনফিগারেশন' },
    ],
    suitableFor: 'হোম সোলার প্যানেল থেকে ১২V/২৪V ব্যাটারি নিরাপদ চার্জিং।',
    warranty: '১২ মাস সার্ভিস ওয়ারেন্টি (নমুনা তথ্য)',
  },
  {
    id: 'panel-real-poly-mono',
    category: 'panel',
    nameBn: '১৫০W / ২০০W সোলার প্যানেল',
    nameEn: '150W–200W Rooftop Solar Panel',
    shortDesc: 'উচ্চ কারেন্ট উৎপাদনশীল গ্রিড সেল প্যানেল — বাংলাদেশের রোদ ও আবহাওয়ায় দীর্ঘদিন নির্ভরযোগ্য সার্ভিস।',
    samplePrice: '৳ ১১,৮০০',
    unitNote: 'নমুনা মূল্য (২০০W ভিত্তিক)',
    image: ASSETS.solarPanelReal,
    specs: [
      { label: 'ক্ষমতা অপশন', value: '১০০W / ১৫০W / ২০০W' },
      { label: 'ভোল্টেজ সিস্টেম', value: '১২V / ২৪V উপযোগী' },
      { label: 'গ্লাস', value: 'লো-আয়রন টেম্পার্ড গ্লাস' },
      { label: 'আবহাওয়া সুরক্ষা', value: 'IP65 ওয়াটারপ্রুফ জাংশন' },
    ],
    suitableFor: 'বাসা-বাড়ি, দোকান ও নিয়মিত ব্যাটারি চার্জিং সেটআপ।',
    warranty: '২০+ বছর পারফরম্যান্স (নমুনা তথ্য)',
  },
  {
    id: 'panel-100w',
    category: 'panel',
    nameBn: '১০০ ওয়াট সোলার প্যানেল',
    nameEn: '100W Compact Solar Panel',
    shortDesc: 'ছোট বাসা, দোকান বা গ্রামীণ হোম সোলার সেটআপের জন্য টেকসই ও কমপ্যাক্ট প্যানেল।',
    samplePrice: '৳ ৬,৫০০',
    unitNote: 'নমুনা মূল্য',
    image: ASSETS.solarPanels,
    specs: [
      { label: 'সর্বোচ্চ ক্ষমতা', value: '১০০ ওয়াট' },
      { label: 'ভোল্টেজ সিস্টেম', value: '১২ ভোল্ট' },
      { label: 'প্যানেলের ধরন', value: 'হাই-এফিশিয়েন্সি সিলিকন' },
      { label: 'ফ্রেম', value: 'অ্যানোডাইজড অ্যালুমিনিয়াম' },
    ],
    suitableFor: '২টি LED লাইট, ১টি DC ফ্যান, মোবাইল চার্জিং ও ওয়াইফাই রাউটার।',
    warranty: '২০+ বছর পারফরম্যান্স (নমুনা তথ্য)',
  },
  {
    id: 'panel-550w-mono',
    category: 'panel',
    nameBn: '৫৫০ ওয়াট মনো PERC সোলার প্যানেল',
    nameEn: '550W Mono PERC Half-Cut Panel',
    shortDesc: 'বড় বাসা ও কমার্শিয়াল ছাদের জন্য সর্বোচ্চ কার্যক্ষম মনোক্রিস্টালাইন হাফ-কাট প্যানেল।',
    samplePrice: '৳ ২১,৫০০',
    unitNote: 'নমুনা মূল্য',
    image: ASSETS.commercialRooftop,
    specs: [
      { label: 'সর্বোচ্চ ক্ষমতা', value: '৫৫০ ওয়াট' },
      { label: 'সেল প্রযুক্তি', value: 'Mono PERC হাফ-কাট' },
      { label: 'দক্ষতা', value: 'প্রায় ২১.২%' },
      { label: 'ব্যবহার', value: 'হাইব্রিড ও অন-গ্রিড সিস্টেম' },
    ],
    suitableFor: 'একাধিক ফ্যান, ফ্রিজ, পাম্প, অফিস কম্পিউটার ও কমার্শিয়াল সেটআপ।',
    warranty: '২৫ বছর পারফরম্যান্স (নমুনা তথ্য)',
  },
  {
    id: 'hybrid-inverter',
    category: 'inverter',
    nameBn: 'সোলার হাইব্রিড ইনভার্টার (৩kW / ৫kW)',
    nameEn: 'Pure Sine Wave Hybrid Inverter',
    shortDesc: 'সোলার, ব্যাটারি ও গ্রিড বিদ্যুৎ স্বয়ংক্রিয়ভাবে পরিচালনা করে স্থিতিশীল AC আউটপুট প্রদান করে।',
    samplePrice: '৳ ৩৬,০০০',
    unitNote: 'নমুনা মূল্য (৩kW রেফারেন্স)',
    image: ASSETS.hybridInverter,
    specs: [
      { label: 'আউটপুট ওয়েভ', value: 'পিওর সাইন ওয়েভ (Pure Sine)' },
      { label: 'ডিসপ্লে', value: 'স্মার্ট ডিজিটাল LCD' },
      { label: 'সুরক্ষা', value: 'ওভারলোড ও শর্ট-সার্কিট প্রটেকশন' },
      { label: 'ক্ষমতা রেঞ্জ', value: '১kW – ৫kW+ অপশন' },
    ],
    suitableFor: 'কম্পিউটার, টিভি, ফ্রিজ ও আধুনিক ঘরোয়া/অফিস ইলেকট্রনিক্স।',
    warranty: '১২–২৪ মাস সার্ভিস ওয়ারেন্টি (নমুনা তথ্য)',
  },
];

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  topic: string;
  source: string;
  duration: string;
  description: string;
}

export const VIDEOS: VideoItem[] = [
  {
    id: 'v-panel-work',
    youtubeId: 'xKxrkht7CpY',
    title: 'সোলার প্যানেল কীভাবে বিদ্যুৎ তৈরি করে',
    topic: 'সোলার কার্যপ্রণালী',
    source: 'TED-Ed',
    duration: '৪:৫৮',
    description:
      'সূর্যের আলো সিলিকন সেলে পড়ে কীভাবে ডিসি বিদ্যুৎ উৎপন্ন হয় তার সহজ ও প্রাণবন্ত অ্যানিমেটেড ব্যাখ্যা।',
  },
  {
    id: 'v-solar-pv',
    youtubeId: '0elhIcPVtKE',
    title: 'সোলার PV ও হোম সিস্টেমের মূলনীতি',
    topic: 'সিস্টেম ইনস্টলেশন',
    source: 'U.S. Dept. of Energy',
    duration: '২:০০',
    description:
      'সোলার প্যানেল, চার্জ কন্ট্রোলার, ব্যাটারি স্টোরেজ ও ইনভার্টার সংযোগের মৌলিক ধারণা।',
  },
  {
    id: 'v-power-plant',
    youtubeId: 'wlPGCTeJA-A',
    title: 'সৌর শক্তি রূপান্তর ও ব্যাটারি স্টোরেজ ধারণা',
    topic: 'পাওয়ার স্টোরেজ',
    source: 'Zema Academy',
    duration: '৩:১০',
    description:
      'সৌর শক্তি সংগ্রহ করে সংরক্ষণ ও বিদ্যুৎ সরবরাহের আধুনিক পদ্ধতি অ্যানিমেশনের মাধ্যমে দেখুন।',
  },
  {
    id: 'v-renewable-101',
    youtubeId: '1kUE0BZtTRc',
    title: 'নবায়নযোগ্য ও গ্রিন এনার্জি ১০১',
    topic: 'গ্রিন এনার্জি',
    source: 'National Geographic',
    duration: '৩:১৬',
    description:
      'কেন পরিবেশবান্ধব সৌর বিদ্যুৎ ভবিষ্যতের জন্য সাশ্রয়ী, নিরাপদ ও টেকসই জ্বালানি সমাধান।',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'আধুনিক সোলার প্রযুক্তি',
    description: 'উচ্চ দক্ষতার মনো PERC প্যানেল, LiFePO4 সেল ও ডিজিটাল MPPT চার্জ কন্ট্রোলার ব্যবহার।',
    iconName: 'cpu' as const,
  },
  {
    title: 'সাশ্রয়ী বিদ্যুৎ সমাধান',
    description: 'আপনার প্রয়োজন ও বাজেট অনুযায়ী কাস্টমাইজড প্যাকেজ, যা দীর্ঘমেয়াদে বিদ্যুৎ বিল উল্লেখযোগ্যভাবে কমায়।',
    iconName: 'piggy' as const,
  },
  {
    title: 'মানসম্মত পণ্য',
    description: 'বিশ্বস্ত সোলার প্যানেল, HAMKO/টিউবুলার ও লিথিয়াম ব্যাটারি এবং উন্নতমানের কপার ওয়্যারিং।',
    iconName: 'shield' as const,
  },
  {
    title: 'অভিজ্ঞ টেকনিক্যাল সাপোর্ট',
    description: 'সাইট সার্ভে থেকে শুরু করে নিরাপদ ইনস্টলেশন ও ইনস্টলেশন-পরবর্তী দ্রুত কারিগরি সহায়তা।',
    iconName: 'users' as const,
  },
  {
    title: 'গ্রাহক সন্তুষ্টিকে অগ্রাধিকার',
    description: 'স্বচ্ছ পরামর্শ, সঠিক লোড হিসাব এবং সময়মতো কাজ সম্পন্ন করার প্রতিশ্রুতি।',
    iconName: 'check' as const,
  },
];

export type GalleryCategory = 'all' | 'rooftop' | 'home' | 'commercial' | 'battery';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  location: string;
  image: string;
  caption: string;
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'সব প্রজেক্ট' },
  { id: 'rooftop', label: 'ছাদের সোলার' },
  { id: 'home', label: 'হোম সিস্টেম' },
  { id: 'commercial', label: 'কমার্শিয়াল' },
  { id: 'battery', label: 'ব্যাটারি সেটআপ' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    category: 'rooftop',
    categoryLabel: 'ছাদের সোলার',
    title: 'আধুনিক আবাসিক ছাদের সোলার অ্যারে',
    location: 'নমুনা প্রজেক্ট · রাজবাড়ি অঞ্চল',
    image: ASSETS.heroRooftop,
    caption: 'সর্বোচ্চ সূর্যালোক পাওয়ার জন্য নিখুঁত কোণে স্থাপিত মনোক্রিস্টালাইন প্যানেল সারি।',
  },
  {
    id: 'g-2',
    category: 'commercial',
    categoryLabel: 'কমার্শিয়াল',
    title: 'বড় ছাদের কমার্শিয়াল সোলার প্ল্যান্ট',
    location: 'নমুনা প্রজেক্ট · শিল্প ও ব্যবসা প্রতিষ্ঠান',
    image: ASSETS.commercialRooftop,
    caption: 'দিনের বেলার বিদ্যুৎ খরচ কমাতে পরিকল্পিত বাণিজ্যিক সোলার প্যানেল ইনস্টলেশন।',
  },
  {
    id: 'g-3',
    category: 'battery',
    categoryLabel: 'ব্যাটারি সেটআপ',
    title: '৩.২V ৩২৭০০ LiFePO4 লিথিয়াম সেল ব্যাংক',
    location: 'পণ্য স্টক · রাজবাড়ি',
    image: ASSETS.lifepo4BulkPack,
    caption: 'হালকা ওজন ও দীর্ঘ আয়ুষ্কালের জন্য উচ্চ মানের ৩২৭০০ লিথিয়াম ব্যাটারি সেল সংগ্রহ।',
  },
  {
    id: 'g-4',
    category: 'battery',
    categoryLabel: 'ব্যাটারি সেটআপ',
    title: 'ডিপ-সাইকেল সোলার ব্যাটারি ব্যাংক',
    location: 'নমুনা প্রজেক্ট · ২৪V ব্যাকআপ ইউনিট',
    image: ASSETS.solarBattery,
    caption: 'নিরাপদ কপার কানেকশন ও মজবুত স্ট্যান্ডসহ ২৪V সোলার ব্যাটারি ইনস্টলেশন।',
  },
  {
    id: 'g-5',
    category: 'home',
    categoryLabel: 'হোম সিস্টেম',
    title: 'হাইব্রিড ইনভার্টার ও MPPT প্যানেল',
    location: 'নমুনা প্রজেক্ট · ইউটিলিটি রুম',
    image: ASSETS.hybridInverter,
    caption: 'দেয়ালে পরিচ্ছন্ন কন্ডুইট ওয়্যারিংসহ স্মার্ট ডিজিটাল ইনভার্টার সেটআপ।',
  },
  {
    id: 'g-6',
    category: 'rooftop',
    categoryLabel: 'ছাদের সোলার',
    title: 'প্রফেশনাল টেকনিক্যাল ইনস্টলেশন দল',
    location: 'নমুনা প্রজেক্ট · সাইট অ্যাসেম্বলি',
    image: ASSETS.technicianInstall,
    caption: 'নিরাপত্তা সরঞ্জামসহ অভিজ্ঞ টেকনিশিয়ানদের মাধ্যমে প্যানেল অ্যালাইনমেন্ট ও টেস্টিং।',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'মো. রফিকুল ইসলাম',
    role: 'বাড়ির মালিক',
    location: 'রাজবাড়ি সদর',
    quote:
      'গরমে বারবার লোডশেডিংয়ে বাসায় থাকা কষ্টকর হয়ে গিয়েছিল। হোম সোলার ও ব্যাটারি সিস্টেম লাগানোর পর এখন রাতে ৪টি ফ্যান ও লাইট কোনো ঝামেলা ছাড়াই চলে।',
    outcome: 'মাসিক বিদ্যুৎ বিলে প্রায় ৪৫% সাশ্রয় (নমুনা তথ্য)',
  },
  {
    id: 't-2',
    name: 'তানভীর আহমেদ',
    role: 'ব্যবসা প্রতিষ্ঠানের স্বত্বাধিকারী',
    location: 'বিনোদপুর বাজার, রাজবাড়ি',
    quote:
      'আমার দোকানে কম্পিউটার ও সিসিটিভি ক্যামেরা সবসময় চালু রাখা জরুরি। হাইব্রিড ইনভার্টার সেটআপের পর থেকে বিদ্যুৎ গেলেও কাজের কোনো ব্যাঘাত ঘটছে না।',
    outcome: 'দোকানে নিরবচ্ছিন্ন ব্যাকআপ সুবিধা (নমুনা তথ্য)',
  },
  {
    id: 't-3',
    name: 'নাসরিন সুলতানা',
    role: 'স্কুল শিক্ষিকা',
    location: 'রাজবাড়ি',
    quote:
      'ইনস্টলেশনের আগে উনারা বাসায় এসে লোড হিসাব করে সঠিক প্যাকেজ পরামর্শ দিয়েছেন। ওয়্যারিং খুব পরিষ্কার হয়েছে এবং ফোনে ডাকলে দ্রুত সাপোর্ট পাওয়া যায়।',
    outcome: 'নিরাপদ ও পরিচ্ছন্ন ইনস্টলেশন (নমুনা তথ্য)',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'সোলার প্যানেল কীভাবে কাজ করে?',
    answer:
      'সোলার প্যানেলে থাকা সিলিকন ফটোভোলটাইক সেল সূর্যের আলো শোষণ করে ডাইরেক্ট কারেন্ট (DC) বিদ্যুৎ তৈরি করে। সেই বিদ্যুৎ MPPT বা PWM চার্জ কন্ট্রোলারের মাধ্যমে সোলার ব্যাটারিতে নিরাপদে জমা হয়। পরে ইনভার্টার সেই DC বিদ্যুৎকে বাসা-বাড়ির ব্যবহারযোগ্য AC বিদ্যুতে রূপান্তর করে ফ্যান, লাইট, টিভি বা ফ্রিজ চালায়।',
  },
  {
    id: 'faq-2',
    question: 'কত ওয়াটের সোলার প্যানেল প্রয়োজন?',
    answer:
      'এটি আপনার ব্যবহৃত যন্ত্রপাতির ওপর নির্ভর করে। ২-৩টি লাইট ও ১টি DC ফ্যানের জন্য ১০০W–২০০W প্যানেল যথেষ্ট। ৩-৪টি ফ্যান, লাইট, টিভি ও ওয়াইফাইয়ের জন্য সাধারণত ৮০০W–১৫০০W সোলার অ্যারে ভালো হয়। আর ফ্রিজ বা একাধিক বড় লোড চালাতে ২kW–৫kW সিস্টেম সুপারিশ করা হয়। আমাদের ফ্রি সাইট সার্ভে বা উপরের ক্যালকুলেটর দিয়ে সহজে ধারণা নিতে পারেন।',
  },
  {
    id: 'faq-3',
    question: 'সোলার ব্যাটারি কতক্ষণ ব্যাকআপ দেয়?',
    answer:
      'ব্যাকআপ সময় নির্ভর করে ব্যাটারির ক্ষমতা (Ah) এবং একই সময়ে চালু থাকা লোডের (ওয়াট) ওপর। উদাহরণস্বরূপ, একটি ২০০Ah ১২V ভালো মানের ব্যাটারিতে ৩টি লাইট ও ২টি ফ্যান সাধারণত ৫ থেকে ৮ ঘণ্টা পর্যন্ত ব্যাকআপ দিতে পারে। LiFePO4 লিথিয়াম প্যাক হলে চার্জিং দ্রুত ও ডিপ ডিসচার্জ সুবিধা আরও বেশি পাওয়া যায়।',
  },
  {
    id: 'faq-4',
    question: 'সোলার সিস্টেম ইনস্টল করতে কত খরচ হয়?',
    answer:
      'ছোট হোম সোলার প্যানেল সেটআপের খরচ কম থেকে শুরু হয়, আর মাঝারি বাসার হাইব্রিড ইনভার্টার ও ব্যাটারি প্যাকেজ লোডভেদে ভিন্ন হয়। প্যানেলের ওয়াট, ব্যাটারির ধরন (টিউবুলার বা LiFePO4) এবং ইনভার্টার অনুযায়ী সঠিক বাজেট নির্ধারণ করা হয়। নির্ভুল কোটেশনের জন্য 01911-210474 নম্বরে যোগাযোগ করুন।',
  },
  {
    id: 'faq-5',
    question: 'সোলার ব্যাটারির আয়ুষ্কাল কত?',
    answer:
      'উন্নত মানের ডিপ-সাইকেল টিউবুলার সোলার ব্যাটারি নিয়মিত রক্ষণাবেক্ষণ ও সঠিক চার্জিংয়ের মাধ্যমে সাধারণত ৫ থেকে ৮ বছর পর্যন্ত ভালো সার্ভিস দেয়। ৩২৭০০ LiFePO4 লিথিয়াম-আয়ন ব্যাটারি প্যাক ৮–১২ বছর পর্যন্ত টিকতে পারে। আর সোলার প্যানেল সাধারণত ২০–২৫ বছর পর্যন্ত কার্যকর থাকে।',
  },
];

export const SYSTEM_TYPE_OPTIONS = [
  'হোম সোলার সিস্টেম',
  'কমার্শিয়াল সোলার সিস্টেম',
  'সোলার প্যানেল ক্রয় ও ইনস্টলেশন',
  'সোলার ব্যাটারি (HAMKO / টিউবুলার)',
  'LiFePO4 ৩২৭০০ লিথিয়াম ব্যাটারি / সেল',
  'IPS ও হাইব্রিড ইনভার্টার সেটআপ',
  'সোলার সিস্টেম মেইনটেন্যান্স / সার্ভিসিং',
  'অন্যান্য পরামর্শ',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
