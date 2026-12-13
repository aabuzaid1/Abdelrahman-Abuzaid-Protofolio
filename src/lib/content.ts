export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export type ProjectCategory = 'sovereignty' | 'fullstack-ai' | 'automation';

export interface ProjectImage {
  src: string;
  caption: BilingualText;
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  category: ProjectCategory;
  featured?: boolean;
  compactLab?: boolean;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  status: BilingualText;
  period: string;
  problem: BilingualText;
  architecture: BilingualText;
  ownership: BilingualText;
  outcomes: BilingualText[];
  tech: string[];
  images: ProjectImage[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface MotionPipelineStage {
  step: string;
  title: BilingualText;
  detail: BilingualText;
  tools: string;
}

export interface MotionReel {
  id: string;
  channel: '@a.abuzaid06' | '@fed3.ngo';
  series: BilingualText;
  title: BilingualText;
  coverSrc: string;
  duration: string;
  metricBadge?: BilingualText;
  hookAngle: BilingualText;
  visualMotion: BilingualText;
  audioSpec: BilingualText;
  stack: string[];
  channelUrl: string;
}

export interface ExperienceItem {
  id: string;
  organization: BilingualText;
  role: BilingualText;
  period: BilingualText;
  type: BilingualText;
  summary: BilingualText;
  highlights: BilingualText[];
}

export interface SkillGroup {
  id: string;
  code: string;
  title: BilingualText;
  items: string[];
}

export interface ThesisNote {
  id: string;
  tag: BilingualText;
  title: BilingualText;
  body: BilingualText;
}

export interface NavSection {
  id: string;
  label: BilingualText;
}

export const common = {
  name: {
    en: 'Abdelrahman Abuzaid',
    ar: 'عبد الرحمن أبو زيد',
  } as BilingualText,
  monogram: 'AA',
  handle: '@a.abuzaid06',
  statusBadge: {
    en: 'Part-Time IT Support @ Ruwwad · Building Web3 & Sovereign Systems',
    ar: 'دعم فني دوام جزئي @ رواد التنمية · أبني أنظمة Web3 وسيادة رقمية',
  } as BilingualText,
  roleHeadline: {
    en: 'IT Technical Support, Sovereign Systems & Motion Engineer',
    ar: 'دعم فني لتقنية المعلومات، أنظمة السيادة الرقمية والـ Web3، ومهندس موشن برمجي',
  } as BilingualText,
  heroBio: {
    en: 'Part-time IT Technical Support Specialist at Ruwwad Al-Tanmeya and Software Engineering student at ASU (2028). I build digital sovereignty platforms (Fed3), self-hosted AI & automation workflows, and code-driven Remotion motion graphics—bridging real infrastructure with a Web3 builder mindset.',
    ar: 'أعمل بدوام جزئي كأخصائي دعم فني لتقنية المعلومات في مؤسسة رواد التنمية، وطالب هندسة برمجيات في جامعة العلوم التطبيقية (2028). أبني منصات سيادة رقمية متجهة نحو Web3 (مبادرة Fed3)، وأنظمة ذكاء اصطناعي وأتمتة مستضافة ذاتياً، ومونتاج وموشن جرافيك برمجي عبر Remotion.',
  } as BilingualText,
  location: {
    en: 'Amman, Jordan',
    ar: 'عمّان، الأردن',
  } as BilingualText,
  university: {
    en: 'Applied Science Private University (ASU), Amman',
    ar: 'جامعة العلوم التطبيقية الخاصة، عمّان',
  } as BilingualText,
  degree: {
    en: 'B.Sc. in Software Engineering — Expected 2028',
    ar: 'بكالوريوس هندسة البرمجيات — التخرّج المتوقع 2028',
  } as BilingualText,
  email: 'abdelrahman.abuzaid@protonmail.com',
  phone: '+962 790796457',
  githubUrl: 'https://github.com/aabuzaid1',
  linkedInUrl: 'https://www.linkedin.com/in/abdelrahman-abuzaid-9a93a33a1/',
  instagramUrl: 'https://www.instagram.com/a.abuzaid06/',
  fed3SiteUrl: 'https://fed3.ngo',
  fed3InstagramUrl: 'https://www.instagram.com/fed3.ngo/',
  cvUrl: '/Abdelrahman-Abuzaid-CV.docx',
};

export const navSections: NavSection[] = [
  { id: 'hero', label: { en: 'Overview', ar: 'نبذة' } },
  { id: 'work', label: { en: 'Projects', ar: 'المشاريع' } },
  { id: 'motion', label: { en: 'Motion & Video', ar: 'الموشن والمونتاج' } },
  { id: 'experience', label: { en: 'Experience', ar: 'الخبرة' } },
  { id: 'stack', label: { en: 'Stack & Thesis', ar: 'المهارات والرؤية' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
];

export const pillars = [
  {
    code: '01',
    title: {
      en: 'Web3, Sovereignty & IT Infra',
      ar: 'Web3، السيادة الرقمية والبنية التحتية',
    } as BilingualText,
    detail: {
      en: 'Self-hosted Nextcloud Home-Cloud deployments, privacy tooling, open-source alternatives, and daily IT network & workstation operations.',
      ar: 'نشر سحابة محلية ذاتية الاستضافة (Nextcloud)، أدوات خصوصية وتشفير، بدائل مفتوحة المصدر، وإدارة يومية للشبكات وأنظمة العمل.',
    } as BilingualText,
  },
  {
    code: '02',
    title: {
      en: 'Full-Stack & AI-Agent Systems',
      ar: 'تطوير الويب والأنظمة بمساعدة الـ AI',
    } as BilingualText,
    detail: {
      en: 'Next.js, React Native, Supabase, Docker, and automated multi-agent workflows (n8n, Paperclip, Gemini) engineered from scope to deploy.',
      ar: 'بناء منصات الويب وتطبيقات الهاتف المتكاملة، مع تصميم أنظمة أتمتة ووكلاء ذكاء اصطناعي عبر Docker وn8n من الفكرة حتى النشر.',
    } as BilingualText,
  },
  {
    code: '03',
    title: {
      en: 'Programmatic Motion & Montage',
      ar: 'الموشن جرافيك والمونتاج بالكود',
    } as BilingualText,
    detail: {
      en: 'Code-driven 1080×1920 reels via Remotion, WhisperX forced alignment, custom SFX layering, and -14 LUFS audio mastering in my own content studio.',
      ar: 'إنتاج ريلز وفيديوهات تقنية بالكود عبر Remotion وWhisperX وهندسة صوتية احترافية (-14 LUFS) ضمن استوديو المحتوى الخاص بي وصفحة @a.abuzaid06.',
    } as BilingualText,
  },
];

export const projectCategories: { id: 'all' | ProjectCategory; label: BilingualText }[] = [
  { id: 'all', label: { en: 'All Systems', ar: 'كل المشاريع' } },
  { id: 'sovereignty', label: { en: 'Web3 & Sovereignty', ar: 'Web3 والسيادة الرقمية' } },
  { id: 'fullstack-ai', label: { en: 'Full-Stack & Motion', ar: 'الويب، التطبيقات والموشن' } },
  { id: 'automation', label: { en: 'AI Agents & Infra', ar: 'الأتمتة والوكلاء' } },
];

export const projects: ProjectCaseStudy[] = [
  {
    id: 'fed3',
    code: 'SYS.01 / FLAGSHIP',
    category: 'sovereignty',
    featured: true,
    title: {
      en: 'Fed3 — Digital Sovereignty Platform & Home-Cloud',
      ar: 'Fed3 — منصة السيادة الرقمية والسحابة المحلية',
    },
    subtitle: {
      en: 'Decentralized alternatives, interactive 3D privacy game, and real local cloud infrastructure',
      ar: 'دليل بدائل لامركزية، لعبة خصوصية ثلاثية الأبعاد، ونشر سحابة محلية حقيقية',
    },
    summary: {
      en: 'Technical lead and full-stack builder for a community initiative incubated at Ruwwad Al-Tanmeya. Built fed3.ngo (Next.js 16, WebGL 3D, Supabase CMS, and the 3D city game "Exposed / مكشوف") alongside a real self-hosted Nextcloud Home-Cloud deployment.',
      ar: 'قيادة التطوير التقني لمبادرة السيادة الرقمية للأفراد (المحتضنة في رواد التنمية). بناء منصة fed3.ngo بتقنية Next.js 16 وWebGL ثلاثي الأبعاد ولعبة «مكشوف»، مع تركيب سحابة محلية فعلية (Nextcloud) على أجهزة حقيقية.',
    },
    status: {
      en: 'Live, version 1.1',
      ar: 'يعمل، الإصدار 1.1',
    },
    period: '2026',
    problem: {
      en: 'Individuals and local organizations rely blindly on centralized Big Tech platforms without practical paths toward data ownership, self-hosting, or decentralized open-source alternatives.',
      ar: 'اعتماد الأفراد والمؤسسات الصغيرة بشكل كامل على منصات مركزية دون بدائل عملية واضحة لاستعادة ملكية البيانات أو الانتقال لأدوات مفتوحة المصدر وسحابة محلية.',
    },
    architecture: {
      en: 'Next.js 16 App Router + React 19 bilingual site (/ar & /en), interactive WebGL mountain stage, 15-app comparison directory backed by Supabase Auth/Postgres/Storage, the 3D WebGL tracking-awareness game "Exposed / مكشوف", plus on-premise Nextcloud Home-Cloud.',
      ar: 'منصة ثنائية اللغة بـ Next.js 16 وReact 19 مع مشهد جبل تفاعلي WebGL، ودليل 15 تطبيقاً بديلاً مربوطاً بـ Supabase، ولعبة ثلاثية الأبعاد للتوعية بالتتبع («مكشوف»)، إلى جانب خادم Nextcloud محلي فعلي.',
    },
    ownership: {
      en: 'Project lead & lead developer: architected the web platform, configured and deployed Nextcloud Home-Cloud for Ruwwad IT laptops, led technical workshops, and oversaw physical printables & UV-printed NFC/QR merch.',
      ar: 'قيادة المشروع والتطوير التقني: معمارية المنصة وإطلاقها، إعداد وتشغيل السحابة المحلية (Nextcloud) لفريق تقنية المعلومات في رواد، وتقديم الورشات وتجهيز المطبوعات والهدايا الميدانية.',
    },
    outcomes: [
      {
        en: 'Curated directory of 15 practical open-source & privacy-first alternatives with bilingual guides.',
        ar: 'دليل متكامل لـ 15 أداة وتطبيقاً بديلاً مفتوح المصدر لحماية الخصوصية باللغتين العربية والإنجليزية.',
      },
      {
        en: 'Operational Nextcloud Home-Cloud node installed and tested for Ruwwad Al-Tanmeya IT team.',
        ar: 'تشغيل نموذج فعلي ناجح لسحابة Home-Cloud (Nextcloud) وإتاحته لفريق تقنية المعلومات في رواد التنمية.',
      },
      {
        en: 'Interactive 3D city game ("Exposed / مكشوف") + Supabase admin dashboard at /ar/admin/ + 168 UV medals & 150 stickers.',
        ar: 'لعبة مدينة ثلاثية الأبعاد («مكشوف») + لوحة إدارة Supabase + إنتاج 168 ميدالية UV و150 ستيكراً ميدانياً.',
      },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'WebGL', 'Supabase', 'Nextcloud', 'Self-Hosting'],
    images: [
      {
        src: '/projects/fed3-home.webp',
        caption: { en: 'The home page of fed3.ngo, December 2026', ar: 'الصفحة الرئيسية لـ fed3.ngo، ديسمبر 2026' },
      },
      {
        src: '/projects/fed3-alternatives.webp',
        caption: { en: 'The alternatives guide: 15 apps, each with a reason to switch', ar: 'دليل البدائل: 15 تطبيقاً، لكل واحد سبب للتبديل' },
      },
      {
        src: '/projects/fed3-exposed.jpg',
        caption: { en: 'Exposed, the 3D game that shows how tracking works', ar: '«مكشوف»، اللعبة ثلاثية الأبعاد التي تشرح كيف يعمل التتبع' },
      },
      {
        src: '/projects/fed3-cloud.webp',
        caption: { en: 'The home cloud page: an old computer becomes your team’s cloud', ar: 'صفحة السحابة المحلية: جهاز قديم يصبح سحابة لفريقك' },
      },
      {
        src: '/projects/fed3-communities.webp',
        caption: { en: 'The Signal communities page, with real numbers from the field', ar: 'صفحة مجتمعات Signal، بأرقام حقيقية من الميدان' },
      },
    ],
    liveUrl: 'https://fed3.ngo',
  },
  {
    id: 'content-studio',
    code: 'SYS.02 / CREATIVE ENGINE',
    category: 'fullstack-ai',
    title: {
      en: 'Content Studio — Programmatic Video & Brand Engine',
      ar: 'استوديو المحتوى — محرك الموشن جرافيك والريلز بالكود',
    },
    subtitle: {
      en: 'Shared Remotion 1080×1920 engine, WhisperX alignment & multi-brand isolation',
      ar: 'محرك Remotion برمجي موحد لإنتاج الفيديوهات التقنية وإدارة 3 هويات معزولة',
    },
    summary: {
      en: 'A unified production workspace combining React/Remotion motion code, WhisperX word-level forced alignment, FFmpeg audio cleaning, and custom SFX pipelines to produce high-retention technical explainers without generic video templates.',
      ar: 'بيئة إنتاج متكاملة تجمع بين برمجة الحركة بـ Remotion وReact، وتفريغ الصوت على مستوى الكلمة بـ WhisperX، ومعالجة الصوت بـ FFmpeg لإنتاج ريلز تقنية وشروحات برمجية بالكود.',
    },
    status: {
      en: 'In daily use',
      ar: 'قيد الاستخدام اليومي',
    },
    period: '2026',
    problem: {
      en: 'Traditional timeline editors are slow for code visualizations, algorithm steps, and exact Arabic caption synchronization across multiple pages.',
      ar: 'برامج المونتاج التقليدية بطيئة عند تحريك الأكواد والخوارزميات ومزامنة الكابشن العربي كلمة بكلمة مع المؤثرات الصوتية.',
    },
    architecture: {
      en: 'TypeScript + Remotion composition engine (1080×1920 @ 30fps) driven by WhisperX word timestamps, automated silence trimming, GSAP/SVG motion helpers, custom SFX hooks, and isolated per-page brand themes.',
      ar: 'منظومة TypeScript + Remotion بمقاس 1080×1920، تغذّى بتوقيت الكلمات من WhisperX، مع قص آلي للسكوت، وأدوات حركة هندسية وSFX مخصصة، وعزل كامل لألوان ونبرة كل صفحة.',
    },
    ownership: {
      en: 'Solo architect & producer: designed the pipeline, authored scripts & hooks, recorded voiceovers, coded Remotion scenes, and mastered final MP4 exports.',
      ar: 'تصميم المنظومة بالكامل: كتابة السكريبتات والهوكات، تسجيل الفويس أوفر، برمجة مشاهد Remotion، وهندسة الصوت النهائية.',
    },
    outcomes: [
      {
        en: 'Isolated brand production for @a.abuzaid06 (Velvet Crimson), @fed3.ngo, and Sadaqah Jariyah.',
        ar: 'تشغيل خطوط إنتاج معزولة لهويات @a.abuzaid06 و@fed3.ngo وصدقة جارية.',
      },
      {
        en: 'Produced data-backed reels including Binary Search in 40s, IT After AI, and Fed3 Privacy Series.',
        ar: 'إنتاج ريلز مبنية على بيانات وأمثلة حقيقية مثل Binary Search بـ 40 ثانية وIT بعد الـ AI وسلسلة Fed3.',
      },
      {
        en: 'Broadcast-calibrated -14.0 LUFS audio mastering with synchronized SFX impact cues.',
        ar: 'معالجة صوتية احترافية بمستوى -14.0 LUFS مع مزامنة دقيقة للمؤثرات الصوتية مع الحركة.',
      },
    ],
    tech: ['Remotion', 'React 19', 'TypeScript', 'WhisperX', 'FFmpeg', 'GSAP', 'Rough.js'],
    images: [
      {
        src: '/motion/binary-search-cover.png',
        caption: {
          en: 'Binary Search in 40s — Rendered Cover & Interactive Grid Scene',
          ar: 'غلاف ومشهد ريل Binary Search في 40 ثانية (@a.abuzaid06)',
        },
      },
      {
        src: '/motion/it-after-ai-cover.png',
        caption: {
          en: 'IT After AI — Stanford Data Visualization Reel',
          ar: 'غلاف ريل IT بعد الـ AI المبني على دراسة ستانفورد 2026',
        },
      },
      {
        src: '/motion/fed3-reel3-cover.png',
        caption: {
          en: 'Fed3 Privacy Switches — Code-Rendered Motion Reel',
          ar: 'غلاف ريل 3 مفاتيح خصوصية لمبادرة Fed3',
        },
      },
    ],
    liveUrl: 'https://www.instagram.com/a.abuzaid06/',
  },
  {
    id: 'nashm',
    code: 'SYS.03 / SELF-HOSTED AI',
    category: 'fullstack-ai',
    title: {
      en: 'Nashm — Self-Hosted AI Conversation Platform',
      ar: 'نشم — منصة محادثة ذكاء اصطناعي مستضافة ذاتياً',
    },
    subtitle: {
      en: 'Multi-model AI chat core with Arabic branding, family sharing, and ticket support',
      ar: 'نواة محادثة ذكية متعددة النماذج بهوية عربية ومشاركة عائلية ونظام تذاكر',
    },
    summary: {
      en: 'A customized, self-hosted AI conversation workspace deployed live on Railway, featuring multi-model endpoint configuration, family-plan sharing, support tickets, and full Arabic localization.',
      ar: 'منصة محادثة ذكاء اصطناعي مستضافة ذاتياً ومعدّلة بالكامل على Railway، تضم توجيه عدة نماذج، مشاركة الخطة العائلية، نظام تذاكر دعم، وهوية عربية متكاملة.',
    },
    status: {
      en: 'Live on Railway',
      ar: 'يعمل على Railway',
    },
    period: '2026',
    problem: {
      en: 'Off-the-shelf AI subscriptions lock teams and families into opaque pricing and lack tailored Arabic workflows or built-in support routing.',
      ar: 'اشتراكات الذكاء الاصطناعي الجاهزة مكلفة وتفتقر للتحكم الذاتي والتخصيص العربي وإدارة الوصول العائلي وتذاكر الدعم.',
    },
    architecture: {
      en: 'Forked & customized self-hosted TypeScript chat core with multi-model API endpoints, family workspace access sharing, integrated support ticket module, and Railway production deployment.',
      ar: 'نواة محادثة TypeScript مستضافة ذاتياً مع ربط نقاط نماذج متعددة، ومشاركة الخطة العائلية، ووحدة تذاكر دعم فني، ونشر مستقر على Railway.',
    },
    ownership: {
      en: 'Product scope, prompt-directed implementation, Arabic UI/brand adaptation, end-to-end QA testing, and Railway deployment verification.',
      ar: 'تحديد النطاق، توجيه التطوير بمساعدة AI، تعريب الهوية، اختبار مسارات المستخدم، ومراجعة النشر الحي.',
    },
    outcomes: [
      {
        en: 'Deployed live self-hosted chat interface accessible at nashm.up.railway.app.',
        ar: 'إطلاق نسخة حية قابلة للتجربة مباشرة على nashm.up.railway.app.',
      },
      {
        en: 'Integrated family sharing, custom model endpoints, and support tickets in one interface.',
        ar: 'دمج مشاركة الخطة العائلية، ربط النماذج، وتذاكر الدعم في واجهة عربية واحدة.',
      },
    ],
    tech: ['TypeScript', 'Self-Hosted AI', 'Model Routing', 'Railway', 'Auth'],
    images: [
      {
        src: '/nashm.png',
        caption: {
          en: 'Nashm Live Workspace Interface',
          ar: 'واجهة منصة نشم المستضافة ذاتياً',
        },
      },
    ],
    repoUrl: 'https://github.com/aabuzaid1/Nashm',
    liveUrl: 'https://nashm.up.railway.app/c/new',
  },
  {
    id: 'ominidesk-agents',
    code: 'SYS.04 / AI AGENTS & OPS',
    category: 'automation',
    title: {
      en: 'OminiDesk & AI Agent Automation Systems',
      ar: 'OminiDesk وأنظمة الأتمتة ووكلاء الذكاء الاصطناعي',
    },
    subtitle: {
      en: 'WhatsApp support dashboard + Dockerized n8n & Paperclip AI agent workflows',
      ar: 'لوحة دعم واتساب مع Gemini + مسارات أتمتة n8n ووكلاء Paperclip بـ Docker',
    },
    summary: {
      en: 'Customized an open-source WhatsApp customer-support dashboard (React, Node.js, MySQL, Docker) with Gemini knowledge-base replies, alongside designing Paperclip AI agent teams and n8n automation pipelines for SME lead & ticket routing.',
      ar: 'تخصيص لوحة دعم عملاء مفتوحة المصدر لواتساب مع ردود ذكية من قاعدة المعرفة عبر Gemini داخل Docker، بالتوازي مع بناء وتجهيز فرق وكلاء AI على Paperclip ومسارات أتمتة n8n.',
    },
    status: {
      en: 'Open source, in active work',
      ar: 'مفتوح المصدر، قيد التطوير',
    },
    period: '2026',
    problem: {
      en: 'Small businesses and support teams lose incoming WhatsApp inquiries due to fragmented manual tracking and slow response cycles.',
      ar: 'الشركات الصغيرة وفرق الدعم تفقد استفسارات واتساب وتأخذ وقتاً طويلاً بالرد بسبب المتابعة اليدوية وتشتت الرسائل.',
    },
    architecture: {
      en: 'Containerized full-stack support dashboard (React, Express, MySQL, Docker) wired with Gemini knowledge-base suggestions, complemented by n8n webhook pipelines and structured Paperclip AI agent role definitions.',
      ar: 'بنية حاويات Docker تضم واجهة React وخادم Express وقاعدة MySQL مع تكامل Gemini، مدعومة بمسارات أتمتة n8n وهيكلة أدوار وكلاء الذكاء الاصطناعي على Paperclip.',
    },
    ownership: {
      en: 'Customized ticket state workflows, integrated Gemini KB reply flows, Dockerized local setup, and authored agent SOPs & service scope docs.',
      ar: 'تخصيص تدفقات التذاكر، ربط الردود المستندة لقاعدة المعرفة، تجهيز Docker، وصياغة تعليمات ومهارات الوكلاء.',
    },
    outcomes: [
      {
        en: 'Unified WhatsApp ticket queue with AI-drafted knowledge-base responses.',
        ar: 'توحيد تذاكر واتساب مع اقتراح ردود آلية دقيقة من قاعدة المعرفة.',
      },
      {
        en: 'Reusable n8n + Docker + Paperclip blueprint documented for SME Arabic operations.',
        ar: 'توثيق بنية قابلة للتكرار لأتمتة الحجوزات والمتابعة للشركات الصغيرة والمتوسطة.',
      },
    ],
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Docker', 'n8n', 'Gemini API', 'Paperclip'],
    images: [],
    repoUrl: 'https://github.com/aabuzaid1/OminiDesk',
  },
  {
    id: 'mutatawi',
    code: 'SYS.05 / WEB + MOBILE',
    category: 'fullstack-ai',
    title: {
      en: 'Mutatawi & Mubader — Volunteering Ecosystem',
      ar: 'متطوع ومبادر — منظومة التطوع (ويب + موبايل)',
    },
    subtitle: {
      en: 'Bilingual web platform and React Native / Expo app connecting volunteers & NGOs',
      ar: 'منصة ويب وتطبيق هاتف ثنائي اللغة يربطان المتطوعين بالجهات المنظمة',
    },
    summary: {
      en: 'A dual web and mobile volunteering ecosystem connecting community organizations with youth volunteers—featuring bilingual interfaces, matching flows, dashboards, and QR-based attendance.',
      ar: 'منظومة متكاملة من موقع ويب وتطبيق موبايل (React Native & Expo) لإدارة الفرص التطوعية والمطابقة ولوحات التحكم وتسجيل الحضور باللغتين العربية والإنجليزية.',
    },
    status: {
      en: 'Website live, app on GitHub',
      ar: 'الموقع يعمل، والتطبيق على GitHub',
    },
    period: '2026',
    problem: {
      en: 'Coordinating youth volunteers, opportunity matching, and attendance tracking across spreadsheets creates friction for both NGOs and participants.',
      ar: 'تنظيم المتطوعين ومطابقة الفرص وتتبع الحضور يدوياً يستهلك وقت الجمعيات ويصعّب وصول الشباب للفرص المناسبة.',
    },
    architecture: {
      en: 'Next.js web application + React Native Expo mobile client sharing Firebase Auth and Firestore real-time synchronization.',
      ar: 'تطبيق ويب Next.js متكامل مع تطبيق موبايل React Native / Expo متصلين بمصادقة وقاعدة بيانات Firebase الفورية.',
    },
    ownership: {
      en: 'Directed AI-assisted implementation, bilingual RTL/LTR flow verification, volunteer/organization dashboard testing, and production web deployment.',
      ar: 'توجيه التنفيذ بمساعدة الذكاء الاصطناعي، اختبار مسارات المتطوعين والمنظمات باللغتين، ومراجعة الإطلاق.',
    },
    outcomes: [
      {
        en: 'Live web deployment at mutatawi.com alongside an open-source Expo mobile repository.',
        ar: 'إطلاق الموقع الحي على mutatawi.com بالتوازي مع مستودع تطبيق الهاتف على GitHub.',
      },
      {
        en: 'End-to-end volunteer registration, matching, and bilingual RTL/LTR parity.',
        ar: 'تغطية مسارات التسجيل والمطابقة ولوحات التحكم بتجربة عربية وإنجليزية متكاملة.',
      },
    ],
    tech: ['Next.js', 'React Native', 'Expo', 'TypeScript', 'Firebase', 'Firestore'],
    images: [
      {
        src: '/projects/mutatawi-home.webp',
        caption: { en: 'The home page of mutatawi.com, December 2026', ar: 'الصفحة الرئيسية لـ mutatawi.com، ديسمبر 2026' },
      },
      {
        src: '/projects/mutatawi-home-mobile.webp',
        caption: { en: 'The same page on a phone, where most volunteers open it', ar: 'الصفحة نفسها على الهاتف، حيث يفتحها معظم المتطوعين' },
      },
    ],
    repoUrl: 'https://github.com/aabuzaid1/Mutatawi',
    liveUrl: 'https://www.mutatawi.com/',
  },
  {
    id: 'privacy-gateway',
    code: 'LAB.01 / CRYPTOGRAPHY',
    category: 'sovereignty',
    compactLab: true,
    title: {
      en: 'Privacy Gateway & Encryption Model',
      ar: 'بوابة الخصوصية ونموذج التشفير',
    },
    subtitle: {
      en: 'Client-side privacy & data encryption prototype from personal sovereignty R&D',
      ar: 'نموذج أولي لبوابة خصوصية وتشفير البيانات ضمن أبحاث السيادة الرقمية',
    },
    summary: {
      en: 'An experimental browser-level privacy gateway and encryption prototype exploring how users can inspect, transform, and protect sensitive payloads before touching third-party servers.',
      ar: 'نموذج تجريبي لبوابة خصوصية وتشفير على مستوى المتصفح لاستكشاف حماية البيانات الحساسة ومعالجتها محلياً قبل وصولها لأي خادم خارجي.',
    },
    status: {
      en: 'R&D Prototype',
      ar: 'نموذج بحثي',
    },
    period: '2026',
    problem: {
      en: 'Everyday web forms and SaaS tools transmit raw user payloads unencrypted to external analytics and cloud servers.',
      ar: 'معظم أدوات الويب ترسل بيانات المستخدمين مباشرة لخوادم خارجية دون طبقة تشفير أو تحكم محلي.',
    },
    architecture: {
      en: 'Lightweight web gateway interface with documented encryption flow and local-first privacy boundaries.',
      ar: 'واجهة بوابة ويب خفيفة مع نموذج توثيقي لتدفق التشفير وفصل البيانات الحساسة محلياً.',
    },
    ownership: {
      en: 'Conceived, documented, and prototyped as part of early Digital Sovereignty & Web3 exploration.',
      ar: 'تصميم وتوثيق وبناء النموذج الأولي ضمن أبحاث السيادة الرقمية وWeb3.',
    },
    outcomes: [
      {
        en: 'Fed directly into the architecture and privacy education framework of Fed3.',
        ar: 'ساهم بشكل مباشر في صياغة معمارية ومواد التوعية التقنية في مبادرة Fed3.',
      },
    ],
    tech: ['HTML/JS', 'Client-Side Encryption', 'Privacy Architecture'],
    images: [],
  },
  {
    id: 'flowstack360',
    code: 'LAB.02 / WORKFLOW SAAS',
    category: 'automation',
    compactLab: true,
    title: {
      en: 'FlowStack360',
      ar: 'FlowStack360 — أتمتة مسارات العمل',
    },
    subtitle: {
      en: 'Full-stack workflow & content automation architecture with Redis and PostgreSQL',
      ar: 'منصة متكاملة لأتمتة الجدولة ومسارات العمل باستخدام NestJS وRedis وPostgreSQL',
    },
    summary: {
      en: 'Full-stack TypeScript automation application built with Next.js, NestJS, PostgreSQL, Redis, and Docker, deployed on Vercel.',
      ar: 'تطبيق أتمتة متكامل بـ TypeScript مبني على Next.js وNestJS وPostgreSQL وRedis وDocker ومنشور على Vercel.',
    },
    status: {
      en: 'Live on Vercel',
      ar: 'منشور على Vercel',
    },
    period: '2026',
    problem: {
      en: 'Managing multi-step publishing and operational workflows across fragmented tools slows down small digital teams.',
      ar: 'إدارة الجدولة ومسارات العمل متعددة الخطوات عبر أدوات متفرقة يبطئ عمل الفرق الرقمية.',
    },
    architecture: {
      en: 'Decoupled Next.js frontend and NestJS API backend backed by PostgreSQL persistence, Redis job queues, and Dockerized local services.',
      ar: 'واجهة Next.js مفصولة عن خادم NestJS مع قاعدة بيانات PostgreSQL وطوابير مهام Redis وتشغيل Docker.',
    },
    ownership: {
      en: 'Full-stack scaffolding, queue & data model structuring, and Vercel deployment.',
      ar: 'بناء الهيكلة البرمجية الكاملة، ربط الطوابير وقواعد البيانات، والنشر على Vercel.',
    },
    outcomes: [
      {
        en: 'Deployed live frontend at flowstack360.vercel.app with open GitHub repository.',
        ar: 'نشر الواجهة الحية على flowstack360.vercel.app مع مستودع مفتوح على GitHub.',
      },
    ],
    tech: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    images: [
      {
        src: '/projects/flowstack-home.webp',
        caption: { en: 'The FlowStack360 landing page', ar: 'الصفحة الرئيسية لـ FlowStack360' },
      },
    ],
    repoUrl: 'https://github.com/aabuzaid1/FlowStack360',
    liveUrl: 'https://flowstack360.vercel.app',
  },
  {
    id: 'taskhub',
    code: 'LAB.03 / BACKEND SYSTEMS',
    category: 'fullstack-ai',
    compactLab: true,
    title: {
      en: 'TaskHub & RAG Knowledge Bots',
      ar: 'TaskHub ومساعدات المعرفة RAG',
    },
    subtitle: {
      en: 'Java Spring Boot task scheduler + University RAG advisory chatbot experiments',
      ar: 'نظام جدولة مهام بـ Java Spring Boot + تجارب شات بوت جامعي بتقنية RAG',
    },
    summary: {
      en: 'Backend engineering and applied AI experiments covering scheduled task management in Java/Spring Boot and retrieval-augmented chatbots for university guidance.',
      ar: 'مشاريع هندسة خلفية وتجارب ذكاء اصطناعي تشمل إدارة المهام المجدولة بـ Java Spring Boot وبناء مساعد إرشاد جامعي بتقنية RAG.',
    },
    status: {
      en: 'Open Source Repos',
      ar: 'مستودعات مفتوحة',
    },
    period: '2026',
    problem: {
      en: 'Students and developers need structured backend scheduling primitives and reliable document-grounded Q&A over scattered course guides.',
      ar: 'الحاجة لخدمات خلفية منظمة لجدولة المهام، ومساعدات ذكية تعتمد على وثائق فعلية بدل الإجابات العشوائية.',
    },
    architecture: {
      en: 'Spring Boot REST & scheduling engine in Java alongside RAG indexing experiments.',
      ar: 'محرك جدولة وREST API بلغة Java / Spring Boot إلى جانب تجارب فهرسة واسترجاع النصوص RAG.',
    },
    ownership: {
      en: 'Implemented core Java services and retrieval prototypes on GitHub.',
      ar: 'بناء الخدمات الخلفية والنماذج التجريبية ونشرها على GitHub.',
    },
    outcomes: [
      {
        en: 'Strengthened foundational Java backend & RAG retrieval patterns across personal repos.',
        ar: 'ترسيخ أساسيات Java Spring Boot وتقنيات استرجاع المعرفة RAG في مستودعات عامة.',
      },
    ],
    tech: ['Java', 'Spring Boot', 'RAG', 'REST API', 'Python'],
    images: [],
    repoUrl: 'https://github.com/aabuzaid1/TaskHub',
  },
];

export const motionPipeline: MotionPipelineStage[] = [
  {
    step: '01',
    title: { en: 'Hook & Storyboard', ar: 'الهوك والستوري بورد' },
    detail: {
      en: 'Zero-intro 0.0s visual hooks calibrated from real retention patterns (Fireship + ByteByteGo style).',
      ar: 'تصميم هوك بصري من الثانية 0.0 بدون مقدمات، مبني على أنماط احتفاظ مجربة.',
    },
    tools: 'Research · Hook Bank',
  },
  {
    step: '02',
    title: { en: 'Voiceover & WhisperX', ar: 'الفويس أوفر وWhisperX' },
    detail: {
      en: 'Silence trimming, vocal leveling, and forced word-level JSON timestamps for exact Arabic/English sync.',
      ar: 'قص السكوت، تنظيف الصوت، واستخراج توقيت كل كلمة بدقة لمزامنة الكابشن والمشاهد.',
    },
    tools: 'WhisperX · FFmpeg',
  },
  {
    step: '03',
    title: { en: 'Remotion Code Motion', ar: 'برمجة الموشن بـ Remotion' },
    detail: {
      en: '1080×1920 @ 30fps React scenes: animated code terminals, graphs, SVG paths, and GSAP curves.',
      ar: 'تحريك مشاهد الكود والرسوم البيانية والـ SVG برمجياً بدقة 1080×1920 @ 30fps.',
    },
    tools: 'Remotion · React · GSAP',
  },
  {
    step: '04',
    title: { en: 'SFX & -14 LUFS Master', ar: 'هندسة الصوت والماستر' },
    detail: {
      en: 'Frame-locked whoosh, tick, pop, and impact SFX mixed cleanly to -14.0 LUFS broadcast loudness.',
      ar: 'تركيب مؤثرات صوتية متزامنة مع كل فريم وموازنة الصوت النهائي على -14.0 LUFS.',
    },
    tools: 'Custom SFX · Mastering',
  },
];

export const motionReels: MotionReel[] = [
  {
    id: 'binary-search',
    channel: '@a.abuzaid06',
    series: { en: 'Understood in 40s · S1-01', ar: 'فهمتها بـ 40 ثانية · S1-01' },
    title: {
      en: 'Binary Search in 10 Questions',
      ar: 'Binary Search بـ 10 أسئلة بس؟',
    },
    coverSrc: '/motion/binary-search-cover.png',
    duration: '41.1s',
    metricBadge: { en: 'Code-Driven Explainer', ar: 'شرح خوارزميات بالكود' },
    hookAngle: {
      en: 'Interactive guessing game hook ("Think of a number 1–1000") proving 999 linear steps vs 10 binary cuts.',
      ar: 'هوك تفاعلي («فكّر برقم من 1 لـ 1000») يقارن بين 999 خطوة عشوائية و10 أسئلة تنصيف حقيقية بالرقم 737.',
    },
    visualMotion: {
      en: '1000-cell glowing grid cut in half dynamically in Remotion, scaling up to 8 billion humans in 33 steps + O(log n) curve.',
      ar: 'شبكة 1000 مربع تُقصّ برمجياً بالنصف، تتوسع لـ 8 مليار إنسان بـ 33 خطوة مع منحنى O(log n) وتحذير فخ الامتحان.',
    },
    audioSpec: {
      en: '7 voice takes cleaned & silence-trimmed to 41.1s, WhisperX word timing, layered ticks, cuts & chime cues.',
      ar: 'دمج 7 تيكات صوتية وقص السكتات لـ 41.1 ثانية مع مزامنة WhisperX ومؤثرات tick وwhoosh وchime.',
    },
    stack: ['Remotion', 'TypeScript', 'WhisperX', 'Custom SFX'],
    channelUrl: 'https://www.instagram.com/a.abuzaid06/',
  },
  {
    id: 'it-after-ai',
    channel: '@a.abuzaid06',
    series: { en: 'IT After AI · S6-01', ar: 'IT بعد الـ AI · S6-01' },
    title: {
      en: 'Who Did AI Actually Replace?',
      ar: 'الـ AI أخذ شغل مين؟ (دراسة ستانفورد)',
    },
    coverSrc: '/motion/it-after-ai-cover.png',
    duration: '48.7s',
    metricBadge: { en: '-14.0 LUFS Master', ar: 'ماستر -14.0 LUFS' },
    hookAngle: {
      en: 'Split-screen hook contrasting "Syntax Writer" vs "Software Engineer" backed by Stanford Digital Economy Lab (Aug 2026) data.',
      ar: 'انقسام شاشة بين «كاتب كود» و«مهندس برمجيات» مع أرقام دراسة ستانفورد (آب 2026) حول فجوة التوظيف -19%.',
    },
    visualMotion: {
      en: 'Glass-shatter split screen, dual-line trend chart, book-to-code AI animation vs hands-on server repair scene.',
      ar: 'انكسار شاشة من أول ثانية، رسم بياني مقارن، ومشهد تحويل الكتاب لكود مقابل صيانة سيرفر واقعي.',
    },
    audioSpec: {
      en: '8 normalized takes (-39 LUFS → -14.0 LUFS master, -1.7 dBTP), WhisperX word JSON + calibrated impact SFX.',
      ar: 'معالجة 8 مقاطع صوتية ورفعها لماستر -14.0 LUFS مع ضبط المؤثرات -4dB تحت الصوت بالضربات الرئيسية.',
    },
    stack: ['Remotion', 'WhisperX', 'FFmpeg', 'Data Motion'],
    channelUrl: 'https://www.instagram.com/a.abuzaid06/',
  },
  {
    id: 'fed3-reel2',
    channel: '@fed3.ngo',
    series: { en: 'Digital Sovereignty · Reel 02', ar: 'السيادة الرقمية · ريل 02' },
    title: {
      en: '"Free" Apps Have a Hidden Invoice',
      ar: 'التطبيقات «ببلاش» إلها فاتورة',
    },
    coverSrc: '/motion/fed3-reel2-cover.jpg',
    duration: '40s',
    metricBadge: { en: '1,078 Views · 32 Shares', ar: '1,078 مشاهدة · 32 مشاركة' },
    hookAngle: {
      en: 'Challenges the illusion of free software by turning hidden data extraction into a visual itemized invoice.',
      ar: 'يكشف التكلفة الخفية للتطبيقات «المجانية» بتحويل تتبع البيانات إلى فاتورة مرئية واضحة.',
    },
    visualMotion: {
      en: 'Fed3 Navy/Orange/Stone visual language with kinetic receipt line items and clean Jordanian Arabic captions.',
      ar: 'هوية Fed3 البصرية (#062759 / #F16E00) مع حركة فاتورة تفاعلية وكابشن أردني متزامن.',
    },
    audioSpec: {
      en: 'Voice-over narration paired with receipt printer & cash-register accent SFX.',
      ar: 'تعليق صوتي أردني مع مؤثرات طباعة الفاتورة ونبضات تأكيد.',
    },
    stack: ['Remotion', 'Fed3 Brand System', 'SFX'],
    channelUrl: 'https://www.instagram.com/fed3.ngo/',
  },
  {
    id: 'fed3-reel3',
    channel: '@fed3.ngo',
    series: { en: 'Digital Sovereignty · Reel 03', ar: 'السيادة الرقمية · ريل 03' },
    title: {
      en: 'Is Your Phone Listening? 3 Privacy Switches',
      ar: 'تلفونك بتسمّع عليك؟ 3 مفاتيح خصوصية',
    },
    coverSrc: '/motion/fed3-reel3-cover.png',
    duration: '42s',
    metricBadge: { en: '538 Views in 23h', ar: '538 مشاهدة بأول 23 ساعة' },
    hookAngle: {
      en: 'Actionable myth-busting reel giving viewers 3 immediate OS privacy toggles they can flip in 30 seconds.',
      ar: 'تفكيك خرافة «التنصت» عملياً عبر 3 إعدادات خصوصية فورية يطبّقها المشاهد خلال 30 ثانية.',
    },
    visualMotion: {
      en: 'Animated mobile settings UI mockups rendered in code with synchronized toggle switches and callouts.',
      ar: 'محاكاة حية لقوائم إعدادات الهاتف بالكود مع تفاعل أزرار التبديل والتركيز البصري.',
    },
    audioSpec: {
      en: 'Vocal boost & noise cleanup pipeline + UI switch clicks.',
      ar: 'تنظيف الصوت وضبط الطاقة مع نقرات واجهة UI مخصصة.',
    },
    stack: ['Remotion', 'UI Motion', 'Audio Pipeline'],
    channelUrl: 'https://www.instagram.com/fed3.ngo/',
  },
  {
    id: 'abuzaid-reel1',
    channel: '@a.abuzaid06',
    series: { en: 'Tech & Engineering · Reel 01', ar: 'التقنية والبرمجة · ريل 01' },
    title: {
      en: 'Velvet Crimson Identity Launch',
      ar: 'انطلاقة هوية @a.abuzaid06',
    },
    coverSrc: '/motion/abuzaid-reel1-cover.png',
    duration: '38s',
    metricBadge: { en: 'Velvet Crimson System', ar: 'هوية Velvet Crimson' },
    hookAngle: {
      en: 'Fast-cut engineering storytelling built for Jordanian & Arab IT students without fluff intros.',
      ar: 'سرد تقني سريع ومباشر موجّه لطلاب الـ IT والمطورين بالأردن والوطن العربي بدون مقدمات.',
    },
    visualMotion: {
      en: 'Custom Velvet Crimson (#14090E / #F5B749) typography, terminal cards, and kinetic subtitle framing.',
      ar: 'تايبوغرافي وهوية Velvet Crimson مع بطاقات تيرمينال وحركة كابشن مضبوطة بالمنطقة الآمنة.',
    },
    audioSpec: {
      en: 'High-pacing voiceover (~2.9 words/sec) + crisp transition whooshes.',
      ar: 'إيقاع صوتي سريع (~2.9 كلمة/ثانية) مع مؤثرات انتقال نظيفة.',
    },
    stack: ['Remotion', 'IBM Plex Arabic', 'JetBrains Mono'],
    channelUrl: 'https://www.instagram.com/a.abuzaid06/',
  },
  {
    id: 'fed3-reel5',
    channel: '@fed3.ngo',
    series: { en: 'Digital Sovereignty · Reel 05', ar: 'السيادة الرقمية · ريل 05' },
    title: {
      en: 'Digital Sovereignty & Practical Alternatives',
      ar: 'السيادة الرقمية والبدائل العملية',
    },
    coverSrc: '/motion/fed3-reel5-cover.png',
    duration: '40s',
    metricBadge: { en: 'Motion Series', ar: 'سلسلة السيادة الرقمية' },
    hookAngle: {
      en: 'Shows how switching one everyday tool starts reclaiming data ownership without isolating from the world.',
      ar: 'يوضح كيف يبدأ استرجاع ملكية البيانات بتغيير تطبيق واحد عملي بدون انعزال عن العالم.',
    },
    visualMotion: {
      en: 'Coordinated Fed3 geometric grid scenes, app migration cards, and brand-locked covers.',
      ar: 'مشاهد شبكية متناسقة وبطاقات انتقال للبدائل مفتوحة المصدر مع غلاف متوافق مع الجريد.',
    },
    audioSpec: {
      en: 'Clean Arabic voiceover + subtle rhythmic SFX cues.',
      ar: 'تعليق صوتي واضح مع مؤثرات إيقاعية خفيفة.',
    },
    stack: ['Remotion', 'Motion Graphics', 'Fed3 System'],
    channelUrl: 'https://www.instagram.com/fed3.ngo/',
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 'ruwwad-it',
    organization: { en: 'Ruwwad Al-Tanmeya', ar: 'مؤسسة رواد التنمية' },
    role: { en: 'IT Technical Support Specialist', ar: 'أخصائي دعم فني لتقنية المعلومات' },
    period: { en: 'Jan 2026 – Present', ar: 'كانون الثاني 2026 – الآن' },
    type: { en: 'Part-Time · Work-for-Education', ar: 'دوام جزئي · العمل مقابل التعليم' },
    summary: {
      en: 'First-line IT operations keeping staff hardware, networks, and workplace tools running reliably—plus hands-on self-hosted cloud deployment.',
      ar: 'دعم فني مباشر لضمان جاهزية أجهزة الموظفين والشبكة وأدوات العمل الرقمية، مع نشر وتجربة السحابة المحلية ذاتية الاستضافة.',
    },
    highlights: [
      {
        en: 'Resolve daily employee hardware, OS, connectivity, and workplace software issues with clear documentation and escalation.',
        ar: 'حل مشكلات الأجهزة والأنظمة والاتصال وأدوات العمل للموظفين مع توثيق الحلول وتصعيد أعطال البنية التحتية.',
      },
      {
        en: 'Assist with day-to-day network administration and workstation readiness across the center.',
        ar: 'المساعدة في الإدارة اليومية للشبكة وتجهيز محطات العمل للموظفين.',
      },
      {
        en: 'Installed and configured a working Nextcloud Home-Cloud instance for the Ruwwad IT team.',
        ar: 'تركيب وتشغيل نظام سحابة محلية (Nextcloud Home-Cloud) بنجاح وإتاحته لفريق تقنية المعلومات.',
      },
    ],
  },
  {
    id: 'fed3-lead',
    organization: { en: 'Fed3 Digital Sovereignty Initiative', ar: 'مبادرة السيادة الرقمية (Fed3)' },
    role: { en: 'Project Lead & Technical Architect', ar: 'قيادة المشروع والتطوير التقني' },
    period: { en: 'Jul 2026 – Dec 2026', ar: 'يوليو 2026 – ديسمبر 2026' },
    type: { en: 'Ruwwad Youth Incubated Initiative', ar: 'مبادرة شبابية محتضنة في رواد التنمية' },
    summary: {
      en: 'Led a 5-person multidisciplinary team building open-source alternatives, local cloud tooling, WebGL privacy experiences, and community workshops in Amman.',
      ar: 'قيادة فريق من 5 أعضاء لبناء منصة بدائل مفتوحة المصدر، حلول سحابة محلية، لعبة خصوصية WebGL، وورشات توعوية في عمّان.',
    },
    highlights: [
      {
        en: 'Built and shipped fed3.ngo (Next.js 16, WebGL, Supabase) and the 3D privacy game "Exposed / مكشوف".',
        ar: 'بناء وإطلاق منصة fed3.ngo ولعبة الخصوصية ثلاثية الأبعاد «مكشوف».',
      },
      {
        en: 'Directed motion reels, Signal communities, and 168 UV-printed medals + 150 field stickers.',
        ar: 'توجيه الريلز التوعوية ومجتمعات Signal وإنتاج 168 ميدالية و150 ستيكراً ميدانياً.',
      },
    ],
  },
  {
    id: 'ruwwad-youth',
    organization: { en: 'Ruwwad Al-Tanmeya', ar: 'مؤسسة رواد التنمية' },
    role: { en: 'Youth Programs, Coding Sessions & Event Support', ar: 'دعم البرامج الشبابية وجلسات البرمجة' },
    period: { en: '2025 – 2026', ar: '2025 – 2026' },
    type: { en: 'Community & Fellowship', ar: 'تطوع وزمالة' },
    summary: {
      en: 'Delivered beginner coding sessions for youth, organized community & sports programs, and completed a 6-month leadership fellowship.',
      ar: 'تقديم جلسات برمجة للمبتدئين من اليافعين، دعم البرامج والفعاليات، وإتمام زمالة قيادية لمدة 6 أشهر.',
    },
    highlights: [
      {
        en: 'Delivered introductory web and programming sessions for youth participants alongside phone outreach and registration.',
        ar: 'تقديم جلسات تأسيسية بالبرمجة والويب لليافعين ومتابعة تسجيلهم ومشاركتهم.',
      },
      {
        en: 'Contributed to the Trio summer club (football coaching) and completed the 6-month "Know Yourself & Leave Your Impact" fellowship.',
        ar: 'المشاركة في النادي الصيفي Trio وتدريب كرة القدم، وإتمام زمالة «اعرف نفسك واترك أثرك» (6 أشهر).',
      },
    ],
  },
];

export const coursework: BilingualText[] = [
  { en: 'Data Structures & Algorithms', ar: 'تراكيب البيانات والخوارزميات' },
  { en: 'Operating Systems', ar: 'نظم التشغيل' },
  { en: 'Databases & Applications', ar: 'قواعد البيانات وتطبيقاتها' },
  { en: 'Systems Analysis & Design', ar: 'تحليل وتصميم الأنظمة' },
  { en: 'Requirements Engineering', ar: 'هندسة المتطلبات' },
  { en: 'Intro to Software Engineering', ar: 'مقدمة في هندسة البرمجيات' },
  { en: 'Programming Fundamentals I & II', ar: 'أساسيات البرمجة 1 و 2' },
  { en: 'Digital Design', ar: 'التصميم الرقمي' },
  { en: 'Discrete Mathematics', ar: 'الرياضيات المتقطعة' },
  { en: 'Linear Algebra', ar: 'الجبر الخطي' },
  { en: 'Calculus', ar: 'التفاضل والتكامل' },
  { en: 'Statistics & Probability', ar: 'الإحصاء والاحتمالات' },
  { en: 'Numerical Analysis', ar: 'التحليل العددي' },
  { en: 'Technical Communication', ar: 'الاتصال والكتابة التقنية' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'web3-infra',
    code: '01',
    title: { en: 'Web3, Sovereignty & IT Infra', ar: 'Web3، السيادة والبنية التحتية' },
    items: [
      'Digital Sovereignty Architecture',
      'Self-Hosting (Nextcloud / Railway)',
      'Docker & Linux Basics',
      'Network & Endpoint Support',
      'Troubleshooting & Escalation',
      'Open-Source Alternatives',
    ],
  },
  {
    id: 'fullstack',
    code: '02',
    title: { en: 'Full-Stack & Mobile Engineering', ar: 'تطوير الويب والموبايل' },
    items: [
      'TypeScript / JavaScript',
      'Next.js (App Router) / React 19',
      'React Native / Expo',
      'Node.js / Express / NestJS',
      'Supabase / Firebase / PostgreSQL / MySQL',
      'Java / Spring Boot / Python / C++',
    ],
  },
  {
    id: 'ai-automation',
    code: '03',
    title: { en: 'AI Workflows & Agent Automation', ar: 'وكلاء الذكاء الاصطناعي والأتمتة' },
    items: [
      'n8n Workflow Automation',
      'Paperclip Multi-Agent Ops',
      'Claude Code / Codex / Antigravity',
      'Ollama (Local Models) & Gemini API',
      'RAG Knowledge Prototypes',
      'Spec-Driven AI Delivery',
    ],
  },
  {
    id: 'motion-media',
    code: '04',
    title: { en: 'Programmatic Motion & Montage', ar: 'الموشن جرافيك والمونتاج البرمجي' },
    items: [
      'Remotion (1080×1920 @ 30fps)',
      'GSAP / Framer Motion / Rough.js',
      'WhisperX Forced Alignment',
      'FFmpeg Audio & Video Pipeline',
      'Custom SFX & -14 LUFS Mastering',
      'Retention Hook Scripting',
    ],
  },
];

export const thesisNotes: ThesisNote[] = [
  {
    id: 'sovereignty-to-web3',
    tag: { en: 'Thesis 01 · Web3 & Ownership', ar: 'رؤية 01 · Web3 والملكية' },
    title: {
      en: 'Web3 starts with Digital Sovereignty',
      ar: 'طريق Web3 الحقيقي يبدأ من السيادة الرقمية',
    },
    body: {
      en: 'Before tokens or hype, decentralization solves a real everyday problem: owning your data, identity, and compute instead of renting them from centralized monopolies. Self-hosting and open protocols are the foundation.',
      ar: 'قبل الضجيج التسويقي، اللامركزية تحل مشكلة يومية حقيقية: أن تملك بياناتك وهويتك وبنيتك بدل استئجارها من شركات مغلقة. الاستضافة الذاتية والبروتوكولات المفتوحة هي الأساس.',
    },
  },
  {
    id: 'ops-meets-ai',
    tag: { en: 'Thesis 02 · IT Ops + AI', ar: 'رؤية 02 · التشغيل والـ AI' },
    title: {
      en: 'Support floors teach better architecture',
      ar: 'الدعم الفني يصنع مهندس أنظمة أدق',
    },
    body: {
      en: 'Fixing real hardware, networks, and broken workflows at Ruwwad keeps my engineering grounded. Combine hands-on operations with AI-assisted coding and you ship systems that actually survive real users.',
      ar: 'الاحتكاك اليومي بأعطال الشبكات والأجهزة والمستخدمين في الميدان يجعلني أبني أنظمة واقعية. دمج خبرة التشغيل مع أدوات التطوير الذكية يسرّع التسليم بدون فقدان الواقعية.',
    },
  },
  {
    id: 'code-as-cinema',
    tag: { en: 'Thesis 03 · Media Engineering', ar: 'رؤية 03 · هندسة المحتوى' },
    title: {
      en: 'Video pipelines should be code, not manual timelines',
      ar: 'الموشن والمونتاج يمكن هندستهما بالكود',
    },
    body: {
      en: 'Treating motion graphics as React components (Remotion) driven by WhisperX timestamps turns complex algorithms and data studies into reproducible, high-retention visual stories.',
      ar: 'تحويل مشاهد الموشن لمكوّنات React (Remotion) مربوطة بتوقيت WhisperX يجعل شرح الخوارزميات والدراسات قابلاً للتكرار والتطوير تماماً كالبرمجيات.',
    },
  },
];

export const uiText = {
  cta: {
    exploreWork: { en: 'Explore Case Studies', ar: 'استكشف المشاريع' },
    exploreMotion: { en: 'Motion & Montage', ar: 'الموشن والمونتاج' },
    copyEmail: { en: 'Copy Email', ar: 'نسخ البريد' },
    copiedEmail: { en: 'Copied!', ar: 'تم النسخ!' },
    downloadCv: { en: 'Download CV', ar: 'تحميل السيرة' },
    inspectStudy: { en: 'Inspect Case Study', ar: 'عرض دراسة الحالة' },
    inspectBreakdown: { en: 'Production Breakdown', ar: 'تفاصيل الإنتاج والمونتاج' },
    liveSite: { en: 'Open the live site', ar: 'افتح الموقع' },
    sourceRepo: { en: 'See the code', ar: 'شاهد الكود' },
    closeModal: { en: 'Close', ar: 'إغلاق' },
  },
  sections: {
    workEyebrow: { en: '01 / SELECTED SYSTEMS & CASE STUDIES', ar: '01 / المشاريع ودراسات الحالة' },
    workTitle: { en: 'Built, self-hosted, and shipped', ar: 'أنظمة مبنية، مستضافة ذاتياً، ومُطلقة' },
    workDesc: {
      en: 'From digital sovereignty infrastructure and 3D WebGL experiences to AI agent workflows and full-stack platforms. Select any project for the full architectural breakdown.',
      ar: 'من بنية السيادة الرقمية وتجارب WebGL ثلاثية الأبعاد، إلى وكلاء الذكاء الاصطناعي والمنصات المتكاملة. اضغط على أي مشروع لعرض دراسة الحالة كاملة.',
    },
    labTitle: { en: 'Protocol & Engineering Lab', ar: 'مختبر التجارب والأنظمة' },
    motionEyebrow: { en: '02 / MOTION GRAPHICS & MONTAGE · CONTENT STUDIO', ar: '02 / الموشن جرافيك والمونتاج · استوديو المحتوى' },
    motionTitle: { en: 'Engineering stories frame by frame', ar: 'هندسة الموشن والمونتاج فريم بفريم بالكود' },
    motionDesc: {
      en: 'Every reel across @a.abuzaid06 and @fed3.ngo runs on a reproducible TypeScript + Remotion + WhisperX pipeline—combining tight Jordanian tech voiceovers, custom SFX, and code-animated visuals.',
      ar: 'كل ريل على @a.abuzaid06 و@fed3.ngo يُنتج عبر خط برمجي متكامل (Remotion + WhisperX + FFmpeg) يدمج الفويس أوفر التقني الأردني مع المؤثرات الصوتية وتحريك الواجهات والأكواد.',
    },
    expEyebrow: { en: '03 / FIELD OPERATIONS & EDUCATION', ar: '03 / الخبرة الميدانية والتعليم' },
    expTitle: { en: 'Infrastructure, leadership & study', ar: 'الدعم الفني، القيادة الميدانية والدراسة' },
    stackEyebrow: { en: '04 / CAPABILITIES & WEB3 THESIS', ar: '04 / المهارات والرؤية التقنية' },
    stackTitle: { en: 'Technical stack & point of view', ar: 'الأدوات التقنية وفلسفة البناء' },
    contactEyebrow: { en: '05 / INITIATE CONTACT', ar: '05 / التواصل والفرص' },
    contactTitle: { en: 'Let’s build or collaborate', ar: 'لنبني مشروعاً أو نتعاون تقنياً' },
    contactDesc: {
      en: 'Working part-time in IT Technical Support at Ruwwad Al-Tanmeya while open to Web3 & sovereignty collaborations, AI automation projects, and technical engineering roles.',
      ar: 'أعمل حالياً بدوام جزئي في الدعم الفني في رواد التنمية، ومتاح للتعاون في مشاريع Web3 والسيادة الرقمية، أنظمة أتمتة الذكاء الاصطناعي، والفرص التقنية المناسبة.',
    },
  },
  modal: {
    problem: { en: 'The problem', ar: 'المشكلة' },
    architecture: { en: 'How it works', ar: 'كيف يعمل' },
    ownership: { en: 'What I did', ar: 'ما الذي قمت به' },
    outcomes: { en: 'Results', ar: 'النتائج' },
    hookAngle: { en: 'The idea', ar: 'الفكرة' },
    visualMotion: { en: 'The visuals', ar: 'الصورة والحركة' },
    audioSpec: { en: 'The sound', ar: 'الصوت' },
  },
  form: {
    name: { en: 'Name', ar: 'الاسم' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    message: { en: 'Message', ar: 'الرسالة' },
    namePlaceholder: { en: 'Your name or organization', ar: 'اسمك أو اسم الجهة' },
    emailPlaceholder: { en: 'you@domain.com', ar: 'you@domain.com' },
    messagePlaceholder: {
      en: 'What is getting in the way? A few lines are enough.',
      ar: 'ما الذي يعيقك؟ تكفي بضعة أسطر.',
    },
    send: { en: 'Send message', ar: 'أرسل الرسالة' },
    sending: { en: 'Sending...', ar: 'جارٍ الإرسال...' },
    success: { en: 'Message sent. I will reply within a day.', ar: 'وصلت رسالتك. سأردّ خلال يوم.' },
    error: { en: 'The message did not send. Check your connection, or email me directly.', ar: 'لم تُرسل الرسالة. تحقّق من الاتصال، أو راسلني على البريد مباشرة.' },
  },
};

export function getText(bilingual: BilingualText, lang: Language): string {
  return bilingual[lang];
}

export function formatAmmanTime(lang: Language): string {
  const now = new Date();
  return now.toLocaleTimeString(lang === 'ar' ? 'ar-JO' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: lang === 'en',
    timeZone: 'Asia/Amman',
  });
}
