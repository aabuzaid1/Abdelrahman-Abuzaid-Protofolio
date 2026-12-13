import type { BilingualText } from './content';

type T = BilingualText;

/* ------------------------------------------------------------------ */
/*  Plain-language narrative layer.                                    */
/*  Detailed project / reel / experience data stays in content.ts.     */
/* ------------------------------------------------------------------ */

export const hero = {
  headline: {
    en: 'I find what is really broken, then build what fixes it.',
    ar: 'أفهم المشكلة من جذورها، ثم أبني ما يحلّها فعلاً.',
  } as T,
  intro: {
    en: 'Software engineering student in Amman. I keep the IT running at Ruwwad Al-Tanmeya, build websites and apps for real organizations, and turn hard tech ideas into short motion videos.',
    ar: 'طالب هندسة برمجيات في عمّان. أعمل في الدعم الفني لدى مؤسسة رواد التنمية، أبني مواقع وتطبيقات لمؤسسات حقيقية، وأحوّل الأفكار التقنية الصعبة إلى فيديوهات موشن قصيرة.',
  } as T,
  seeWork: { en: 'See my work', ar: 'شاهد أعمالي' } as T,
  talk: { en: 'Get in touch', ar: 'تواصل معي' } as T,
  place: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' } as T,
  study: { en: 'Software Engineering, ASU, class of 2028', ar: 'هندسة البرمجيات، جامعة العلوم التطبيقية، دفعة 2028' } as T,
  available: { en: 'Open to projects and part-time roles', ar: 'متاح لمشاريع ووظائف بدوام جزئي' } as T,
};

export type OfferKind = 'build' | 'automate' | 'motion' | 'infra';

export interface Offer {
  kind: OfferKind;
  word: T;
  title: T;
  need: T;
  get: T[];
  proof: { label: string; href: string; note?: T; img?: string; tall?: boolean }[];
}

export const offersIntro = {
  title: { en: 'What I can do for you', ar: 'ما الذي أقدّمه لك' } as T,
  body: {
    en: 'Pick the problem that sounds like yours. Each one shows what you get and where I have already done it.',
    ar: 'اختر المشكلة التي تشبه مشكلتك. ستجد ما الذي ستحصل عليه، وأين فعلت ذلك من قبل.',
  } as T,
  needLabel: { en: 'If this sounds like you', ar: 'إذا كان هذا وضعك' } as T,
  getLabel: { en: 'What you get', ar: 'ما الذي ستحصل عليه' } as T,
  proofLabel: { en: 'Already done', ar: 'نفّذته من قبل' } as T,
};

export const offers: Offer[] = [
  {
    kind: 'build',
    word: { en: 'Build', ar: 'أبني' },
    title: { en: 'Websites and apps', ar: 'مواقع وتطبيقات' },
    need: {
      en: 'You need a website or an app that people actually use, not one that only looks good in a meeting.',
      ar: 'تحتاج موقعاً أو تطبيقاً يستخدمه الناس فعلاً، لا شيئاً يبدو جميلاً في الاجتماع فقط.',
    },
    get: [
      { en: 'A design made for your audience, in Arabic and English', ar: 'تصميم مبني لجمهورك، بالعربية والإنجليزية' },
      { en: 'A fast site that works on every phone', ar: 'موقع سريع يعمل على كل الهواتف' },
      { en: 'A live link, the code, and a guide to run it', ar: 'رابط يعمل، ومعه الكود ودليل لتشغيله' },
    ],
    proof: [
      { label: 'fed3.ngo', href: 'https://fed3.ngo', img: '/projects/fed3-home.webp' },
      { label: 'mutatawi.com', href: 'https://www.mutatawi.com/', img: '/projects/mutatawi-home.webp' },
    ],
  },
  {
    kind: 'automate',
    word: { en: 'Automate', ar: 'أؤتمت' },
    title: { en: 'Automation and AI', ar: 'الأتمتة والذكاء الاصطناعي' },
    need: {
      en: 'Your team repeats the same work every day, or customer messages get lost on WhatsApp.',
      ar: 'فريقك يكرّر العمل نفسه كل يوم، أو تضيع رسائل العملاء على واتساب.',
    },
    get: [
      { en: 'One place where every customer message lands', ar: 'مكان واحد تصل إليه كل رسائل العملاء' },
      { en: 'Replies drafted by AI from your own documents', ar: 'ردود يقترحها الذكاء الاصطناعي من مستنداتك' },
      { en: 'Automations that move data between your tools', ar: 'أتمتة تنقل البيانات بين أدواتك' },
    ],
    proof: [
      { label: 'OminiDesk', href: 'https://github.com/aabuzaid1/OminiDesk' },
      { label: 'Nashm', href: 'https://nashm.up.railway.app/c/new', img: '/nashm.png' },
    ],
  },
  {
    kind: 'motion',
    word: { en: 'Explain', ar: 'أشرح' },
    title: { en: 'Motion video', ar: 'فيديو موشن' },
    need: {
      en: 'You have an idea that is hard to explain, and people scroll past it.',
      ar: 'عندك فكرة صعبة الشرح، والناس يتجاوزونها.',
    },
    get: [
      { en: 'A script with a hook in the first second', ar: 'سكريبت بهوك من الثانية الأولى' },
      { en: 'A 30 to 45 second vertical video with captions', ar: 'فيديو عمودي من 30 إلى 45 ثانية مع كابشن' },
      { en: 'Clean voice and sound, ready to publish', ar: 'صوت نظيف ومؤثرات جاهزة للنشر' },
    ],
    proof: [
      { label: '@a.abuzaid06', href: 'https://www.instagram.com/a.abuzaid06/', img: '/motion/binary-search-cover.png', tall: true },
      { label: '@fed3.ngo', href: 'https://www.instagram.com/fed3.ngo/', img: '/motion/fed3-reel2-cover.jpg', tall: true, note: { en: '1,078 views on one reel', ar: '1,078 مشاهدة لريل واحد' } },
    ],
  },
  {
    kind: 'infra',
    word: { en: 'Fix', ar: 'أصلح' },
    title: { en: 'IT and your own cloud', ar: 'الدعم الفني وسحابتك الخاصة' },
    need: {
      en: 'Your team’s computers, network or files keep getting in the way of the real work.',
      ar: 'أجهزة فريقك أو شبكته أو ملفاته تعطّل العمل الحقيقي باستمرار.',
    },
    get: [
      { en: 'Daily support, with every fix written down', ar: 'دعم يومي، مع توثيق كل حل' },
      { en: 'A private cloud on hardware you already own', ar: 'سحابة خاصة على أجهزة تملكها أصلاً' },
      { en: 'Training, so your team can manage without me', ar: 'تدريب، ليستطيع فريقك الإدارة بدوني' },
    ],
    proof: [
      { label: 'Ruwwad Al-Tanmeya', href: 'https://fed3.ngo/ar/home-cloud', img: '/projects/fed3-cloud.webp', note: { en: 'IT desk and Nextcloud', ar: 'الدعم الفني وسحابة Nextcloud' } },
    ],
  },
];

