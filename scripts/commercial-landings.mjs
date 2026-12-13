import { industryPages } from "./industry-landings.mjs";

export function commercialPages({
  PATHS,
  section,
  cards,
  serviceRows,
  processSteps,
  workCards,
  readingCards,
  reviewsSection,
  includeSection,
  AR_PROCESS,
}) {
  const EN_PROCESS = [
    ["Understand the business", "Audience, the action you want, constraints and the content you already have."],
    ["Write the scope", "Pages, languages, features and what can wait — before any price."],
    ["Design and content", "Structure, interface and the contact path, plus who supplies copy and photos."],
    ["Build and review", "A preview link you open on your phone, then the agreed revisions."],
    ["Launch", "Pages, links, forms and Google indexability checked before going live."],
    ["After launch", "Maintenance, updates and the next version, as agreed."],
  ];

  const websiteOfferEn = {
    kicker: "Consultation",
    title: "Twenty minutes to decide what the site should do",
    body: "Tell us what you sell and who the customer is. Three short questions, then WhatsApp with the brief written. The call decides the pages, the language, and what can wait. It is not a finished design.",
    cta: "Book a project consultation",
  };

  const websiteOfferAr = {
    kicker: "استشارة",
    title: "عشرون دقيقة لتحديد ما يفعله الموقع",
    body: "أخبرنا ماذا تبيع ومن عميلك. ثلاثة أسئلة، ثم واتساب وفيه وصف المشروع. المكالمة تحدد الصفحات واللغة وما يُؤجَّل. ليست تصميمًا نهائيًا.",
    cta: "احجز استشارة للمشروع",
  };

  const websiteIncludeEn = includeSection({
    kicker: "What is included",
    title: "What a website project covers",
    intro: "Price follows the written scope. These items are part of website and shop quotes unless a line is excluded in writing.",
    items: [
      ["A project consultation", "We decide the pages, the language, and what can wait before any price."],
      ["Written scope before price", "Pages, languages, features, and what can wait — in one document you approve."],
      ["First-year domain and hosting", "Included in the website or shop quote, with accounts in your company name."],
      ["You own the website", "Files and admin access are handed over. We do not hold the site after delivery."],
      ["Mobile-first, WhatsApp path", "Pages that read on a phone, with a clear call, WhatsApp, or order action."],
      ["Arabic and English when needed", "RTL and bilingual copy built together, not pasted on at the end."],
    ],
  });

  const websiteIncludeAr = includeSection({
    kicker: "ماذا يشمل العمل؟",
    title: "ما يدخل عرض الموقع",
    intro: "السعر يتبع النطاق المكتوب. البنود التالية جزء من مشاريع المواقع والمتاجر ما لم يُستثنَ بند في الاتفاق.",
    items: [
      ["استشارة للمشروع", "نحدد الصفحات واللغة وما يُؤجَّل، قبل أي سعر."],
      ["نطاق مكتوب قبل السعر", "الصفحات واللغات والوظائف وما يُؤجَّل، في ملف توافق عليه."],
      ["الدومين والاستضافة للسنة الأولى", "ضمن عرض الموقع أو المتجر، والحسابات باسم شركتك لا باسمنا."],
      ["ملكية الموقع لك", "الملفات وحسابات الإدارة تُسلَّم لك. نحن لا نحتجز الموقع بعد التسليم."],
      ["موبايل أولًا ومسار واتساب", "صفحات تُقرأ من الهاتف، وزر واضح لمكالمة أو واتساب أو طلب."],
      ["عربي وإنجليزي عند الحاجة", "واجهة RTL تُبنى مع المحتوى، لا ترجمة تُلصق في الآخر."],
    ],
  });

  return [
    {
      id: "dev-en",
      file: "web-development-egypt/index.html",
      path: PATHS.devEn,
      lang: "en",
      alternates: { en: PATHS.devEn, ar: PATHS.devAr },
      langSwitch: { en: PATHS.devEn, ar: PATHS.devAr },
      wizard: "website",
      title: "Web Development Company in Egypt | Power Shift Cairo",
      description:
        "Web development company in Egypt for businesses that need a site that works: company websites, shops, landing pages, Arabic and English, WhatsApp enquiries. Built in Cairo. 101 Google reviews.",
      crumb: "Web development in Egypt",
      kicker: "Web development company in Egypt",
      h1: "Web development company in Egypt — we build the site your customer can actually use",
      lead: "Power Shift is a Cairo studio that develops websites and shops for companies in Egypt and the GCC. Design is part of the job. The job itself is a live site on the phone, with a path to a call, WhatsApp, or an order.",
      cta: "Book a project consultation",
      ctaShort: "Consultation",
      waCta: "WhatsApp Us",
      proof: "5.0 from 101 Google reviews",
      service: {
        name: "Web development company in Egypt",
        description: "Custom web development for company websites, landing pages and shops, built by Power Shift in Cairo for businesses in Egypt.",
        type: "Web development",
        areaServed: ["Egypt"],
      },
      offer: websiteOfferEn,
      sections: [
        section({
          kicker: "Who this is for",
          title: "Owners looking for a web development company, not a template seller",
          intro: "If you searched for a website development company in Egypt, you need someone who will write the scope, build the pages, and stay after launch.",
          extraClass: "about-page",
          body: cards([
            ["Companies that still explain the business on WhatsApp", "A site that states what you do, who it is for, and how to reach you — one link you can send."],
            ["Teams comparing agencies in Egypt", "Live work you can open, a written scope before price, and a named person after launch."],
            ["Businesses that need Arabic and English", "RTL and both languages built as one product, not a translation bolted on."],
            ["Owners who also need a shop later", 'We will say if version one is a site or a store. Shop work lives on <a href="/ecommerce-website-development">ecommerce website development</a>.'],
          ]),
        }),
        websiteIncludeEn,
        section({
          kicker: "What we develop",
          title: "Websites, shops, and landing pages — scoped as separate jobs",
          dark: true,
          body: `          <div class="service-table">
${serviceRows([
  ["Business website", "Pages for the company, services, work and contact, built to load on a phone."],
  ["Landing page", "One offer, one audience, one action, when a full site is more than you need."],
  ["Ecommerce when it is the right shape", 'Catalogue, cart, WhatsApp order or checkout — see <a href="/ecommerce-website-development">ecommerce development</a>.'],
  ["Cairo-based delivery", 'The studio is in Cairo. Local website work is also covered on <a href="/website-development-cairo">website development in Cairo</a>.'],
])}
          </div>
          <p class="services-also">For operations software rather than a public site, see <a href="/custom-software-development">custom software development</a>. For design-led company sites, see <a href="/web-design-egypt">website design in Egypt</a>.</p>`,
        }),
        section({
          kicker: "Work you can open",
          title: "Sites this studio has already shipped",
          intro: "We do not publish traffic or sales numbers a client has not approved.",
          body: `          <div class="related-grid">
${workCards("en", [
  ["heba", "Dr. Heba Ezz El-Arab clinic website", "Clinic pages families can find, fast on a phone, with WhatsApp booking."],
  ["radwan", "Radwan Ezz El-Arab law office website", "Arabic law-office site with practice areas and WhatsApp booking."],
  ["via", "VIA Holidays travel website", "Travel site with destination pages and a clear enquiry path."],
  ["lodiamo", "Lodiamo corporate website", "Catalogue pages a Gulf buyer can find, fast enough for a commercial enquiry."],
  ["medlab", "MedLab Market catalogue", "Arabic medical catalogue with cart and a quote request path."],
  ["adam", "Adam Trending kids shop", "Arabic shop with cart orders sent on WhatsApp."],
])}
          </div>`,
        }),
        reviewsSection("en", ["nour", "mina", "salma", "maya"], {
          kicker: "Client reviews",
          title: "What clients say about the build",
          note: "Average of 101 Google reviews",
          readAll: "Read all reviews",
          leave: "Leave a review",
        }),
        section({
          kicker: "Process",
          title: "From brief to a live URL",
          body: `          <div class="process">
${processSteps(EN_PROCESS)}
          </div>`,
        }),
        section({
          kicker: "Related pages",
          title: "Pick the page that matches the search you came from",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.egyptEn, "Website design company in Egypt", "When the look, structure and enquiry path are the main job."],
  [PATHS.cairoEn, "Website development in Cairo", "When you want a Cairo studio you can reach on WhatsApp."],
  [PATHS.shopEn, "Ecommerce website development", "When the job is a shop, catalogue or wholesale path."],
  [PATHS.softwareEn, "Custom software development", "When a public website is not enough."],
])}
          </div>`,
        }),
      ],
      faqKicker: "FAQ",
      faqTitle: "Before you brief a web development company",
      faq: [
        ["Are you a web development company in Egypt?", "Yes. Power Shift is based in Cairo and develops company websites, landing pages, and shops for businesses in Egypt and the GCC. Book a consultation and we write what belongs in the first version."],
        ["How much does web development cost in Egypt?", 'There is no single price. Cost follows pages, languages, content and features, and we set it after the scope is clear. Read <a href="/blog/how-much-does-a-website-cost-in-egypt.html">what changes website cost</a>.'],
        ["Do you include domain and hosting?", "On website and shop projects, the first year of domain and hosting is included in the quote. Accounts stay in your company name."],
        ["Who owns the website?", "You do. Files and admin access are handed over. That is written into the scope."],
        ["Do you build Arabic and English sites?", "Yes, when it is in the scope. Interface, copy and RTL are built together."],
        ["Is this the same as website design?", `Design is part of development. If you searched specifically for design, use <a href="${PATHS.egyptEn}">website design in Egypt</a>.`],
      ],
      final: {
        kicker: "Next step",
        title: "Tell us what the business does",
        body: "We book a short consultation, then write what belongs in version one.",
        cta: "Book a project consultation",
      },
    },
    {
      id: "dev-ar",
      file: "ar/شركة-برمجة-مواقع/index.html",
      path: PATHS.devAr,
      lang: "ar",
      alternates: { en: PATHS.devEn, ar: PATHS.devAr },
      langSwitch: { en: PATHS.devEn, ar: PATHS.devAr },
      wizard: "website",
      title: "شركة برمجة مواقع في مصر | باور شيفت القاهرة",
      description:
        "شركة برمجة مواقع في مصر لأصحاب الشركات: موقع يعمل من الموبايل، عربي وإنجليزي، مسار واتساب، ونطاق مكتوب قبل السعر. استوديو في القاهرة و101 مراجعة على جوجل بتقييم 5.",
      crumb: "شركة برمجة مواقع",
      kicker: "شركة برمجة مواقع في مصر",
      h1: "شركة برمجة مواقع في مصر — نبرمج موقعًا يمكنك إرساله إلى عميلك",
      lead: "باور شيفت استوديو في القاهرة يبرمج مواقع الشركات والمتاجر. التصميم جزء من العمل. العمل نفسه موقع يُفتح من الهاتف، وله خطوة واضحة: مكالمة أو واتساب أو طلب.",
      cta: "احجز استشارة للمشروع",
      ctaShort: "احجز استشارة للمشروع",
      waCta: "راسلنا واتساب",
      proof: "5.0 من 101 مراجعة على جوجل",
      service: {
        name: "شركة برمجة مواقع في مصر",
        description: "برمجة مواقع الشركات وصفحات الهبوط والمتاجر الإلكترونية من باور شيفت في القاهرة.",
        type: "Web development",
        areaServed: ["Egypt"],
      },
      offer: websiteOfferAr,
      sections: [
        section({
          kicker: "لمن الصفحة؟",
          title: "لصاحب النشاط الذي يبحث عن شركة برمجة، لا عن قالب جاهز",
          intro: "إذا كنت تبحث عن شركة برمجة مواقع، فأنت تحتاج من يكتب النطاق، ويبرمج الصفحات، ويبقى بعد الإطلاق.",
          extraClass: "about-page",
          body: cards([
            ["شركات تشرح عملها في كل مرة على واتساب", "موقع يوضح ماذا تقدم ولمن، ورابط واحد ترسله بدل الشرح المتكرر."],
            ["مقارنة بين شركات برمجة في مصر", "أعمال يمكنك فتحها، ونطاق مكتوب قبل السعر، ومسؤول باسمه بعد الإطلاق."],
            ["عمل بالعربية والإنجليزية", "واجهة من اليمين واللغتان منتج واحد، لا ترجمة تُضاف في النهاية."],
            ["إذا احتجت متجرًا لاحقًا", `نقول من البداية إن كان الموقع يكفي أم المتجر. تفاصيل المتاجر في <a href="${PATHS.shopAr}">تصميم متجر إلكتروني</a>.`],
          ]),
        }),
        websiteIncludeAr,
        section({
          kicker: "ماذا نبرمج؟",
          title: "موقع شركة، صفحة هبوط، أو متجر — كل واحد نطاقه",
          dark: true,
          body: `          <div class="service-table">
${serviceRows([
  ["موقع شركة", "صفحات النشاط والخدمات والأعمال والتواصل، تعمل من الهاتف."],
  ["صفحة هبوط", "عرض واحد وجمهور واحد وفعل واحد، عندما يكون الموقع الكامل أكبر من الحاجة."],
  ["متجر عند الحاجة", `كتالوج وسلة وطلب واتساب أو دفع — <a href="${PATHS.shopAr}">تصميم متجر إلكتروني</a>.`],
  ["تنفيذ من القاهرة", `الاستوديو في القاهرة. إذا كنت تبحث محليًا: <a href="${PATHS.cairoAr}">تصميم مواقع في القاهرة</a>.`],
])}
          </div>
          <p class="services-also">إذا كان المطلوب برنامجًا للفريق لا موقعًا عامًا، راجع <a href="${PATHS.softwareAr}">برمجة أنظمة مخصصة</a>. وإذا كان البحث عن تصميم مواقع الشركات: <a href="${PATHS.egyptAr}">تصميم مواقع في مصر</a>.</p>`,
        }),
        section({
          kicker: "أعمال يمكن فتحها",
          title: "مواقع برمجناها ويمكنك فتحها",
          intro: "لا ننشر أرقام زيارات أو مبيعات لم يصرّح بها العميل.",
          body: `          <div class="related-grid">
${workCards("ar", [
  ["heba", "موقع عيادة د. هبة عز العرب", "صفحة للعيادة ولكل فرع. تفتح على الموبايل، والحجز على واتساب من الشاشة الأولى."],
  ["radwan", "موقع مكتب رضوان عز العرب", "موقع محاماة بالعربي ومجالات عمل ومسار واتساب."],
  ["via", "موقع VIA Holidays", "موقع سفر بصفحات وجهات ومسار استفسار."],
  ["medlab", "كتالوج MedLab Market", "كتالوج طبي عربي وسلة وطلب عرض سعر."],
  ["adam", "متجر Adam Trending", "متجر عربي والطلب يكتمل على واتساب."],
  ["lodiamo", "موقع Lodiamo", "يصل إلى خط المنتجات بالعربي أو الإنجليزي، ويرسل استفساره قبل أن يغلق الصفحة."],
])}
          </div>`,
        }),
        reviewsSection("ar", ["marwan", "hazem", "basant", "mahmoud"], {
          kicker: "آراء العملاء",
          title: "ماذا يقول العملاء عن التنفيذ",
          note: "المتوسط من 101 مراجعة على جوجل",
          readAll: "اقرأ كل المراجعات",
          leave: "اكتب تقييمك",
        }),
        section({
          kicker: "طريقة العمل",
          title: "من الرسالة إلى رابط حي",
          body: `          <div class="process">
${processSteps(AR_PROCESS)}
          </div>`,
        }),
        section({
          kicker: "صفحات مرتبطة",
          title: "اختَر الصفحة الأقرب لبحثك",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.egyptAr, "شركة تصميم مواقع في مصر", "عندما يكون التركيز على شكل الموقع ومسار التواصل."],
  [PATHS.companyAr, "تصميم موقع شركة", "عندما يكون المطلوب موقع شركة يوضح النشاط."],
  [PATHS.cairoAr, "شركة تصميم مواقع في القاهرة", "عندما تبحث عن استوديو في القاهرة."],
  [PATHS.softwareAr, "برمجة أنظمة مخصصة", "عندما لا يكفي الموقع العام."],
])}
          </div>`,
        }),
      ],
      faqKicker: "أسئلة شائعة",
      faqTitle: "قبل أن ترسل التفاصيل إلى شركة برمجة مواقع",
      faq: [
        ["كم تكلفة برمجة موقع في مصر؟", 'لا يوجد سعر واحد. التكلفة تتبع الصفحات واللغات والمحتوى والوظائف، وتُحدَّد بعد النطاق. اقرأ <a href="/ar/blog/how-much-does-a-website-cost-in-egypt.html">ما الذي يغيّر التكلفة</a>.'],
        ["الدومين والاستضافة مشمولين؟", "في مشاريع المواقع والمتاجر السنة الأولى من الدومين والاستضافة ضمن العرض، والحسابات باسم شركتك."],
        ["من يملك الموقع؟", "أنت. تُسلَّم الملفات وصلاحيات الإدارة، وهذا مكتوب في النطاق."],
        ["هل تبنون بالعربية والإنجليزية؟", "نعم عندما يكون ذلك ضمن النطاق. الواجهة والنصوص والاتجاه من اليمين تُبنى معًا."],
      ],
      final: {
        kicker: "الخطوة التالية",
        title: "أخبرنا بما يفعله النشاط",
        body: "نحدد اتجاه النسخة الأولى، ثم نكتب النطاق.",
        cta: "احجز استشارة للمشروع",
      },
    },
    {
      id: "cairo-en",
      file: "website-development-cairo/index.html",
      path: PATHS.cairoEn,
      lang: "en",
      alternates: { en: PATHS.cairoEn, ar: PATHS.cairoAr },
      langSwitch: { en: PATHS.cairoEn, ar: PATHS.cairoAr },
      wizard: "website",
      title: "Website Development in Cairo | Power Shift",
      description:
        "Website development in Cairo for companies, clinics and shops. A remote-first studio based in Cairo — WhatsApp, preview links, written scope. Arabic and English. 101 Google reviews.",
      crumb: "Website development in Cairo",
      kicker: "Website development company in Cairo",
      h1: "Website development in Cairo for businesses that want a studio they can actually reach",
      lead: "Power Shift is based in Cairo. We do not run a walk-in office. Work happens on WhatsApp, calls, and preview links you open on your phone — for clients in Cairo, the rest of Egypt, and the GCC.",
      cta: "Book a project consultation",
      ctaShort: "Consultation",
      waCta: "WhatsApp Us",
      proof: "5.0 from 101 Google reviews",
      service: {
        name: "Website development in Cairo",
        description: "Website design and development for businesses, delivered by a Cairo studio over WhatsApp, calls and preview links.",
        type: "Website development",
        areaServed: ["Cairo", "Egypt"],
      },
      offer: websiteOfferEn,
      sections: [
        section({
          kicker: "Cairo, honestly",
          title: "A Cairo studio — not a fake local branch",
          intro: "If you searched for a web design company in Cairo, you should know how delivery actually works.",
          extraClass: "about-page",
          body: cards([
            ["Based in Cairo", "The founder and the build sit in Cairo. You reach the people who will do the work."],
            ["No public walk-in office", "We do not ask you to visit a showroom. Briefs, reviews and launch happen online."],
            ["Same city, same working hours", "Calls are easy to schedule. WhatsApp is the default thread."],
            ["Work already done for Cairo businesses", 'Clinic and law-office sites for Cairo practices — <a href="/work/heba.html">Dr. Heba Ezz</a> and <a href="/work/radwan.html">Radwan Ezz El-Arab</a>.'],
          ]),
        }),
        websiteIncludeEn,
        section({
          kicker: "What we build from Cairo",
          title: "Company sites, landing pages, and shops",
          dark: true,
          body: `          <div class="service-table">
${serviceRows([
  ["Company website", "The page a Cairo client can send instead of explaining the business again."],
  ["Landing page", "One offer and one action for a campaign or a first version."],
  ["Shop or catalogue", `When selling is the job — <a href="${PATHS.shopEn}">ecommerce website development</a>.`],
  ["Egypt-wide or GCC", `Clients outside Cairo are normal. Egypt-wide work: <a href="${PATHS.devEn}">web development in Egypt</a>.`],
])}
          </div>`,
        }),
        section({
          kicker: "Cairo work you can open",
          title: "Sites built for businesses you can recognise",
          body: `          <div class="related-grid">
${workCards("en", [
  ["heba", "Dr. Heba Ezz El-Arab clinic website", "Geriatric clinic site with New Cairo and Mohandessin pages."],
  ["radwan", "Radwan Ezz El-Arab law office", "Arabic Cairo law-office site with WhatsApp booking."],
  ["nourvive", "Nourvive beauty storefront", "A beauty shop buyers can find, that opens fast, with a cart."],
  ["corolla", "Corolla food shop", "Egyptian brand shop for homes and wholesale orders."],
])}
          </div>`,
        }),
        reviewsSection("en", ["mina", "salma", "nour", "karim"], {
          kicker: "Client reviews",
          title: "What clients say",
          note: "Average of 101 Google reviews",
          readAll: "Read all reviews",
          leave: "Leave a review",
        }),
        section({
          kicker: "Related",
          title: "If Cairo was not the word you searched",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.devEn, "Web development company in Egypt", "Egypt-wide development, same studio."],
  [PATHS.egyptEn, "Website design in Egypt", "Design and enquiry path for company sites."],
  [PATHS.softwareEn, "Custom software development", "When you need a system, not a brochure site."],
])}
          </div>`,
        }),
      ],
      faqKicker: "FAQ",
      faqTitle: "Working with a Cairo web studio",
      faq: [
        ["Do you develop websites in Cairo?", "Yes. Power Shift is based in Cairo. We build company websites, shops, and landing pages for businesses in Cairo, the rest of Egypt, and the GCC. There is no walk-in office. You brief us on WhatsApp and review a preview link."],
        ["Do you have an office in Cairo I can visit?", "We are remote-first in Cairo and do not operate a public walk-in office. You brief and review online."],
        ["Do you only work with Cairo clients?", "No. Cairo is where we sit. We also work across Egypt and remotely with GCC companies."],
        ["Who owns the domain?", "You do. On website projects the first year of domain and hosting is included in the quote, in your company account."],
        ["How do reviews happen?", "A preview link you open on your phone, plus WhatsApp or a scheduled call."],
      ],
      final: {
        kicker: "Next step",
        title: "Message from Cairo working hours",
        body: "أرسل اسم النشاط وما الذي يجب أن يفعله الموقع. نرد على واتساب بأسئلة النطاق.",
        cta: "Book a project consultation",
      },
    },
    {
      id: "cairo-ar",
      file: "ar/تصميم-مواقع-القاهرة/index.html",
      path: PATHS.cairoAr,
      lang: "ar",
      alternates: { en: PATHS.cairoEn, ar: PATHS.cairoAr },
      langSwitch: { en: PATHS.cairoEn, ar: PATHS.cairoAr },
      wizard: "website",
      title: "شركة تصميم مواقع في القاهرة | باور شيفت",
      description:
        "شركة تصميم مواقع في القاهرة لأصحاب الشركات والعيادات والمتاجر. استوديو في القاهرة يعمل عبر الإنترنت: واتساب وروابط معاينة ونطاق مكتوب. عربي وإنجليزي. 15 تقييمًا من 5 نجوم.",
      crumb: "تصميم مواقع في القاهرة",
      kicker: "شركة تصميم مواقع في القاهرة",
      h1: "شركة تصميم مواقع في القاهرة — استوديو يمكنك الوصول إليه على واتساب",
      lead: "باور شيفت في القاهرة. لا يوجد مكتب لاستقبال الزيارات. العمل يتم عبر واتساب ومكالمات وروابط معاينة تفتحها من هاتفك، لعملاء القاهرة وباقي مصر والخليج.",
      cta: "احجز استشارة للمشروع",
      ctaShort: "احجز استشارة للمشروع",
      waCta: "راسلنا واتساب",
      proof: "5.0 من 101 مراجعة على جوجل",
      service: {
        name: "شركة تصميم مواقع في القاهرة",
        description: "تصميم وبرمجة مواقع الشركات من استوديو في القاهرة عبر واتساب والمكالمات وروابط المراجعة.",
        type: "Website design and development",
        areaServed: ["Cairo", "Egypt"],
      },
      offer: websiteOfferAr,
      sections: [
        section({
          kicker: "القاهرة بوضوح",
          title: "استوديو في القاهرة، بلا فرع شكلي",
          intro: "إذا كنت تبحث عن شركة تصميم مواقع في القاهرة، فمن حقك أن تعرف كيف يتم العمل.",
          extraClass: "about-page",
          body: cards([
            ["من القاهرة", "المؤسس والتنفيذ هنا. تتحدث مع من سيبني الموقع."],
            ["بلا مكتب للزيارات", "لا نطلب منك زيارة معرض. يُنجز الموجز والمراجعة والإطلاق عبر الإنترنت."],
            ["نفس التوقيت", "المكالمات سهلة، وواتساب هو الخط الأساسي."],
            ["شغل للقاهرة موجود", `مواقع عيادات ومكاتب في القاهرة — <a href="/work/heba.html">د. هبة عز</a> و<a href="/work/radwan.html">رضوان عز العرب</a>.`],
          ]),
        }),
        websiteIncludeAr,
        section({
          kicker: "ماذا نبني من القاهرة؟",
          title: "موقع شركة، صفحة هبوط، أو متجر",
          dark: true,
          body: `          <div class="service-table">
