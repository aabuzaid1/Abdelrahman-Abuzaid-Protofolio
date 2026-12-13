import type { BilingualText as T } from './content';

/**
 * The Experience section: every project on a real calendar, what it taught me,
 * and the soft skills it showed me I have.
 * Dates come from each project's git history (first and last commit) or from the
 * initiative's own records. An open end means the work is still going.
 */

/** The last day any of this work was recorded. Ongoing bars stop here. */
export const TODAY = '2026-12-13';

export interface GainGroup {
  title: T;
  items: T[];
}

export interface TimelineEntry {
  id: string;
  /** ISO dates. `startLabel`/`endLabel` override the printed date when only the month is known. */
  start: string;
  end: string | null;
  startLabel?: T;
  title: T;
  context: T;
  body: T;
  gained: T[];
  /** Used instead of `gained` for the larger entries */
  groups?: GainGroup[];
  soft: T;
  commits?: number;
  stack: string[];
}

export const journeyCopy = {
  title: { en: 'What each project taught me', ar: 'ماذا علّمني كل مشروع' } as T,
  noteLabel: { en: 'An honest note', ar: 'ملاحظة صريحة' } as T,
  note: {
    en: 'AI wrote the code in every project on this page. My work was everything around it: deciding what to build, writing the plan, splitting it into steps, reviewing each change, testing it on real devices, fixing what broke and putting it online. That is the skill these projects gave me, and the dates below are when each one actually ran.',
    ar: 'الذكاء الاصطناعي كتب الكود في كل مشروع في هذه الصفحة. عملي كان كل ما حوله: أن أقرّر ماذا نبني، أكتب الخطة، أقسّمها إلى خطوات، أراجع كل تعديل، أجرّبه على أجهزة حقيقية، أصلح ما يتعطّل وأنشره. هذه هي المهارة التي أعطتني إياها هذه المشاريع، والتواريخ في الأسفل هي متى جرى كل مشروع فعلاً.',
  } as T,
  year: { en: '2026 at a glance', ar: '2026 في لمحة' } as T,
  today: { en: 'Today', ar: 'اليوم' } as T,
  now: { en: 'now', ar: 'الآن' } as T,
  days: { en: 'days', ar: 'يوماً' } as T,
  commits: { en: 'commits', ar: 'تعديلاً في Git' } as T,
  gained: { en: 'What I gained', ar: 'ماذا اكتسبت' } as T,
  soft: { en: 'What it showed me about myself', ar: 'ماذا اكتشفت في نفسي' } as T,
  softTitle: { en: 'The soft skills I found along the way', ar: 'المهارات الشخصية التي وجدتها في الطريق' } as T,
  softIntro: {
    en: 'Nobody told me I had these. The projects showed me, and each one comes with the place it showed up.',
    ar: 'لم يخبرني أحد أنها عندي. المشاريع أظهرتها، وكل واحدة معها المكان الذي ظهرت فيه.',
  } as T,
  months: {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ar: ['ك2', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'ت1', 'ت2', 'ك1'],
  },
};