export type MethodArtKind = 'listen' | 'map' | 'ship' | 'handover';

export interface MethodStep {
  art: MethodArtKind;
  title: T;
  body: T;
}

export const methodIntro = {
  title: { en: 'How I solve a problem', ar: 'كيف أحلّ مشكلة' } as T,
  body: {
    en: 'Four steps I follow on every project. Here they are on a real one: Fed3, a digital privacy initiative I led at Ruwwad Al-Tanmeya.',
    ar: 'أربع خطوات أتبعها في كل مشروع. وهذه هي على مشروع حقيقي: Fed3، مبادرة الخصوصية الرقمية التي قدتها في رواد التنمية.',
  } as T,
};

export const method: MethodStep[] = [
  {
    art: 'listen',
    title: { en: 'Listen before building', ar: 'أسمع قبل أن أبني' },
    body: {
      en: 'Before writing any code, we surveyed 30 young people in Amman and interviewed a security expert and a lawyer. The survey showed the real problem: people know the risk and click “I agree” anyway.',
      ar: 'قبل كتابة أي كود، استبيّنا 30 شاباً وشابة في عمّان، وقابلنا خبيرة أمن رقمي ومحامياً. كشف الاستبيان المشكلة الحقيقية: الناس يعرفون الخطر، ويضغطون «أوافق» رغم ذلك.',
    },
  },
  {
    art: 'map',
    title: { en: 'Draw it before coding it', ar: 'أرسمها قبل أن أبرمجها' },
    body: {
      en: 'Awareness alone was not enough, so the platform had to give people something to do. I mapped four doors in, each ending in one small action.',
      ar: 'التوعية وحدها لا تكفي، فكان على المنصة أن تعطي الزائر شيئاً يفعله. رسمت أربعة أبواب للدخول، ينتهي كل واحد منها بخطوة صغيرة.',
    },
  },
  {
    art: 'ship',
    title: { en: 'Ship small, then improve', ar: 'أطلق صغيراً، ثم أحسّن' },
    body: {
      en: 'A prototype in two days, a live version 1.0, then version 1.1, rebuilt around what real users told us.',
      ar: 'نموذج أولي في يومين، ثم الإصدار 1.0 على الإنترنت، ثم الإصدار 1.1 الذي أعدت بناءه حسب ملاحظات المستخدمين الحقيقيين.',
    },
  },
  {
    art: 'handover',
    title: { en: 'Hand it over properly', ar: 'أسلّمها كما يجب' },
    body: {
      en: 'A project is finished when others can run it without me. Fed3 left behind a working private cloud, written guides, legal documents and a trained team.',
      ar: 'المشروع ينتهي حين يستطيع غيري تشغيله بدوني. تركت Fed3 خلفها سحابة خاصة تعمل، وأدلة مكتوبة، ووثائق قانونية، وفريقاً مدرّباً.',
    },
  },
];

export interface Chapter {
  when: T;
  title: T;
  body: T;
}

export interface WorkStory {
  problem: T;
  built: T;
  result: T;
  chapters?: Chapter[];
}

export const workIntro = {
  title: { en: 'Problems I have already solved', ar: 'مشاكل حللتها بالفعل' } as T,
  body: {
    en: 'Each one started with a real person and a real annoyance. Open any of them for the full story.',
    ar: 'كل واحد منها بدأ بشخص حقيقي وإزعاج حقيقي. افتح أياً منها لتقرأ القصة كاملة.',
  } as T,
  labTitle: { en: 'Smaller experiments', ar: 'تجارب أصغر' } as T,
  labels: {
    problem: { en: 'The problem', ar: 'المشكلة' } as T,
    built: { en: 'What I built', ar: 'ما بنيته' } as T,
    result: { en: 'Where it stands', ar: 'أين وصل' } as T,
    open: { en: 'Read the full story', ar: 'اقرأ القصة كاملة' } as T,
    story: { en: 'How it went, step by step', ar: 'كيف سار، خطوة بخطوة' } as T,
  },
};

