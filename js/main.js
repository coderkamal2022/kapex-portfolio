document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "967775945408";
  let currentLang = localStorage.getItem("kapex_lang") || "ar";

  const translations = {
    ar: {
      page_title: "KApex Tech | كي ابكس تك - كمال عبدالكريم لتطوير التطبيقات ومواقع الويب في اليمن",
      page_desc: "KApex Tech (كي ابكس تك) بقيادة المهندس كمال عبدالكريم: تصميم وتطوير تطبيقات الموبايل (Android & iOS)، مواقع الويب، والأنظمة المحاسبية والإدارية ونظام فواتير المياه في اليمن.",

      nav_home: "الرئيسية",
      nav_about: "البطاقة التعريفية",
      nav_services: "الخدمات",
      nav_projects: "معرض الأعمال",
      nav_process: "آلية العمل",
      nav_quote: "اطلب عرض سعر",
      nav_cta: "اطلب مشروعك",

      hero_badge: "متاح لاستلام مشاريع التطبيقات والأنظمة الجديدة",
      hero_title: 'نحوّل أفكارك إلى <span class="gradient-text">تطبيقات موبايل</span> ومواقع ويب تدير أعمالك وتضاعف مبيعاتك',
      hero_desc: 'أصمّم وأطوّر تطبيقات <strong>Android و iOS</strong> ومواقع الويب والأنظمة المحاسبية والإدارية المتكاملة بأداء فائق، واجهات عصرية، وبنية سحابية آمنة.',
      hero_btn_projects: "استكشف أعمالي السابقة",
      hero_btn_quote: "احصل على عرض سعر",
      stat_1: "أداء متجاوب وسريع",
      stat_2: "تطبيقات متعددة المنصات",
      stat_3: "قواعد بيانات ولوحات تحكم",

      phone_sub: "منصة تجارية متكاملة",
      phone_title: "سوق اليمن الذكي",
      phone_banner_sub: "عروض وتجارة إلكترونية",
      phone_banner_title: "تعدد عملات وواتساب مباشر",
      phone_card_1: "واجهات سلسة 60fps",
      phone_card_2: "سحابة وإشعارات فورية",
      phone_card_3: "لوحات تحكم ومواقع ويب",
      float_1_title: "سرعة وأمان",
      float_1_sub: "تشفير وحماية البيانات",
      float_2_title: "UI / UX عصري",
      float_2_sub: "عربي / English + وضع ليلي",

      dev_tag: "البطاقة التعريفية للمطور",
      dev_name: 'كمال عبدالكريم <span class="dev-en">(Kamal Abdulkarim)</span>',
      dev_role: "مطور تطبيقات موبايل ومواقع ويب | مؤسس <strong>KApex Tech (كي ابكس تك)</strong>",
      dev_wa: "واتساب مباشر",
      dev_tg: "تيليجرام",
      dev_bio: 'مطور برمجيات متخصص في بناء الحلول الرقمية المتكاملة للشركات والمتاجر والمؤسسات الخدمية. أجمع بين الخلفية المحاسبية والإدارية والخبرة التقنية في بناء تطبيقات <strong>Flutter</strong> ومنصات الويب وقواعد البيانات السحابية، لتقديم أنظمة عملية دقيقة وسهلة الاستخدام تخدم واقع السوق المحلي والعربي.',

      srv_sub: "ماذا أقدم لك؟",
      srv_title: "خدمات وحلول برمجية متكاملة",
      srv_1_t: "تطوير تطبيقات الموبايل",
      srv_1_d: "بناء تطبيقات متاجر إلكترونية، خدمات، وتوصيل تعمل بكفاءة عالية على Android و iOS مع إشعارات فورية ولوحة تحكم.",
      srv_2_t: "تصميم وتطوير مواقع الويب",
      srv_2_d: "مواقع تعريفية احترافية للشركات، صفحات هبوط تسويقية، ومنصات ويب متجاوبة مع جميع الشاشات ومحركات البحث.",
      srv_3_t: "الأنظمة المحاسبية والإدارية",
      srv_3_d: "تطوير أنظمة مخصصة لإدارة الفوترة، التحصيل، المشتركين، والمخزون مع صلاحيات متعددة وتقارير مالية دقيقة.",

      prj_sub: "الأعمال السابقة",
      prj_title: "مشاريع وأنظمة تم تطويرها",
      p1_type: "تطبيق تجارة إلكترونية",
      p1_badge: "🛍️ سوق اليمن الذكي",
      p1_title: "منصة سوق اليمن الذكي (Smart Yemen Market)",
      p1_desc: "تطبيق سوق إلكتروني متكامل يربط المتاجر بالعملاء في المحافظات اليمنية، يدعم تعدد العملات (يمني، سعودي، دولار)، لوحات تحكم للتجار والإدارة، إشعارات فورية، وتواصل مباشر عبر واتساب.",

      p2_type: "نظام فوترة ومحاسبة",
      p2_badge: "💧 نظام حساب فاتورة المياه",
      p2_title: "نظام إدارة وحساب فواتير المياه",
      p2_desc: "تطبيق ونظام إداري لمشاريع المياه الأهلية والتجارية؛ يتيح تسجيل قراءات العدادات، احتساب الاستهلاك والمتأخرات تلقائياً، إدارة المحصّلين، وإصدار تقارير مالية فورية.",

      p3_type: "مواقع ويب وصفحات هبوط",
      p3_badge: "🌐 مواقع الشركات وصفحات الهبوط",
      p3_title: "تصميم وتطوير مواقع الويب التعريفية والتسويقية",
      p3_desc: "بناء مواقع إلكترونية سريعة ومتجاوبة للشركات ورواد الأعمال مع دعم تعدد اللغات (عربي / إنجليزي)، المظهر الليلي والنهاري، ونماذج طلبات تفاعلية مربوطة مباشرة بواتساب.",

      btn_dl_github: "📥 تحميل من GitHub",
      btn_dl_telegram: "✈️ تحميل عبر تيليجرام",
      btn_details: "تفاصيل المشروع",
      btn_order: "اطلب نسخة",
      btn_start_site: "ابدأ موقعك",

      prc_sub: "منهجية واضحة واحترافية",
      prc_title: "كيف ننفذ مشروعك خطوة بخطوة؟",
      prc_1_t: "تحليل الفكرة والتسعير",
      prc_1_d: "نستمع لمتطلبات مشروعك بدقة، نحدد المزايا الأساسية، ونقدم لك خطة عمل زمنية وعرض سعر واضح.",
      prc_2_t: "تصميم تجربة المستخدم UI/UX",
      prc_2_d: "تصميم واجهات عصرية مريحة وسهلة الاستخدام متوافقة مع هوية علامتك التجارية قبل بدء البرمجة.",
      prc_3_t: "البرمجة والربط السحابي",
      prc_3_d: "تطوير التطبيق أو الموقع بأحدث التقنيات وربطه بقواعد البيانات، الإشعارات، ولوحة التحكم.",
      prc_4_t: "الاختبار والتسليم والدعم",
      prc_4_d: "فحص شامل للأداء والأمان، تسليم المشروع جاهزاً للإطلاق مع تدريبك على لوحة الإدارة ودعم فني مستمر.",

      qt_sub: "ابدأ مشروعك اليوم",
      qt_title: "اطلب عرض سعر مخصص لمشروعك",
      qt_desc: "املأ البيانات السريعة التالية وسيتم تجهيز تفاصيل طلبك وإرسالها مباشرة عبر واتساب للرد عليك في أسرع وقت.",
      qt_h1: "استشارة تقنية مجانية لاختيار الأنسب لميزانيتك.",
      qt_h2: "التزام تام بمواعيد التسليم وجودة الكود البرمجي.",
      qt_h3: "دعم فني وتحديثات ما بعد الإطلاق.",

      lbl_name: "الاسم أو اسم الجهة *",
      ph_name: "مثال: محمد أحمد / شركة النور",
      lbl_type: "نوع المشروع المطلوب *",
      opt_t1: "تطبيق تجارة إلكترونية / متجر",
      opt_t2: "تطبيق موبايل مخصص (Android / iOS)",
      opt_t3: "نظام محاسبي / فوترة وإدارة",
      opt_t4: "موقع ويب تعريفي / صفحة هبوط",
      opt_t5: "تعديل أو تطوير نظام قائم",

      lbl_platform: "المنصات المستهدفة",
      opt_p1: "Android + لوحة تحكم",
      opt_p2: "Android & iOS + لوحة تحكم",
      opt_p3: "موقع ويب متجاوب (Web)",
      opt_p4: "نظام متكامل (موبايل + ويب)",

      lbl_budget: "الميزانية التقديرية (اختياري)",
      opt_b1: "غير محددة - أحتاج تسعيرة",
      opt_b2: "أقل من 300$",
      opt_b3: "أكثر من 1500$",

      lbl_notes: "وصف مختصر لفكرة المشروع *",
      ph_notes: "اكتب نبذة بسيطة عن فكرة تطبيقك أو موقعك والميزات التي تهمك...",
      btn_send_wa: "إرسال الطلب عبر واتساب مباشرة",

      modal_feat_head: "أبرز الميزات والحلول التقنية:",
      modal_wa_btn: "اطلب مشروعاً مشابهاً عبر واتساب",
      footer_slogan: "حلول برمجية وتطبيقات ذكية تصنع الفارق لأعمالك.",
      footer_copy: "© 2026 كمال عبدالكريم - جميع الحقوق محفوظة."
    },
    en: {
      page_title: "KApex Tech | Kamal Abdulkarim - Mobile App & Web Developer",
      page_desc: "KApex Tech founded by Kamal Abdulkarim: Custom Android & iOS mobile applications, modern websites, and accounting & water billing systems.",

      nav_home: "Home",
      nav_about: "About Me",
      nav_services: "Services",
      nav_projects: "Portfolio",
      nav_process: "Workflow",
      nav_quote: "Get a Quote",
      nav_cta: "Start Project",

      hero_badge: "Available for new mobile app & web system projects",
      hero_title: 'Transforming Your Ideas into <span class="gradient-text">Mobile Apps</span> & Websites That Scale Your Business',
      hero_desc: 'I design and build cross-platform <strong>Android & iOS</strong> applications, modern websites, and accounting management systems with high performance and secure cloud architecture.',
      hero_btn_projects: "Explore My Work",
      hero_btn_quote: "Request a Quote",
      stat_1: "Fast & Responsive",
      stat_2: "Cross-Platform Apps",
      stat_3: "Cloud DB & Dashboards",

      phone_sub: "Complete Marketplace Platform",
      phone_title: "Smart Yemen Market",
      phone_banner_sub: "Deals & E-Commerce",
      phone_banner_title: "Multi-Currency & Direct WhatsApp",
      phone_card_1: "Smooth 60fps Interfaces",
      phone_card_2: "Cloud & Push Notifications",
      phone_card_3: "Admin Dashboards & Web",
      float_1_title: "Speed & Security",
      float_1_sub: "Encrypted & Protected Data",
      float_2_title: "Modern UI / UX",
      float_2_sub: "Arabic / English + Dark Mode",

      dev_tag: "Developer Profile Card",
      dev_name: 'Kamal Abdulkarim <span class="dev-en">(KApex Tech)</span>',
      dev_role: "Mobile App & Web Developer | Founder of <strong>KApex Tech</strong>",
      dev_wa: "Direct WhatsApp",
      dev_tg: "Telegram",
      dev_bio: 'Software developer specialized in building end-to-end digital solutions for businesses, stores, and service institutions. Combining an accounting and administrative background with expertise in <strong>Flutter</strong>, web platforms, and cloud databases to deliver accurate, user-friendly systems.',

      srv_sub: "What I Offer",
      srv_title: "Comprehensive Software Solutions",
      srv_1_t: "Mobile App Development",
      srv_1_d: "Building high-performance e-commerce, service, and delivery apps for Android & iOS with push notifications and admin dashboards.",
      srv_2_t: "Web Design & Development",
      srv_2_d: "Professional corporate websites, marketing landing pages, and responsive web platforms optimized for all devices and SEO.",
      srv_3_t: "Accounting & Billing Systems",
      srv_3_d: "Custom management systems for billing, collections, subscribers, and inventory with role-based permissions and financial reports.",

      prj_sub: "Featured Work",
      prj_title: "Developed Projects & Systems",
      p1_type: "E-Commerce Marketplace App",
      p1_badge: "🛍️ Smart Yemen Market",
      p1_title: "Smart Yemen Market Platform",
      p1_desc: "A full-featured multi-vendor marketplace connecting stores with customers across Yemeni governorates, supporting multi-currency (YER, SAR, USD), merchant/admin dashboards, push notifications, and direct WhatsApp ordering.",

      p2_type: "Billing & Accounting System",
      p2_badge: "💧 Water Billing System",
      p2_title: "Water Consumption & Billing System",
      p2_desc: "A specialized app and management system for private and commercial water networks; enables meter reading entry, automatic consumption & arrears calculation, collector tracking, and instant financial reports.",

      p3_type: "Websites & Landing Pages",
      p3_badge: "🌐 Corporate Websites & Landing Pages",
      p3_title: "Business Websites & Marketing Landing Pages",
      p3_desc: "Building fast, responsive websites for companies and entrepreneurs with bilingual support (Arabic / English), dark/light themes, and interactive quote forms integrated directly with WhatsApp.",

      btn_dl_github: "📥 Download on GitHub",
      btn_dl_telegram: "✈️ Download via Telegram",
      btn_details: "Project Details",
      btn_order: "Order Copy",
      btn_start_site: "Launch Website",

      prc_sub: "Clear & Professional Methodology",
      prc_title: "How We Execute Your Project Step-by-Step",
      prc_1_t: "Analysis & Pricing",
      prc_1_d: "We carefully analyze your requirements, define core features, and provide a clear timeline and transparent quote.",
      prc_2_t: "UI/UX Design",
      prc_2_d: "Designing modern, intuitive interfaces aligned with your brand identity before starting development.",
      prc_3_t: "Coding & Cloud Integration",
      prc_3_d: "Developing your app or website using modern stacks and connecting databases, notifications, and admin panels.",
      prc_4_t: "Testing, Launch & Support",
      prc_4_d: "Thorough performance and security testing, ready-to-launch delivery, dashboard training, and ongoing support.",

      qt_sub: "Start Today",
      qt_title: "Request a Custom Quote for Your Project",
      qt_desc: "Fill out the quick form below and your project details will be formatted and sent directly via WhatsApp for a fast response.",
      qt_h1: "Free technical consultation to pick the best stack for your budget.",
      qt_h2: "Strict commitment to delivery deadlines and clean code quality.",
      qt_h3: "Post-launch technical support and feature updates.",

      lbl_name: "Your Name or Company *",
      ph_name: "e.g., Mohammed Ahmed / Al-Noor Co.",
      lbl_type: "Project Type *",
      opt_t1: "E-Commerce / Marketplace App",
      opt_t2: "Custom Mobile App (Android / iOS)",
      opt_t3: "Accounting / Billing & Management System",
      opt_t4: "Corporate Website / Landing Page",
      opt_t5: "Upgrade or Customize Existing System",

      lbl_platform: "Target Platforms",
      opt_p1: "Android + Admin Dashboard",
      opt_p2: "Android & iOS + Admin Dashboard",
      opt_p3: "Responsive Website (Web)",
      opt_p4: "Full Ecosystem (Mobile + Web)",

      lbl_budget: "Estimated Budget (Optional)",
      opt_b1: "Not set - Need a quote",
      opt_b2: "Less than $300",
      opt_b3: "More than $1500",

      lbl_notes: "Brief Project Description *",
      ph_notes: "Briefly describe your app or website idea and key features...",
      btn_send_wa: "Send Request via WhatsApp",

      modal_feat_head: "Key Features & Technical Highlights:",
      modal_wa_btn: "Request a Similar Project on WhatsApp",
      footer_slogan: "Smart software solutions and apps that make a difference for your business.",
      footer_copy: "© 2026 Kamal Abdulkarim - All Rights Reserved."
    }
  };

  // بيانات المشاريع + معرض الصور + روابط التحميل الموثوقة
  const projectDetails = {
    market: {
      demoUrl: "https://github.com/coderkamal2022/smart-yemen-market/releases/tag/v1.0.0",
      legacyDemoUrl: "https://t.me/KApexTechYE",
      demoIcon: "📥",
      ar: {
        category: "تطبيق تجارة إلكترونية متعدد التجار",
        title: "منصة سوق اليمن الذكي (Smart Yemen Market)",
        demoText: "صفحة التحميل على GitHub",
        legacyDemoText: "التحميل عبر قناة تيليجرام",
        desc: "منصة متكاملة للتجارة الإلكترونية مصممة خصيصاً للسوق اليمني، تجمع بين سهولة التصفح للمشتري وقوة الإدارة للتاجر والمشرف العام.",
        screenshots: [
          {
            src: "assets/images/market-1.png",
            title: "1. الواجهة الرئيسية وتصفح العروض والمنتجات",
            desc: "عرض المنتجات المميزة بالأسعار والمتاجر مع محرك بحث ذكي وتصفية حسب المدن اليمنية."
          },
          {
            src: "assets/images/market-2.png",
            title: "2. الأقسام والتصنيفات المتنوعة",
            desc: "تنظيم ذكي لجميع القطاعات (إلكترونيات، سيارات، عقارات، طاقة شمسية، وأثاث) مع إمكانية تسجيل متجر جديد مجاناً."
          },
          {
            src: "assets/images/market-3.png",
            title: "3. تسجيل الدخول والتصفح الفوري كضيف",
            desc: "واجهة دخول آمنة للتجار والمستخدمين مع خيار تصفح العروض مباشرة كزائر دون الحاجة لإنشاء حساب."
          },
          {
            src: "assets/images/market-4.png",
            title: "4. الإعدادات ودعم تعدد اللغات والمظهر الليلي",
            desc: "تحكم كامل بلغة التطبيق (عربي / English) والتبديل الفوري بين الوضع الداكن والنهاري وإدارة حساب المتجر."
          }
        ],
        features: [
          "دعم تعدد العملات (ريال يمني، ريال سعودي، دولار أمريكي) مع عرض واضح للأسعار.",
          "لوحة تحكم مستقلة لكل تاجر لإضافة المنتجات، العروض، وإدارة حالة المتجر.",
          "نظام صلاحيات متكامل للإدارة العليا لاعتماد المتاجر والمنتجات وإدارة الأقسام.",
          "إشعارات فورية (Push Notifications) عبر OneSignal و Firebase FCM.",
          "تواصل وطلب مباشر عبر واتساب بنقرة واحدة، مع دعم الوضع الليلي والنهاري واللغتين العربية والإنجليزية."
        ],
        waText: "مرحباً مهندس كمال، أرغب بالاستفسار عن تطوير تطبيق تجارة إلكترونية مشابه لمنصة (سوق اليمن الذكي)."
      },
      en: {
        category: "Multi-Vendor E-Commerce App",
        title: "Smart Yemen Market Platform",
        demoText: "Download Page on GitHub",
        legacyDemoText: "Download via Telegram",
        desc: "A comprehensive e-commerce marketplace tailored for the local market, combining seamless shopping for buyers with robust management tools for merchants and admins.",
        screenshots: [
          {
            src: "assets/images/market-1.png",
            title: "1. Home Feed & Featured Deals",
            desc: "Browse featured products, prices, and verified stores with smart search and city-based filtering."
          },
          {
            src: "assets/images/market-2.png",
            title: "2. Multi-Sector Categories & Merchant Onboarding",
            desc: "Organized marketplace categories (Electronics, Cars, Real Estate, Solar Energy, Furniture) with free store registration."
          },
          {
            src: "assets/images/market-3.png",
            title: "3. Secure Login & Instant Guest Browsing",
            desc: "Dedicated login portal for merchants and buyers with one-tap guest browsing without registration."
          },
          {
            src: "assets/images/market-4.png",
            title: "4. App Settings, Bilingual UI & Dark Mode",
            desc: "Instant switching between Arabic and English, Dark Mode support, and full store account management."
          }
        ],
        features: [
          "Multi-currency support (YER, SAR, USD) with clear pricing display.",
          "Dedicated merchant dashboard to manage products, offers, and store profile.",
          "Full super-admin panel for approving vendors, listings, and categories.",
          "Real-time push notifications powered by OneSignal & Firebase FCM.",
          "One-tap WhatsApp ordering, Dark/Light themes, and bilingual Arabic/English UI."
        ],
        waText: "Hello Eng. Kamal, I would like to inquire about building an e-commerce app similar to Smart Yemen Market."
      }
    },
    water: {
      demoUrl: "https://github.com/coderkamal2022/water-billing-system/releases/tag/v1.0.0",
      legacyDemoUrl: "https://t.me/KApexTechYE",
      demoIcon: "📥",
      ar: {
        category: "نظام فوترة ومحاسبة وإدارة مشتركين",
        title: "نظام إدارة وحساب فواتير المياه",
        demoText: "صفحة التحميل على GitHub",
        legacyDemoText: "التحميل عبر قناة تيليجرام",
        desc: "حل برمجي عملي ودقيق لإدارة شبكات ومشاريع المياه الأهلية والتجارية، يختصر وقت الجرد والتحصيل ويمنع الأخطاء الحسابية.",
        screenshots: [
          {
            src: "assets/images/water-1.png",
            title: "1. لوحة الإدارة والمشرف العام",
            desc: "واجهة تحكم مركزية سريعة لإدارة المشتركين، إضافة الخدمات، ومتابعة التقارير المالية والإعدادات العامة."
          },
          {
            src: "assets/images/water-2.png",
            title: "2. احتساب الاستهلاك والفواتير الميدانية",
            desc: "تسجيل قراءة العداد الحالية واحتساب الاستهلاك والرسوم تلقائياً مع خيارات السداد الفوري ومشاركة الفاتورة بصيغة PDF."
          },
          {
            src: "assets/images/water-3.png",
            title: "3. أرشيف الفواتير وسجل السداد والآجل",
            desc: "سجل تفصيلي لكل فواتير المشترك الشهرية يوضح الاستهلاك، القراءات السابقة والحالية، وحالة الدفع (نقداً أو آجل)."
          },
          {
            src: "assets/images/water-4.png",
            title: "4. لوحة التقارير والتحليلات والرسوم البيانية",
            desc: "ملخص مالي دوري، حصر المديونيات والمتأخرات، تحليل الفاقد الفني، ومنحنى أداء التحصيل والمبيعات."
          },
          {
            src: "assets/images/water-5.png",
            title: "5. بوابة الدخول الآمن للنظام",
            desc: "واجهة دخول محمية بصلاحيات مخصصة للمدير والمحاسب والمحصّل الميداني."
          }
        ],
        features: [
          "تسجيل قراءات العدادات الشهرية واحتساب قيمة الاستهلاك والرسوم الثابتة تلقائياً.",
          "ترحيل المتأخرات والديون السابقة لكل مشترك بدقة محاسبية عالية.",
          "تعدد الصلاحيات (مدير نظام، محاسب، محصّل ميداني) لتنظيم العمل.",
          "إصدار كشوفات حساب وتقارير تحصيل يومية وشهرية قابلة للطباعة والمشاركة.",
          "واجهة سريعة وسهلة الاستخدام تعمل بكفاءة في الميدان والمكتب."
        ],
        waText: "مرحباً مهندس كمال، أرغب بالاستفسار عن الحصول على نسخة مخصصة من (نظام حساب وإدارة فواتير المياه)."
      },
      en: {
        category: "Billing, Accounting & Subscriber Management",
        title: "Water Consumption & Billing System",
        demoText: "Download Page on GitHub",
        legacyDemoText: "Download via Telegram",
        desc: "A practical and accurate software solution for managing private and commercial water networks, streamlining meter reading and collections while eliminating calculation errors.",
        screenshots: [
          {
            src: "assets/images/water-1.png",
            title: "1. Admin & Super-Admin Dashboard",
            desc: "Centralized control panel to manage subscribers, add services, and monitor financial reports."
          },
          {
            src: "assets/images/water-2.png",
            title: "2. Meter Reading & Instant Billing Calculation",
            desc: "Enter current meter readings to auto-calculate consumption and fees with instant cash collection and PDF sharing."
          },
          {
            src: "assets/images/water-3.png",
            title: "3. Subscriber Invoice Archive & Payment Ledger",
            desc: "Complete monthly billing history displaying consumption, previous/current readings, and cash/credit payment status."
          },
          {
            src: "assets/images/water-4.png",
            title: "4. Financial Reports & Analytics Dashboard",
            desc: "Periodic financial summaries, overdue arrears tracking, technical loss analysis, and revenue performance charts."
          },
          {
            src: "assets/images/water-5.png",
            title: "5. Secure Role-Based Login Portal",
            desc: "Protected authentication gateway with dedicated permissions for admins, accountants, and field collectors."
          }
        ],
        features: [
          "Monthly meter reading entry with automatic consumption and tariff calculation.",
          "Accurate carryover of previous arrears and balances per subscriber.",
          "Multi-role permissions (System Admin, Accountant, Field Collector).",
          "Printable and shareable subscriber statements and daily/monthly collection reports.",
          "Fast, intuitive interface designed for both field collectors and office management."
        ],
        waText: "Hello Eng. Kamal, I would like to inquire about getting a customized version of the Water Billing System."
      }
    },
    store: {
      demoUrl: "#home",
      demoIcon: "🌐",
      ar: {
        category: "مواقع ويب وصفحات هبوط احترافية",
        title: "تصميم وتطوير مواقع الشركات وصفحات الهبوط التسويقية",
        demoText: "معاينة نموذج موقع حي",
        desc: "بناء مواقع ويب عصرية عالية السرعة مصممة لتمثيل علامتك التجارية باحترافية وتحويل الزوار إلى عملاء فعليين.",
        screenshots: [
          {
            src: "assets/images/websites.png",
            title: "1. واجهة رئيسية عصرية متجاوبة (Hero UI)",
            desc: "تصميم يجذب انتباه الزائر من اللحظة الأولى مع عرض واضح للخدمات وأزرار تواصل سريعة."
          },
          {
            src: "assets/images/website-2.png",
            title: "2. البطاقة التعريفية وروابط التواصل السريع",
            desc: "عرض احترافي لهوية المطور أو الشركة مع أزرار تواصل مباشرة عبر واتساب ومنصات التواصل الاجتماعي بتصميم متجاوب للجوال."
          },
          {
            src: "assets/images/website-3.png",
            title: "3. خطوات العمل ومنهجية التنفيذ",
            desc: "تنظيم بصري واضح لمراحل تنفيذ المشروع خطوة بخطوة داخل بطاقات أنيقة تدعم المظهر الليلي (Dark Mode)."
          },
          {
            src: "assets/images/website-4.png",
            title: "4. نموذج طلب عرض سعر مربوط بواتساب",
            desc: "نموذج تفاعلي ذكي يتيح للعميل تحديد نوع مشروعه وإرسال التفاصيل منسقة مباشرة إلى واتساب بنقرة واحدة."
          }
        ],
        features: [
          "تصميم متجاوب بالكامل (Responsive) يعمل بسلاسة على الهواتف الذكية والأجهزة اللوحية والحواسيب.",
          "دعم ثنائي اللغة (عربي RTL / إنجليزي LTR) مع التبديل الفوري بين المظهر الليلي والنهاري.",
          "نماذج تواصل وطلب عروض أسعار تفاعلية مربوطة مباشرة بواتساب لزيادة معدل التحويل.",
          "تهيئة أساسية لمحركات البحث (SEO) وبطاقات معاينة احترافية عند مشاركة الرابط.",
          "كود نظيف وسريع التحميل بدون تعقيدات أو بطء."
        ],
        waText: "مرحباً مهندس كمال، أرغب في تصميم وتطوير موقع ويب تعريفي / صفحة هبوط احترافية لمشروعي."
      },
      en: {
        category: "Websites & High-Converting Landing Pages",
        title: "Corporate Websites & Marketing Landing Pages",
        demoText: "Live Website Preview",
        desc: "Modern, high-speed websites built to showcase your brand professionally and convert visitors into paying clients.",
        screenshots: [
          {
            src: "assets/images/websites.png",
            title: "1. Modern Responsive Hero Interface",
            desc: "High-impact landing design with clear service highlights and call-to-action buttons."
          },
          {
            src: "assets/images/website-2.png",
            title: "2. Profile Card & Direct Social Links",
            desc: "Professional identity showcase with one-tap WhatsApp and social media buttons optimized for mobile screens."
          },
          {
            src: "assets/images/website-3.png",
            title: "3. Step-by-Step Workflow Showcase",
            desc: "Clear visual breakdown of project execution phases inside sleek Dark Mode cards."
          },
          {
            src: "assets/images/website-4.png",
            title: "4. Interactive WhatsApp Quote Form",
            desc: "Smart inquiry form allowing clients to configure their project and send formatted details directly to WhatsApp."
          }
        ],
        features: [
          "Fully responsive design tailored for smartphones, tablets, and desktops.",
          "Bilingual support (Arabic RTL / English LTR) with instant Dark/Light theme switching.",
          "Interactive quote and inquiry forms integrated directly with WhatsApp.",
          "SEO-ready structure with Open Graph social sharing preview cards.",
          "Clean, lightweight, and fast-loading codebase."
        ],
        waText: "Hello Eng. Kamal, I would like to build a professional website / landing page for my business."
      }
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("kapex_lang", lang);

    const htmlEl = document.documentElement;
    htmlEl.lang = lang;
    htmlEl.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = translations[lang];
    document.title = dict.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.page_desc);

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = lang === "ar" ? "EN" : "عربي";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const waFloatBtn = document.querySelector(".wa-float");
    if (scrollTopBtn) {
      const topLabel = lang === "ar" ? "العودة للأعلى" : "Back to Top";
      scrollTopBtn.setAttribute("title", topLabel);
      scrollTopBtn.setAttribute("aria-label", topLabel);
    }
    if (waFloatBtn) {
      const waLabel = lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp";
      waFloatBtn.setAttribute("title", waLabel);
      waFloatBtn.setAttribute("aria-label", waLabel);
    }
  }

  applyLanguage(currentLang);

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  // تبديل المظهر الليلي / النهاري
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("kapex_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeIcon) themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("kapex_theme", next);
      if (themeIcon) themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    });
  }

  // قائمة الجوال الجانبية
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // نافذة تفاصيل المشاريع + معرض الصور التفاعلي (Modal Gallery)
  const modal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");
  const modalDemoBtn = document.getElementById("modalDemoBtn");
  const modalDemoIcon = document.getElementById("modalDemoIcon");
  const modalDemoText = document.getElementById("modalDemoText");
  const modalDemoBtnLegacy = document.getElementById("modalDemoBtnLegacy");
  const modalDemoLegacyText = document.getElementById("modalDemoLegacyText");

  const modalGallery = document.getElementById("modalGallery");
  const modalSlideImg = document.getElementById("modalSlideImg");
  const modalSlideTitle = document.getElementById("modalSlideTitle");
  const modalSlideDesc = document.getElementById("modalSlideDesc");
  const modalDots = document.getElementById("modalDots");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");

  let activeScreenshots = [];
  let currentSlideIndex = 0;

  function renderSlide(index) {
    if (!activeScreenshots.length || !modalGallery) return;
    currentSlideIndex = (index + activeScreenshots.length) % activeScreenshots.length;
    const slide = activeScreenshots[currentSlideIndex];

    modalSlideImg.style.display = "block";
    modalSlideImg.src = slide.src;
    modalSlideImg.alt = slide.title;
    modalSlideImg.onerror = () => {
      modalSlideImg.style.display = "none";
    };

    modalSlideTitle.textContent = slide.title;
    modalSlideDesc.textContent = slide.desc;

    modalDots.innerHTML = "";
    activeScreenshots.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot" + (idx === currentSlideIndex ? " active" : "");
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => renderSlide(idx));
      modalDots.appendChild(dot);
    });

    const showNav = activeScreenshots.length > 1;
    if (prevSlideBtn) prevSlideBtn.style.display = showNav ? "flex" : "none";
    if (nextSlideBtn) nextSlideBtn.style.display = showNav ? "flex" : "none";
  }

  if (prevSlideBtn) {
    prevSlideBtn.addEventListener("click", () => renderSlide(currentSlideIndex - 1));
  }
  if (nextSlideBtn) {
    nextSlideBtn.addEventListener("click", () => renderSlide(currentSlideIndex + 1));
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const project = projectDetails[key];
      const data = project?.[currentLang];
      if (!data || !modal) return;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;

      activeScreenshots = data.screenshots || [];
      if (activeScreenshots.length > 0 && modalGallery) {
        modalGallery.style.display = "block";
        renderSlide(0);
      } else if (modalGallery) {
        modalGallery.style.display = "none";
      }

      modalFeatures.innerHTML = "";
      data.features.forEach((feat) => {
        const li = document.createElement("li");
        li.textContent = feat;
        modalFeatures.appendChild(li);
      });

      if (modalDemoBtn && project.demoUrl) {
        modalDemoBtn.style.display = "inline-flex";
        modalDemoBtn.href = project.demoUrl;
        if (modalDemoIcon) modalDemoIcon.textContent = project.demoIcon || "📥";
        if (modalDemoText) modalDemoText.textContent = data.demoText;
      } else if (modalDemoBtn) {
        modalDemoBtn.style.display = "none";
      }

      if (modalDemoBtnLegacy && project.legacyDemoUrl) {
        modalDemoBtnLegacy.style.display = "inline-flex";
        modalDemoBtnLegacy.href = project.legacyDemoUrl;
        if (modalDemoLegacyText) {
          modalDemoLegacyText.textContent = data.legacyDemoText || "التحميل عبر قناة تيليجرام";
        }
      } else if (modalDemoBtnLegacy) {
        modalDemoBtnLegacy.style.display = "none";
      }

      modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.waText)}`;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") closeProjectModal();
    if (e.key === "ArrowLeft") renderSlide(currentLang === "ar" ? currentSlideIndex + 1 : currentSlideIndex - 1);
    if (e.key === "ArrowRight") renderSlide(currentLang === "ar" ? currentSlideIndex - 1 : currentSlideIndex + 1);
  });

  // تعبئة نوع المشروع تلقائياً عند الضغط على "اطلب نسخة" أو "ابدأ موقعك"
  const projectTypeSelect = document.getElementById("projectType");
  document.querySelectorAll(".preset-quote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-preset");
      if (projectTypeSelect && preset) {
        projectTypeSelect.value = preset;
      }
    });
  });

  // إرسال نموذج عرض السعر عبر واتساب
  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const type = document.getElementById("projectType").value;
      const platform = document.getElementById("projectPlatform").value;
      const budget = document.getElementById("projectBudget").value;
      const notes = document.getElementById("projectNotes").value.trim();

      const message =
        currentLang === "ar"
          ? `مرحباً مهندس كمال (KApex Tech - كي ابكس تك) 👋\n` +
            `أرغب بطلب عرض سعر لمشروع جديد:\n\n` +
            `• *الاسم / الجهة:* ${name}\n` +
            `• *نوع المشروع:* ${type}\n` +
            `• *المنصات:* ${platform}\n` +
            `• *الميزانية التقديرية:* ${budget}\n` +
            `• *تفاصيل الفكرة:* ${notes}`
          : `Hello Eng. Kamal (KApex Tech) 👋\n` +
            `I would like to request a quote for a new project:\n\n` +
            `• *Name / Company:* ${name}\n` +
            `• *Project Type:* ${type}\n` +
            `• *Platforms:* ${platform}\n` +
            `• *Estimated Budget:* ${budget}\n` +
            `• *Project Details:* ${notes}`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
    });
  }

  // تفعيل الرابط النشط في القائمة + إظهار/إخفاء زر العودة للأعلى أثناء التمرير
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function handleScroll() {
    let currentSection = "";
    sections.forEach((sec) => {
      const sectionTop = sec.offsetTop - 130;
      if (window.scrollY >= sectionTop) {
        currentSection = sec.getAttribute("id");
      }
    });

    navItems.forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href") === `#${currentSection}`) {
        a.classList.add("active");
      }
    });

    if (scrollTopBtn) {
      if (window.scrollY > 350) {
        scrollTopBtn.style.opacity = "1";
        scrollTopBtn.style.pointerEvents = "auto";
        scrollTopBtn.style.transform = "translateY(0)";
      } else {
        scrollTopBtn.style.opacity = "0";
        scrollTopBtn.style.pointerEvents = "none";
        scrollTopBtn.style.transform = "translateY(10px)";
      }
    }
  }

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});