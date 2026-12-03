export type Lang = 'en' | 'ar' | 'es' | 'fr' | 'nl' | 'de' | 'pl' | 'no' | 'sv' | 'fi';

export const SUPPORTED_LANGUAGES: { code: Lang; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'nl', label: 'Nederlands', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'pl', label: 'Polski', dir: 'ltr' },
  { code: 'no', label: 'Norsk', dir: 'ltr' },
  { code: 'sv', label: 'Svenska', dir: 'ltr' },
  { code: 'fi', label: 'Suomi', dir: 'ltr' },
];

export function detectBrowserLanguage(): Lang {
  if (typeof navigator === 'undefined') return 'en';
  const candidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const raw of candidates) {
    if (!raw) continue;
    const base = raw.toLowerCase().split('-')[0];
    if (base === 'nb' || base === 'nn' || base === 'no') return 'no';
    if (
      base === 'en' ||
      base === 'ar' ||
      base === 'es' ||
      base === 'fr' ||
      base === 'nl' ||
      base === 'de' ||
      base === 'pl' ||
      base === 'sv' ||
      base === 'fi'
    ) {
      return base;
    }
  }
  return 'en';
}

export interface TranslationBundle {
  nav: {
    howItWorks: string;
    pricing: string;
    devices: string;
    installation: string;
    faq: string;
    freeTrial: string;
  };
  hero: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    choosePlan: string;
    freeTrial: string;
    telegramChat: string;
    trustPrefix: string;
    trustPrice: string;
    trustSuffix: string;
    broadcastLabel: string;
  };
  stats: {
    channels: string;
    vod: string;
    users: string;
    uptime: string;
  };
  howItWorks: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step1Action: string;
    step2Title: string;
    step2Desc: string;
    step2Action: string;
    step3Title: string;
    step3Desc: string;
    step3Action: string;
  };
  pricing: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    connectionSingular: string;
    connectionPlural: string;
    mostPopular: string;
    activeScreenSingular: string;
    activeScreenPlural: string;
    getStarted: string;
    freeTrial: string;
    guaranteeNote: string;
    periods: {
      1: { label: string; unit: string };
      3: { label: string; unit: string; savings1: string; savings2: string };
      6: { label: string; unit: string; savings1: string; savings2: string };
      12: { label: string; unit: string; savings1: string; savings2: string };
    };
    features: string[];
  };
  why: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    marqueeKicker: string;
    marqueeTitle: string;
    marqueeDesc: string;
    card1Title: string;
    card1Desc: string;
    card1Meta: string;
    card2Title: string;
    card2Desc: string;
    card2Action: string;
  };
  devices: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    guideBtn: string;
  };
  reviews: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
  };
  faq: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
  };
  cta: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    startTrial: string;
    whatsappSupport: string;
    telegram: string;
  };
  footer: {
    about: string;
    explore: string;
    subscriptions: string;
    freeTrial: string;
    supportedDevices: string;
    help: string;
    installationGuide: string;
    faq: string;
    contactUs: string;
    legalLang: string;
    privacy: string;
    refund: string;
    terms: string;
    languageLabel: string;
    privacyText: string;
    refundText: string;
    termsText: string;
    dismiss: string;
    copyright: string;
  };
  modals: {
    installTitle: string;
    installSubtitle: string;
    downloaderCode: string;
    supportTitle: string;
    supportSubtitle: string;
    whatsappDesc: string;
    telegramDesc: string;
  };
  whatsappMessages: {
    freeTrial: string;
    support: string;
    orderTemplate: (period: string, conn: number, formattedPrice: string) => string;
    cardTrialTemplate: (period: string, conn: number) => string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  en: {
    nav: {
      howItWorks: 'How It Works',
      pricing: 'Pricing',
      devices: 'Devices',
      installation: 'Installation',
      faq: 'FAQ',
      freeTrial: 'Free Trial',
    },
    hero: {
      kicker: 'IPTV PRO · Works On All Devices',
      titlePrefix: 'Best ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' Streaming Service',
      subtitle:
        'Stream 28,000+ live channels and 100,000+ movies & TV shows in crystal-clear 4K UHD. Engineered for zero-buffering playback on every screen.',
      choosePlan: 'Choose Your Plan',
      freeTrial: 'Free Trial',
      telegramChat: 'Telegram Chat',
      trustPrefix: 'Starting from ',
      trustPrice: '$15/month',
      trustSuffix: ' · No contracts · Cancel anytime',
      broadcastLabel: '4K UHD Live Broadcast',
    },
    stats: {
      channels: 'Live Channels',
      vod: 'VOD & Movies',
      users: 'Active Users',
      uptime: 'Server Uptime',
    },
    howItWorks: {
      kicker: 'How It Works',
      titlePrefix: 'Watch in ',
      titleHighlight: '3 Simple Steps',
      subtitle:
        'Getting started with IPTV PRO takes less than five minutes with zero technical setup required.',
      step1Title: 'Choose Your Plan',
      step1Desc:
        'Browse flexible subscription plans starting at $15/month across 1, 3, 6, or 12-month durations.',
      step1Action: 'Compare Plans',
      step2Title: 'Get Your Account',
      step2Desc:
        'Receive your Xtream Codes and M3U credentials directly via WhatsApp within minutes of confirmation.',
      step2Action: 'Request Free Trial',
      step3Title: 'Start Watching',
      step3Desc:
        'Sign in on your Smart TV, Firestick, phone, or computer and stream 28,000+ live channels immediately.',
      step3Action: 'View Setup Guide',
    },
    pricing: {
      kicker: 'Pricing',
      titlePrefix: 'Choose Your ',
      titleHighlight: 'IPTV PRO Plan',
      titleSuffix: '',
      subtitle:
        'Every plan includes full access to 28,000+ live channels and 100,000+ VOD titles. Select your simultaneous connections below.',
      connectionSingular: 'Connection',
      connectionPlural: 'Connections',
      mostPopular: 'Most Popular',
      activeScreenSingular: 'active screen',
      activeScreenPlural: 'active screens',
      getStarted: 'Get Started',
      freeTrial: 'Free Trial',
      guaranteeNote:
        '7-Day Money-Back Guarantee · Instant Activation · No Long-Term Contracts',
      periods: {
        1: { label: '1 Month', unit: '/mo' },
        3: { label: '3 Months', unit: '/3 mo', savings1: 'Save 42%', savings2: 'Save 40%' },
        6: { label: '6 Months', unit: '/6 mo', savings1: 'Save 58%', savings2: 'Save 53%' },
        12: {
          label: '12 Months',
          unit: '/yr',
          savings1: 'Best Value · Save 67%',
          savings2: 'Best Value · Save 63%',
        },
      },
      features: [
        '28,000+ Live IPTV Channels',
        '100,000+ VOD & TV Shows',
        'Live TV & EPG Guide',
        'PPV & Premium Sports Events',
        '4K / UHD / FHD Streaming',
        'All Devices Supported',
        '24/7 Live Chat Support',
      ],
    },
    why: {
      kicker: 'Why IPTV PRO',
      titlePrefix: 'Built for ',
      titleHighlight: 'Zero-Buffer 4K',
      marqueeKicker: '28,000+ Live Channels · 100,000+ VOD',
      marqueeTitle: 'Global Live Sports, PPV Events & Cinema Library',
      marqueeDesc:
        'Every major football league, Formula 1, UFC PPV fight night, and weekly 4K HDR cinema releases delivered with multi-audio and instant EPG guides.',
      card1Title: 'Anti-Freeze 4K Routing',
      card1Desc:
        'Redundant global edge nodes keep live 4K UHD streams stable during peak Champions League and PPV broadcasts.',
      card1Meta: '99.9% Uptime · 60fps Sports',
      card2Title: '24/7 Specialist Support',
      card2Desc:
        'Real technicians available around the clock via WhatsApp and Telegram for rapid setup help.',
      card2Action: 'WhatsApp Support',
    },
    devices: {
      kicker: 'Compatibility',
      titlePrefix: 'Watch on ',
      titleHighlight: 'Any Device',
      subtitle:
        'Switch effortlessly between your living room OLED TV, mobile phone, tablet, or laptop with full Xtream Codes and M3U support.',
      guideBtn: 'Open Installation Guide',
    },
    reviews: {
      kicker: 'Customer Reviews',
      titlePrefix: 'What Our ',
      titleHighlight: 'Customers Say',
      subtitle:
        'Verified feedback from long-term subscribers streaming across North America, Europe, and Australia.',
    },
    faq: {
      kicker: 'FAQ',
      titlePrefix: 'Questions? ',
      titleHighlight: 'Answers.',
    },
    cta: {
      kicker: 'Free Trial',
      titlePrefix: 'Start Your ',
      titleHighlight: 'Free Trial',
      titleSuffix: ' Today',
      subtitle:
        'Test IPTV PRO completely free for 24 hours on your favorite device. No credit card required.',
      startTrial: 'Start Free Trial',
      whatsappSupport: 'WhatsApp Support',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO is a global IPTV streaming platform delivering 28,000+ Live TV Channels, 100,000+ Movies & TV Shows, and Ultra HD 4K sports worldwide.',
      explore: 'Explore',
      subscriptions: 'Subscriptions',
      freeTrial: 'Free Trial',
      supportedDevices: 'Supported Devices',
      help: 'Help',
      installationGuide: 'Installation Guide',
      faq: 'FAQ',
      contactUs: 'Contact Us',
      legalLang: 'Legal & Language',
      privacy: 'Privacy Policy',
      refund: 'Refund Policy',
      terms: 'Terms & Conditions',
      languageLabel: 'Language',
      privacyText:
        'Privacy Policy: IPTV PRO collects only the minimal contact details required to deliver and support your streaming credentials.',
      refundText:
        'Refund Policy: All 1, 3, 6, and 12-month plans include a full 7-day money-back guarantee.',
      termsText:
        'Terms & Conditions: Simultaneous streams are strictly matched to your selected connection tier (1–2 devices).',
      dismiss: 'Dismiss',
      copyright: '© 2026 IPTV PRO. All rights reserved.',
    },
    modals: {
      installTitle: 'Device Installation Guide',
      installSubtitle:
        'Ready to stream in under 5 minutes across Smart TVs, Firestick, Mobile & Desktop',
      downloaderCode: 'Downloader Code:',
      supportTitle: '24/7 Customer Support',
      supportSubtitle:
        'Reach our support team directly on WhatsApp or Telegram for instant setup help',
      whatsappDesc: 'Instant chat · 24/7 Live Assistance',
      telegramDesc: 'Direct message on Telegram',
    },
    whatsappMessages: {
      freeTrial: 'Hello IPTV PRO, I would like to request a 24-hour free trial.',
      support: 'Hello IPTV PRO Support, I need assistance.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hello IPTV PRO, I want to subscribe to the ${period} plan (${conn} ${
          conn === 1 ? 'Connection' : 'Connections'
        }) for ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Hello IPTV PRO, I would like a Free Trial for the ${period} plan (${conn} ${
          conn === 1 ? 'Connection' : 'Connections'
        }).`,
    },
  },

  ar: {
    nav: {
      howItWorks: 'كيف يعمل',
      pricing: 'الأسعار',
      devices: 'الأجهزة',
      installation: 'التثبيت',
      faq: 'الأسئلة',
      freeTrial: 'تجربة مجانية',
    },
    hero: {
      kicker: 'IPTV PRO · متوافق مع جميع الأجهزة',
      titlePrefix: 'أفضل خدمة بث ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' بدقة 4K',
      subtitle:
        'استمتع بأكثر من 28,000 قناة بث مباشر و100,000 فيلم ومسلسل بدقة 4K UHD فائقة الوضوح. بث ثابت بدون تقطيع على جميع الشاشات.',
      choosePlan: 'اختر باقتك الآن',
      freeTrial: 'تجربة مجانية',
      telegramChat: 'دردشة تيليجرام',
      trustPrefix: 'تبدأ الباقات من ',
      trustPrice: '$15/شهر',
      trustSuffix: ' · بدون عقود · إلغاء في أي وقت',
      broadcastLabel: 'بث مباشر فائق الدقة 4K UHD',
    },
    stats: {
      channels: 'قناة بث مباشر',
      vod: 'فيلم ومسلسل VOD',
      users: 'مشترك نشط',
      uptime: 'استقرار الخوادم',
    },
    howItWorks: {
      kicker: 'كيف تبدأ',
      titlePrefix: 'شاهد قنواتك في ',
      titleHighlight: '3 خطوات بسيطة',
      subtitle: 'التفعيل فوري وسريع في أقل من 5 دقائق دون أي تعقيد تقني.',
      step1Title: 'اختر الباقة المناسبة',
      step1Desc:
        'تصفح باقاتنا المرنة بدءاً من $15 شهرياً واختر مدة 1 أو 3 أو 6 أو 12 شهراً حسب احتياجك.',
      step1Action: 'استعراض الباقات',
      step2Title: 'استلم بيانات الحساب فوراً',
      step2Desc:
        'تصلك بيانات الدخول (Xtream وM3U) فوراً عبر واتساب خلال دقائق من التأكيد.',
      step2Action: 'اطلب تجربة مجانية',
      step3Title: 'ابدأ المشاهدة على أي شاشة',
      step3Desc:
        'ثبّت التطبيق على الشاشة الذكية أو Firestick أو الهاتف واستمتع بأكثر من 28,000 قناة فوراً.',
      step3Action: 'عرض دليل التثبيت',
    },
    pricing: {
      kicker: 'الأسعار والباقات',
      titlePrefix: 'اختر ',
      titleHighlight: 'باقة IPTV PRO',
      titleSuffix: ' المناسبة لك',
      subtitle:
        'تشمل جميع الباقات كامل القنوات والمكتبة السينمائية. حدد عدد الأجهزة المتصلة أدناه.',
      connectionSingular: 'جهاز واحد',
      connectionPlural: 'جهازين',
      mostPopular: 'الأكثر طلباً',
      activeScreenSingular: 'شاشة نشطة',
      activeScreenPlural: 'شاشتان نشطتان',
      getStarted: 'اشترك الآن',
      freeTrial: 'تجربة مجانية',
      guaranteeNote: 'ضمان استرداد خلال 7 أيام · تفعيل فوري · بدون عقود سنوية',
      periods: {
        1: { label: 'شهر واحد', unit: '/شهر' },
        3: { label: '3 أشهر', unit: '/3 أشهر', savings1: 'وفر 42%', savings2: 'وفر 40%' },
        6: { label: '6 أشهر', unit: '/6 أشهر', savings1: 'وفر 58%', savings2: 'وفر 53%' },
        12: {
          label: '12 شهراً',
          unit: '/سنة',
          savings1: 'الأكثر طلباً · وفر 67%',
          savings2: 'الأكثر طلباً · وفر 63%',
        },
      },
      features: [
        'أكثر من 28,000 قناة بث مباشر',
        'أكثر من 100,000 فيلم ومسلسل',
        'دليل البرامج الإلكتروني EPG',
        'البطولات الرياضية وعروض PPV',
        'جودة بث 4K / UHD / FHD',
        'يدعم جميع الأجهزة والمنصات',
        'دعم فني مباشر على مدار الساعة',
      ],
    },
    why: {
      kicker: 'لماذا IPTV PRO',
      titlePrefix: 'بنية بث مصممة ',
      titleHighlight: 'للاستقرار والسرعة',
      marqueeKicker: 'محتوى عالمي متكامل',
      marqueeTitle: 'أكبر مكتبة رياضية وسينمائية بجودة 4K HDR',
      marqueeDesc:
        'الوصول الكامل لأحدث الأفلام، المسلسلات الكاملة، القنوات الرياضية 60fps ودليل البرامج الإلكتروني EPG.',
      card1Title: 'سرعة فائقة بدون تقطيع',
      card1Desc:
        'خوادم موزعة عالمياً توفر بثاً مستقراً بدقة 4K UHD على مدار الساعة حتى أوقات المباريات الكبرى.',
      card1Meta: 'استقرار 99.9% · رياضة 60fps',
      card2Title: 'دعم فني 24/7',
      card2Desc:
        'فريق متخصص متاح على مدار الساعة عبر الواتساب وتيليجرام للمساعدة الفورية.',
      card2Action: 'دعم واتساب المباشر',
    },
    devices: {
      kicker: 'توافق شامل',
      titlePrefix: 'شاهد على ',
      titleHighlight: 'أي جهاز تملكه',
      subtitle:
        'تنقل بسلاسة بين تلفازك الذكي، هاتفك، جهاز Firestick أو الكمبيوتر دون قيود.',
      guideBtn: 'فتح دليل التثبيت خطوة بخطوة',
    },
    reviews: {
      kicker: 'آراء المشتركين',
      titlePrefix: 'ماذا يقول ',
      titleHighlight: 'عملاؤنا',
      subtitle: 'انضم إلى أكثر من 9,000 مشترك حول العالم يعتمدون على IPTV PRO يومياً.',
    },
    faq: {
      kicker: 'الأسئلة الشائعة',
      titlePrefix: 'إجابات واضحة ',
      titleHighlight: 'لأهم استفساراتك',
    },
    cta: {
      kicker: 'تجربة مجانية',
      titlePrefix: 'ابدأ ',
      titleHighlight: 'تجربتك المجانية',
      titleSuffix: ' اليوم',
      subtitle: 'اختبر جودة IPTV PRO مجاناً لمدة 24 ساعة كاملة بدون الحاجة لبطاقة ائتمان.',
      startTrial: 'ابدأ التجربة المجانية',
      whatsappSupport: 'دعم واتساب المباشر',
      telegram: 'تيليجرام',
    },
    footer: {
      about:
        'منصة بث IPTV PRO متقدمة تقدم أكثر من 28,000 قناة مباشرة و100,000 فيلم ومسلسل وبطولات رياضية بدقة 4K UHD حول العالم.',
      explore: 'استكشف',
      subscriptions: 'الاشتراكات',
      freeTrial: 'تجربة مجانية',
      supportedDevices: 'الأجهزة المدعومة',
      help: 'المساعدة',
      installationGuide: 'دليل التثبيت',
      faq: 'الأسئلة الشائعة',
      contactUs: 'تواصل معنا',
      legalLang: 'السياسات واللغة',
      privacy: 'سياسة الخصوصية',
      refund: 'سياسة الاسترداد',
      terms: 'الشروط والأحكام',
      languageLabel: 'اللغة',
      privacyText: 'نحترم خصوصيتك بالكامل ولا نشارك بياناتك مع أي طرف ثالث.',
      refundText: 'تخضع جميع الباقات لضمان استرداد كامل خلال 7 أيام من تاريخ الشراء.',
      termsText: 'الشروط والأحكام: يُسمح بعدد الأجهزة المتزامنة المحدد في باقتك (جهاز أو جهازين).',
      dismiss: 'إغلاق',
      copyright: '© 2026 IPTV PRO. جميع الحقوق محفوظة.',
    },
    modals: {
      installTitle: 'دليل التثبيت على جميع الأجهزة',
      installSubtitle: 'إعداد سريع في أقل من 5 دقائق بدون خبرة تقنية',
      downloaderCode: 'كود Downloader:',
      supportTitle: 'الدعم الفني المباشر 24/7',
      supportSubtitle: 'تواصل معنا مباشرة عبر واتساب أو تيليجرام للمساعدة الفورية',
      whatsappDesc: 'رد فوري على مدار الساعة',
      telegramDesc: 'راسلنا مباشرة على تيليجرام',
    },
    whatsappMessages: {
      freeTrial: 'مرحباً IPTV PRO، أرغب في الحصول على تجربة مجانية لمدة 24 ساعة.',
      support: 'مرحباً دعم IPTV PRO، أحتاج إلى مساعدة.',
      orderTemplate: (period, conn, formattedPrice) =>
        `مرحباً IPTV PRO، أريد الاشتراك في باقة ${period} (${conn} جهاز) بسعر ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `مرحباً IPTV PRO، أريد تجربة مجانية لباقة ${period} (${conn} جهاز).`,
    },
  },

  es: {
    nav: {
      howItWorks: 'Cómo Funciona',
      pricing: 'Precios',
      devices: 'Dispositivos',
      installation: 'Instalación',
      faq: 'FAQ',
      freeTrial: 'Prueba Gratis',
    },
    hero: {
      kicker: 'IPTV PRO · Compatible Con Todos Los Dispositivos',
      titlePrefix: 'El Mejor Servicio ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' en 4K',
      subtitle:
        'Disfruta de más de 28.000 canales en vivo y 100.000 películas y series en calidad 4K UHD. Diseñado para una reproducción fluida sin cortes.',
      choosePlan: 'Elige Tu Plan',
      freeTrial: 'Prueba Gratis',
      telegramChat: 'Chat de Telegram',
      trustPrefix: 'Desde ',
      trustPrice: '$15/mes',
      trustSuffix: ' · Sin contratos · Cancela cuando quieras',
      broadcastLabel: 'Transmisión en Vivo 4K UHD',
    },
    stats: {
      channels: 'Canales en Vivo',
      vod: 'VOD y Películas',
      users: 'Usuarios Activos',
      uptime: 'Disponibilidad',
    },
    howItWorks: {
      kicker: 'Cómo Funciona',
      titlePrefix: 'Mira TV en ',
      titleHighlight: '3 Simples Pasos',
      subtitle:
        'Comenzar con IPTV PRO toma menos de cinco minutos y no requiere conocimientos técnicos.',
      step1Title: 'Elige Tu Plan',
      step1Desc:
        'Explora planes flexibles desde $15/mes con opciones de 1, 3, 6 o 12 meses.',
      step1Action: 'Ver Planes',
      step2Title: 'Recibe Tu Cuenta',
      step2Desc:
        'Recibe tus credenciales Xtream Codes y M3U al instante por WhatsApp tras la confirmación.',
      step2Action: 'Solicitar Prueba Gratis',
      step3Title: 'Empieza a Ver',
      step3Desc:
        'Inicia sesión en tu Smart TV, Firestick, móvil u ordenador y disfruta de +28.000 canales.',
      step3Action: 'Ver Guía de Instalación',
    },
    pricing: {
      kicker: 'Precios',
      titlePrefix: 'Elige Tu ',
      titleHighlight: 'Plan IPTV PRO',
      titleSuffix: '',
      subtitle:
        'Todos los planes incluyen acceso completo a +28.000 canales y +100.000 títulos VOD. Selecciona tus conexiones abajo.',
      connectionSingular: 'Conexión',
      connectionPlural: 'Conexiones',
      mostPopular: 'Más Popular',
      activeScreenSingular: 'pantalla activa',
      activeScreenPlural: 'pantallas activas',
      getStarted: 'Empezar Ahora',
      freeTrial: 'Prueba Gratis',
      guaranteeNote: 'Garantía de 7 días · Activación Instantánea · Sin Contratos',
      periods: {
        1: { label: '1 Mes', unit: '/mes' },
        3: { label: '3 Meses', unit: '/3 m', savings1: 'Ahorra 42%', savings2: 'Ahorra 40%' },
        6: { label: '6 Meses', unit: '/6 m', savings1: 'Ahorra 58%', savings2: 'Ahorra 53%' },
        12: {
          label: '12 Meses',
          unit: '/año',
          savings1: 'Mejor Valor · Ahorra 67%',
          savings2: 'Mejor Valor · Ahorra 63%',
        },
      },
      features: [
        '+28.000 Canales IPTV en Vivo',
        '+100.000 Películas y Series VOD',
        'TV en Vivo y Guía EPG',
        'PPV y Deportes Premium',
        'Calidad 4K / UHD / FHD',
        'Compatible con Todo Dispositivo',
        'Soporte 24/7 por Chat',
      ],
    },
    why: {
      kicker: 'Por Qué IPTV PRO',
      titlePrefix: 'Diseñado para ',
      titleHighlight: '4K Sin Cortes',
      marqueeKicker: '+28.000 Canales en Vivo · +100.000 VOD',
      marqueeTitle: 'Deportes en Vivo, Eventos PPV y Cine Mundial',
      marqueeDesc:
        'Todas las ligas de fútbol, Fórmula 1, UFC PPV y estrenos semanales en 4K HDR con múltiples idiomas y guía EPG.',
      card1Title: 'Servidores Anti-Congelación 4K',
      card1Desc:
        'Nodos globales redundantes mantienen la estabilidad 4K UHD incluso durante finales deportivas y PPV.',
      card1Meta: '99.9% Uptime · Deportes 60fps',
      card2Title: 'Soporte Especializado 24/7',
      card2Desc:
        'Técnicos reales disponibles las 24 horas por WhatsApp y Telegram para ayudarte a configurar.',
      card2Action: 'Soporte WhatsApp',
    },
    devices: {
      kicker: 'Compatibilidad',
      titlePrefix: 'Mira en ',
      titleHighlight: 'Cualquier Dispositivo',
      subtitle:
        'Cambia fácilmente entre tu Smart TV, teléfono, tablet o portátil con soporte completo Xtream y M3U.',
      guideBtn: 'Abrir Guía de Instalación',
    },
    reviews: {
      kicker: 'Opiniones',
      titlePrefix: 'Lo Que Dicen ',
      titleHighlight: 'Nuestros Clientes',
      subtitle:
        'Comentarios verificados de suscriptores en Europa, Norteamérica y Latinoamérica.',
    },
    faq: {
      kicker: 'Preguntas Frecuentes',
      titlePrefix: '¿Dudas? ',
      titleHighlight: 'Respuestas.',
    },
    cta: {
      kicker: 'Prueba Gratis',
      titlePrefix: 'Comienza Tu ',
      titleHighlight: 'Prueba Gratis',
      titleSuffix: ' Hoy',
      subtitle:
        'Prueba IPTV PRO totalmente gratis durante 24 horas en tu dispositivo favorito. Sin tarjeta de crédito.',
      startTrial: 'Iniciar Prueba Gratis',
      whatsappSupport: 'Soporte WhatsApp',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO es una plataforma global de streaming con +28.000 canales en vivo, +100.000 películas y series, y deportes en 4K Ultra HD.',
      explore: 'Explorar',
      subscriptions: 'Suscripciones',
      freeTrial: 'Prueba Gratis',
      supportedDevices: 'Dispositivos',
      help: 'Ayuda',
      installationGuide: 'Guía de Instalación',
      faq: 'FAQ',
      contactUs: 'Contáctanos',
      legalLang: 'Legal e Idioma',
      privacy: 'Política de Privacidad',
      refund: 'Política de Reembolso',
      terms: 'Términos y Condiciones',
      languageLabel: 'Idioma',
      privacyText:
        'Privacidad: IPTV PRO solo recopila los datos mínimos necesarios para entregar y asistir tu suscripción.',
      refundText:
        'Reembolso: Todos los planes de 1, 3, 6 y 12 meses incluyen garantía de devolución de 7 días.',
      termsText:
        'Términos: Las transmisiones simultáneas corresponden al plan elegido (1 o 2 dispositivos).',
      dismiss: 'Cerrar',
      copyright: '© 2026 IPTV PRO. Todos los derechos reservados.',
    },
    modals: {
      installTitle: 'Guía de Instalación',
      installSubtitle:
        'Listo en menos de 5 minutos en Smart TV, Firestick, Móvil y Ordenador',
      downloaderCode: 'Código Downloader:',
      supportTitle: 'Soporte Técnico 24/7',
      supportSubtitle:
        'Contacta directamente por WhatsApp o Telegram para asistencia inmediata',
      whatsappDesc: 'Chat instantáneo · Asistencia 24/7',
      telegramDesc: 'Mensaje directo en Telegram',
    },
    whatsappMessages: {
      freeTrial: 'Hola IPTV PRO, me gustaría solicitar una prueba gratuita de 24 horas.',
      support: 'Hola Soporte IPTV PRO, necesito ayuda.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hola IPTV PRO, quiero suscribirme al plan de ${period} (${conn} ${
          conn === 1 ? 'Conexión' : 'Conexiones'
        }) por ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Hola IPTV PRO, quiero una Prueba Gratis del plan ${period} (${conn} ${
          conn === 1 ? 'Conexión' : 'Conexiones'
        }).`,
    },
  },

  fr: {
    nav: {
      howItWorks: 'Fonctionnement',
      pricing: 'Tarifs',
      devices: 'Appareils',
      installation: 'Installation',
      faq: 'FAQ',
      freeTrial: 'Essai Gratuit',
    },
    hero: {
      kicker: 'IPTV PRO · Compatible Tous Appareils',
      titlePrefix: 'Meilleur Service ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' 4K UHD',
      subtitle:
        'Accédez à plus de 28 000 chaînes en direct et 100 000 films et séries en 4K UHD cristalline. Conçu pour un streaming fluide sans coupure.',
      choosePlan: 'Choisir Un Forfait',
      freeTrial: 'Essai Gratuit',
      telegramChat: 'Chat Telegram',
      trustPrefix: 'À partir de ',
      trustPrice: '15 $/mois',
      trustSuffix: ' · Sans engagement · Annulez à tout moment',
      broadcastLabel: 'Diffusion Live 4K UHD',
    },
    stats: {
      channels: 'Chaînes en Direct',
      vod: 'VOD & Films',
      users: 'Utilisateurs Actifs',
      uptime: 'Disponibilité',
    },
    howItWorks: {
      kicker: 'Fonctionnement',
      titlePrefix: 'Regardez en ',
      titleHighlight: '3 Étapes Simples',
      subtitle:
        'Démarrer avec IPTV PRO prend moins de cinq minutes, aucune compétence technique requise.',
      step1Title: 'Choisissez Votre Offre',
      step1Desc:
        'Parcourez nos abonnements flexibles dès 15 $/mois sur 1, 3, 6 ou 12 mois.',
      step1Action: 'Voir les Offres',
      step2Title: 'Recevez Vos Accès',
      step2Desc:
        'Recevez vos identifiants Xtream Codes et M3U sur WhatsApp en quelques minutes.',
      step2Action: 'Demander un Essai',
      step3Title: 'Commencez à Regarder',
      step3Desc:
        'Connectez-vous sur Smart TV, Firestick, smartphone ou PC et profitez de +28 000 chaînes.',
      step3Action: "Guide d'Installation",
    },
    pricing: {
      kicker: 'Tarifs',
      titlePrefix: 'Choisissez Votre ',
      titleHighlight: 'Forfait IPTV PRO',
      titleSuffix: '',
      subtitle:
        'Chaque offre inclut 28 000+ chaînes en direct et 100 000+ titres VOD. Sélectionnez vos connexions ci-dessous.',
      connectionSingular: 'Connexion',
      connectionPlural: 'Connexions',
      mostPopular: 'Plus Populaire',
      activeScreenSingular: 'écran actif',
      activeScreenPlural: 'écrans actifs',
      getStarted: 'Commander',
      freeTrial: 'Essai Gratuit',
      guaranteeNote: 'Garantie satisfait ou remboursé 7 jours · Activation instantanée',
      periods: {
        1: { label: '1 Mois', unit: '/mois' },
        3: { label: '3 Mois', unit: '/3 mois', savings1: 'Économisez 42%', savings2: 'Économisez 40%' },
        6: { label: '6 Mois', unit: '/6 mois', savings1: 'Économisez 58%', savings2: 'Économisez 53%' },
        12: {
          label: '12 Mois',
          unit: '/an',
          savings1: 'Meilleure Offre · -67%',
          savings2: 'Meilleure Offre · -63%',
        },
      },
      features: [
        '+28 000 Chaînes IPTV en Direct',
        '+100 000 Films & Séries VOD',
        'TV en Direct & Guide EPG',
        'Événements PPV & Sport Premium',
        'Qualité 4K / UHD / FHD',
        'Compatible Tous Appareils',
        'Support 24/7 en Direct',
      ],
    },
    why: {
      kicker: 'Pourquoi IPTV PRO',
      titlePrefix: 'Conçu pour la ',
      titleHighlight: '4K Sans Coupure',
      marqueeKicker: '+28 000 Chaînes Live · +100 000 VOD',
      marqueeTitle: 'Sport en Direct, PPV & Cinéma Mondial',
      marqueeDesc:
        'Ligue des Champions, Formule 1, UFC PPV et nouveautés cinéma 4K HDR chaque semaine avec audio multiple et guide EPG.',
      card1Title: 'Routage Anti-Freeze 4K',
      card1Desc:
        'Des serveurs mondiaux redondants assurent une stabilité 4K UHD parfaite lors des grands matchs.',
      card1Meta: '99,9 % Uptime · Sport 60fps',
      card2Title: 'Assistance Spécialisée 24/7',
      card2Desc:
        'De vrais techniciens disponibles 24h/24 sur WhatsApp et Telegram pour vous accompagner.',
      card2Action: 'Support WhatsApp',
    },
    devices: {
      kicker: 'Compatibilité',
      titlePrefix: 'Regardez sur ',
      titleHighlight: 'Tout Appareil',
      subtitle:
        'Passez facilement de votre Smart TV à votre téléphone, tablette ou ordinateur avec support Xtream et M3U.',
      guideBtn: "Ouvrir le Guide d'Installation",
    },
    reviews: {
      kicker: 'Avis Clients',
      titlePrefix: 'Ce Que Disent ',
      titleHighlight: 'Nos Abonnés',
      subtitle:
        "Retours vérifiés d'abonnés fidèles en Europe, Amérique du Nord et Australie.",
    },
    faq: {
      kicker: 'FAQ',
      titlePrefix: 'Questions ? ',
      titleHighlight: 'Réponses.',
    },
    cta: {
      kicker: 'Essai Gratuit',
      titlePrefix: 'Démarrez Votre ',
      titleHighlight: 'Essai Gratuit',
      titleSuffix: " Aujourd'hui",
      subtitle:
        'Testez IPTV PRO gratuitement pendant 24 heures sur votre appareil préféré. Sans carte bancaire.',
      startTrial: "Démarrer l'Essai Gratuit",
      whatsappSupport: 'Support WhatsApp',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO est une plateforme IPTV mondiale offrant +28 000 chaînes TV en direct, +100 000 films et séries et le sport en 4K Ultra HD.',
      explore: 'Explorer',
      subscriptions: 'Abonnements',
      freeTrial: 'Essai Gratuit',
      supportedDevices: 'Appareils Compatibles',
      help: 'Aide',
      installationGuide: "Guide d'Installation",
      faq: 'FAQ',
      contactUs: 'Contactez-nous',
      legalLang: 'Mentions & Langue',
      privacy: 'Confidentialité',
      refund: 'Remboursement',
      terms: 'Conditions Générales',
      languageLabel: 'Langue',
      privacyText:
        'Confidentialité : IPTV PRO collecte uniquement les informations nécessaires à la livraison de votre abonnement.',
      refundText:
        'Remboursement : Tous les forfaits 1, 3, 6 et 12 mois incluent une garantie de 7 jours.',
      termsText:
        "Conditions : Le nombre d'écrans simultanés correspond au forfait choisi (1 ou 2 connexions).",
      dismiss: 'Fermer',
      copyright: '© 2026 IPTV PRO. Tous droits réservés.',
    },
    modals: {
      installTitle: "Guide d'Installation",
      installSubtitle:
        'Prêt en moins de 5 minutes sur Smart TV, Firestick, Mobile et Ordinateur',
      downloaderCode: 'Code Downloader :',
      supportTitle: 'Support Client 24/7',
      supportSubtitle:
        'Contactez notre équipe directement sur WhatsApp ou Telegram pour une aide immédiate',
      whatsappDesc: 'Chat instantané · Assistance 24/7',
      telegramDesc: 'Message direct sur Telegram',
    },
    whatsappMessages: {
      freeTrial: "Bonjour IPTV PRO, je souhaite demander un essai gratuit de 24 heures.",
      support: "Bonjour le support IPTV PRO, j'ai besoin d'aide.",
      orderTemplate: (period, conn, formattedPrice) =>
        `Bonjour IPTV PRO, je souhaite souscrire au forfait ${period} (${conn} ${
          conn === 1 ? 'Connexion' : 'Connexions'
        }) à ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Bonjour IPTV PRO, je souhaite un Essai Gratuit pour le forfait ${period} (${conn} ${
          conn === 1 ? 'Connexion' : 'Connexions'
        }).`,
    },
  },

  nl: {
    nav: {
      howItWorks: 'Hoe Het Werkt',
      pricing: 'Prijzen',
      devices: 'Apparaten',
      installation: 'Installatie',
      faq: 'FAQ',
      freeTrial: 'Gratis Proefperiode',
    },
    hero: {
      kicker: 'IPTV PRO · Werkt Op Alle Apparaten',
      titlePrefix: 'Beste ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' Streamingdienst',
      subtitle:
        'Stream 28.000+ live zenders en 100.000+ films & series in haarscherpe 4K UHD. Ontworpen voor vloeiende weergave zonder haperingen.',
      choosePlan: 'Kies Je Pakket',
      freeTrial: 'Gratis Proefperiode',
      telegramChat: 'Telegram Chat',
      trustPrefix: 'Vanaf ',
      trustPrice: '$15/maand',
      trustSuffix: ' · Geen contracten · Altijd opzegbaar',
      broadcastLabel: '4K UHD Live Uitzending',
    },
    stats: {
      channels: 'Live Zenders',
      vod: 'VOD & Films',
      users: 'Actieve Gebruikers',
      uptime: 'Server Uptime',
    },
    howItWorks: {
      kicker: 'Hoe Het Werkt',
      titlePrefix: 'Kijk in ',
      titleHighlight: '3 Simpele Stappen',
      subtitle:
        'Beginnen met IPTV PRO duurt minder dan vijf minuten zonder technische kennis.',
      step1Title: 'Kies Je Pakket',
      step1Desc:
        'Bekijk flexibele abonnementen vanaf $15/maand voor 1, 3, 6 of 12 maanden.',
      step1Action: 'Pakketten Vergelijken',
      step2Title: 'Ontvang Je Account',
      step2Desc:
        'Ontvang je Xtream Codes en M3U-gegevens binnen enkele minuten via WhatsApp.',
      step2Action: 'Vraag Proefperiode Aan',
      step3Title: 'Begin Met Kijken',
      step3Desc:
        'Log in op je Smart TV, Firestick, telefoon of laptop en kijk direct 28.000+ zenders.',
      step3Action: 'Bekijk Installatiegids',
    },
    pricing: {
      kicker: 'Prijzen',
      titlePrefix: 'Kies Je ',
      titleHighlight: 'IPTV PRO Pakket',
      titleSuffix: '',
      subtitle:
        'Elk pakket biedt volledige toegang tot 28.000+ live zenders en 100.000+ VOD-titels. Kies hieronder het aantal verbindingen.',
      connectionSingular: 'Verbinding',
      connectionPlural: 'Verbindingen',
      mostPopular: 'Meest Gekozen',
      activeScreenSingular: 'actief scherm',
      activeScreenPlural: 'actieve schermen',
      getStarted: 'Direct Bestellen',
      freeTrial: 'Gratis Proefperiode',
      guaranteeNote: '7 Dagen Geld-Terug-Garantie · Directe Activatie · Geen Contracten',
      periods: {
        1: { label: '1 Maand', unit: '/mnd' },
        3: { label: '3 Maanden', unit: '/3 mnd', savings1: 'Bespaar 42%', savings2: 'Bespaar 40%' },
        6: { label: '6 Maanden', unit: '/6 mnd', savings1: 'Bespaar 58%', savings2: 'Bespaar 53%' },
        12: {
          label: '12 Maanden',
          unit: '/jaar',
          savings1: 'Beste Keuze · -67%',
          savings2: 'Beste Keuze · -63%',
        },
      },
      features: [
        '28.000+ Live IPTV Zenders',
        '100.000+ VOD & Series',
        'Live TV & EPG Gids',
        'PPV & Premium Sport',
        '4K / UHD / FHD Kwaliteit',
        'Alle Apparaten Ondersteund',
        '24/7 Live Support',
      ],
    },
    why: {
      kicker: 'Waarom IPTV PRO',
      titlePrefix: 'Gebouwd voor ',
      titleHighlight: '4K Zonder Buffering',
      marqueeKicker: '28.000+ Live Zenders · 100.000+ VOD',
      marqueeTitle: 'Wereldwijde Live Sport, PPV & Filmbibliotheek',
      marqueeDesc:
        'Alle grote voetbalcompetities, Formule 1, UFC PPV en wekelijkse 4K HDR-films met meertalige audio en EPG-gids.',
      card1Title: 'Anti-Freeze 4K Servers',
      card1Desc:
        'Wereldwijde servers zorgen voor stabiele 4K UHD-streams tijdens Champions League en PPV-events.',
      card1Meta: '99,9% Uptime · 60fps Sport',
      card2Title: '24/7 Specialistische Hulp',
      card2Desc:
        'Echte technici dag en nacht bereikbaar via WhatsApp en Telegram voor snelle hulp.',
      card2Action: 'WhatsApp Support',
    },
    devices: {
      kicker: 'Compatibiliteit',
      titlePrefix: 'Kijk op ',
      titleHighlight: 'Elk Apparaat',
      subtitle:
        'Schakel moeiteloos tussen je Smart TV, smartphone, tablet of laptop met volledige Xtream en M3U ondersteuning.',
      guideBtn: 'Open Installatiegids',
    },
    reviews: {
      kicker: 'Klantbeoordelingen',
      titlePrefix: 'Wat Onze ',
      titleHighlight: 'Klanten Zeggen',
      subtitle:
        'Geverifieerde ervaringen van abonnees in Europa, Noord-Amerika en Australië.',
    },
    faq: {
      kicker: 'Veelgestelde Vragen',
      titlePrefix: 'Vragen? ',
      titleHighlight: 'Antwoorden.',
    },
    cta: {
      kicker: 'Gratis Proefperiode',
      titlePrefix: 'Start Vandaag Je ',
      titleHighlight: 'Gratis Proefperiode',
      titleSuffix: '',
      subtitle:
        'Test IPTV PRO 24 uur helemaal gratis op je favoriete apparaat. Geen creditcard nodig.',
      startTrial: 'Start Gratis Proefperiode',
      whatsappSupport: 'WhatsApp Support',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO is een wereldwijd streamingplatform met 28.000+ live zenders, 100.000+ films & series en Ultra HD 4K sport.',
      explore: 'Ontdekken',
      subscriptions: 'Abonnementen',
      freeTrial: 'Gratis Proefperiode',
      supportedDevices: 'Apparaten',
      help: 'Hulp',
      installationGuide: 'Installatiegids',
      faq: 'FAQ',
      contactUs: 'Contact',
      legalLang: 'Juridisch & Taal',
      privacy: 'Privacybeleid',
      refund: 'Terugbetaling',
      terms: 'Voorwaarden',
      languageLabel: 'Taal',
      privacyText:
        'Privacy: IPTV PRO verzamelt alleen minimale gegevens om je streamtoegang te leveren.',
      refundText:
        'Terugbetaling: Alle 1, 3, 6 en 12 maanden pakketten hebben 7 dagen geld-terug-garantie.',
      termsText:
        'Voorwaarden: Gelijktijdige streams komen overeen met het gekozen pakket (1 of 2 apparaten).',
      dismiss: 'Sluiten',
      copyright: '© 2026 IPTV PRO. Alle rechten voorbehouden.',
    },
    modals: {
      installTitle: 'Installatiegids per Apparaat',
      installSubtitle:
        'Binnen 5 minuten klaar op Smart TV, Firestick, Mobiel & Desktop',
      downloaderCode: 'Downloader Code:',
      supportTitle: '24/7 Klantenservice',
      supportSubtitle:
        'Neem direct contact op via WhatsApp of Telegram voor snelle installatiehulp',
      whatsappDesc: 'Directe chat · 24/7 Live Hulp',
      telegramDesc: 'Direct bericht op Telegram',
    },
    whatsappMessages: {
      freeTrial: 'Hallo IPTV PRO, ik wil graag een gratis proefperiode van 24 uur aanvragen.',
      support: 'Hallo IPTV PRO Support, ik heb hulp nodig.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hallo IPTV PRO, ik wil het ${period} pakket (${conn} ${
          conn === 1 ? 'Verbinding' : 'Verbindingen'
        }) bestellen voor ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Hallo IPTV PRO, ik wil graag een Gratis Proefperiode voor het ${period} pakket (${conn} ${
          conn === 1 ? 'Verbinding' : 'Verbindingen'
        }).`,
    },
  },

  de: {
    nav: {
      howItWorks: 'So Geht Es',
      pricing: 'Preise',
      devices: 'Geräte',
      installation: 'Installation',
      faq: 'FAQ',
      freeTrial: 'Gratis Test',
    },
    hero: {
      kicker: 'IPTV PRO · Für Alle Geräte',
      titlePrefix: 'Bester ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' Streaming-Anbieter',
      subtitle:
        'Streamen Sie 28.000+ Live-Sender und 100.000+ Filme & Serien in gestochen scharfem 4K UHD. Entwickelt für ruckelfreies Streaming.',
      choosePlan: 'Tarif Wählen',
      freeTrial: 'Gratis Test',
      telegramChat: 'Telegram Chat',
      trustPrefix: 'Ab ',
      trustPrice: '$15/Monat',
      trustSuffix: ' · Keine Verträge · Jederzeit kündbar',
      broadcastLabel: '4K UHD Live-Übertragung',
    },
    stats: {
      channels: 'Live-Sender',
      vod: 'VOD & Filme',
      users: 'Aktive Nutzer',
      uptime: 'Verfügbarkeit',
    },
    howItWorks: {
      kicker: 'Anleitung',
      titlePrefix: 'Fernsehen in ',
      titleHighlight: '3 Einfachen Schritten',
      subtitle:
        'Der Start mit IPTV PRO dauert unter fünf Minuten und erfordert keine Vorkenntnisse.',
      step1Title: 'Tarif Wählen',
      step1Desc:
        'Wählen Sie flexible Laufzeiten ab $15/Monat für 1, 3, 6 oder 12 Monate.',
      step1Action: 'Tarife Ansehen',
      step2Title: 'Zugangsdaten Erhalten',
      step2Desc:
        'Erhalten Sie Ihre Xtream Codes und M3U-Daten innerhalb weniger Minuten per WhatsApp.',
      step2Action: 'Gratis Test Anfordern',
      step3Title: 'Sofort Streamen',
      step3Desc:
        'Melden Sie sich auf Smart TV, Firestick, Handy oder PC an und genießen Sie 28.000+ Sender.',
      step3Action: 'Installationsanleitung',
    },
    pricing: {
      kicker: 'Preise',
      titlePrefix: 'Wählen Sie Ihren ',
      titleHighlight: 'IPTV PRO Tarif',
      titleSuffix: '',
      subtitle:
        'Jeder Tarif bietet vollen Zugriff auf 28.000+ Live-Sender und 100.000+ VOD-Titel. Wählen Sie unten die Geräteanzahl.',
      connectionSingular: 'Gerät',
      connectionPlural: 'Geräte',
      mostPopular: 'Beliebteste',
      activeScreenSingular: 'aktiver Bildschirm',
      activeScreenPlural: 'aktive Bildschirme',
      getStarted: 'Jetzt Starten',
      freeTrial: 'Gratis Test',
      guaranteeNote: '7 Tage Geld-zurück-Garantie · Sofortaktivierung · Keine Vertragsbindung',
      periods: {
        1: { label: '1 Monat', unit: '/Monat' },
        3: { label: '3 Monate', unit: '/3 Mon.', savings1: '42% Sparen', savings2: '40% Sparen' },
        6: { label: '6 Monate', unit: '/6 Mon.', savings1: '58% Sparen', savings2: '53% Sparen' },
        12: {
          label: '12 Monate',
          unit: '/Jahr',
          savings1: 'Bester Preis · -67%',
          savings2: 'Bester Preis · -63%',
        },
      },
      features: [
        '28.000+ Live-IPTV-Sender',
        '100.000+ VOD Filme & Serien',
        'Live-TV & EPG-Programmguide',
        'PPV & Premium-Sportevents',
        '4K / UHD / FHD Qualität',
        'Alle Geräte Unterstützt',
        '24/7 Live-Chat-Support',
      ],
    },
    why: {
      kicker: 'Warum IPTV PRO',
      titlePrefix: 'Gebaut für ',
      titleHighlight: '4K Ohne Ruckler',
      marqueeKicker: '28.000+ Live-Sender · 100.000+ VOD',
      marqueeTitle: 'Weltweiter Live-Sport, PPV & Kino-Mediathek',
      marqueeDesc:
        'Bundesliga, Champions League, Formel 1, UFC PPV und wöchentliche 4K HDR-Kinofilme mit EPG-Guide.',
      card1Title: 'Anti-Freeze 4K Server',
      card1Desc:
        'Redundante globale Server sorgen für stabile 4K-UHD-Streams selbst bei Top-Spielen.',
      card1Meta: '99,9% Uptime · 60fps Sport',
      card2Title: '24/7 Experten-Support',
      card2Desc:
        'Echte Techniker rund um die Uhr per WhatsApp und Telegram für schnelle Einrichtung.',
      card2Action: 'WhatsApp Support',
    },
    devices: {
      kicker: 'Kompatibilität',
      titlePrefix: 'Auf ',
      titleHighlight: 'Jedem Gerät',
      subtitle:
        'Wechseln Sie mühelos zwischen Smart TV, Smartphone, Tablet oder Laptop mit Xtream- und M3U-Support.',
      guideBtn: 'Installationsanleitung Öffnen',
    },
    reviews: {
      kicker: 'Kundenbewertungen',
      titlePrefix: 'Was Unsere ',
      titleHighlight: 'Kunden Sagen',
      subtitle:
        'Verifizierte Bewertungen zufriedener Abonnenten aus Europa, Nordamerika und Australien.',
    },
    faq: {
      kicker: 'FAQ',
      titlePrefix: 'Fragen? ',
      titleHighlight: 'Antworten.',
    },
    cta: {
      kicker: 'Gratis Test',
      titlePrefix: 'Starten Sie Ihren ',
      titleHighlight: 'Gratis Test',
      titleSuffix: ' Heute',
      subtitle:
        'Testen Sie IPTV PRO 24 Stunden lang kostenlos auf Ihrem Gerät. Keine Kreditkarte erforderlich.',
      startTrial: 'Gratis Test Starten',
      whatsappSupport: 'WhatsApp Support',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO ist eine globale Streaming-Plattform mit 28.000+ Live-Sendern, 100.000+ Filmen & Serien und Ultra HD 4K Sport.',
      explore: 'Entdecken',
      subscriptions: 'Abonnements',
      freeTrial: 'Gratis Test',
      supportedDevices: 'Geräte',
      help: 'Hilfe',
      installationGuide: 'Installationsanleitung',
      faq: 'FAQ',
      contactUs: 'Kontakt',
      legalLang: 'Rechtliches & Sprache',
      privacy: 'Datenschutz',
      refund: 'Rückerstattung',
      terms: 'AGB',
      languageLabel: 'Sprache',
      privacyText:
        'Datenschutz: IPTV PRO speichert nur minimale Kontaktdaten zur Bereitstellung Ihres Zugangs.',
      refundText:
        'Rückerstattung: Alle Tarife beinhalten eine 7-tägige Geld-zurück-Garantie.',
      termsText:
        'AGB: Gleichzeitige Streams richten sich nach dem gewählten Tarif (1 oder 2 Geräte).',
      dismiss: 'Schließen',
      copyright: '© 2026 IPTV PRO. Alle Rechte vorbehalten.',
    },
    modals: {
      installTitle: 'Geräte-Installationsanleitung',
      installSubtitle:
        'In unter 5 Minuten startklar auf Smart TV, Firestick, Handy & Desktop',
      downloaderCode: 'Downloader-Code:',
      supportTitle: '24/7 Kundensupport',
      supportSubtitle:
        'Kontaktieren Sie unser Team direkt über WhatsApp oder Telegram für schnelle Hilfe',
      whatsappDesc: 'Sofort-Chat · 24/7 Live-Hilfe',
      telegramDesc: 'Direktnachricht auf Telegram',
    },
    whatsappMessages: {
      freeTrial: 'Hallo IPTV PRO, ich möchte einen kostenlosen 24-Stunden-Test anfordern.',
      support: 'Hallo IPTV PRO Support, ich brauche Hilfe.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hallo IPTV PRO, ich möchte das ${period}-Paket (${conn} ${
          conn === 1 ? 'Gerät' : 'Geräte'
        }) für ${formattedPrice} bestellen.`,
      cardTrialTemplate: (period, conn) =>
        `Hallo IPTV PRO, ich möchte einen Gratis Test für das ${period}-Paket (${conn} ${
          conn === 1 ? 'Gerät' : 'Geräte'
        }).`,
    },
  },

  pl: {
    nav: {
      howItWorks: 'Jak To Działa',
      pricing: 'Cennik',
      devices: 'Urządzenia',
      installation: 'Instalacja',
      faq: 'FAQ',
      freeTrial: 'Darmowy Test',
    },
    hero: {
      kicker: 'IPTV PRO · Na Wszystkie Urządzenia',
      titlePrefix: 'Najlepsza Usługa ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' 4K UHD',
      subtitle:
        'Oglądaj ponad 28 000 kanałów na żywo oraz 100 000 filmów i seriali w jakości 4K UHD. Płynne odtwarzanie bez buforowania.',
      choosePlan: 'Wybierz Pakiet',
      freeTrial: 'Darmowy Test',
      telegramChat: 'Czat Telegram',
      trustPrefix: 'Już od ',
      trustPrice: '$15/miesiąc',
      trustSuffix: ' · Bez umów · Anuluj kiedy chcesz',
      broadcastLabel: 'Transmisja Na Żywo 4K UHD',
    },
    stats: {
      channels: 'Kanałów Na Żywo',
      vod: 'VOD i Filmy',
      users: 'Aktywnych Widzów',
      uptime: 'Stabilność',
    },
    howItWorks: {
      kicker: 'Jak To Działa',
      titlePrefix: 'Oglądaj w ',
      titleHighlight: '3 Prostych Krokach',
      subtitle:
        'Uruchomienie IPTV PRO zajmuje mniej niż pięć minut i nie wymaga wiedzy technicznej.',
      step1Title: 'Wybierz Pakiet',
      step1Desc:
        'Wybierz elastyczne plany już od $15/miesiąc na okres 1, 3, 6 lub 12 miesięcy.',
      step1Action: 'Zobacz Pakiety',
      step2Title: 'Odbierz Dostęp',
      step2Desc:
        'Otrzymaj dane Xtream Codes i link M3U przez WhatsApp w kilka minut po potwierdzeniu.',
      step2Action: 'Zamów Test 24h',
      step3Title: 'Zacznij Oglądać',
      step3Desc:
        'Zaloguj się na Smart TV, Firestick, telefonie lub komputerze i oglądaj 28 000+ kanałów.',
      step3Action: 'Instrukcja Instalacji',
    },
    pricing: {
      kicker: 'Cennik',
      titlePrefix: 'Wybierz Swój ',
      titleHighlight: 'Pakiet IPTV PRO',
      titleSuffix: '',
      subtitle:
        'Każdy pakiet daje pełny dostęp do 28 000+ kanałów i 100 000+ VOD. Wybierz liczbę połączeń poniżej.',
      connectionSingular: 'Połączenie',
      connectionPlural: 'Połączenia',
      mostPopular: 'Najpopularniejszy',
      activeScreenSingular: 'aktywny ekran',
      activeScreenPlural: 'aktywne ekrany',
      getStarted: 'Zamów Teraz',
      freeTrial: 'Darmowy Test',
      guaranteeNote: '7-dniowa gwarancja zwrotu · Natychmiastowa aktywacja · Bez umów',
      periods: {
        1: { label: '1 Miesiąc', unit: '/mies.' },
        3: { label: '3 Miesiące', unit: '/3 mies.', savings1: 'Oszczędź 42%', savings2: 'Oszczędź 40%' },
        6: { label: '6 Miesięcy', unit: '/6 mies.', savings1: 'Oszczędź 58%', savings2: 'Oszczędź 53%' },
        12: {
          label: '12 Miesięcy',
          unit: '/rok',
          savings1: 'Najlepsza Oferta · -67%',
          savings2: 'Najlepsza Oferta · -63%',
        },
      },
      features: [
        '28 000+ Kanałów IPTV Na Żywo',
        '100 000+ Filmów i Seriali VOD',
        'TV Na Żywo i Przewodnik EPG',
        'Wydarzenia PPV i Sport Premium',
        'Jakość 4K / UHD / FHD',
        'Wsparcie Wszystkich Urządzeń',
        'Wsparcie Techniczne 24/7',
      ],
    },
    why: {
      kicker: 'Dlaczego IPTV PRO',
      titlePrefix: 'Stworzone dla ',
      titleHighlight: '4K Bez Zacięć',
      marqueeKicker: '28 000+ Kanałów Live · 100 000+ VOD',
      marqueeTitle: 'Sport Na Żywo, Gale PPV i Biblioteka Kina',
      marqueeDesc:
        'Największe ligi piłkarskie, Formuła 1, gale UFC PPV oraz cotygodniowe premiery 4K HDR z przewodnikiem EPG.',
      card1Title: 'Serwery Anti-Freeze 4K',
      card1Desc:
        'Globalna sieć serwerów zapewnia stabilny obraz 4K UHD nawet podczas najważniejszych transmisji.',
      card1Meta: '99,9% Uptime · Sport 60fps',
      card2Title: 'Pomoc Specjalistów 24/7',
      card2Desc:
        'Zespół techniczny dostępny całą dobę na WhatsApp i Telegramie pomoże w konfiguracji.',
      card2Action: 'Wsparcie WhatsApp',
    },
    devices: {
      kicker: 'Kompatybilność',
      titlePrefix: 'Oglądaj na ',
      titleHighlight: 'Każdym Urządzeniu',
      subtitle:
        'Przełączaj się swobodnie między Smart TV, smartfonem, tabletem czy laptopem dzięki wsparciu Xtream i M3U.',
      guideBtn: 'Otwórz Instrukcję Instalacji',
    },
    reviews: {
      kicker: 'Opinie Klientów',
      titlePrefix: 'Co Mówią ',
      titleHighlight: 'Nasi Klienci',
      subtitle: 'Sprawdzone opinie subskrybentów z Europy, Ameryki Północnej i Australii.',
    },
    faq: {
      kicker: 'FAQ',
      titlePrefix: 'Pytania? ',
      titleHighlight: 'Odpowiedzi.',
    },
    cta: {
      kicker: 'Darmowy Test',
      titlePrefix: 'Rozpocznij ',
      titleHighlight: 'Darmowy Test',
      titleSuffix: ' Już Dziś',
      subtitle:
        'Przetestuj IPTV PRO całkowicie za darmo przez 24 godziny na swoim urządzeniu. Bez karty płatniczej.',
      startTrial: 'Rozpocznij Darmowy Test',
      whatsappSupport: 'Wsparcie WhatsApp',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO to globalna platforma streamingowa oferująca 28 000+ kanałów TV na żywo, 100 000+ filmów i seriali oraz sport w 4K Ultra HD.',
      explore: 'Odkryj',
      subscriptions: 'Subskrypcje',
      freeTrial: 'Darmowy Test',
      supportedDevices: 'Urządzenia',
      help: 'Pomoc',
      installationGuide: 'Instrukcja Instalacji',
      faq: 'FAQ',
      contactUs: 'Kontakt',
      legalLang: 'Prawne i Język',
      privacy: 'Polityka Prywatności',
      refund: 'Polityka Zwrotów',
      terms: 'Regulamin',
      languageLabel: 'Język',
      privacyText:
        'Prywatność: IPTV PRO gromadzi wyłącznie minimalne dane niezbędne do dostarczenia dostępu.',
      refundText:
        'Zwroty: Wszystkie pakiety 1, 3, 6 i 12-miesięczne objęte są 7-dniową gwarancją zwrotu.',
      termsText:
        'Regulamin: Liczba jednoczesnych ekranów odpowiada wybranemu pakietowi (1 lub 2 urządzenia).',
      dismiss: 'Zamknij',
      copyright: '© 2026 IPTV PRO. Wszelkie prawa zastrzeżone.',
    },
    modals: {
      installTitle: 'Instrukcja Instalacji',
      installSubtitle:
        'Gotowe w mniej niż 5 minut na Smart TV, Firestick, telefonie i komputerze',
      downloaderCode: 'Kod Downloader:',
      supportTitle: 'Wsparcie Klienta 24/7',
      supportSubtitle:
        'Skontaktuj się bezpośrednio na WhatsApp lub Telegramie po natychmiastową pomoc',
      whatsappDesc: 'Szybki czat · Pomoc 24/7',
      telegramDesc: 'Wiadomość na Telegramie',
    },
    whatsappMessages: {
      freeTrial: 'Cześć IPTV PRO, chciałbym zamówić 24-godzinny darmowy test.',
      support: 'Cześć wsparcie IPTV PRO, potrzebuję pomocy.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Cześć IPTV PRO, chcę wykupić pakiet ${period} (${conn} ${
          conn === 1 ? 'Połączenie' : 'Połączenia'
        }) za ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Cześć IPTV PRO, proszę o Darmowy Test dla pakietu ${period} (${conn} ${
          conn === 1 ? 'Połączenie' : 'Połączenia'
        }).`,
    },
  },

  no: {
    nav: {
      howItWorks: 'Slik Fungerer Det',
      pricing: 'Priser',
      devices: 'Enheter',
      installation: 'Installasjon',
      faq: 'FAQ',
      freeTrial: 'Gratis Prøve',
    },
    hero: {
      kicker: 'IPTV PRO · Fungerer På Alle Enheter',
      titlePrefix: 'Beste ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' Strømmetjeneste',
      subtitle:
        'Strøm 28 000+ direktesendte kanaler og 100 000+ filmer og serier i krystallklar 4K UHD. Bygget for avspilling uten hakking.',
      choosePlan: 'Velg Abonnement',
      freeTrial: 'Gratis Prøve',
      telegramChat: 'Telegram Chat',
      trustPrefix: 'Fra ',
      trustPrice: '$15/mnd',
      trustSuffix: ' · Ingen binding · Avslutt når som helst',
      broadcastLabel: '4K UHD Direktesending',
    },
    stats: {
      channels: 'Direktekanaler',
      vod: 'VOD & Filmer',
      users: 'Aktive Brukere',
      uptime: 'Oppetid',
    },
    howItWorks: {
      kicker: 'Slik Fungerer Det',
      titlePrefix: 'Se TV på ',
      titleHighlight: '3 Enkle Steg',
      subtitle:
        'Kom i gang med IPTV PRO på under fem minutter uten teknisk erfaring.',
      step1Title: 'Velg Ditt Abonnement',
      step1Desc:
        'Velg fleksible planer fra $15/mnd over 1, 3, 6 eller 12 måneder.',
      step1Action: 'Se Priser',
      step2Title: 'Få Din Konto',
      step2Desc:
        'Motta Xtream Codes og M3U-detaljer direkte på WhatsApp innen få minutter.',
      step2Action: 'Be Om Gratis Prøve',
      step3Title: 'Start Strømming',
      step3Desc:
        'Logg inn på Smart TV, Firestick, mobil eller PC og strøm 28 000+ kanaler med én gang.',
      step3Action: 'Se Oppsettguide',
    },
    pricing: {
      kicker: 'Priser',
      titlePrefix: 'Velg Din ',
      titleHighlight: 'IPTV PRO Plan',
      titleSuffix: '',
      subtitle:
        'Alle planer gir full tilgang til 28 000+ direktekanaler og 100 000+ VOD-titler. Velg antall tilkoblinger nedenfor.',
      connectionSingular: 'Tilkobling',
      connectionPlural: 'Tilkoblinger',
      mostPopular: 'Mest Populær',
      activeScreenSingular: 'aktiv skjerm',
      activeScreenPlural: 'aktive skjermer',
      getStarted: 'Kom I Gang',
      freeTrial: 'Gratis Prøve',
      guaranteeNote: '7 Dagers Åpent Kjøp · Umiddelbar Aktivering · Ingen Bindingstid',
      periods: {
        1: { label: '1 Måned', unit: '/mnd' },
        3: { label: '3 Måneder', unit: '/3 mnd', savings1: 'Spar 42%', savings2: 'Spar 40%' },
        6: { label: '6 Måneder', unit: '/6 mnd', savings1: 'Spar 58%', savings2: 'Spar 53%' },
        12: {
          label: '12 Måneder',
          unit: '/år',
          savings1: 'Beste Verdi · Spar 67%',
          savings2: 'Beste Verdi · Spar 63%',
        },
      },
      features: [
        '28 000+ Direkte IPTV-kanaler',
        '100 000+ Filmer & Serier VOD',
        'Direkte TV & EPG-guide',
        'PPV & Premium Sportsendinger',
        '4K / UHD / FHD Kvalitet',
        'Støtter Alle Enheter',
        '24/7 Kundestøtte',
      ],
    },
    why: {
      kicker: 'Hvorfor IPTV PRO',
      titlePrefix: 'Bygget for ',
      titleHighlight: '4K Uten Buffering',
      marqueeKicker: '28 000+ Direktekanaler · 100 000+ VOD',
      marqueeTitle: 'Global Direkte Sport, PPV & Filmbibliotek',
      marqueeDesc:
        'Alle store fotballigaer, Formel 1, UFC PPV og ukentlige 4K HDR-filmer med flere lydspor og EPG-guide.',
      card1Title: 'Anti-Freeze 4K Servere',
      card1Desc:
        'Globale servere holder 4K UHD-strømmer stabile selv under de største kampene.',
      card1Meta: '99,9% Oppetid · 60fps Sport',
      card2Title: '24/7 Spesialiststøtte',
      card2Desc:
        'Ekte teknikere tilgjengelig døgnet rundt via WhatsApp og Telegram for rask hjelp.',
      card2Action: 'WhatsApp Support',
    },
    devices: {
      kicker: 'Kompatibilitet',
      titlePrefix: 'Se på ',
      titleHighlight: 'Hvilken Som Helst Enhet',
      subtitle:
        'Bytt sømløst mellom Smart TV, mobil, nettbrett eller datamaskin med full Xtream- og M3U-støtte.',
      guideBtn: 'Åpne Installasjonsguide',
    },
    reviews: {
      kicker: 'Kundeomtaler',
      titlePrefix: 'Hva Våre ',
      titleHighlight: 'Kunder Sier',
      subtitle:
        'Verifiserte tilbakemeldinger fra abonnenter i Europa, Nord-Amerika og Australia.',
    },
    faq: {
      kicker: 'FAQ',
      titlePrefix: 'Spørsmål? ',
      titleHighlight: 'Svar.',
    },
    cta: {
      kicker: 'Gratis Prøve',
      titlePrefix: 'Start Din ',
      titleHighlight: 'Gratis Prøveperiode',
      titleSuffix: ' I Dag',
      subtitle:
        'Test IPTV PRO helt gratis i 24 timer på din favorittenhet. Ingen kredittkort nødvendig.',
      startTrial: 'Start Gratis Prøve',
      whatsappSupport: 'WhatsApp Support',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO er en global strømmeplattform som leverer 28 000+ direkte TV-kanaler, 100 000+ filmer og serier og Ultra HD 4K sport.',
      explore: 'Utforsk',
      subscriptions: 'Abonnementer',
      freeTrial: 'Gratis Prøve',
      supportedDevices: 'Støttede Enheter',
      help: 'Hjelp',
      installationGuide: 'Installasjonsguide',
      faq: 'FAQ',
      contactUs: 'Kontakt Oss',
      legalLang: 'Juridisk & Språk',
      privacy: 'Personvern',
      refund: 'Refusjon',
      terms: 'Vilkår',
      languageLabel: 'Språk',
      privacyText:
        'Personvern: IPTV PRO samler kun inn minimale detaljer for å levere strømmetilgangen din.',
      refundText: 'Refusjon: Alle 1, 3, 6 og 12 måneders planer inkluderer 7 dagers garanti.',
      termsText:
        'Vilkår: Antall samtidige strømmer samsvarer med valgt abonnement (1 eller 2 enheter).',
      dismiss: 'Lukk',
      copyright: '© 2026 IPTV PRO. Alle rettigheter reservert.',
    },
    modals: {
      installTitle: 'Installasjonsguide for Enheter',
      installSubtitle:
        'Klar på under 5 minutter på Smart TV, Firestick, Mobil & Desktop',
      downloaderCode: 'Downloader-kode:',
      supportTitle: '24/7 Kundestøtte',
      supportSubtitle:
        'Kontakt oss direkte på WhatsApp eller Telegram for umiddelbar hjelp',
      whatsappDesc: 'Direkte chat · 24/7 Hjelp',
      telegramDesc: 'Direkte melding på Telegram',
    },
    whatsappMessages: {
      freeTrial: 'Hei IPTV PRO, jeg vil gjerne be om en 24-timers gratis prøveperiode.',
      support: 'Hei IPTV PRO Support, jeg trenger hjelp.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hei IPTV PRO, jeg vil bestille ${period}-planen (${conn} ${
          conn === 1 ? 'Tilkobling' : 'Tilkoblinger'
        }) for ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Hei IPTV PRO, jeg ønsker en Gratis Prøve for ${period}-planen (${conn} ${
          conn === 1 ? 'Tilkobling' : 'Tilkoblinger'
        }).`,
    },
  },

  sv: {
    nav: {
      howItWorks: 'Så Fungerar Det',
      pricing: 'Priser',
      devices: 'Enheter',
      installation: 'Installation',
      faq: 'FAQ',
      freeTrial: 'Gratis Prov',
    },
    hero: {
      kicker: 'IPTV PRO · Fungerar På Alla Enheter',
      titlePrefix: 'Bästa ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' Streamingtjänsten',
      subtitle:
        'Streama 28 000+ livekanaler och 100 000+ filmer & serier i kristallklar 4K UHD. Byggd för uppspelning utan lagg.',
      choosePlan: 'Välj Ditt Paket',
      freeTrial: 'Gratis Prov',
      telegramChat: 'Telegram Chatt',
      trustPrefix: 'Från ',
      trustPrice: '$15/mån',
      trustSuffix: ' · Ingen bindningstid · Avsluta när som helst',
      broadcastLabel: '4K UHD Direktsändning',
    },
    stats: {
      channels: 'Livekanaler',
      vod: 'VOD & Filmer',
      users: 'Aktiva Användare',
      uptime: 'Drifttid',
    },
    howItWorks: {
      kicker: 'Så Fungerar Det',
      titlePrefix: 'Titta i ',
      titleHighlight: '3 Enkla Steg',
      subtitle:
        'Att komma igång med IPTV PRO tar mindre än fem minuter utan tekniska kunskaper.',
      step1Title: 'Välj Ditt Paket',
      step1Desc:
        'Bläddra bland flexibla paket från $15/mån för 1, 3, 6 eller 12 månader.',
      step1Action: 'Jämför Paket',
      step2Title: 'Få Ditt Konto',
      step2Desc:
        'Få dina Xtream Codes och M3U-uppgifter direkt via WhatsApp inom några minuter.',
      step2Action: 'Begär Gratis Prov',
      step3Title: 'Börja Titta',
      step3Desc:
        'Logga in på Smart TV, Firestick, mobil eller dator och streama 28 000+ kanaler direkt.',
      step3Action: 'Visa Installationsguide',
    },
    pricing: {
      kicker: 'Priser',
      titlePrefix: 'Välj Ditt ',
      titleHighlight: 'IPTV PRO Paket',
      titleSuffix: '',
      subtitle:
        'Alla paket ger full tillgång till 28 000+ livekanaler och 100 000+ VOD-titlar. Välj antal anslutningar nedan.',
      connectionSingular: 'Anslutning',
      connectionPlural: 'Anslutningar',
      mostPopular: 'Mest Populär',
      activeScreenSingular: 'aktiv skärm',
      activeScreenPlural: 'aktiva skärmar',
      getStarted: 'Kom Igång',
      freeTrial: 'Gratis Prov',
      guaranteeNote: '7 Dagars Öppet Köp · Direkt Aktivering · Inga Kontrakt',
      periods: {
        1: { label: '1 Månad', unit: '/mån' },
        3: { label: '3 Månader', unit: '/3 mån', savings1: 'Spara 42%', savings2: 'Spara 40%' },
        6: { label: '6 Månader', unit: '/6 mån', savings1: 'Spara 58%', savings2: 'Spara 53%' },
        12: {
          label: '12 Månader',
          unit: '/år',
          savings1: 'Bästa Värde · Spara 67%',
          savings2: 'Bästa Värde · Spara 63%',
        },
      },
      features: [
        '28 000+ Live IPTV-kanaler',
        '100 000+ Filmer & Serier VOD',
        'Live TV & EPG-guide',
        'PPV & Premium Sport',
        '4K / UHD / FHD Kvalitet',
        'Stöd för Alla Enheter',
        '24/7 Live Support',
      ],
    },
    why: {
      kicker: 'Varför IPTV PRO',
      titlePrefix: 'Byggd för ',
      titleHighlight: '4K Utan Buffring',
      marqueeKicker: '28 000+ Livekanaler · 100 000+ VOD',
      marqueeTitle: 'Global Livesport, PPV-Event & Filmbibliotek',
      marqueeDesc:
        'Alla stora fotbollsligor, Formel 1, UFC PPV och veckovisa 4K HDR-premiärer med flera ljudspår och EPG.',
      card1Title: 'Anti-Freeze 4K Servrar',
      card1Desc:
        'Globala servrar håller 4K UHD-strömmar stabila även under de största matcherna.',
      card1Meta: '99,9% Upptid · 60fps Sport',
      card2Title: '24/7 Expertsupport',
      card2Desc:
        'Riktiga tekniker tillgängliga dygnet runt via WhatsApp och Telegram för snabb hjälp.',
      card2Action: 'WhatsApp Support',
    },
    devices: {
      kicker: 'Kompatibilitet',
      titlePrefix: 'Titta på ',
      titleHighlight: 'Valfri Enhet',
      subtitle:
        'Växla enkelt mellan Smart TV, mobil, surfplatta eller dator med fullt stöd för Xtream och M3U.',
      guideBtn: 'Öppna Installationsguide',
    },
    reviews: {
      kicker: 'Kundomdömen',
      titlePrefix: 'Vad Våra ',
      titleHighlight: 'Kunder Säger',
      subtitle:
        'Verifierade omdömen från prenumeranter i Europa, Nordamerika och Australien.',
    },
    faq: {
      kicker: 'FAQ',
      titlePrefix: 'Frågor? ',
      titleHighlight: 'Svar.',
    },
    cta: {
      kicker: 'Gratis Prov',
      titlePrefix: 'Starta Ditt ',
      titleHighlight: 'Gratis Prov',
      titleSuffix: ' Idag',
      subtitle:
        'Testa IPTV PRO helt gratis i 24 timmar på din favoritenhet. Inget kreditkort krävs.',
      startTrial: 'Starta Gratis Prov',
      whatsappSupport: 'WhatsApp Support',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO är en global streamingplattform med 28 000+ livekanaler, 100 000+ filmer och serier samt Ultra HD 4K sport.',
      explore: 'Utforska',
      subscriptions: 'Prenumerationer',
      freeTrial: 'Gratis Prov',
      supportedDevices: 'Enheter',
      help: 'Hjälp',
      installationGuide: 'Installationsguide',
      faq: 'FAQ',
      contactUs: 'Kontakta Oss',
      legalLang: 'Juridik & Språk',
      privacy: 'Integritetspolicy',
      refund: 'Återbetalning',
      terms: 'Villkor',
      languageLabel: 'Språk',
      privacyText:
        'Integritet: IPTV PRO samlar endast in minimala uppgifter för att leverera ditt abonnemang.',
      refundText:
        'Återbetalning: Alla 1, 3, 6 och 12-månaderspaket inkluderar 7 dagars öppet köp.',
      termsText:
        'Villkor: Samtidiga strömmar matchar ditt valda paket (1 eller 2 enheter).',
      dismiss: 'Stäng',
      copyright: '© 2026 IPTV PRO. Alla rättigheter förbehållna.',
    },
    modals: {
      installTitle: 'Installationsguide för Enheter',
      installSubtitle:
        'Redo på under 5 minuter på Smart TV, Firestick, Mobil & Dator',
      downloaderCode: 'Downloader-kod:',
      supportTitle: '24/7 Kundsupport',
      supportSubtitle:
        'Kontakta vårt team direkt på WhatsApp eller Telegram för omedelbar hjälp',
      whatsappDesc: 'Direktchatt · 24/7 Hjälp',
      telegramDesc: 'Direktmeddelande på Telegram',
    },
    whatsappMessages: {
      freeTrial: 'Hej IPTV PRO, jag vill begära en 24-timmars gratis provperiod.',
      support: 'Hej IPTV PRO Support, jag behöver hjälp.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hej IPTV PRO, jag vill beställa ${period}-paketet (${conn} ${
          conn === 1 ? 'Anslutning' : 'Anslutningar'
        }) för ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Hej IPTV PRO, jag vill ha en Gratis Provperiod för ${period}-paketet (${conn} ${
          conn === 1 ? 'Anslutning' : 'Anslutningar'
        }).`,
    },
  },

  fi: {
    nav: {
      howItWorks: 'Näin Se Toimii',
      pricing: 'Hinnat',
      devices: 'Laitteet',
      installation: 'Asennus',
      faq: 'UKK',
      freeTrial: 'Ilmainen Kokeilu',
    },
    hero: {
      kicker: 'IPTV PRO · Toimii Kaikilla Laitteilla',
      titlePrefix: 'Paras ',
      titleHighlight: 'IPTV PRO',
      titleSuffix: ' Suoratoistopalvelu',
      subtitle:
        'Katso 28 000+ suoraa kanavaa ja 100 000+ elokuvaa ja sarjaa kristallinkirkkaalla 4K UHD -laadulla ilman puskurointia.',
      choosePlan: 'Valitse Paketti',
      freeTrial: 'Ilmainen Kokeilu',
      telegramChat: 'Telegram Chat',
      trustPrefix: 'Alkaen ',
      trustPrice: '$15/kk',
      trustSuffix: ' · Ei sitoutumista · Peruuta milloin vain',
      broadcastLabel: '4K UHD Suora Lähetys',
    },
    stats: {
      channels: 'Suoraa Kanavaa',
      vod: 'VOD & Elokuvat',
      users: 'Aktiivista Käyttäjää',
      uptime: 'Toimintavarmuus',
    },
    howItWorks: {
      kicker: 'Näin Se Toimii',
      titlePrefix: 'Katso ',
      titleHighlight: '3 Helpolla Vaiheella',
      subtitle:
        'IPTV PRO:n käyttöönotto kestää alle viisi minuuttia ilman teknistä osaamista.',
      step1Title: 'Valitse Paketti',
      step1Desc:
        'Selaa joustavia paketteja alkaen $15/kk – 1, 3, 6 tai 12 kuukauden tilauksina.',
      step1Action: 'Vertaa Paketteja',
      step2Title: 'Saat Tunnukset Heti',
      step2Desc:
        'Saat Xtream Codes- ja M3U-tunnukset suoraan WhatsAppissa muutamassa minuutissa.',
      step2Action: 'Pyydä Kokeilujakso',
      step3Title: 'Aloita Katselu',
      step3Desc:
        'Kirjaudu Smart TV:llä, Firestickillä, puhelimella tai tietokoneella ja nauti 28 000+ kanavasta.',
      step3Action: 'Katso Asennusopas',
    },
    pricing: {
      kicker: 'Hinnoittelu',
      titlePrefix: 'Valitse ',
      titleHighlight: 'IPTV PRO Paketti',
      titleSuffix: '',
      subtitle:
        'Kaikki paketit sisältävät täyden pääsyn 28 000+ kanavaan ja 100 000+ VOD-nimikkeeseen. Valitse laitemäärä alta.',
      connectionSingular: 'Laite',
      connectionPlural: 'Laitetta',
      mostPopular: 'Suosituin',
      activeScreenSingular: 'aktiivinen ruutu',
      activeScreenPlural: 'aktiivista ruutua',
      getStarted: 'Tilaa Nyt',
      freeTrial: 'Ilmainen Kokeilu',
      guaranteeNote: '7 Päivän Rahat Takaisin -Takuu · Välitön Aktivointi · Ei Määräaikaisuutta',
      periods: {
        1: { label: '1 Kuukausi', unit: '/kk' },
        3: { label: '3 Kuukautta', unit: '/3 kk', savings1: 'Säästä 42%', savings2: 'Säästä 40%' },
        6: { label: '6 Kuukautta', unit: '/6 kk', savings1: 'Säästä 58%', savings2: 'Säästä 53%' },
        12: {
          label: '12 Kuukautta',
          unit: '/vuosi',
          savings1: 'Paras Arvo · Säästä 67%',
          savings2: 'Paras Arvo · Säästä 63%',
        },
      },
      features: [
        '28 000+ Suoraa IPTV-kanavaa',
        '100 000+ VOD Elokuvaa & Sarjaa',
        'Suora TV & EPG-ohjelmaopas',
        'PPV & Huippu-urheilu',
        '4K / UHD / FHD Laatu',
        'Tukee Kaikkia Laitteita',
        '24/7 Live-tuki',
      ],
    },
    why: {
      kicker: 'Miksi IPTV PRO',
      titlePrefix: 'Suunniteltu ',
      titleHighlight: 'Pätkimättömään 4K:hon',
      marqueeKicker: '28 000+ Kanavaa · 100 000+ VOD',
      marqueeTitle: 'Maailmanlaajuinen Urheilu, PPV & Elokuvakirjasto',
      marqueeDesc:
        'Kaikki suurimmat jalkapallosarjat, Formula 1, UFC PPV ja viikoittaiset 4K HDR -uutuudet EPG-oppaalla.',
      card1Title: 'Anti-Freeze 4K Palvelimet',
      card1Desc:
        'Globaali palvelinverkko pitää 4K UHD -lähetykset vakaina myös suurimpien otteluiden aikana.',
      card1Meta: '99,9% Käytettävyys · 60fps Urheilu',
      card2Title: '24/7 Asiantuntijatuki',
      card2Desc:
        'Oikeat asiantuntijat tavoitettavissa ympäri vuorokauden WhatsAppissa ja Telegramissa.',
      card2Action: 'WhatsApp Tuki',
    },
    devices: {
      kicker: 'Yhteensopivuus',
      titlePrefix: 'Katso ',
      titleHighlight: 'Millä Laitteella Tahansa',
      subtitle:
        'Vaihda saumattomasti Smart TV:n, puhelimen, tabletin tai tietokoneen välillä Xtream- ja M3U-tuella.',
      guideBtn: 'Avaa Asennusopas',
    },
    reviews: {
      kicker: 'Asiakaspalaute',
      titlePrefix: 'Mitä ',
      titleHighlight: 'Asiakkaamme Sanovat',
      subtitle:
        'Vahvistettuja kokemuksia tilaajilta Euroopasta, Pohjois-Amerikasta ja Australiasta.',
    },
    faq: {
      kicker: 'UKK',
      titlePrefix: 'Kysymyksiä? ',
      titleHighlight: 'Vastauksia.',
    },
    cta: {
      kicker: 'Ilmainen Kokeilu',
      titlePrefix: 'Aloita ',
      titleHighlight: 'Ilmainen Kokeilu',
      titleSuffix: ' Tänään',
      subtitle:
        'Testaa IPTV PRO -palvelua täysin ilmaiseksi 24 tuntia omalla laitteellasi. Ei luottokorttia.',
      startTrial: 'Aloita Ilmainen Kokeilu',
      whatsappSupport: 'WhatsApp Tuki',
      telegram: 'Telegram',
    },
    footer: {
      about:
        'IPTV PRO on maailmanlaajuinen suoratoistoalusta, joka tarjoaa 28 000+ suoraa TV-kanavaa, 100 000+ elokuvaa ja sarjaa sekä Ultra HD 4K -urheilua.',
      explore: 'Tutki',
      subscriptions: 'Tilaukset',
      freeTrial: 'Ilmainen Kokeilu',
      supportedDevices: 'Tuetut Laitteet',
      help: 'Apua',
      installationGuide: 'Asennusopas',
      faq: 'UKK',
      contactUs: 'Ota Yhteyttä',
      legalLang: 'Ehdot & Kieli',
      privacy: 'Tietosuoja',
      refund: 'Palautusehdot',
      terms: 'Käyttöehdot',
      languageLabel: 'Kieli',
      privacyText:
        'Tietosuoja: IPTV PRO kerää vain välttämättömät tiedot tilauksesi toimittamiseen.',
      refundText:
        'Palautukset: Kaikki 1, 3, 6 ja 12 kk paketit sisältävät 7 päivän rahat takaisin -takuun.',
      termsText:
        'Käyttöehdot: Samanaikaisten laitteiden määrä vastaa valittua pakettia (1 tai 2 laitetta).',
      dismiss: 'Sulje',
      copyright: '© 2026 IPTV PRO. Kaikki oikeudet pidätetään.',
    },
    modals: {
      installTitle: 'Laitteiden Asennusopas',
      installSubtitle:
        'Käyttövalmis alle 5 minuutissa Smart TV:llä, Firestickillä, mobiilissa ja tietokoneella',
      downloaderCode: 'Downloader-koodi:',
      supportTitle: '24/7 Asiakastuki',
      supportSubtitle:
        'Ota suoraan yhteyttä WhatsAppissa tai Telegramissa saadaksesi välitöntä apua',
      whatsappDesc: 'Välitön chat · 24/7 Tuki',
      telegramDesc: 'Suora viesti Telegramissa',
    },
    whatsappMessages: {
      freeTrial: 'Hei IPTV PRO, haluaisin pyytää 24 tunnin ilmaisen kokeilujakson.',
      support: 'Hei IPTV PRO Tuki, tarvitsen apua.',
      orderTemplate: (period, conn, formattedPrice) =>
        `Hei IPTV PRO, haluan tilata ${period} paketin (${conn} ${
          conn === 1 ? 'Laite' : 'Laitetta'
        }) hintaan ${formattedPrice}.`,
      cardTrialTemplate: (period, conn) =>
        `Hei IPTV PRO, haluaisin ilmaisen kokeilun paketille ${period} (${conn} ${
          conn === 1 ? 'Laite' : 'Laitetta'
        }).`,
    },
  },
};