export const workStories: Record<string, WorkStory> = {
  fed3: {
    problem: {
      en: 'People in Amman wanted their privacy back but had no practical place to start.',
      ar: 'أراد الناس في عمّان استعادة خصوصيتهم، لكن لم يكن هناك مكان عملي للبدء.',
    },
    built: {
      en: 'A bilingual platform with 15 vetted alternatives, a 3D game about tracking, a home cloud and hands-on workshops. I led a team of five.',
      ar: 'منصة ثنائية اللغة فيها 15 بديلاً مجرّباً، ولعبة ثلاثية الأبعاد عن التتبع، وسحابة محلية، وورشات عملية. قدت فريقاً من خمسة أشخاص.',
    },
    result: {
      en: 'Live at fed3.ngo, a working Nextcloud for Ruwwad’s IT team, and 168 medals and 150 stickers made for the field.',
      ar: 'تعمل على fed3.ngo، مع سحابة Nextcloud فعلية لفريق تقنية المعلومات في رواد، و168 ميدالية و150 ملصقاً صُنعت للميدان.',
    },
    chapters: [
      {
        when: { en: 'Summer 2026', ar: 'صيف 2026' },
        title: { en: 'A team and a question', ar: 'فريق وسؤال' },
        body: {
          en: 'Five of us came together in a Ruwwad Al-Tanmeya fellowship, supervised by an engineer from Ruwwad. We agreed on team rules, then narrowed five research questions into one: why do people who care about privacy still give their data away?',
          ar: 'اجتمعنا خمسة أشخاص ضمن برنامج في رواد التنمية، بإشراف مهندس من رواد. اتفقنا على قواعد الفريق، ثم ضيّقنا خمسة أسئلة بحثية إلى سؤال واحد: لماذا يفرّط بالبيانات من يهتم بخصوصيته؟',
        },
      },
      {
        when: { en: 'Weeks 1 to 10', ar: 'الأسابيع 1 إلى 10' },
        title: { en: 'Research before any code', ar: 'بحث قبل أي كود' },
        body: {
          en: 'Desk research on Meta, Google, Microsoft, JOSA, Tor, Pew and the ITU. A stakeholder map of who is affected, who holds power and who could help. A field survey of 30 people, an interview with a digital security expert, one with a lawyer, and an advisory meeting.',
          ar: 'بحث مكتبي عن Meta وGoogle وMicrosoft وJOSA وTor وPew والاتحاد الدولي للاتصالات. خريطة لأصحاب المصلحة: من يتأثر، ومن يملك القرار، ومن يستطيع المساعدة. استبيان ميداني لـ 30 شخصاً، ومقابلة مع خبيرة أمن رقمي، وأخرى مع محامٍ، واجتماع استشاري.',
        },
      },
      {
        when: { en: 'The finding', ar: 'النتيجة' },
        title: { en: 'The privacy paradox', ar: 'مفارقة الخصوصية' },
        body: {
          en: '17 of 30 people accepted an app’s terms right away because they were long and confusing. Knowing the risk did not change behaviour. So the project could not stop at awareness: it had to hand people a practical alternative.',
          ar: '17 من أصل 30 وافقوا على شروط التطبيق فوراً لأنها طويلة ومعقدة. معرفة الخطر لم تغيّر السلوك. لذلك لم يكن المشروع ليكتفي بالتوعية، بل كان عليه أن يضع بين يدي الناس بديلاً عملياً.',
        },
      },
      {
        when: { en: 'Weeks 11 to 13', ar: 'الأسابيع 11 إلى 13' },
        title: { en: 'Brand and legal ground', ar: 'الهوية والأساس القانوني' },
        body: {
          en: 'A visual identity with a five-colour palette and a logo kit. A legal compliance report, a privacy policy and terms of use, and a disclaimer agreement for installing a home cloud in someone else’s organisation.',
          ar: 'هوية بصرية بلوحة من خمسة ألوان وحزمة شعارات. تقرير امتثال قانوني، وسياسة خصوصية وشروط استخدام، واتفاقية إخلاء مسؤولية لتركيب سحابة محلية داخل مؤسسة أخرى.',
        },
      },
      {
        when: { en: '11 Oct to 12 Nov 2026', ar: '11 أكتوبر إلى 12 نوفمبر 2026' },
        title: { en: 'A five-week sprint', ar: 'سباق خمسة أسابيع' },
        body: {
          en: 'I wrote the action plan: 26 working days, a 175 JOD budget, and every activity with an owner, a date, a success measure and a forecast risk. Each week I assigned the work and tracked it in one shared sheet.',
          ar: 'كتبت خطة العمل: 26 يوم عمل، وميزانية 175 ديناراً، ولكل نشاط مسؤول وتاريخ ومؤشر نجاح وخطر متوقع. كل أسبوع كنت أوزّع المهام وأتابعها في جدول واحد مشترك.',
        },
      },
      {
        when: { en: 'The platform', ar: 'المنصة' },
        title: { en: 'From prototype to version 1.1', ar: 'من النموذج الأولي إلى الإصدار 1.1' },
        body: {
          en: 'A prototype in two days, then version 1.0 on Next.js 16, React 19 and Supabase, with a 3D mountain in WebGL. Version 1.1 added a start screen with four paths, a guide to 15 alternatives, a Signal communities page, an admin panel, and an upgraded Exposed game with an easy mode, a 9:16 result card for stories and a three-question survey.',
          ar: 'نموذج أولي في يومين، ثم الإصدار 1.0 على Next.js 16 وReact 19 وSupabase مع جبل ثلاثي الأبعاد بـ WebGL. وأضاف الإصدار 1.1 شاشة بداية بأربعة مسارات، ودليلاً لـ 15 بديلاً، وصفحة مجتمعات Signal، ولوحة إدارة، وترقية للعبة «مكشوف» بوضع سهل وبطاقة نتيجة 9:16 للستوري واستبيان من ثلاثة أسئلة.',
        },
      },
      {
        when: { en: 'Home cloud', ar: 'السحابة المحلية' },
        title: { en: 'A private cloud at Ruwwad', ar: 'سحابة خاصة في رواد' },
        body: {
          en: 'I installed Nextcloud at Ruwwad Al-Tanmeya and made it available on the IT team’s laptops, then wrote the setup guide, a framing guide and a readiness form for the next organisations.',
          ar: 'ركّبت Nextcloud في رواد التنمية وأتحته على لابتوبات فريق تقنية المعلومات، ثم كتبت دليل التركيب ودليل التأطير ونموذج جاهزية للمؤسسات التالية.',
        },
      },
      {
        when: { en: 'Weeks 14 to 17', ar: 'الأسابيع 14 إلى 17' },
        title: { en: 'Workshops and a field kit', ar: 'ورشات وحقيبة ميدانية' },
        body: {
          en: 'Two training sessions of two hours each; the first, “Your data, your decision”, was delivered at Ruwwad. For the field we produced 168 UV-printed wooden medals, 150 stickers in six designs, fold-out envelopes and privacy cards quoting real terms from TikTok, Meta, Google and Microsoft.',
          ar: 'جلستان تدريبيتان مدة كل منهما ساعتان، نُفّذت الأولى «بياناتك، قرارك!» في رواد. وللميدان أنتجنا 168 ميدالية خشبية بطباعة UV، و150 ملصقاً بستة تصاميم، وأظرفاً قابلة للطي، وكروت خصوصية تقتبس بنوداً حقيقية من TikTok وMeta وGoogle وMicrosoft.',
        },
      },
      {
        when: { en: 'On Instagram', ar: 'على إنستغرام' },
        title: { en: 'Three reels', ar: 'ثلاثة ريلز' },
        body: {
          en: 'The @fed3.ngo page launched with a pinned post and three reels made with my own engine. The second, about the hidden bill of free apps, reached 1,078 views and 32 shares.',
          ar: 'انطلقت صفحة ‎@fed3.ngo بمنشور مثبّت وثلاثة ريلز صنعتها بمحرّكي الخاص. وصل الثاني، عن الفاتورة الخفية للتطبيقات المجانية، إلى 1,078 مشاهدة و32 مشاركة.',
        },
      },
    ],
  },
  mutatawi: {
    problem: {
      en: 'Youth volunteering ran on spreadsheets and phone calls, so good people missed good opportunities.',
      ar: 'كان العمل التطوعي يُدار بالجداول والمكالمات، فيفوت الناسَ الجيدين فرصٌ جيدة.',
    },
    built: {
      en: 'A website and a mobile app that match volunteers with organizations and track attendance with a QR code.',
      ar: 'موقع وتطبيق جوال يطابقان المتطوعين مع الجهات، ويسجّلان الحضور برمز QR.',
    },
    result: {
      en: 'Live at mutatawi.com, in Arabic and English, with the mobile app open on GitHub.',
      ar: 'يعمل على mutatawi.com بالعربية والإنجليزية، وتطبيق الجوال مفتوح على GitHub.',
    },
    chapters: [
      {
        when: { en: 'February 2026', ar: 'فبراير 2026' },
        title: { en: 'Start with the volunteer', ar: 'البداية من المتطوع' },
        body: {
          en: 'Volunteering in our area ran on WhatsApp groups, spreadsheets and phone calls. I started Mutatawi to give volunteers one place to find opportunities, and organisations one place to manage them.',
          ar: 'كان التطوع في منطقتنا يُدار بمجموعات واتساب والجداول والمكالمات. بدأت «متطوع» ليجد المتطوع الفرص في مكان واحد، وتدير الجهات متطوعيها في مكان واحد.',
        },
      },
      {
        when: { en: 'Accounts', ar: 'الحسابات' },
        title: { en: 'Sign-up that people finish', ar: 'تسجيل يُكمله الناس' },
        body: {
          en: 'A multi-step sign-up with an email code, Google sign-in, password reset, a password strength check and rate limiting against abuse.',
          ar: 'تسجيل على عدة خطوات مع رمز تحقق بالبريد، ودخول بـ Google، واستعادة كلمة المرور، وفحص قوتها، وتحديد لعدد المحاولات ضد الاختراق.',
        },
      },
      {
        when: { en: 'Two dashboards', ar: 'لوحتا تحكم' },
        title: { en: 'One for each side', ar: 'واحدة لكل طرف' },
        body: {
          en: 'Volunteers follow their applications, hours and courses. Organisations post opportunities, review applications and manage their volunteers, with email notifications at each step and a rating after the work is done.',
          ar: 'يتابع المتطوع طلباته وساعاته ودوراته. وتنشر الجهة فرصها، وتراجع الطلبات، وتدير متطوعيها، مع إشعارات بالبريد في كل خطوة وتقييم بعد انتهاء العمل.',
        },
      },
      {
        when: { en: 'Learning', ar: 'التعلّم' },
        title: { en: 'Courses and an AI study assistant', ar: 'دورات ومساعد دراسي ذكي' },
        body: {
          en: 'Video courses with activities and progress tracking, with uploads of up to 500 MB. Hanzala, the built-in assistant, reads photos of problems, takes voice input, exports to PDF, Word and PowerPoint, and switches between Gemini and Kimi so it keeps working under load.',
          ar: 'دورات فيديو مع أنشطة وتتبّع للتقدم، مع رفع حتى 500 ميغابايت. والمساعد «حنظلة» يقرأ صور المسائل، ويستقبل الصوت، ويصدّر إلى PDF وWord وPowerPoint، وينتقل بين Gemini وKimi ليبقى يعمل تحت الضغط.',
        },
      },
      {
        when: { en: 'Live', ar: 'على الإنترنت' },
        title: { en: 'mutatawi.com', ar: 'mutatawi.com' },
        body: {
          en: 'Deployed on Vercel in Arabic and English, with free PDF tools for students and a mobile app on GitHub.',
          ar: 'منشور على Vercel بالعربية والإنجليزية، مع أدوات PDF مجانية للطلاب، وتطبيق جوال على GitHub.',
        },
      },
    ],
  },
  nashm: {
    problem: {
      en: 'AI subscriptions are expensive, hard to share in a family and rarely feel Arabic.',
      ar: 'اشتراكات الذكاء الاصطناعي مكلفة، وصعبة المشاركة داخل العائلة، ونادراً ما تكون عربية الروح.',
    },
    built: {
      en: 'A self-hosted AI chat, customized from an open-source core, with several models, family sharing and support tickets.',
      ar: 'منصة محادثة ذكية مستضافة ذاتياً، معدّلة من نواة مفتوحة المصدر، بعدة نماذج ومشاركة عائلية وتذاكر دعم.',
    },
    result: {
      en: 'Running on Railway with a full Arabic interface.',
      ar: 'تعمل على Railway بواجهة عربية كاملة.',
    },
    chapters: [
      {
        when: { en: 'June 2026', ar: 'يونيو 2026' },
        title: { en: 'Start from a strong core', ar: 'البداية من نواة قوية' },
        body: {
          en: 'Instead of building a chat app from zero, I took a mature open-source chat platform and shaped it into Nashm: one interface for Claude, GPT, Gemini, Kimi and local models.',
          ar: 'بدل بناء تطبيق محادثة من الصفر، أخذت منصة محادثة مفتوحة المصدر وناضجة وشكّلتها إلى «نشم»: واجهة واحدة لـ Claude وGPT وGemini وKimi والنماذج المحلية.',
        },
      },
      {
        when: { en: 'What I added', ar: 'ما أضفته' },
        title: { en: 'Family plans and support', ar: 'اشتراك عائلي ودعم فني' },
        body: {
          en: 'A family subscription where the plan owner adds up to four members by email, and a support ticket system that admins can search and filter by open, reviewed and resolved.',
          ar: 'اشتراك عائلي يضيف فيه صاحب الخطة حتى أربعة أفراد ببريدهم، ونظام تذاكر دعم يبحث فيه المشرف ويفرز حسب: مفتوحة، قيد المراجعة، محلولة.',
        },
      },
      {
        when: { en: 'Identity', ar: 'الهوية' },
        title: { en: 'An Arabic product', ar: 'منتج بروح عربية' },
        body: {
          en: 'A keffiyeh red and PCB black identity, an Arabic welcome, and Kimi pre-configured with its own labels and prompt routing.',
          ar: 'هوية بأحمر الكوفية وأسود اللوحات الإلكترونية، وترحيب عربي، وKimi مُعدّ مسبقاً بتسمياته وتوجيه أوامره.',
        },
      },
      {
        when: { en: 'Running', ar: 'يعمل' },
        title: { en: 'Hosted on Railway', ar: 'مستضاف على Railway' },
        body: {
          en: 'Deployed on Railway with unit tests for the backend and the frontend.',
          ar: 'منشور على Railway، مع اختبارات وحدة للواجهة الخلفية والأمامية.',
        },
      },
    ],
  },
  'ominidesk-agents': {
    problem: {
      en: 'Small businesses lose WhatsApp inquiries in the noise and answer the same question fifty times.',
      ar: 'تضيع استفسارات واتساب على المشاريع الصغيرة، ويُجاب على السؤال نفسه خمسين مرة.',
    },
    built: {
      en: 'A support dashboard that collects every chat into one queue and drafts replies from the business’s own knowledge base, plus n8n automations around it.',
      ar: 'لوحة دعم تجمع كل المحادثات في طابور واحد وتقترح ردوداً من قاعدة معرفة المشروع نفسه، مع أتمتة n8n حولها.',
    },
    result: {
      en: 'Open source on GitHub, packaged with Docker so it runs anywhere.',
      ar: 'مفتوح المصدر على GitHub، ومجهّز بـ Docker ليعمل في أي مكان.',
    },
    chapters: [
      {
        when: { en: 'April 2026', ar: 'أبريل 2026' },
        title: { en: 'One number, many hands', ar: 'رقم واحد وأيدٍ كثيرة' },
        body: {
          en: 'A small business had one WhatsApp number and several people answering it. I built on the open-source Omini Desk so the whole team can reply from the same number at the same time.',
          ar: 'كان لدى مشروع صغير رقم واتساب واحد وعدة أشخاص يردّون عليه. بنيت على Omini Desk مفتوح المصدر ليردّ الفريق كله من الرقم نفسه في الوقت نفسه.',
        },
      },
      {
        when: { en: 'AI', ar: 'الذكاء الاصطناعي' },
        title: { en: 'Replies from your own documents', ar: 'ردود من مستنداتك' },
        body: {
          en: 'Gemini drafts replies from a knowledge base the business writes itself, and can be switched on or off with one button.',
          ar: 'يقترح Gemini الردود من قاعدة معرفة يكتبها صاحب المشروع بنفسه، ويمكن تشغيله أو إيقافه بزر واحد.',
        },
      },
      {
        when: { en: 'Order', ar: 'التنظيم' },
        title: { en: 'Tickets, not lost chats', ar: 'تذاكر بدل محادثات ضائعة' },
        body: {
          en: 'Conversations become tickets that are assigned to a person and move through open, pending and closed.',
          ar: 'تتحول المحادثات إلى تذاكر تُسند لشخص، وتنتقل بين: مفتوحة، قيد الانتظار، مغلقة.',
        },
      },
      {
        when: { en: 'Shipping', ar: 'التشغيل' },
        title: { en: 'One command to run', ar: 'أمر واحد للتشغيل' },
        body: {
          en: 'React, Node with Express, MySQL and whatsapp-web.js, packaged with Docker Compose.',
          ar: 'React وNode مع Express وMySQL وwhatsapp-web.js، مجهّزة بـ Docker Compose.',
        },
      },
    ],
  },
};

