export type LanguageCode = "en" | "ar" | "ur" | "fr" | "id";

export type LanguageMeta = {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  dir: "ltr" | "rtl";
};

export const LANGUAGES: LanguageMeta[] = [
  { code: "en", shortLabel: "EN", nativeName: "English", dir: "ltr" },
  { code: "ar", shortLabel: "AR", nativeName: "العربية", dir: "rtl" },
  { code: "ur", shortLabel: "UR", nativeName: "اردو", dir: "rtl" },
  { code: "fr", shortLabel: "FR", nativeName: "Français", dir: "ltr" },
  { code: "id", shortLabel: "ID", nativeName: "Bahasa Indonesia", dir: "ltr" },
];

export type SiteCopy = {
  meta: {
    title: string;
  };
  nav: {
    brand: string;
    menuText: string;
    closeText: string;
    languageLabel: string;
    ctaText: string;
    links: {
      about: string;
      amenities: string;
      rooms: string;
      reviews: string;
      faq: string;
      contact: string;
    };
  };
  hero: {
    title: string;
    script: string;
    labelLeft: string;
    labelRight: string;
    marquee: [string, string, string];
    ctaText: string;
  };
  flight: {
    ariaLabel: string;
    items: [
      { label: string; title: string; description: string },
      { label: string; title: string; description: string },
    ];
  };
  about: {
    title: string;
    label: string;
    placeTitle: string;
    description: string;
    note: string;
    prevPhotoLabel: string;
    nextPhotoLabel: string;
  };
  amenities: {
    title: string;
    items: Array<{
      name: string;
      price: string;
      description: string;
    }>;
  };
  rooms: {
    title: string;
    script: string;
    prevLabel: string;
    nextLabel: string;
    ofLabel: string;
    items: Array<{
      name: string;
      price: string;
      period: string;
      description: string;
      specs: Array<{ label: string; value: string }>;
      ctaText: string;
    }>;
  };
  reviews: {
    ariaLabel: string;
    items: Array<{
      quote: string;
      name: string;
      role: string;
    }>;
  };
  faq: {
    title: string;
    script: string;
    ctaText: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  contact: {
    title: string;
    script: string;
    openTitle: string;
    nameLabel: string;
    emailLabel: string;
    dayLabel: string;
    timeLabel: string;
    messageLabel: string;
    submitText: string;
    sentText: string;
    sendingText: string;
    errorText: string;
    openMapsText: string;
  };
  footer: {
    hotelColumnTitle: string;
    guestInfoColumnTitle: string;
    stayQuestionsText: string;
    sendInquiryText: string;
    toTopText: string;
    legal: string;
    languageHeading: string;
  };
};

export const TRANSLATIONS: Record<LanguageCode, SiteCopy> = {
  en: {
    meta: {
      title: "Manasek Al Bait Hotel | Makkah Hotel near Haram",
    },
    nav: {
      brand: "Manasek Al Bait Hotel",
      menuText: "Menu",
      closeText: "Close",
      languageLabel: "Language",
      ctaText: "Send an inquiry",
      links: {
        about: "About",
        amenities: "Amenities",
        rooms: "Rooms",
        reviews: "Reviews",
        faq: "FAQ",
        contact: "Contact",
      },
    },
    hero: {
      title: "Manasek Al Bait",
      script: "Makkah",
      labelLeft: "Ibrahim Al Khalil",
      labelRight: "Near the Haram",
      marquee: ["In Jarham", "Near Haram", "Quiet rooms"],
      ctaText: "Send an inquiry",
    },
    flight: {
      ariaLabel: "Why Manasek Al Bait Hotel",
      items: [
        {
          label: "The suites",
          title: "Quiet space after prayers.",
          description:
            "Cool, spotless rooms thoughtfully arranged for unhurried rest, privacy, and peace of mind.",
        },
        {
          label: "The lobby",
          title: "Ready for every arrival.",
          description:
            "Attentive reception, local directions, and smooth check-in for solo pilgrims and families.",
        },
      ],
    },
    about: {
      title: "A calm Makkah base",
      label: "Ibrahim Al Khalil, Jarham, Makkah 24233",
      placeTitle: "Jarham, Makkah",
      description:
        "Located on Ibrahim Al Khalil in Jarham, Manasek Al Bait Hotel offers pilgrims a calm base near the Haram, with clear communication, warm service, and practical comfort.",
      note: "A quiet pause in Makkah",
      prevPhotoLabel: "Previous photo",
      nextPhotoLabel: "Next photo",
    },
    amenities: {
      title: "Comfort between prayers",
      items: [
        {
          name: "City views",
          price: "Included",
          description: "Look out over the surrounding streets of Makkah.",
        },
        {
          name: "Spacious suites",
          price: "On inquiry",
          description: "Room to rest comfortably alone or with family.",
        },
        {
          name: "Prayer areas",
          price: "Included",
          description: "Dedicated spaces set aside for daily prayers.",
        },
        {
          name: "Concierge desk",
          price: "Included",
          description: "Help with local directions, transport, and stay requests.",
        },
        {
          name: "On-site dining",
          price: "On site",
          description: "Local and international dishes served daily.",
        },
        {
          name: "Quiet lounge",
          price: "Included",
          description: "A calm indoor space to sit and reflect.",
        },
        {
          name: "Free Wi-Fi",
          price: "Complimentary",
          description: "Stay in touch with family back home.",
        },
      ],
    },
    rooms: {
      title: "Makkah guest rooms",
      script: "rest",
      prevLabel: "Previous",
      nextLabel: "Next",
      ofLabel: "of",
      items: [
        {
          name: "Double Room",
          price: "By quote",
          period: "per night",
          description:
            "A quiet room for two with a double bed, air conditioning, wall TV, mini fridge, kettle, and wardrobe for calm rest between prayers.",
          specs: [
            { label: "Guests", value: "2" },
            { label: "Beds", value: "1 double bed" },
            { label: "Bath", value: "Private" },
          ],
          ctaText: "Send inquiry",
        },
        {
          name: "Triple Room",
          price: "By quote",
          period: "per night",
          description:
            "Comfortable space for three pilgrims with three single beds, padded headboard lighting, crisp linens, and dark wood finishes.",
          specs: [
            { label: "Guests", value: "3" },
            { label: "Beds", value: "3 single beds" },
            { label: "Bath", value: "Private" },
          ],
          ctaText: "Ask about room",
        },
        {
          name: "Quadruple Room",
          price: "By quote",
          period: "per night",
          description:
            "Spacious room for four pilgrims with four single beds, sage bed runners, rolled towels, floor mats with slippers, and full-length curtains.",
          specs: [
            { label: "Guests", value: "4" },
            { label: "Beds", value: "4 single beds" },
            { label: "Bath", value: "Private" },
          ],
          ctaText: "Send inquiry",
        },
        {
          name: "Quintuple Room",
          price: "By quote",
          period: "per night",
          description:
            "Generous room for families and groups with five single beds, warm recessed lighting, mini fridge, kettle, and dark wood bedside tables.",
          specs: [
            { label: "Guests", value: "5" },
            { label: "Beds", value: "5 single beds" },
            { label: "Bath", value: "Private" },
          ],
          ctaText: "Request rates",
        },
        {
          name: "Guest Room",
          price: "By quote",
          period: "per night",
          description:
            "Additional room option at Manasek Al Bait Hotel. Share your travel dates and party size to confirm layout and availability.",
          specs: [
            { label: "Guests", value: "On request" },
            { label: "Beds", value: "On request" },
            { label: "Rates", value: "By quote" },
          ],
          ctaText: "Ask about room",
        },
      ],
    },
    reviews: {
      ariaLabel: "Guest reviews",
      items: [
        {
          quote:
            "The staff was welcoming throughout our stay, and being close to the Haram made daily prayers much easier.",
          name: "Chloe Sullivan",
          role: "Umrah guest",
        },
        {
          quote:
            "Our room on Ibrahim Al Khalil felt quiet and clean, and reception welcomed us smoothly upon arrival.",
          name: "James Reid",
          role: "Pilgrim and family guest",
        },
      ],
    },
    faq: {
      title: "Common stay questions",
      script: "Before you inquire",
      ctaText: "Send an inquiry",
      items: [
        {
          title: "What is the check-in time?",
          description: "Standard check-in starts at 3:00 PM.",
        },
        {
          title: "Is breakfast included?",
          description: "Yes, breakfast options are available for all guests.",
        },
        {
          title: "Are prayer areas available?",
          description:
            "Yes, we have dedicated spaces for prayer inside the hotel.",
        },
        {
          title: "How do I request a stay?",
          description:
            "Send your travel dates and guest count through the contact form below, and our team will reply with details for your stay.",
        },
        {
          title: "Can families or groups stay?",
          description:
            "Yes, share your party size and room preferences in your inquiry so our team can assist with suitable arrangements.",
        },
      ],
    },
    contact: {
      title: "Plan your stay",
      script: "welcome",
      openTitle: "Find us in Makkah",
      nameLabel: "Full name",
      emailLabel: "Email address",
      dayLabel: "Day",
      timeLabel: "Time",
      messageLabel: "Your stay inquiry",
      submitText: "Send an inquiry",
      sentText: "Thank you, we will reply soon",
      sendingText: "Sending...",
      errorText: "Not sent, please try again",
      openMapsText: "Open in Google Maps",
    },
    footer: {
      hotelColumnTitle: "Hotel",
      guestInfoColumnTitle: "Guest Info",
      stayQuestionsText: "Stay questions",
      sendInquiryText: "Send an inquiry",
      toTopText: "To top",
      legal: "© 2026 Manasek Al Bait Hotel. All rights reserved.",
      languageHeading: "Language",
    },
  },

  ar: {
    meta: {
      title: "فندق مناسك البيت | إقامة هادئة بالقرب من الحرم في مكة",
    },
    nav: {
      brand: "فندق مناسك البيت",
      menuText: "القائمة",
      closeText: "إغلاق",
      languageLabel: "اللغة",
      ctaText: "أرسل استفسارًا",
      links: {
        about: "عن الفندق",
        amenities: "المرافق",
        rooms: "الغرف",
        reviews: "الآراء",
        faq: "الأسئلة الشائعة",
        contact: "تواصل معنا",
      },
    },
    hero: {
      title: "مناسك البيت",
      script: "مكة المكرمة",
      labelLeft: "إبراهيم الخليل",
      labelRight: "بالقرب من الحرم",
      marquee: ["حي جرهم", "قرب الحرم", "غرف هادئة"],
      ctaText: "أرسل استفسارًا",
    },
    flight: {
      ariaLabel: "لماذا فندق مناسك البيت",
      items: [
        {
          label: "الأجنحة",
          title: "مساحة هادئة بعد الصلوات.",
          description:
            "غرف باردة ونظيفة مرتبة بعناية لتوفير راحة مريحة وخصوصية وهدوء بال.",
        },
        {
          label: "الاستقبال",
          title: "جاهزون لكل وصول.",
          description:
            "استقبال متعاون وإرشادات محلية وتسجيل وصول سلس للمعتمرين والعائلات.",
        },
      ],
    },
    about: {
      title: "ملاذ هادئ في مكة",
      label: "إبراهيم الخليل، جرهم، مكة 24233",
      placeTitle: "جرهم، مكة",
      description:
        "يقع فندق مناسك البيت في شارع إبراهيم الخليل بحي جرهم، ويوفر للمعتمرين والزوار إقامة هادئة بالقرب من الحرم مع تواصل واضح وخدمة دافئة وراحة عملية.",
      note: "سكينة وراحة في مكة المكرمة",
      prevPhotoLabel: "الصورة السابقة",
      nextPhotoLabel: "الصورة التالية",
    },
    amenities: {
      title: "راحة بين الصلوات",
      items: [
        {
          name: "إطلالات المدينة",
          price: "مشمول",
          description: "إطلالة على الشوارع المحيطة في مكة المكرمة.",
        },
        {
          name: "أجنحة واسعة",
          price: "عند الاستفسار",
          description: "مساحة مريحة للاستراحة بمفردك أو مع العائلة.",
        },
        {
          name: "مصلى",
          price: "مشمول",
          description: "مساحات مخصصة لأداء الصلوات اليومية.",
        },
        {
          name: "مكتب الإرشاد",
          price: "مشمول",
          description: "مساعدة في الاتجاهات المحلية والمواصلات وطلبات الإقامة.",
        },
        {
          name: "مطعم الفندق",
          price: "في الموقع",
          description: "أطباق محلية وعالمية تُقدّم يوميًا.",
        },
        {
          name: "صالة هادئة",
          price: "مشمول",
          description: "مساحة داخلية هادئة للجلوس والاسترخاء.",
        },
        {
          name: "واي فاي مجاني",
          price: "مجاني",
          description: "ابقَ على تواصل دائم مع عائلتك.",
        },
      ],
    },
    rooms: {
      title: "غرف النزلاء في مكة",
      script: "الراحة",
      prevLabel: "السابق",
      nextLabel: "التالي",
      ofLabel: "من",
      items: [
        {
          name: "غرفة مزدوجة",
          price: "حسب العرض",
          period: "لليلة",
          description:
            "غرفة هادئة لشخصين بسرير مزدوج وتكييف وتلفاز وثلاجة صغيرة وغلاية وخزانة لراحة هادئة بين الصلوات.",
          specs: [
            { label: "النزلاء", value: "2" },
            { label: "الأسرّة", value: "سرير مزدوج" },
            { label: "الحمّام", value: "خاص" },
          ],
          ctaText: "أرسل استفسارًا",
        },
        {
          name: "غرفة ثلاثية",
          price: "حسب العرض",
          period: "لليلة",
          description:
            "مساحة مريحة لثلاثة نزلاء بثلاثة أسرّة مفردة وإضاءة خلفية مبطنة ومفارش ناصعة وتشطيبات خشبية داكنة.",
          specs: [
            { label: "النزلاء", value: "3" },
            { label: "الأسرّة", value: "3 أسرّة مفردة" },
            { label: "الحمّام", value: "خاص" },
          ],
          ctaText: "اسأل عن الغرفة",
        },
        {
          name: "غرفة رباعية",
          price: "حسب العرض",
          period: "لليلة",
          description:
            "غرفة واسعة لأربعة نزلاء بأربعة أسرّة مفردة ومفارش بيضاء ومناشف مطوية ونعال وستائر كاملة.",
          specs: [
            { label: "النزلاء", value: "4" },
            { label: "الأسرّة", value: "4 أسرّة مفردة" },
            { label: "الحمّام", value: "خاص" },
          ],
          ctaText: "أرسل استفسارًا",
        },
        {
          name: "غرفة خماسية",
          price: "حسب العرض",
          period: "لليلة",
          description:
            "غرفة رحبة للعائلات والمجموعات بخمسة أسرّة مفردة وإضاءة دافئة وثلاجة صغيرة وغلاية وطاولات جانبية.",
          specs: [
            { label: "النزلاء", value: "5" },
            { label: "الأسرّة", value: "5 أسرّة مفردة" },
            { label: "الحمّام", value: "خاص" },
          ],
          ctaText: "اطلب الأسعار",
        },
        {
          name: "غرفة نزلاء",
          price: "حسب العرض",
          period: "لليلة",
          description:
            "خيار إضافي في فندق مناسك البيت. شاركنا تواريخ السفر وعدد النزلاء لتأكيد التصميم والتوفر.",
          specs: [
            { label: "النزلاء", value: "عند الطلب" },
            { label: "الأسرّة", value: "عند الطلب" },
            { label: "الأسعار", value: "حسب العرض" },
          ],
          ctaText: "اسأل عن الغرفة",
        },
      ],
    },
    reviews: {
      ariaLabel: "آراء النزلاء",
      items: [
        {
          quote:
            "كان طاقم العمل مرحبًا طوال فترة إقامتنا، والقرب من الحرم جعل أداء الصلوات اليومية أسهل بكثير.",
          name: "Chloe Sullivan",
          role: "معتمرة",
        },
        {
          quote:
            "كانت غرفتنا في شارع إبراهيم الخليل هادئة ونظيفة، واستقبلنا فريق الاستقبال بكل سلاسة عند الوصول.",
          name: "James Reid",
          role: "زائر مع العائلة",
        },
      ],
    },
    faq: {
      title: "الأسئلة الشائعة عن الإقامة",
      script: "قبل أن تستفسر",
      ctaText: "أرسل استفسارًا",
      items: [
        {
          title: "متى يبدأ وقت تسجيل الوصول؟",
          description: "يبدأ تسجيل الوصول القياسي الساعة 3:00 عصرًا.",
        },
        {
          title: "هل الإفطار مشمول؟",
          description: "نعم، تتوفر خيارات الإفطار لجميع النزلاء.",
        },
        {
          title: "هل تتوفر أماكن للصلاة؟",
          description: "نعم، لدينا مساحات مخصصة للصلاة داخل الفندق.",
        },
        {
          title: "كيف أطلب حجز إقامة؟",
          description:
            "أرسل تواريخ السفر وعدد النزلاء عبر نموذج التواصل أدناه، وسيرد عليك فريقنا بتفاصيل الإقامة.",
        },
        {
          title: "هل يمكن للعائلات أو المجموعات الإقامة؟",
          description:
            "نعم، شاركنا عدد أفراد المجموعة وتفضيلات الغرف في استفسارك ليساعدك فريقنا بالترتيب المناسب.",
        },
      ],
    },
    contact: {
      title: "خطّط لإقامتك",
      script: "أهلاً بكم",
      openTitle: "موقعنا في مكة",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني",
      dayLabel: "اليوم",
      timeLabel: "الوقت",
      messageLabel: "تفاصيل استفسار الإقامة",
      submitText: "أرسل استفسارًا",
      sentText: "شكرًا لك، سنرد عليك قريبًا",
      sendingText: "جارٍ الإرسال...",
      errorText: "لم يتم الإرسال، يرجى المحاولة مجددًا",
      openMapsText: "افتح في خرائط جوجل",
    },
    footer: {
      hotelColumnTitle: "الفندق",
      guestInfoColumnTitle: "معلومات النزلاء",
      stayQuestionsText: "الأسئلة الشائعة",
      sendInquiryText: "أرسل استفسارًا",
      toTopText: "إلى الأعلى",
      legal: "© 2026 فندق مناسك البيت. جميع الحقوق محفوظة.",
      languageHeading: "اللغة",
    },
  },

  ur: {
    meta: {
      title: "مناسک البیت ہوٹل | مکہ مکرمہ میں حرم کے قریب پُرسکون قیام",
    },
    nav: {
      brand: "مناسک البیت ہوٹل",
      menuText: "مینو",
      closeText: "بند کریں",
      languageLabel: "زبان",
      ctaText: "استفسار بھیجیں",
      links: {
        about: "تعارف",
        amenities: "سہولیات",
        rooms: "کمرے",
        reviews: "تبصرے",
        faq: "سوالات",
        contact: "رابطہ",
      },
    },
    hero: {
      title: "مناسک البیت",
      script: "مکہ مکرمہ",
      labelLeft: "ابراہیم الخلیل",
      labelRight: "حرم کے قریب",
      marquee: ["جرہم میں", "حرم کے قریب", "پُرسکون کمرے"],
      ctaText: "استفسار بھیجیں",
    },
    flight: {
      ariaLabel: "مناسک البیت ہوٹل کیوں",
      items: [
        {
          label: "سوئٹس",
          title: "نمازوں کے بعد پُرسکون جگہ۔",
          description:
            "ٹھنڈے اور صاف ستھرے کمرے، جو آرام، رازداری اور ذہنی سکون کے لیے سلیقے سے ترتیب دیے گئے ہیں۔",
        },
        {
          label: "استقبالیہ",
          title: "ہر مہمان کے لیے تیار۔",
          description:
            "تعاون کرنے والا استقبالیہ، مقامی رہنمائی، اور اکیلے زائرین و خاندانوں کے لیے آسان چیک اِن۔",
        },
      ],
    },
    about: {
      title: "مکہ میں پُرسکون قیام",
      label: "ابراہیم الخلیل، جرہم، مکہ 24233",
      placeTitle: "جرہم، مکہ",
      description:
        "جرہم میں ابراہیم الخلیل روڈ پر واقع مناسک البیت ہوٹل زائرین کو حرم کے قریب ایک پُرسکون قیام فراہم کرتا ہے، جہاں واضح رابطہ، خوش اخلاق خدمت اور عملی آرام میسر ہے۔",
      note: "مکہ مکرمہ میں ایک پُرسکون وقفہ",
      prevPhotoLabel: "پچھلی تصویر",
      nextPhotoLabel: "اگلی تصویر",
    },
    amenities: {
      title: "نمازوں کے درمیان آرام",
      items: [
        {
          name: "شہر کے مناظر",
          price: "شامل",
          description: "مکہ مکرمہ کی گردونواح کی گلیوں کا منظر دیکھیں۔",
        },
        {
          name: "کشادہ سوئٹس",
          price: "دریافت پر",
          description: "اکیلے یا خاندان کے ساتھ آرام سے ٹھہرنے کی جگہ۔",
        },
        {
          name: "نماز کی جگہ",
          price: "شامل",
          description: "روزانہ کی نمازوں کے لیے مخصوص اور پُرسکون جگہ۔",
        },
        {
          name: "کنسیئرج ڈیسک",
          price: "شامل",
          description: "مقامی راستوں، ٹرانسپورٹ اور قیام کی درخواستوں میں مدد۔",
        },
        {
          name: "ہوٹل میں کھانا",
          price: "موجود",
          description: "روزانہ مقامی اور بین الاقوامی کھانے پیش کیے جاتے ہیں۔",
        },
        {
          name: "پُرسکون لاؤنج",
          price: "شامل",
          description: "بیٹھنے اور آرام کرنے کے لیے خاموش اندرونی جگہ۔",
        },
        {
          name: "مفت وائی فائی",
          price: "مفت",
          description: "گھر پر اپنے خاندان کے ساتھ رابطے میں رہیں۔",
        },
      ],
    },
    rooms: {
      title: "مکہ کے مہمان کمرے",
      script: "آرام",
      prevLabel: "پچھلا",
      nextLabel: "اگلا",
      ofLabel: "از",
      items: [
        {
          name: "ڈبل روم",
          price: "کوٹیشن پر",
          period: "فی رات",
          description:
            "دو افراد کے لیے پُرسکون کمرہ: ڈبل بیڈ، ایئر کنڈیشننگ، وال ٹی وی، منی فریج، کیٹل اور الماری۔",
          specs: [
            { label: "مہمان", value: "2" },
            { label: "بستر", value: "1 ڈبل بیڈ" },
            { label: "باتھ روم", value: "نجی" },
          ],
          ctaText: "استفسار بھیجیں",
        },
        {
          name: "ٹرپل روم",
          price: "کوٹیشن پر",
          period: "فی رات",
          description:
            "تین زائرین کے لیے آرام دہ جگہ: تین سنگل بیڈز، ہیڈ بورڈ لائٹنگ، صاف چادریں اور گہری لکڑی کا کام۔",
          specs: [
            { label: "مہمان", value: "3" },
            { label: "بستر", value: "3 سنگل بیڈز" },
            { label: "باتھ روم", value: "نجی" },
          ],
          ctaText: "کمرے کا پوچھیں",
        },
        {
          name: "کواڈرپل روم",
          price: "کوٹیشن پر",
          period: "فی رات",
          description:
            "چار زائرین کے لیے کشادہ کمرہ: چار سنگل بیڈز، سفید چادریں، تولیے، چپلیں اور مکمل پردے۔",
          specs: [
            { label: "مہمان", value: "4" },
            { label: "بستر", value: "4 سنگل بیڈز" },
            { label: "باتھ روم", value: "نجی" },
          ],
          ctaText: "استفسار بھیجیں",
        },
        {
          name: "کوئنٹیپل روم",
          price: "کوٹیشن پر",
          period: "فی رات",
          description:
            "خاندانوں اور گروپوں کے لیے بڑا کمرہ: پانچ سنگل بیڈز، نرم روشنی، منی فریج، کیٹل اور سائیڈ ٹیبل۔",
          specs: [
            { label: "مہمان", value: "5" },
            { label: "بستر", value: "5 سنگل بیڈز" },
            { label: "باتھ روم", value: "نجی" },
          ],
          ctaText: "کرایہ معلوم کریں",
        },
        {
          name: "مہمان کمرہ",
          price: "کوٹیشن پر",
          period: "فی رات",
          description:
            "مناسک البیت ہوٹل میں اضافی کمرے کا آپشن۔ دستیابی اور تفصیلات کے لیے اپنی تاریخیں اور مہمانوں کی تعداد بھیجیں۔",
          specs: [
            { label: "مہمان", value: "درخواست پر" },
            { label: "بستر", value: "درخواست پر" },
            { label: "کرایہ", value: "کوٹیشن پر" },
          ],
          ctaText: "کمرے کا پوچھیں",
        },
      ],
    },
    reviews: {
      ariaLabel: "مہمانوں کے تبصرے",
      items: [
        {
          quote:
            "ہمارے پورے قیام کے دوران عملہ بہت خوش اخلاق رہا، اور حرم کے قریب ہونے سے روزانہ کی نمازیں بہت آسان ہو گئیں۔",
          name: "Chloe Sullivan",
          role: "عمرہ مہمان",
        },
        {
          quote:
            "ابراہیم الخلیل پر ہمارا کمرہ خاموش اور صاف تھا، اور آمد پر استقبالیہ نے ہمارا بہت اچھا استقبال کیا۔",
          name: "James Reid",
          role: "فیملی مہمان",
        },
      ],
    },
    faq: {
      title: "عام سوالات",
      script: "استفسار سے پہلے",
      ctaText: "استفسار بھیجیں",
      items: [
        {
          title: "چیک اِن کا وقت کیا ہے؟",
          description: "معیاری چیک اِن سہ پہر 3:00 بجے شروع ہوتا ہے۔",
        },
        {
          title: "کیا ناشتہ شامل ہے؟",
          description: "جی ہاں، تمام مہمانوں کے لیے ناشتے کے اختیارات دستیاب ہیں۔",
        },
        {
          title: "کیا نماز کے لیے جگہ موجود ہے؟",
          description: "جی ہاں، ہوٹل کے اندر نماز کے لیے مخصوص جگہیں موجود ہیں۔",
        },
        {
          title: "میں قیام کی درخواست کیسے کروں؟",
          description:
            "نیچے دیے گئے فارم کے ذریعے اپنے سفر کی تاریخیں اور مہمانوں کی تعداد بھیجیں، ہماری ٹیم تفصیلات کے ساتھ جواب دے گی۔",
        },
        {
          title: "کیا خاندان یا گروپ ٹھہر سکتے ہیں؟",
          description:
            "جی ہاں، اپنے گروپ کی تعداد اور کمرے کی ترجیح استفسار میں لکھیں تاکہ ہماری ٹیم مناسب بندوبست میں مدد کر سکے۔",
        },
      ],
    },
    contact: {
      title: "اپنے قیام کی منصوبہ بندی کریں",
      script: "خوش آمدید",
      openTitle: "مکہ میں ہمارا پتہ",
      nameLabel: "پورا نام",
      emailLabel: "ای میل پتہ",
      dayLabel: "دن",
      timeLabel: "وقت",
      messageLabel: "آپ کے قیام کا استفسار",
      submitText: "استفسار بھیجیں",
      sentText: "شکریہ، ہم جلد جواب دیں گے",
      sendingText: "بھیجا جا رہا ہے...",
      errorText: "بھیجا نہیں جا سکا، دوبارہ کوشش کریں",
      openMapsText: "گوگل میپس میں کھولیں",
    },
    footer: {
      hotelColumnTitle: "ہوٹل",
      guestInfoColumnTitle: "مہمانوں کی معلومات",
      stayQuestionsText: "قیام کے سوالات",
      sendInquiryText: "استفسار بھیجیں",
      toTopText: "اوپر جائیں",
      legal: "© 2026 مناسک البیت ہوٹل۔ جملہ حقوق محفوظ ہیں۔",
      languageHeading: "زبان",
    },
  },

  fr: {
    meta: {
      title: "Hôtel Manasek Al Bait | Séjour calme près du Haram à La Mecque",
    },
    nav: {
      brand: "Manasek Al Bait Hotel",
      menuText: "Menu",
      closeText: "Fermer",
      languageLabel: "Langue",
      ctaText: "Envoyer une demande",
      links: {
        about: "À propos",
        amenities: "Services",
        rooms: "Chambres",
        reviews: "Avis",
        faq: "FAQ",
        contact: "Contact",
      },
    },
    hero: {
      title: "Manasek Al Bait",
      script: "La Mecque",
      labelLeft: "Ibrahim Al Khalil",
      labelRight: "Près du Haram",
      marquee: ["À Jarham", "Près du Haram", "Chambres calmes"],
      ctaText: "Envoyer une demande",
    },
    flight: {
      ariaLabel: "Pourquoi l'hôtel Manasek Al Bait",
      items: [
        {
          label: "Les suites",
          title: "Un espace calme après les prières.",
          description:
            "Des chambres fraîches et impeccables, aménagées avec soin pour un repos serein, l'intimité et la tranquillité d'esprit.",
        },
        {
          label: "Le hall",
          title: "Prêt pour chaque arrivée.",
          description:
            "Un accueil attentionné, des indications locales et un enregistrement fluide pour les pèlerins seuls et les familles.",
        },
      ],
    },
    about: {
      title: "Un refuge calme à La Mecque",
      label: "Ibrahim Al Khalil, Jarham, La Mecque 24233",
      placeTitle: "Jarham, La Mecque",
      description:
        "Situé sur la rue Ibrahim Al Khalil à Jarham, l'hôtel Manasek Al Bait offre aux pèlerins un point d'ancrage paisible près du Haram, avec une communication claire, un accueil chaleureux et un confort pratique.",
      note: "Une pause paisible à La Mecque",
      prevPhotoLabel: "Photo précédente",
      nextPhotoLabel: "Photo suivante",
    },
    amenities: {
      title: "Confort entre les prières",
      items: [
        {
          name: "Vue sur la ville",
          price: "Inclus",
          description: "Admirez les rues environnantes de La Mecque.",
        },
        {
          name: "Suites spacieuses",
          price: "Sur demande",
          description: "De l'espace pour se reposer seul ou en famille.",
        },
        {
          name: "Espaces de prière",
          price: "Inclus",
          description: "Des espaces dédiés aux prières quotidiennes.",
        },
        {
          name: "Conciergerie",
          price: "Inclus",
          description: "Aide pour les itinéraires, le transport et vos demandes.",
        },
        {
          name: "Restauration",
          price: "Sur place",
          description: "Plats locaux et internationaux servis chaque jour.",
        },
        {
          name: "Salon calme",
          price: "Inclus",
          description: "Un espace intérieur apaisant pour se poser et réfléchir.",
        },
        {
          name: "Wi-Fi gratuit",
          price: "Offert",
          description: "Restez en contact avec vos proches.",
        },
      ],
    },
    rooms: {
      title: "Chambres à La Mecque",
      script: "repos",
      prevLabel: "Précédent",
      nextLabel: "Suivant",
      ofLabel: "sur",
      items: [
        {
          name: "Chambre Double",
          price: "Sur devis",
          period: "par nuit",
          description:
            "Chambre calme pour deux avec lit double, climatisation, TV murale, mini-réfrigérateur, bouilloire et armoire.",
          specs: [
            { label: "Hôtes", value: "2" },
            { label: "Lits", value: "1 lit double" },
            { label: "Bain", value: "Privé" },
          ],
          ctaText: "Faire une demande",
        },
        {
          name: "Chambre Triple",
          price: "Sur devis",
          period: "par nuit",
          description:
            "Espace confortable pour trois pèlerins avec trois lits simples, tête de lit éclairée, linge frais et finitions en bois sombre.",
          specs: [
            { label: "Hôtes", value: "3" },
            { label: "Lits", value: "3 lits simples" },
            { label: "Bain", value: "Privé" },
          ],
          ctaText: "Se renseigner",
        },
        {
          name: "Chambre Quadruple",
          price: "Sur devis",
          period: "par nuit",
          description:
            "Chambre spacieuse pour quatre pèlerins avec quatre lits simples, linge blanc, serviettes roulées, chaussons et rideaux épais.",
          specs: [
            { label: "Hôtes", value: "4" },
            { label: "Lits", value: "4 lits simples" },
            { label: "Bain", value: "Privé" },
          ],
          ctaText: "Faire une demande",
        },
        {
          name: "Chambre Quintuple",
          price: "Sur devis",
          period: "par nuit",
          description:
            "Grande chambre pour familles et groupes avec cinq lits simples, éclairage tamisé, mini-réfrigérateur et bouilloire.",
          specs: [
            { label: "Hôtes", value: "5" },
            { label: "Lits", value: "5 lits simples" },
            { label: "Bain", value: "Privé" },
          ],
          ctaText: "Demander les tarifs",
        },
        {
          name: "Chambre d'hôtes",
          price: "Sur devis",
          period: "par nuit",
          description:
            "Option supplémentaire à l'hôtel Manasek Al Bait. Partagez vos dates et le nombre de personnes pour confirmer la disponibilité.",
          specs: [
            { label: "Hôtes", value: "Sur demande" },
            { label: "Lits", value: "Sur demande" },
            { label: "Tarifs", value: "Sur devis" },
          ],
          ctaText: "Se renseigner",
        },
      ],
    },
    reviews: {
      ariaLabel: "Avis des clients",
      items: [
        {
          quote:
            "Le personnel a été accueillant tout au long de notre séjour, et la proximité du Haram a grandement facilité les prières quotidiennes.",
          name: "Chloe Sullivan",
          role: "Pèlerine Omra",
        },
        {
          quote:
            "Notre chambre sur Ibrahim Al Khalil était calme et propre, et la réception nous a accueillis en toute simplicité.",
          name: "James Reid",
          role: "Pèlerin en famille",
        },
      ],
    },
    faq: {
      title: "Questions fréquentes",
      script: "Avant votre demande",
      ctaText: "Envoyer une demande",
      items: [
        {
          title: "Quelle est l'heure d'arrivée ?",
          description: "L'enregistrement standard commence à 15h00.",
        },
        {
          title: "Le petit-déjeuner est-il inclus ?",
          description:
            "Oui, des options de petit-déjeuner sont proposées à tous les clients.",
        },
        {
          title: "Des espaces de prière sont-ils disponibles ?",
          description:
            "Oui, nous disposons d'espaces dédiés à la prière à l'intérieur de l'hôtel.",
        },
        {
          title: "Comment demander un séjour ?",
          description:
            "Envoyez vos dates et le nombre de personnes via le formulaire ci-dessous, et notre équipe vous répondra avec les détails.",
        },
        {
          title: "Les familles ou groupes peuvent-ils séjourner ?",
          description:
            "Oui, indiquez la taille de votre groupe et vos préférences de chambre dans votre demande pour un accompagnement adapté.",
        },
      ],
    },
    contact: {
      title: "Préparez votre séjour",
      script: "bienvenue",
      openTitle: "Nous trouver à La Mecque",
      nameLabel: "Nom complet",
      emailLabel: "Adresse e-mail",
      dayLabel: "Jour",
      timeLabel: "Heure",
      messageLabel: "Votre demande de séjour",
      submitText: "Envoyer une demande",
      sentText: "Merci, nous vous répondrons bientôt",
      sendingText: "Envoi en cours...",
      errorText: "Non envoyé, veuillez réessayer",
      openMapsText: "Ouvrir dans Google Maps",
    },
    footer: {
      hotelColumnTitle: "Hôtel",
      guestInfoColumnTitle: "Infos clients",
      stayQuestionsText: "Questions séjour",
      sendInquiryText: "Envoyer une demande",
      toTopText: "Haut de page",
      legal: "© 2026 Manasek Al Bait Hotel. Tous droits réservés.",
      languageHeading: "Langue",
    },
  },

  id: {
    meta: {
      title: "Manasek Al Bait Hotel | Hotel Tenang Dekat Haram di Makkah",
    },
    nav: {
      brand: "Manasek Al Bait Hotel",
      menuText: "Menu",
      closeText: "Tutup",
      languageLabel: "Bahasa",
      ctaText: "Kirim pertanyaan",
      links: {
        about: "Tentang",
        amenities: "Fasilitas",
        rooms: "Kamar",
        reviews: "Ulasan",
        faq: "FAQ",
        contact: "Kontak",
      },
    },
    hero: {
      title: "Manasek Al Bait",
      script: "Makkah",
      labelLeft: "Ibrahim Al Khalil",
      labelRight: "Dekat Haram",
      marquee: ["Di Jarham", "Dekat Haram", "Kamar tenang"],
      ctaText: "Kirim pertanyaan",
    },
    flight: {
      ariaLabel: "Mengapa Manasek Al Bait Hotel",
      items: [
        {
          label: "Suite",
          title: "Ruang tenang seusai ibadah.",
          description:
            "Kamar sejuk dan bersih yang ditata rapi untuk istirahat nyaman, privasi, dan ketenangan pikiran.",
        },
        {
          label: "Lobi",
          title: "Siap menyambut setiap kedatangan.",
          description:
            "Resepsionis yang ramah, panduan arah lokal, dan proses check-in lancar untuk jamaah maupun keluarga.",
        },
      ],
    },
    about: {
      title: "Penginapan tenang di Makkah",
      label: "Ibrahim Al Khalil, Jarham, Makkah 24233",
      placeTitle: "Jarham, Makkah",
      description:
        "Terletak di Jalan Ibrahim Al Khalil, Jarham, Manasek Al Bait Hotel menawarkan tempat menginap yang tenang dekat Masjidil Haram dengan komunikasi jelas, layanan hangat, dan kenyamanan praktis.",
      note: "Jeda tenang di Makkah",
      prevPhotoLabel: "Foto sebelumnya",
      nextPhotoLabel: "Foto berikutnya",
    },
    amenities: {
      title: "Nyaman di antara waktu salat",
      items: [
        {
          name: "Pemandangan kota",
          price: "Termasuk",
          description: "Nikmati pemandangan jalanan sekitar Makkah.",
        },
        {
          name: "Suite luas",
          price: "Tanya harga",
          description: "Ruang lega untuk beristirahat sendiri atau bersama keluarga.",
        },
        {
          name: "Area salat",
          price: "Termasuk",
          description: "Ruang khusus untuk melaksanakan ibadah salat harian.",
        },
        {
          name: "Meja bantuan",
          price: "Termasuk",
          description: "Bantuan petunjuk arah, transportasi, dan kebutuhan menginap.",
        },
        {
          name: "Restoran hotel",
          price: "Di lokasi",
          description: "Hidangan lokal dan internasional tersedia setiap hari.",
        },
        {
          name: "Ruang santai tenang",
          price: "Termasuk",
          description: "Area dalam ruangan yang nyaman untuk duduk dan beristirahat.",
        },
        {
          name: "Wi-Fi gratis",
          price: "Gratis",
          description: "Tetap terhubung dengan keluarga di rumah.",
        },
      ],
    },
    rooms: {
      title: "Kamar tamu Makkah",
      script: "istirahat",
      prevLabel: "Sebelumnya",
      nextLabel: "Berikutnya",
      ofLabel: "dari",
      items: [
        {
          name: "Kamar Double",
          price: "Sesuai penawaran",
          period: "per malam",
          description:
            "Kamar tenang untuk dua tamu dengan tempat tidur double, AC, TV dinding, kulkas mini, ketel, dan lemari.",
          specs: [
            { label: "Tamu", value: "2" },
            { label: "Tempat tidur", value: "1 double" },
            { label: "Kamar mandi", value: "Pribadi" },
          ],
          ctaText: "Kirim pertanyaan",
        },
        {
          name: "Kamar Triple",
          price: "Sesuai penawaran",
          period: "per malam",
          description:
            "Ruang nyaman untuk tiga jamaah dengan tiga tempat tidur single, lampu sandaran, linen bersih, dan aksen kayu gelap.",
          specs: [
            { label: "Tamu", value: "3" },
            { label: "Tempat tidur", value: "3 single" },
            { label: "Kamar mandi", value: "Pribadi" },
          ],
          ctaText: "Tanya kamar",
        },
        {
          name: "Kamar Quadruple",
          price: "Sesuai penawaran",
          period: "per malam",
          description:
            "Kamar luas untuk empat jamaah dengan empat tempat tidur single, handuk gulung, sandal, dan tirai penuh.",
          specs: [
            { label: "Tamu", value: "4" },
            { label: "Tempat tidur", value: "4 single" },
            { label: "Kamar mandi", value: "Pribadi" },
          ],
          ctaText: "Kirim pertanyaan",
        },
        {
          name: "Kamar Quintuple",
          price: "Sesuai penawaran",
          period: "per malam",
          description:
            "Kamar lapang untuk keluarga dan rombongan dengan lima tempat tidur single, lampu hangat, kulkas mini, dan ketel.",
          specs: [
            { label: "Tamu", value: "5" },
            { label: "Tempat tidur", value: "5 single" },
            { label: "Kamar mandi", value: "Pribadi" },
          ],
          ctaText: "Minta tarif",
        },
        {
          name: "Kamar Tamu",
          price: "Sesuai penawaran",
          period: "per malam",
          description:
            "Pilihan kamar tambahan di Manasek Al Bait Hotel. Bagikan tanggal perjalanan dan jumlah tamu untuk konfirmasi ketersediaan.",
          specs: [
            { label: "Tamu", value: "Sesuai permintaan" },
            { label: "Tempat tidur", value: "Sesuai permintaan" },
            { label: "Tarif", value: "Sesuai penawaran" },
          ],
          ctaText: "Tanya kamar",
        },
      ],
    },
    reviews: {
      ariaLabel: "Ulasan tamu",
      items: [
        {
          quote:
            "Staf sangat ramah selama kami menginap, dan lokasi yang dekat dengan Haram membuat ibadah harian terasa jauh lebih mudah.",
          name: "Chloe Sullivan",
          role: "Tamu umrah",
        },
        {
          quote:
            "Kamar kami di Ibrahim Al Khalil terasa tenang dan bersih, serta resepsionis menyambut kami dengan lancar saat tiba.",
          name: "James Reid",
          role: "Tamu keluarga",
        },
      ],
    },
    faq: {
      title: "Pertanyaan umum",
      script: "Sebelum bertanya",
      ctaText: "Kirim pertanyaan",
      items: [
        {
          title: "Jam berapa waktu check-in?",
          description: "Check-in standar dimulai pukul 15.00.",
        },
        {
          title: "Apakah sarapan termasuk?",
          description: "Ya, pilihan sarapan tersedia untuk seluruh tamu.",
        },
        {
          title: "Apakah tersedia area salat?",
          description: "Ya, kami menyediakan ruang khusus salat di dalam hotel.",
        },
        {
          title: "Bagaimana cara memesan kamar?",
          description:
            "Kirim tanggal perjalanan dan jumlah tamu melalui formulir di bawah, dan tim kami akan membalas dengan rincian penginapan Anda.",
        },
        {
          title: "Bisakah keluarga atau rombongan menginap?",
          description:
            "Ya, sebutkan jumlah rombongan dan preferensi kamar Anda agar tim kami dapat membantu pengaturan terbaik.",
        },
      ],
    },
    contact: {
      title: "Rencanakan perjalanan Anda",
      script: "selamat datang",
      openTitle: "Lokasi kami di Makkah",
      nameLabel: "Nama lengkap",
      emailLabel: "Alamat email",
      dayLabel: "Hari",
      timeLabel: "Waktu",
      messageLabel: "Pertanyaan menginap Anda",
      submitText: "Kirim pertanyaan",
      sentText: "Terima kasih, kami akan segera membalas",
      sendingText: "Mengirim...",
      errorText: "Gagal terkirim, silakan coba lagi",
      openMapsText: "Buka di Google Maps",
    },
    footer: {
      hotelColumnTitle: "Hotel",
      guestInfoColumnTitle: "Info Tamu",
      stayQuestionsText: "Pertanyaan menginap",
      sendInquiryText: "Kirim pertanyaan",
      toTopText: "Ke atas",
      legal: "© 2026 Manasek Al Bait Hotel. Hak cipta dilindungi.",
      languageHeading: "Bahasa",
    },
  },
};