export const timeline: TimelineEntry[] = [
  {
    id: 'ruwwad-it',
    start: '2026-01-01',
    end: null,
    startLabel: { en: 'Jan 2026', ar: 'كانون الثاني 2026' },
    title: { en: 'IT support at Ruwwad Al-Tanmeya', ar: 'الدعم الفني في رواد التنمية' },
    context: { en: 'Part-time, work for education', ar: 'دوام جزئي، العمل مقابل التعليم' },
    body: {
      en: 'I keep staff laptops, the network and everyday tools working, write down each fix, and pass infrastructure faults up to the right person.',
      ar: 'أحافظ على أجهزة الموظفين والشبكة وأدوات العمل اليومية، أوثّق كل حل، وأصعّد أعطال البنية التحتية للشخص المناسب.',
    },
    gained: [
      { en: 'Diagnosing hardware, Windows and network faults under time pressure', ar: 'تشخيص أعطال الأجهزة وويندوز والشبكة تحت ضغط الوقت' },
      { en: 'Writing fixes down so the next person does not start from zero', ar: 'توثيق الحلول حتى لا يبدأ من بعدي من الصفر' },
      { en: 'Running a self-hosted Nextcloud for the IT team', ar: 'تشغيل Nextcloud ذاتي الاستضافة لفريق تقنية المعلومات' },
    ],
    soft: {
      en: 'Staying calm with someone whose work has stopped, and explaining the fix without jargon.',
      ar: 'الهدوء مع شخص توقّف عمله، وشرح الحل بلا مصطلحات.',
    },
    stack: ['Windows', 'Networking', 'Nextcloud', 'Linux'],
  },
  {
    id: 'store',
    start: '2026-01-13',
    end: '2026-02-28',
    title: { en: 'Abuzaid Store', ar: 'متجر أبو زيد' },
    context: { en: 'My first full product', ar: 'أول منتج كامل لي' },
    body: {
      en: 'An online store with an admin dashboard for adding and editing products. Six weeks after starting I came back to fix the add, update and delete bugs and make the catalogue update live.',
      ar: 'متجر إلكتروني مع لوحة تحكم لإضافة المنتجات وتعديلها. بعد ستة أسابيع رجعت إليه لأصلح أخطاء الإضافة والتعديل والحذف وأجعل الكتالوج يتحدّث مباشرة.',
    },
    gained: [
      { en: 'How a React app is routed and split into pages', ar: 'كيف يُقسّم تطبيق React إلى صفحات ومسارات' },
      { en: 'Firebase sign-in, Firestore and live updates', ar: 'تسجيل الدخول في Firebase وقاعدة Firestore والتحديث المباشر' },
      { en: 'Reading a bug report and tracing it to the cause', ar: 'قراءة بلاغ خطأ وتتبعه حتى سببه' },
    ],
    soft: {
      en: 'Finishing. A project is not done when it first runs, it is done when it stops breaking.',
      ar: 'الإنهاء. المشروع لا ينتهي عندما يعمل أول مرة، بل عندما يتوقف عن التعطّل.',
    },
    commits: 28,
    stack: ['React', 'Vite', 'Firebase'],
  },
  {
    id: 'mutatawi',
    start: '2026-02-16',
    end: '2026-04-23',
    title: { en: 'Mutatawi, website and app', ar: 'متطوع، الموقع والتطبيق' },
    context: { en: 'mutatawi.com and a mobile app', ar: 'mutatawi.com وتطبيق جوال' },
    body: {
      en: 'A volunteering platform with two sides: volunteers find opportunities and log their hours, organisations post opportunities and manage people. The website ran for eight weeks, then the mobile app for one more.',
      ar: 'منصة تطوع لها طرفان: المتطوعون يجدون الفرص ويسجّلون ساعاتهم، والمؤسسات تنشر الفرص وتدير المتطوعين. الموقع أخذ ثمانية أسابيع، ثم التطبيق أسبوعاً إضافياً.',
    },
    gained: [
      { en: 'Sign-up flows: email codes, Google sign-in, password reset', ar: 'مسارات التسجيل: رمز بالبريد، الدخول بجوجل، استعادة كلمة المرور' },
      { en: 'Security: closed nine holes in sign-in, rate limiting, CSP, database rules and input checks', ar: 'الأمان: أغلقت تسع ثغرات في الدخول وتحديد المحاولات وسياسة المحتوى وقواعد البيانات وفحص المدخلات' },
      { en: 'Emails that go out at each step, from sign-up to rating', ar: 'رسائل بريد تُرسل في كل خطوة، من التسجيل إلى التقييم' },
      { en: 'An AI study assistant that switches model when one fails', ar: 'مساعد دراسي ذكي ينتقل لنموذج آخر عندما يتعطّل الأول' },
      { en: 'A React Native app with Expo, right-to-left layout and builds', ar: 'تطبيق React Native مع Expo، واجهة من اليمين لليسار، وبناء النسخ' },
    ],
    soft: {
      en: 'Thinking for two kinds of users at once, and keeping going through 148 changes.',
      ar: 'التفكير بنوعين من المستخدمين في نفس الوقت، والاستمرار عبر 148 تعديلاً.',
    },
    commits: 148,
    stack: ['Next.js', 'Firebase', 'Expo', 'Gemini', 'Vercel'],
  },
  {
    id: 'assistants',
    start: '2026-03-25',
    end: '2026-04-06',
    title: { en: 'WhatsApp bot and a Ruwwad assistant', ar: 'بوت واتساب ومساعد لرواد' },
    context: { en: 'Two weeks of AI assistants', ar: 'أسبوعان من المساعدات الذكية' },
    body: {
      en: 'A WhatsApp bot with a webhook server, a database and a dashboard, and a smart assistant for the Musab Khorma Fund in Ruwwad’s youth leadership programme that answers from the programme’s own documents.',
      ar: 'بوت واتساب مع خادم webhook وقاعدة بيانات ولوحة تحكم، ومساعد ذكي لصندوق مصعب خورما في برنامج قيادة الشباب في رواد يجيب من مستندات البرنامج نفسها.',
    },
    gained: [
      { en: 'Webhooks: how one service tells another that something happened', ar: 'الـ webhooks: كيف تُبلغ خدمة خدمةً أخرى بأن شيئاً حدث' },
      { en: 'Retrieval: answering from your own documents with a vector database', ar: 'الاسترجاع: الإجابة من مستنداتك عبر قاعدة بيانات متجهات' },
      { en: 'Writing the plan first and asking the user to review it', ar: 'كتابة الخطة أولاً وطلب مراجعتها من صاحب الطلب' },
    ],
    soft: {
      en: 'Turning a vague request into a written plan that someone can say yes or no to.',
      ar: 'تحويل طلب غامض إلى خطة مكتوبة يستطيع أحدهم الموافقة عليها أو رفضها.',
    },
    stack: ['Next.js', 'Supabase', 'Gemini', 'Pinecone'],
  },
  {
    id: 'omini',
    start: '2026-04-27',
    end: '2026-05-14',
    title: { en: 'Omini Desk and FlowStack360', ar: 'مكتب Omini Desk ومنصة FlowStack360' },
    context: { en: 'Building on open source', ar: 'البناء فوق المصادر المفتوحة' },
    body: {
      en: 'A shared WhatsApp support desk where a whole team replies from one number, and a social media scheduling platform. Both started from mature open-source projects instead of a blank page.',
      ar: 'مكتب دعم واتساب مشترك يرد فيه الفريق كله من رقم واحد، ومنصة لجدولة منشورات السوشال ميديا. الاثنان بدآ من مشاريع مفتوحة المصدر ناضجة بدل صفحة فارغة.',
    },
    gained: [
      { en: 'Finding my way in a large codebase someone else wrote', ar: 'إيجاد طريقي داخل كود كبير كتبه غيري' },
      { en: 'Packaging services with Docker Compose', ar: 'تغليف الخدمات بـ Docker Compose' },
      { en: 'Fixing messages that did not appear in real time', ar: 'إصلاح رسائل لم تكن تظهر لحظياً' },
      { en: 'Reading open-source licences before reusing code', ar: 'قراءة رخص المصادر المفتوحة قبل إعادة استخدام الكود' },
    ],
    soft: {
      en: 'Choosing to stand on good work that already exists instead of rewriting it to feel clever.',
      ar: 'أن أختار البناء على عمل جيد موجود بدل إعادة كتابته لأشعر بالذكاء.',
    },
    stack: ['React', 'Node.js', 'MySQL', 'Docker', 'n8n'],
  },
  {
    id: 'nashm',
    start: '2026-06-24',
    end: '2026-09-22',
    title: { en: 'Nashm', ar: 'نشم' },
    context: { en: 'An Arabic AI chat, three months', ar: 'محادثة ذكاء اصطناعي عربية، ثلاثة أشهر' },
    body: {
      en: 'I took an open-source chat platform and turned it into Nashm: one Arabic interface for several AI models, with family plans, usage limits and support tickets, running on Railway.',
      ar: 'أخذت منصة محادثة مفتوحة المصدر وحوّلتها إلى نشم: واجهة عربية واحدة لعدة نماذج ذكاء اصطناعي، مع اشتراك عائلي وحدود استخدام وتذاكر دعم، تعمل على Railway.',
    },
    gained: [
      { en: 'Subscriptions: plans, weekly quotas and automatic renewals', ar: 'الاشتراكات: خطط، حصص أسبوعية، وتجديد تلقائي' },
      { en: 'Family sharing where the owner adds members by email', ar: 'مشاركة عائلية يضيف فيها المالك الأعضاء بالبريد' },
      { en: 'Voice input with audio transcription', ar: 'إدخال صوتي مع تفريغ الصوت إلى نص' },
      { en: 'Deploying to Railway and patching a library so a new model provider worked', ar: 'النشر على Railway وتعديل مكتبة حتى يعمل مزوّد نماذج جديد' },
    ],
    soft: {
      en: 'Product thinking: what a plan should cost, who shares it, and what happens when a limit is reached.',
      ar: 'التفكير كصاحب منتج: كم يكلف الاشتراك، من يشاركه، وماذا يحدث عند الوصول للحد.',
    },
    commits: 71,
    stack: ['React', 'Node.js', 'MongoDB', 'Railway'],
  },
  {
    id: 'fed3',
    start: '2026-07-01',
    end: '2026-12-13',
    startLabel: { en: 'Jul 2026', ar: 'تموز 2026' },
    title: { en: 'Fed3, digital sovereignty initiative', ar: 'مبادرة Fed3 للسيادة الرقمية' },
    context: { en: 'Project lead, team of five, Ruwwad Al-Tanmeya', ar: 'قائد المشروع، فريق من خمسة، رواد التنمية' },
    body: {
      en: 'The biggest thing I have done. Research first, then a plan, then a platform, a home cloud, workshops and printed material for the field. The website itself ran from 3 November to 13 December.',
      ar: 'أكبر شيء عملته. البحث أولاً، ثم الخطة، ثم المنصة والسحابة المحلية والورشات والمطبوعات الميدانية. الموقع نفسه امتد من 3 نوفمبر إلى 13 ديسمبر.',
    },
    gained: [],
    groups: [
      {
        title: { en: 'Leading', ar: 'القيادة' },
        items: [
          { en: 'Agreed team rules with five people from different backgrounds', ar: 'الاتفاق على قواعد الفريق مع خمسة أشخاص من خلفيات مختلفة' },
          { en: 'Gave every task an owner and a date, tracked weekly in one shared sheet', ar: 'لكل مهمة مسؤول وتاريخ، ومتابعة أسبوعية في ملف واحد مشترك' },
        ],
      },
      {
        title: { en: 'Research', ar: 'البحث' },
        items: [
          { en: 'Desk research, a stakeholder map and a field survey of 30 people', ar: 'بحث مكتبي، خريطة أصحاب المصلحة، واستبيان ميداني لـ 30 شخصاً' },
          { en: 'Interviews with a digital security expert and a lawyer', ar: 'مقابلة مع خبير أمن رقمي ومع محامٍ' },
        ],
      },
      {
        title: { en: 'Planning and the law', ar: 'التخطيط والقانون' },
        items: [
          { en: 'A 26-day action plan on a 175 JOD budget, with risks for each activity', ar: 'خطة عمل لـ 26 يوماً بميزانية 175 ديناراً، مع مخاطر كل نشاط' },
          { en: 'A privacy policy, terms of use and a disclaimer for installing a cloud', ar: 'سياسة خصوصية، شروط استخدام، وإخلاء مسؤولية لتركيب السحابة' },
        ],
      },
      {
        title: { en: 'Building and the field', ar: 'البناء والميدان' },
        items: [
          { en: 'fed3.ngo with a 3D game, and Nextcloud installed at Ruwwad', ar: 'منصة fed3.ngo مع لعبة ثلاثية الأبعاد، وNextcloud مركّب في رواد' },
          { en: 'A workshop delivered, 168 medals, 150 stickers and three reels', ar: 'ورشة قُدّمت، 168 ميدالية، 150 ملصقاً وثلاثة ريلز' },
        ],
      },
    ],
    soft: {
      en: 'Leading people who are not paid to follow me: listening first, then deciding, then standing in front of a room to explain it.',
      ar: 'قيادة أشخاص لا يتقاضون أجراً ليتبعوني: أستمع أولاً، ثم أقرّر، ثم أقف أمام قاعة لأشرح.',
    },
    commits: 30,
    stack: ['Next.js', 'React', 'Supabase', 'WebGL', 'Nextcloud'],
  },
  {
    id: 'studio',
    start: '2026-11-23',
    end: null,
    title: { en: 'My content studio', ar: 'استوديو المحتوى الخاص بي' },
    context: { en: 'My own local workspace', ar: 'مساحة عملي المحلية' },
    body: {
      en: 'One workspace on my machine that makes reels, posts, presentations, documents, print and software for several pages and projects, each step written down so it can be repeated.',
      ar: 'مساحة عمل واحدة على جهازي تصنع الريلز والمنشورات والعروض والمستندات والمطبوعات والبرمجيات لعدة صفحات ومشاريع، وكل خطوة مكتوبة حتى تتكرر.',
    },
    gained: [
      { en: 'Animating video in code and mixing sound to a broadcast level', ar: 'تحريك الفيديو بالكود ومزج الصوت بمستوى البث' },
      { en: 'Organising more than 270 workflows so the right one is used at each step', ar: 'تنظيم أكثر من 270 أداة عمل حتى تُستخدم الصحيحة في كل خطوة' },
      { en: 'A ten-phase delivery process with a check before anything goes public', ar: 'عملية تسليم من عشر مراحل مع مراجعة قبل نشر أي شيء' },
    ],
    soft: {
      en: 'Systems thinking: fixing the process once instead of fixing the same mistake every week.',
      ar: 'التفكير بالأنظمة: أن أصلح الطريقة مرة واحدة بدل إصلاح نفس الخطأ كل أسبوع.',
    },
    stack: ['Remotion', 'FFmpeg', 'WhisperX', 'Next.js'],
  },
];