/* The engineering card that replaces a single project in the stack */
export const engineering = {
  status: { en: 'My own content studio', ar: 'استوديو المحتوى الخاص بي' } as T,
  title: { en: 'One local studio, engineered like a team', ar: 'استوديو محلي واحد، بهندسة فريق كامل' } as T,
  problem: {
    en: 'Websites, apps, reels, posts, presentations, documents and print, all made in one workspace on my machine.',
    ar: 'مواقع، تطبيقات، ريلز، منشورات، عروض تقديمية، مستندات ومطبوعات، كلها تُصنع في مساحة عمل واحدة على جهازي.',
  } as T,
  built: {
    en: 'More than 270 ready workflows, and the same ten engineering phases for every project. None moves on until its gate is passed.',
    ar: 'أكثر من 270 أداة عمل جاهزة، والمراحل الهندسية العشر نفسها لكل مشروع. لا ينتقل أي مشروع لمرحلة قبل اجتياز بوابتها.',
  } as T,
  result: {
    en: 'You get the work, the decisions behind it, and a guide to run it without me.',
    ar: 'تستلم العمل، والقرارات التي بُني عليها، ودليلاً لتشغيله بدوني.',
  } as T,
  makesTitle: { en: 'What comes out of it', ar: 'ما الذي يخرج منه' } as T,
  skillsTitle: { en: 'The toolbox', ar: 'صندوق الأدوات' } as T,
  skillsBody: {
    en: 'Each tool is a written, tested workflow I can call on any project, so a presentation can borrow motion from a reel, and a website can borrow diagrams from a document.',
    ar: 'كل أداة هي طريقة عمل مكتوبة ومجرّبة أستدعيها في أي مشروع، فيستعير العرض التقديمي حركة الريل، ويستعير الموقع رسومات المستند.',
  } as T,
  skillGroups: [
    { name: { en: 'Video and motion', ar: 'الفيديو والموشن' } as T, items: ['Remotion', 'HyperFrames', 'GSAP', 'Anime.js', 'Mo.js', 'Three.js', 'Manim', 'Motion Canvas', 'FFmpeg', 'WhisperX', 'Auto-Editor'] },
    { name: { en: 'Websites and apps', ar: 'المواقع والتطبيقات' } as T, items: ['Next.js', 'React', 'Tailwind', 'shadcn/ui', 'Supabase', 'Prisma', 'Better Auth', 'Stripe', 'Expo', 'EAS'] },
    { name: { en: 'Engineering and quality', ar: 'الهندسة والجودة' } as T, items: ['TDD', 'Vitest', 'Playwright', 'GitHub Actions', 'Docker', 'Sentry', 'SLOs', 'Runbooks', 'ADRs', 'Security review'] },
    { name: { en: 'Documents and content', ar: 'المستندات والمحتوى' } as T, items: ['PowerPoint', 'Word', 'PDF', 'Excel', 'Mermaid', 'Excalidraw', 'Scripts', 'Hooks', 'Captions', 'Instagram plans'] },
  ],
  open: { en: 'See the studio and how I work', ar: 'شاهد الاستوديو وكيف أعمل' } as T,
  intro: {
    en: 'Everything starts on my own machine, in one workspace that holds the websites, the apps, the video engine and the documents. It runs like a small team: written specs, recorded decisions, reviews, tests, and nothing leaves the machine without approval.',
    ar: 'كل شيء يبدأ على جهازي، في مساحة عمل واحدة تضم المواقع والتطبيقات ومحرّك الفيديو والمستندات. وتعمل كفريق صغير: مواصفات مكتوبة، وقرارات موثّقة، ومراجعة، واختبارات، ولا شيء يخرج من الجهاز دون موافقة.',
  } as T,
  phasesTitle: { en: 'Ten phases, each with a gate', ar: 'عشر مراحل، لكل منها بوابة' } as T,
  phases: [
    { name: 'Plan', gate: { en: 'The spec and the stack are approved', ar: 'المواصفات والتقنيات معتمدة' } },
    { name: 'Setup', gate: { en: 'Anyone can run it from the README with one command', ar: 'أي شخص يشغّله من الـ README بأمر واحد' } },
    { name: 'Code', gate: { en: 'Every feature has a test, and the tests pass', ar: 'لكل ميزة اختبار، والاختبارات ناجحة' } },
    { name: 'Review', gate: { en: 'No important review notes left', ar: 'لم تبقَ ملاحظات مهمة في المراجعة' } },
    { name: 'Build', gate: { en: 'Lint, types, tests, build and security checks are green', ar: 'الفحص والأنواع والاختبارات والبناء والأمان كلها ناجحة' } },
    { name: 'Test', gate: { en: 'Checked on desktop, mobile and Arabic', ar: 'مُختبر على الحاسوب والهاتف وبالعربية' } },
    { name: 'Release', gate: { en: 'Changelog, version tag and a rollback plan', ar: 'سجل تغييرات ورقم إصدار وخطة رجوع' } },
    { name: 'Deploy', gate: { en: 'Your approval, then a smoke test on production', ar: 'موافقتك، ثم فحص سريع على النسخة الحية' } },
    { name: 'Operate', gate: { en: 'A runbook for deploys, backups and recovery', ar: 'دليل تشغيل للنشر والنسخ الاحتياطي والاسترجاع' } },
    { name: 'Monitor', gate: { en: 'Errors and speed are watched; every issue goes back to Plan', ar: 'الأخطاء والسرعة تحت المراقبة، وكل مشكلة تعود إلى التخطيط' } },
  ],
  rulesTitle: { en: 'Rules I do not break', ar: 'قواعد لا أكسرها' } as T,
  rules: [
    { en: 'Everything is code: settings, environments and pipelines live in files inside the project.', ar: 'كل شيء كود: الإعدادات والبيئات وخطوط البناء ملفات داخل المشروع.' },
    { en: 'Nothing is “done” without proof: green tests, a passing build and a real screenshot.', ar: 'لا شيء «انتهى» دون دليل: اختبارات ناجحة، وبناء ناجح، ولقطة شاشة حقيقية.' },
    { en: 'Secrets never go into code. The project only lists their names.', ar: 'الأسرار لا تُكتب في الكود أبداً. المشروع يذكر أسماءها فقط.' },
    { en: 'Monitoring goes in before launch, not after the first incident.', ar: 'المراقبة تُركّب قبل الإطلاق، لا بعد أول عطل.' },
    { en: 'Anything that leaves the machine needs your explicit yes: a push, a deploy, a store upload.', ar: 'أي شيء يخرج من الجهاز يحتاج موافقتك الصريحة: رفع كود، أو نشر، أو رفع للمتجر.' },
  ] as T[],
  treeTitle: { en: 'What every project ships with', ar: 'ما يأتي مع كل مشروع' } as T,
  tree: [
    ['README.md', { en: 'how to run it', ar: 'كيف تشغّله' }],
    ['CHANGELOG.md', { en: 'what changed, version by version', ar: 'ما تغيّر، إصداراً بعد إصدار' }],
    ['.env.example', { en: 'settings by name, never values', ar: 'الإعدادات بأسمائها، لا بقيمها' }],
    ['docs/spec.md', { en: 'requirements and acceptance', ar: 'المتطلبات ومعايير القبول' }],
    ['docs/architecture.md', { en: 'how the system fits together', ar: 'كيف يترابط النظام' }],
    ['docs/adr/', { en: 'every big decision, and why', ar: 'كل قرار كبير، ولماذا' }],
    ['docs/runbook.md', { en: 'deploy, roll back, restore', ar: 'النشر والرجوع والاسترجاع' }],
    ['docs/slo.md', { en: 'uptime and speed targets', ar: 'أهداف التوفر والسرعة' }],
    ['.github/workflows/', { en: 'checks that run on every change', ar: 'فحوص تعمل مع كل تغيير' }],
  ] as [string, T][],
  studioTitle: { en: 'The same workspace makes the videos', ar: 'ومساحة العمل نفسها تصنع الفيديو' } as T,
  studio: {
    en: 'My reels come from a video engine in the same workspace: scenes written in React with Remotion at 1080×1920 and 30 fps, captions timed word by word from the voice, and a shared sound library. Three Instagram pages use it, each with its own colours, fonts and tone.',
    ar: 'ريلزي تخرج من محرّك فيديو في مساحة العمل نفسها: مشاهد مكتوبة بـ React عبر Remotion بدقة 1080×1920 و30 إطاراً في الثانية، وكابشن مضبوط على الكلمة من الصوت، ومكتبة مؤثرات مشتركة. تستخدمه ثلاث صفحات على إنستغرام، لكل منها ألوانها وخطوطها ونبرتها.',
  } as T,
};