${serviceRows([
  ["موقع شركة", "الصفحة التي يرسلها العميل في القاهرة بدل أن يشرح النشاط مرة أخرى."],
  ["صفحة هبوط", "عرض واحد وفعل واحد لحملة أو نسخة أولى."],
  ["متجر أو كتالوج", `عندما يكون البيع هو العمل — <a href="${PATHS.shopAr}">تصميم متجر إلكتروني</a>.`],
  ["خارج القاهرة أيضًا", `عملاء المحافظات والخليج جزء من العمل. على مستوى مصر: <a href="${PATHS.devAr}">شركة برمجة مواقع</a>.`],
])}
          </div>`,
        }),
        section({
          kicker: "أعمال من القاهرة",
          title: "مواقع لأنشطة يمكنك التعرف عليها",
          body: `          <div class="related-grid">
${workCards("ar", [
  ["heba", "موقع عيادة د. هبة عز العرب", "موقع عيادة بصفحات التجمع والمهندسين."],
  ["radwan", "موقع مكتب رضوان عز العرب", "موقع محاماة في القاهرة وحجز واتساب."],
  ["nourvive", "متجر Nourvive", "صفحة لكل منتج، بالعربي أو الإنجليزي، والسلة لا تقف."],
  ["corolla", "متجر Corolla", "متجر علامة مصرية للأفراد والجملة."],
])}
          </div>`,
        }),
        reviewsSection("ar", ["marwan", "basant", "hazem", "mahmoud"], {
          kicker: "آراء العملاء",
          title: "ماذا يقول العملاء",
          note: "المتوسط من 101 مراجعة على جوجل",
          readAll: "اقرأ كل المراجعات",
          leave: "اكتب تقييمك",
        }),
        section({
          kicker: "صفحات مرتبطة",
          title: "إذا لم تكن القاهرة كلمة البحث الوحيدة",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.devAr, "شركة برمجة مواقع في مصر", "برمجة مواقع على مستوى مصر."],
  [PATHS.egyptAr, "شركة تصميم مواقع في مصر", "تصميم مواقع الشركات والعيادات والمتاجر."],
  [PATHS.companyAr, "تصميم موقع شركة", "عندما يكون المطلوب موقع شركة يوضح النشاط."],
])}
          </div>`,
        }),
      ],
      faqKicker: "أسئلة شائعة",
      faqTitle: "العمل مع استوديو مواقع في القاهرة",
      faq: [
        ["هل لديكم مكتب أزوره في القاهرة؟", "نعمل عن بُعد من القاهرة، ولا يوجد مكتب لاستقبال الزيارات. الموجز والمراجعة يتمان عبر الإنترنت."],
        ["هل تعملون مع عملاء خارج القاهرة؟", "نعم. القاهرة مقرنا. نعمل في باقي مصر ومع شركات الخليج عن بُعد."],
        ["من يملك الدومين؟", "أنت. في مشاريع المواقع، السنة الأولى من الدومين والاستضافة ضمن العرض، والحساب باسم شركتك."],
        ["كيف تتم المراجعة؟", "رابط تجريبي تفتحه من الهاتف، ثم واتساب أو مكالمة في موعد."],
      ],
      final: {
        kicker: "الخطوة التالية",
        title: "راسلنا من هنا، في توقيت القاهرة",
        body: "اسم النشاط، وما الذي يجب أن يفعله الموقع. نرد بأسئلة النطاق على واتساب.",
        cta: "احجز استشارة للمشروع",
      },
    },
    {
      id: "company-ar",
      file: "ar/تصميم-موقع-شركة/index.html",
      path: PATHS.companyAr,
      lang: "ar",
      langSwitch: { en: PATHS.egyptEn, ar: PATHS.companyAr },
      wizard: "website",
      title: "تصميم موقع شركة في مصر | موقع تعريفي من باور شيفت",
      description:
        "تصميم موقع شركة في مصر: الخدمات، الأعمال، وواتساب أو اتصال في رابط واحد. استشارة للمشروع، والموقع باسم شركتك. من القاهرة.",
      crumb: "تصميم موقع شركة",
      kicker: "موقع تعريفي للشركات",
      h1: "موقع تعريفي يشرح شركتك، ويعطي العميل رابطًا يثق به ويتواصل منه",
      lead: "العميل الجاد يطلب رابطًا، لا شرحًا طويلًا على واتساب. نبني موقع الشركة على نشاطك: ماذا تقدّم، لمن، وأين يتواصل. الموقع مخصص، وليس قالبًا نغيّر عليه الاسم.",
      cta: "احجز استشارة للمشروع",
      ctaShort: "احجز استشارة للمشروع",
      waCta: "راسلنا واتساب",
      secondary: { href: "#examples", label: "شاهد نماذج أعمالنا" },
      proof: "5.0 من 101 مراجعة على جوجل",
      service: {
        name: "تصميم موقع تعريفي للشركات",
        description: "تصميم وبرمجة مواقع تعريفية للشركات والخدمات المهنية في مصر، من باور شيفت في القاهرة.",
        type: "Company website design",
        areaServed: ["Egypt"],
      },
      offer: {
        kicker: "استشارة",
        title: "عندك شركة وتحتاج رابطًا ترسله للعميل؟",
        body: "أرسل نشاطك ومن عميلك. نحدد في المكالمة الصفحات التي تدخل النسخة الأولى. ليست تصميمًا نهائيًا قبل الاتفاق.",
        cta: "احجز استشارة للمشروع",
      },
      sections: [
        section({
          kicker: "لمن هذا الموقع؟",
          title: "شركات ومكاتب تحتاج أن تُفهم من أول زيارة",
          intro: "الموقع التعريفي يناسب من يبيع خدمة أو خبرة، لا من يبيع منتجًا من سلة.",
          extraClass: "about-page",
          body: cards([
            ["شركات وخدمات", "النشاط، الخدمات، الأعمال، وطريقة التواصل في رابط واحد يُرسل للعميل."],
            ["عيادات وأطباء", `التخصص، الفروع، والحجز. <a href="${PATHS.clinicAr}">تصميم موقع للعيادات والأطباء</a>.`],
            ["مكاتب محاماة", `مجالات العمل والاستشارة. <a href="${PATHS.lawAr}">تصميم موقع مكتب محاماة</a>.`],
            ["محاسبة واستشارات", `شرح الخدمات المهنية. <a href="${PATHS.accountingAr}">تصميم موقع مكتب محاسبة</a>.`],
            ["شركات عقارات", `تعريف الشركة، والعقارات إذا اتُفق عليها. <a href="${PATHS.realestateAr}">تصميم موقع شركة عقارات</a>.`],
            ["إذا كان البيع من سلة", `هذا متجر، لا موقع تعريفي. <a href="${PATHS.shopAr}">تصميم متجر إلكتروني</a>.`],
          ]),
        }),
        section({
          kicker: "المشكلة",
          title: "ما الذي يتعب صاحب الشركة قبل أن يوجد موقع",
          extraClass: "about-page",
          body: cards([
            ["الشرح يتكرر كل يوم", "العميل يسأل على واتساب: ماذا تقدمون؟ الموقع يجيب مرة، والرابط يُرسل بعدها."],
            ["السوشيال لا يكفي للعميل الجاد", "المنشور يختفي. الموقع عنوان ثابت باسم الشركة."],
            ["الثقة ناقصة", "بدون أعمال يمكن فتحها، وبدون عنوان ورقم واضحين، يبقى القرار معلّقًا."],
            ["النشاط سيكبر", "النسخة الأولى صغيرة، والصفحات الجديدة تُضاف عندما تحتاجها، لا كل شيء من اليوم الأول."],
          ]),
        }),
        websiteIncludeAr,
        section({
          kicker: "النطاق",
          title: "ما يمكن أن يشمله موقع الشركة، حسب الاتفاق",
          intro: "ليست كل المشاريع تشمل كل بند. النطاق المكتوب هو الذي يُسعَّر.",
          dark: true,
          body: `          <div class="service-table">
${serviceRows([
  ["الرئيسية", "جملة واضحة عن النشاط، ودليل أن الشركة حقيقية، وزر تواصل ظاهر."],
  ["من نحن", "من يقف خلف العمل، عندما يفيد ذلك قرار العميل."],
  ["الخدمات", "كل خدمة في قسم أو صفحة، بلا حشو."],
  ["أعمال سابقة", "أمثلة تُفتح، إن وُجدت ووافق العميل على عرضها."],
  ["التواصل", "واتساب وهاتف، ونموذج عند الحاجة."],
  ["عربي وإنجليزي", "عندما يقرأ عملاؤك اللغتين. كل لغة عنوانها، وواجهة عربية من اليمين."],
  ["أساس تقني للبحث", "عناوين صفحات واضحة وبنية يقرأها جوجل. لا نعد بترتيب أول."],
  ["الدومين والاستضافة والدعم", "السنة الأولى من الدومين والاستضافة ضمن عرض الموقع، والحساب باسم شركتك. الدعم بعد الإطلاق حسب الاتفاق."],
])}
          </div>
          <p class="services-also">إذا كنت تبحث عن شركة تبني الموقع: <a href="${PATHS.devAr}">شركة برمجة مواقع</a>. للسياق الأوسع: <a href="${PATHS.egyptAr}">تصميم مواقع في مصر</a>.</p>`,
        }),
        section({
          id: "examples",
          kicker: "أمثلة",
          title: "مواقع شركات ومكاتب يمكن فتحها",
          intro: "المباشر منشور على دومين العميل. المعاينة مراجعة منشورة، وليست أرقام إطلاق. لا ننشر زيارات أو مبيعات لم يوافق عليها العميل.",
          body: `          <div class="related-grid">
${workCards("ar", [
  ["heba", "موقع عيادة د. هبة عز العرب", "مباشر: صفحة للعيادة ولكل فرع في القاهرة، والحجز على واتساب."],
  ["abdallah", "موقع مركز القلب في العاشر من رمضان", "مباشر: صفحة لكل فحص، والحجز اتصال أو واتساب."],
  ["radwan", "موقع مكتب رضوان عز العرب", "معاينة: موقع مكتب محاماة بالعربية. ليست أرقام قضايا."],
  ["lodiamo", "موقع Lodiamo لتجارة الأغذية", "مباشر: موقع شركة في الإمارات، والكتالوج يفتح والاستفسار من الصفحة."],
])}
          </div>`,
        }),
        reviewsSection("ar", ["marwan", "hazem", "basant"], {
          kicker: "آراء العملاء",
          title: "ماذا يقول أصحاب المواقع",
          note: "المتوسط من 101 مراجعة على جوجل",
          readAll: "اقرأ كل المراجعات",
          leave: "اكتب تقييمك",
        }),
        section({
          kicker: "طريقة العمل",
          title: "من فهم النشاط إلى الإطلاق",
          body: `          <div class="process">
${processSteps(AR_PROCESS)}
          </div>`,
        }),
        section({
          kicker: "التكلفة",
          title: "ما الذي يغيّر سعر موقع الشركة",
          intro: "لا ننشر رقمًا واحدًا. السعر يتبع النطاق المكتوب بعد ما نفهم النشاط.",
          extraClass: "about-page",
          body: cards([
            ["عدد الصفحات", "رئيسية وخدمات وتواصل أرخص من موقع فيه صفحة لكل خدمة ولكل فرع."],
            ["اللغات", "العربي وحده غير العربي والإنجليزي. اللغتان تُبنيان معًا."],
            ["المحتوى", "من يكتب النصوص ويجهّز الصور يغيّر المدة والسعر."],
            ["ما بعد الإطلاق", "الدعم والتعديل حسب الاتفاق، لا وعد مفتوح بلا نطاق."],
          ]),
        }),
        section({
          kicker: "حسب النشاط",
          title: "إذا كان موقعك لمهنة بعينها",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.clinicAr, "تصميم موقع للعيادات والأطباء", "التخصص، الفروع، وطريقة الحجز."],
  [PATHS.lawAr, "تصميم موقع مكتب محاماة", "مجالات العمل ومسار الاستشارة."],
  [PATHS.accountingAr, "تصميم موقع مكتب محاسبة", "شرح الخدمات المهنية ومسار التواصل."],
  [PATHS.realestateAr, "تصميم موقع شركة عقارات", "تعريف الشركة، والعقارات إذا دخلت في النطاق."],
])}
          </div>`,
        }),
      ],
      faqKicker: "أسئلة شائعة",
      faqTitle: "قبل استشارة موقع الشركة",
      faq: [
        ["كم تكلفة موقع شركة في مصر؟", 'لا يوجد سعر واحد. التكلفة تتبع عدد الصفحات واللغات ومن يكتب المحتوى وما يُضاف بعد الإطلاق. نحددها بعد النطاق. اقرأ <a href="/ar/blog/how-much-does-a-website-cost-in-egypt.html">ما الذي يغيّر تكلفة الموقع</a>.'],
        ["ماذا يشمل موقع الشركة؟", "حسب الاتفاق: رئيسية، من نحن، خدمات، أعمال إن وُجدت، وتواصل بواتساب أو هاتف. العربي والإنجليزي، والدومين والاستضافة للسنة الأولى، عندما تُكتب في العرض."],
        ["كم يستغرق تنفيذ الموقع؟", 'بعد وضوح النطاق وجاهزية النصوص والصور. أكثر ما يؤخر التسليم هو تأخر المحتوى. راجع <a href="/ar/blog/how-long-does-it-take-to-build-a-website.html">مدة بناء الموقع</a>.'],
        ["هل أملك الموقع؟", "نعم. الملفات وحسابات الإدارة تُسلَّم لك، والدومين باسم شركتك. هذا جزء من عرض الموقع."],
        ["هل الاستضافة داخلة؟", "في مشاريع المواقع والمتاجر، السنة الأولى من الدومين والاستضافة ضمن العرض، والحساب باسم شركتك لا باسمنا."],
        ["هل يدعم الموقع العربي والإنجليزي؟", "نعم عندما يحتاج جمهورك اللغتين. تُبنيان معًا، والعربية بواجهة من اليمين، لا بزر ترجمة فوق موقع إنجليزي."],
        ["هل يمكن تعديل الموقع لاحقًا؟", "نعم. النسخة الأولى لا تقفل الباب. الصفحات والتعديلات اللاحقة تُتفق عليها، ولا نعد بتعديل مفتوح بلا نطاق."],
        ["كيف تعمل مكالمة النطاق؟", "ترسل نشاطك ومن عميلك. نحدد الصفحات واللغة وما يُؤجَّل. ليست تصميمًا نهائيًا، ولا التزامًا بالبناء قبل أن توافق على النطاق."],
        ["ماذا تحتاج باور شيفت قبل البدء؟", "اسم النشاط، ماذا يقدّم، من العميل، وهل يوجد موقع اليوم، وما أهم صفحة يجب أن يفهمها الزائر. النصوص والصور يمكن أن تأتي على دفعات."],
        ["هل هذا متجر؟", `لا. الموقع التعريفي يشرح الشركة. المتجر يبيع من سلة. إذا كان البيع أونلاين هو الأصل، انظر <a href="${PATHS.shopAr}">تصميم متجر إلكتروني</a>.`],
      ],
      final: {
        kicker: "الخطوة التالية",
        title: "أخبرنا ماذا تفعل الشركة",
        body: "نحدد في المكالمة صفحات النسخة الأولى. ليست تصميمًا نهائيًا.",
        cta: "احجز استشارة للمشروع",
      },
    },
    {
      id: "shop-en",
      file: "ecommerce-website-development/index.html",
      path: PATHS.shopEn,
      lang: "en",
      alternates: { en: PATHS.shopEn, ar: PATHS.shopAr },
      langSwitch: { en: PATHS.shopEn, ar: PATHS.shopAr },
      wizard: "ecommerce",
      title: "Ecommerce Website Development in Egypt | Power Shift",
      description:
        "Ecommerce website development in Egypt for brands that sell: catalogues, carts, WhatsApp orders, checkout or wholesale enquiry. Arabic and English. Live shops from Cairo. 101 Google reviews.",
      crumb: "Ecommerce website development",
      kicker: "Ecommerce website development in Egypt",
      h1: "Ecommerce website development in Egypt that matches how you already sell",
      lead: "Some businesses need a cart and payment. Others need a catalogue and a WhatsApp or wholesale request. We decide that first, then build a storefront a customer can use on their phone.",
      cta: "Book a project consultation",
      ctaShort: "Consultation",
      waCta: "WhatsApp Us",
      proof: "5.0 from 101 Google reviews",
      service: {
        name: "Ecommerce website development in Egypt",
        description: "Ecommerce website design and development for retail, wholesale and brand shops in Egypt, built by Power Shift in Cairo.",
        type: "Ecommerce website development",
        areaServed: ["Egypt"],
      },
      offer: {
        kicker: "Consultation",
        title: "Selling from Instagram or WhatsApp today?",
        body: "Send the product type and how people order now. On the consultation we decide whether you need checkout or a catalogue with a direct request.",
        cta: "Book a project consultation",
      },
      sections: [
        section({
          kicker: "Before we build",
          title: "Full shop or catalogue — this changes the quote",
          intro: 'We wrote the distinction in <a href="/blog/ecommerce-website-or-catalogue-egypt.html">shop versus catalogue in Egypt</a>.',
          extraClass: "about-page",
          body: cards([
            ["Cart and order completion", "When the customer buys now: products, cart, then WhatsApp checkout or payment as agreed."],
            ["Catalogue and quote request", "When you sell to companies or wholesalers: browse by sector, then request a quote."],
            ["Retail and wholesale together", "Two clear paths on one storefront, when that is how the business already works."],
            ["Brand storefront", "When the browse experience is part of the sale, not a product list."],
          ]),
        }),
        includeSection({
          kicker: "What is included",
          title: "What an ecommerce project covers",
          intro: "Price follows catalogue size, order path, languages, and who enters products. First-year domain and hosting are included in the shop quote, in your name.",
          items: [
            ["A consultation before the build", "We agree categories, the order path, and what can wait."],
            ["Categories and product pages", "A structure a customer can actually browse on mobile."],
            ["The order path you need", "WhatsApp order, payment, or quote request — not a stack you will not use."],
            ["You own the shop", "Domain, hosting and storefront access in your company accounts."],
            ["Who updates products", "We agree who adds products and prices after launch."],
          ],
        }),
        section({
          kicker: "Shops you can open",
          title: "Ecommerce work already built in Egypt",
          intro: "We do not publish sales figures a client has not approved.",
          body: `          <div class="related-grid">