export const earlier = {
  title: { en: 'Before 2026, and alongside it', ar: 'قبل 2026 وإلى جانبها' } as T,
  items: [
    {
      when: { en: '2025 to 2026', ar: '2025 إلى 2026' } as T,
      title: { en: 'Youth programmes at Ruwwad Al-Tanmeya', ar: 'البرامج الشبابية في رواد التنمية' } as T,
      body: {
        en: 'Beginner coding sessions for young people, the Trio summer club, and the six-month “Know Yourself and Leave Your Impact” leadership fellowship.',
        ar: 'جلسات برمجة للمبتدئين من اليافعين، النادي الصيفي Trio، وزمالة «اعرف نفسك واترك أثرك» القيادية لمدة ستة أشهر.',
      } as T,
    },
    {
      when: { en: 'Graduating 2028', ar: 'التخرّج 2028' } as T,
      title: { en: 'B.Sc. Software Engineering, Applied Science Private University', ar: 'بكالوريوس هندسة البرمجيات، جامعة العلوم التطبيقية الخاصة' } as T,
      body: {
        en: 'Data structures, operating systems, databases, systems analysis and requirements engineering. The classes give me the theory, the projects above are where I test it.',
        ar: 'تراكيب البيانات، نظم التشغيل، قواعد البيانات، تحليل الأنظمة وهندسة المتطلبات. الجامعة تعطيني النظرية، والمشاريع أعلاه هي حيث أختبرها.',
      } as T,
    },
  ],
};