export const motionIntro = {
  title: { en: 'I explain tech in forty seconds', ar: 'أشرح التقنية في أربعين ثانية' } as T,
  body: {
    en: 'Every reel is built like software: written, timed to the word, animated in code and mixed by ear. Tap a cover to see how it was made.',
    ar: 'كل ريل يُبنى كأنه برنامج: يُكتب، ويُضبط توقيته على الكلمة، ويُحرّك بالكود، ويُمزج بالأذن. اضغط على أي غلاف لترى كيف صُنع.',
  } as T,
  steps: [
    { en: 'Write the hook and the script', ar: 'أكتب الهوك والسكريبت' },
    { en: 'Record and time every word', ar: 'أسجّل الصوت وأوقّت كل كلمة' },
    { en: 'Animate each scene in code', ar: 'أحرّك كل مشهد بالكود' },
    { en: 'Mix the sound to broadcast level', ar: 'أمزج الصوت بمستوى البث' },
  ] as T[],
  open: { en: 'How it was made', ar: 'كيف صُنع' } as T,
};

export const journeyIntro = {
  title: { en: 'Where I have done this', ar: 'أين طبّقت هذا' } as T,
};

export interface JourneyStat {
  value: number;
  suffix?: string;
  label: T;
}

export const journeyStats: Record<string, JourneyStat[]> = {
  'fed3-lead': [
    { value: 5, label: { en: 'people on the team', ar: 'أعضاء في الفريق' } },
    { value: 168, label: { en: 'medals printed', ar: 'ميدالية مطبوعة' } },
    { value: 15, label: { en: 'open alternatives', ar: 'بديلاً مفتوحاً' } },
  ],
  'ruwwad-youth': [
    { value: 6, label: { en: 'months in a leadership fellowship', ar: 'أشهر في زمالة قيادية' } },
  ],
};