${workCards("en", [
  ["adam", "Adam Trending kids shop", "Arabic kids shop with cart and WhatsApp checkout."],
  ["nourvive", "Nourvive beauty storefront", "Product pages shoppers can find, a shop that opens fast, and a cart that moves."],
  ["medlab", "MedLab Market catalogue", "Medical catalogue with cart and quote request."],
  ["corolla", "Corolla food shop", "Retail plus wholesale enquiry."],
  ["uruz", "URUZ luxury beauty", "Editorial brand site with collections and commerce."],
])}
          </div>`,
        }),
        reviewsSection("en", ["rana", "maya", "nour"], {
          kicker: "Client reviews",
          title: "What shop clients say",
          note: "Average of 101 Google reviews",
          readAll: "Read all reviews",
          leave: "Leave a review",
        }),
        section({
          kicker: "Related",
          title: "If a shop is not the whole job",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.devEn, "Web development in Egypt", "When you need the company site around the shop."],
  [PATHS.softwareEn, "Custom software development", "When inventory and invoices sit behind the storefront."],
  ["/blog/ecommerce-website-or-catalogue-egypt.html", "Shop or catalogue?", "The decision that changes cost and timeline."],
])}
          </div>`,
        }),
      ],
      faqKicker: "FAQ",
      faqTitle: "Before you brief an ecommerce build",
      faq: [
        ["Do you build ecommerce websites in Egypt?", "Yes, when a shop is the right shape. Power Shift in Cairo builds catalogues, carts, WhatsApp orders, and checkout for businesses in Egypt. We will say if a catalogue is enough before we quote a full shop."],
        ["How much does ecommerce website development cost in Egypt?", 'It follows products, order path, languages and who enters the catalogue. Read <a href="/blog/how-much-does-a-website-cost-in-egypt.html">what changes cost</a>.'],
        ["Can orders go to WhatsApp instead of payment?", 'Yes. <a href="/work/adam.html">Adam Trending</a> completes the cart on WhatsApp.'],
        ["Do you connect payment and shipping?", "When it is in the scope. We agree the provider before we build."],
        ["Who owns the shop?", "You do. First-year domain and hosting are included in the shop quote, in your company name."],
      ],
      final: {
        kicker: "Next step",
        title: "Tell us what you sell and how people order today",
        body: "We will say whether you need a shop or a catalogue, then write the scope.",
        cta: "Book a project consultation",
      },
    },
    {
      id: "software-en",
      file: "custom-software-development/index.html",
      path: PATHS.softwareEn,
      lang: "en",
      alternates: { en: PATHS.softwareEn, ar: PATHS.softwareAr },
      langSwitch: { en: PATHS.softwareEn, ar: PATHS.softwareAr },
      wizard: "system",
      title: "Custom Software Development in Cairo | Power Shift",
      description:
        "Custom software development in Cairo for operations, bookings, invoices and internal tools — when a website is not enough. Written first version, preview you can open. 101 Google reviews.",
      crumb: "Custom software development",
      kicker: "Custom software development",
      h1: "Custom software development when a website cannot run the operation",
      lead: "Power Shift builds the public site and the system behind it. This page is for the system: bookings, invoices, inventory, roles and the screens staff use every day. We will say if you still only need a website.",
      cta: "Discuss your software",
      ctaShort: "Discuss software",
      waCta: "WhatsApp Us",
      proof: "5.0 from 101 Google reviews",
      service: {
        name: "Custom software development",
        description: "Custom operations software, SaaS products and internal tools built by Power Shift in Cairo.",
        type: "Custom software development",
        areaServed: ["Egypt", "Saudi Arabia", "United Arab Emirates"],
      },
      offer: {
        kicker: "First version",
        title: "Need software, not another brochure site?",
        body: "Describe the job staff do today in chats and spreadsheets. We will tell you whether a website, a shop, or a first software version is the right next step — before any build.",
        cta: "Discuss your software",
      },
      sections: [
        section({
          kicker: "Who this is for",
          title: "Teams whose work no longer fits WhatsApp and Excel",
          extraClass: "about-page",
          body: cards([
            ["Operations that need one system", "Invoices, stock, customers or bookings that currently live in notebooks and chats."],
            ["A product with logins and roles", "When more than one person must use the same workflows with permissions."],
            ["Property, booking, or finance tools", 'Shipped examples: <a href="/work/availio.html">Availio</a> and <a href="/work/haseb.html">7aseb</a>.'],
            ["If you actually need a website", `Start on <a href="${PATHS.devEn}">web development in Egypt</a> instead of this page.`],
          ]),
        }),
        includeSection({
          kicker: "What is included",
          title: "What a software first version covers",
          intro: "Software quotes are not website quotes. Domain-and-hosting-for-a-year applies to public websites and shops, not to every system stack.",
          items: [
            ["Written first version", "The workflows in, the workflows out, and who will use them."],
            ["A preview you can click", "You review screens before launch, not a slide deck."],
            ["You own the product", "Access and handover are part of the agreement."],
            ["Named contact after launch", "Fixes and the next version, not a handoff email."],
            ["An honest no", "We will say when a website or shop should come first."],
          ],
        }),
        section({
          kicker: "Software you can open",
          title: "Operations products from the same studio",
          body: `          <div class="related-grid">
${workCards("en", [
  ["haseb", "7aseb operations and finance", "Internal system for invoices, stock and day-to-day operations."],
  ["availio", "Availio property operations", "Property operations software with booking control."],
])}
          </div>
          <p class="services-also">Mobile apps are built when the product needs them — they are not a separate brochure offer. See all <a href="/services">services</a>.</p>`,
        }),
        reviewsSection("en", ["yassin", "karim", "mina"], {
          kicker: "Client reviews",
          title: "What clients say",
          note: "Average of 101 Google reviews",
          readAll: "Read all reviews",
          leave: "Leave a review",
        }),
        section({
          kicker: "Related",
          title: "Website and shop if that is the real job",
          body: `          <div class="related-grid">
${readingCards([
  [PATHS.devEn, "Web development in Egypt", "Public websites and landing pages."],
  [PATHS.shopEn, "Ecommerce website development", "Shops and catalogues."],
  ["/blog/website-or-custom-software.html", "Website or custom software?", "When the public site is not enough."],
])}
          </div>`,
        }),
      ],
      faqKicker: "FAQ",
      faqTitle: "Before a custom software brief",
      faq: [
        ["Do you publish a software price list?", "No. Investment follows the first-version scope. We will not invent a number that does not describe your operation."],
        ["Can this start as a website?", "Often yes. We will say so. A system on top of an unclear business is more expensive than a clear site."],
        ["Do you build mobile apps?", "When the product needs an app, not as a standalone marketing service."],
        ["Who owns the software?", "You own what we agree in the scope. Access is handed over."],
      ],
      final: {
        kicker: "Next step",
        title: "Describe the job the software should do",
        body: "We reply with whether a site, a shop, or a first software version is the next step.",
        cta: "Discuss your software",
      },
    },
    {
      id: "software-ar",
      file: "ar/برمجة-أنظمة-مخصصة/index.html",
      path: PATHS.softwareAr,
      lang: "ar",
      alternates: { en: PATHS.softwareEn, ar: PATHS.softwareAr },
      langSwitch: { en: PATHS.softwareEn, ar: PATHS.softwareAr },
      wizard: "system",
      title: "برمجة أنظمة مخصصة في القاهرة | باور شيفت",
      description:
        "برمجة أنظمة مخصصة في القاهرة للتشغيل والحجوزات والفواتير والأدوات الداخلية، عندما لا يكفي الموقع. نسخة أولى مكتوبة ومعاينة يمكنك فتحها. 15 تقييمًا من 5 نجوم.",
      crumb: "برمجة أنظمة مخصصة",
      kicker: "برمجة أنظمة مخصصة",
      h1: "برمجة أنظمة مخصصة عندما لا يدير الموقع العملية اليومية",
      lead: "باور شيفت تبني الموقع العام والنظام الذي خلفه. هذه الصفحة للنظام: حجوزات، وفواتير، ومخزون، وصلاحيات، والشاشات التي يفتحها الفريق كل يوم. وسنقول لك إذا كنت ما زلت تحتاج موقعًا فقط.",
      cta: "ناقش النظام",
      ctaShort: "ناقش النظام",
      waCta: "راسلنا واتساب",
      proof: "5.0 من 101 مراجعة على جوجل",
      service: {
        name: "برمجة أنظمة مخصصة",
        description: "برمجة أنظمة تشغيل ومنتجات SaaS وأدوات داخلية من باور شيفت في القاهرة.",
        type: "Custom software development",
        areaServed: ["Egypt", "Saudi Arabia", "United Arab Emirates"],
      },
      offer: {
        kicker: "النسخة الأولى",
        title: "تحتاج برنامجًا، لا موقعًا تعريفيًا آخر؟",
        body: "صف العمل الذي يؤديه الفريق اليوم في المحادثات وجداول البيانات. سنقول لك إن كان الموقع يكفي، أو المتجر، أو نسخة أولى من نظام، قبل أي برمجة.",
        cta: "ناقش النظام",
      },
      sections: [
        section({
          kicker: "لمن هذه الخدمة؟",
          title: "فرق شغلها عدّى واتساب والإكسل",
          extraClass: "about-page",
          body: cards([
            ["تشغيل يحتاج نظامًا واحدًا", "فواتير ومخزون وعملاء أو حجوزات موزعة بين الدفاتر والمحادثات."],
            ["منتج بصلاحيات ودخول", "عندما يحتاج أكثر من شخص إلى العمل على المسارات نفسها."],
            ["عقارات أو حجوزات أو مالية", `أمثلة شغّالة: <a href="/work/availio.html">Availio</a> و<a href="/work/haseb.html">7aseb</a>.`],
            ["إذا كنت تحتاج موقعًا فعلًا", `ابدأ من <a href="${PATHS.devAr}">شركة برمجة مواقع</a>، لا من هنا.`],
          ]),
        }),
        includeSection({
          kicker: "ماذا يشمل العمل؟",
          title: "ما تغطيه النسخة الأولى من النظام",
          intro: "عرض النظام ليس عرض الموقع. سنة الدومين والاستضافة تنطبق على المواقع والمتاجر العامة، لا على كل بنية نظام.",
          items: [
            ["نسخة أولى مكتوبة", "المسارات التي تدخل والتي تبقى خارجها، ومن سيستخدمها."],
            ["معاينة يمكنك فتحها", "تراجع الشاشات قبل الإطلاق، وليس عرض شرائح."],
            ["المنتج ملكك", "الصلاحيات والتسليم جزء من الاتفاق."],
            ["مسؤول باسمه بعد الإطلاق", "إصلاحات والنسخة التالية، لا رسالة تسليم ثم غياب."],
            ["بصراحة", "سنقول لك إذا كان الموقع أو المتجر يجب أن يأتيا أولًا."],
          ],
        }),
        section({
          kicker: "أنظمة يمكنك فتحها",
          title: "منتجات تشغيل من نفس الاستوديو",
          body: `          <div class="related-grid">
${workCards("ar", [
  ["haseb", "7aseb للتشغيل والمالية", "نظام داخلي للفواتير والمخزون والتشغيل اليومي."],
  ["availio", "Availio لتشغيل العقارات", "برنامج تشغيل عقارات وضبط حجوزات."],
])}
          </div>
          <p class="services-also">تُبنى تطبيقات الهاتف عندما يحتاجها المنتج، لا كعرض تسويقي منفصل. كل الخدمات من <a href="/ar/services">صفحة الخدمات</a>.</p>`,
        }),
        reviewsSection("ar", ["yassin", "mahmoud", "hazem"], {
          kicker: "آراء العملاء",
          title: "ماذا يقول العملاء",
          note: "المتوسط من 101 مراجعة على جوجل",
          readAll: "اقرأ كل المراجعات",
          leave: "اكتب تقييمك",
        }),
      ],
      faqKicker: "أسئلة شائعة",
      faqTitle: "قبل موجز نظام مخصص",
      faq: [
        ["هل توجد قائمة أسعار للأنظمة؟", "لا. الاستثمار يتبع نطاق النسخة الأولى. لن نخترع رقمًا لا يصف تشغيلك."],
        ["هل يمكن أن نبدأ بموقع؟", "غالبًا نعم، وسنقول ذلك. نظام فوق نشاط غير واضح أغلى من موقع واضح."],
        ["هل تبنون تطبيقات هاتف؟", "عندما يحتاج المنتج تطبيقًا، لا كخدمة تسويق مستقلة."],
        ["من يملك البرنامج؟", "تمتلك ما نتفق عليه في النطاق. تُسلَّم الصلاحيات."],
      ],
      final: {
        kicker: "الخطوة التالية",
        title: "صف العمل الذي يجب أن يؤديه البرنامج",
        body: "نرد: موقع، أو متجر، أو نسخة أولى من نظام.",
        cta: "ناقش النظام",
      },
    },
    ...industryPages({
      PATHS,
      section,
      cards,
      serviceRows,
      processSteps,
      workCards,
      readingCards,
      reviewsSection,
      AR_PROCESS,
    }),
  ];
}