export const softSkills: { name: T; proof: T }[] = [
  {
    name: { en: 'Leading a small team', ar: 'قيادة فريق صغير' },
    proof: {
      en: 'Fed3: five people, an owner and a date for every task, and one shared sheet we checked every week.',
      ar: 'Fed3: خمسة أشخاص، مسؤول وتاريخ لكل مهمة، وملف واحد مشترك نراجعه كل أسبوع.',
    },
  },
  {
    name: { en: 'Listening before deciding', ar: 'الاستماع قبل القرار' },
    proof: {
      en: 'A survey of 30 people and two interviews came before a single line of Fed3 was written.',
      ar: 'استبيان لـ 30 شخصاً ومقابلتان سبقت أول سطر من Fed3.',
    },
  },
  {
    name: { en: 'Explaining hard things simply', ar: 'شرح الصعب ببساطة' },
    proof: {
      en: 'Coding sessions for beginners, a privacy workshop, and reels that turn technical ideas into a minute of video.',
      ar: 'جلسات برمجة للمبتدئين، ورشة خصوصية، وريلز تحوّل الفكرة التقنية إلى دقيقة فيديو.',
    },
  },
  {
    name: { en: 'Planning with little money and time', ar: 'التخطيط بموارد ووقت قليلين' },
    proof: {
      en: '26 working days and 175 JOD for the whole Fed3 field programme.',
      ar: '26 يوم عمل و175 ديناراً لكامل برنامج Fed3 الميداني.',
    },
  },
  {
    name: { en: 'Owning the result after launch', ar: 'تحمّل النتيجة بعد الإطلاق' },
    proof: {
      en: 'Back to the store to fix its bugs, nine security holes closed in Mutatawi, fixes to fed3.ngo until its last day.',
      ar: 'رجعت للمتجر لإصلاح أخطائه، أغلقت تسع ثغرات في متطوع، وأصلحت fed3.ngo حتى آخر يوم.',
    },
  },
  {
    name: { en: 'Learning fast, then directing well', ar: 'التعلّم السريع ثم التوجيه الجيد' },
    proof: {
      en: 'A new stack almost every month this year. With AI writing the code, my job is knowing enough to ask for the right thing and to see when the answer is wrong.',
      ar: 'تقنية جديدة كل شهر تقريباً هذه السنة. ومع أن الذكاء الاصطناعي يكتب الكود، دوري أن أعرف ما يكفي لأطلب الشيء الصحيح وأرى متى تكون الإجابة خاطئة.',
    },
  },
];