export const study = {
  org: { en: 'Applied Science Private University', ar: 'جامعة العلوم التطبيقية الخاصة' } as T,
  role: { en: 'B.Sc. Software Engineering', ar: 'بكالوريوس هندسة البرمجيات' } as T,
  period: { en: 'Graduating 2028', ar: 'التخرّج 2028' } as T,
  body: {
    en: 'Data structures, operating systems, databases, systems analysis and requirements engineering. The classes give me the theory; the work above is where I test it.',
    ar: 'تراكيب البيانات، نظم التشغيل، قواعد البيانات، تحليل الأنظمة وهندسة المتطلبات. الجامعة تعطيني النظرية، والعمل أعلاه هو المكان الذي أختبرها فيه.',
  } as T,
};

export const beliefs: T[] = [
  {
    en: 'Owning your data should not require a computer science degree.',
    ar: 'امتلاك بياناتك لا يجب أن يحتاج شهادة في علوم الحاسوب.',
  },
  {
    en: 'Fixing real machines for real people makes me a more careful engineer.',
    ar: 'إصلاح أجهزة حقيقية لناس حقيقيين يجعلني مهندساً أكثر دقة.',
  },
  {
    en: 'A video can be engineered like software: precise, versioned and repeatable.',
    ar: 'الفيديو يمكن أن يُهندس كالبرمجيات: دقيق، له إصدارات، وقابل للتكرار.',
  },
];

export const tools: string[][] = [
  ['Next.js', 'React', 'React Native', 'TypeScript', 'Node.js', 'NestJS', 'Supabase', 'Firebase', 'PostgreSQL'],
  ['Docker', 'n8n', 'Nextcloud', 'Linux', 'Remotion', 'FFmpeg', 'WhisperX', 'Java', 'Python'],
];

export const contactCopy = {
  title: { en: 'Have a problem worth solving?', ar: 'عندك مشكلة تستحق الحل؟' } as T,
  body: {
    en: 'Tell me what is getting in the way. I usually reply within a day.',
    ar: 'أخبرني ما الذي يعيقك. عادةً أردّ خلال يوم.',
  } as T,
  copy: { en: 'Copy email', ar: 'انسخ البريد' } as T,
  copied: { en: 'Email copied', ar: 'تم نسخ البريد' } as T,
  write: { en: 'Write me a message', ar: 'اكتب لي رسالة' } as T,
  cv: { en: 'Download CV', ar: 'حمّل السيرة الذاتية' } as T,
  local: { en: 'Local time in Amman', ar: 'الوقت الآن في عمّان' } as T,
  rights: { en: 'Designed and built by me.', ar: 'صمّمته وبنيته بنفسي.' } as T,
};

export const navCopy = {
  menu: { en: 'Menu', ar: 'القائمة' } as T,
  close: { en: 'Close', ar: 'إغلاق' } as T,
  rail: { en: 'Drag to move', ar: 'اسحب للتنقل' } as T,
  items: [
    { id: 'top', label: { en: 'Home', ar: 'الرئيسية' } },
    { id: 'offers', label: { en: 'What I do', ar: 'ماذا أقدّم' } },
    { id: 'method', label: { en: 'How I work', ar: 'كيف أعمل' } },
    { id: 'work', label: { en: 'Work', ar: 'الأعمال' } },
    { id: 'motion', label: { en: 'Motion', ar: 'الموشن' } },
    { id: 'journey', label: { en: 'Experience', ar: 'الخبرة' } },
    { id: 'recognition', label: { en: 'Certificates', ar: 'الشهادات' } },
    { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
  ] as { id: string; label: T }[],
};
