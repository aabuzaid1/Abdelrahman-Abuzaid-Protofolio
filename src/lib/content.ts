// FILE: lib/content.ts
// ============================================
// THE KERNEL - Single Source of Truth
// Bilingual Content Dictionary for Digital Impact Lab
// ============================================

export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface LanguageInfo {
  language: BilingualText;
  level: BilingualText;
}

export interface Course {
  name: BilingualText;
}

export interface Project {
  id: string;
  title: BilingualText;
  description: BilingualText;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  gradient: string;
  image?: string;
}

export interface VolunteerRole {
  organization: BilingualText;
  role: BilingualText;
  period: string;
  activities: BilingualText[];
}

export interface SoftSkill {
  name: BilingualText;
  icon: string;
}

export interface MethodologyStep {
  id: string;
  label: BilingualText;
  description: BilingualText;
}

export interface NavSection {
  id: string;
  label: BilingualText;
}

// ============================================
// COMMON DATA
// ============================================

export const common = {
  name: {
    en: 'Abdelrahman Abuzaid',
    ar: 'عبد الرحمن أبو زيد'
  } as BilingualText,

  field: {
    en: 'AI & Software Engineering',
    ar: 'هندسة البرمجيات والذكاء الاصطناعي'
  } as BilingualText,

  roleShort: {
    en: 'AI Engineer & Software Engineering Student',
    ar: 'مهندس ذكاء اصطناعي وطالب هندسة برمجيات'
  } as BilingualText,

  university: {
    en: 'Applied Science Private University – Jordan',
    ar: 'جامعة العلوم التطبيقية الخاصة – الأردن'
  } as BilingualText,

  level: {
    en: 'Second-year student',
    ar: 'طالب سنة ثانية'
  } as BilingualText,

  tagline: {
    en: 'Engineering solutions for human problems.',
    ar: 'هندسة الحلول لخدمة الإنسان.'
  } as BilingualText,

  gpa: 84,
  gpaLabel: {
    en: 'Excellent',
    ar: 'امتياز'
  } as BilingualText,

  completedCredits: 57,
  volunteerHours: 200,
  volunteeringStart: 2024,

  award: {
    en: 'Outstanding Volunteer of the Year – 2025',
    ar: 'متطوع متميز لعام 2025'
  } as BilingualText,

  scholarship: {
    en: 'Musab Khorma Work-for-Education Scholarship (Ruwwad for Development)',
    ar: 'منحة مصعب خورما للعمل مقابل التعليم (رواد للتنمية)'
  } as BilingualText,

  dob: '2006-02-19',

  email: 'abdelrahmanabuzaid311@gmail.com',
  phone: '+962 790796457',
  location: {
    en: 'Amman, Jordan',
    ar: 'عمّان، الأردن'
  } as BilingualText,
};

// ============================================
// LANGUAGES
// ============================================

export const languages: LanguageInfo[] = [
  {
    language: { en: 'Arabic', ar: 'العربية' },
    level: { en: 'Native', ar: 'لغة أم' }
  },
  {
    language: { en: 'English', ar: 'الإنجليزية' },
    level: { en: 'Intermediate', ar: 'متوسط' }
  }
];

// ============================================
// UNIVERSITY COURSES
// ============================================

export const courses: Course[] = [
  { name: { en: 'C++', ar: 'C++' } },
  { name: { en: 'Java', ar: 'Java' } },
  { name: { en: 'HTML & CSS', ar: 'HTML & CSS' } },
  { name: { en: 'JavaScript', ar: 'JavaScript' } },
  { name: { en: 'Structured Programming', ar: 'البرمجة الهيكلية' } },
  { name: { en: 'Object-Oriented Programming', ar: 'البرمجة الكينونية' } },
  { name: { en: 'Data Structures & Algorithms', ar: 'تراكيب البيانات والخوارزميات' } },
  { name: { en: 'Database Systems', ar: 'قواعد البيانات وتطبيقاتها' } },
  { name: { en: 'Algorithm Design & Analysis', ar: 'تصميم وتحليل الخوارزميات' } },
  { name: { en: 'Operating Systems', ar: 'نظم التشغيل' } },
  { name: { en: 'Software Engineering', ar: 'هندسة البرمجيات' } },
  { name: { en: 'Requirements Engineering', ar: 'هندسة المتطلبات' } },
  { name: { en: 'Digital Systems', ar: 'النظم الرقمية' } },
  { name: { en: 'Discrete Structures', ar: 'تراكيب منفصلة' } },
  { name: { en: 'Linear Algebra', ar: 'الجبر الخطي' } },
  { name: { en: 'Probability & Statistics', ar: 'الاحتمالات والإحصاء' } },
  { name: { en: 'Numerical Analysis', ar: 'التحليل العددي' } },
  { name: { en: 'Technical Writing & Communication', ar: 'تقنية الكتابة ومهارات الاتصال' } }
];

// ============================================
// PROJECTS
// ============================================

export const projects: Project[] = [
  {
    id: 'nashm',
    title: {
      en: 'Nashm (نشم) AI Conversation Hub',
      ar: 'منصة نشم (Nashm) للذكاء الاصطناعي'
    },
    description: {
      en: 'Flagship AI conversation hub featuring multi-model routing, MCP local tools integration, document RAG search, and live preview sandbox. Architected cleanly using modular software design and advanced AI code-generation workflows.',
      ar: 'منصة محادثة ذكاء اصطناعي تدعم التوجيه الذكي بين النماذج، تكامل أدوات MCP المحلية، محرك بحث RAG، ومساحة تشغيل أكواد تفاعلية. تم بناؤها وتصميمها بهندسة برمجية عالية الجودة بالتعاون مع أدوات الذكاء الاصطناعي.'
    },
    tech: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'Bun', 'Tailwind CSS'],
    gradient: 'from-red-600 to-stone-900',
    repoUrl: 'https://github.com/nashmjoai/Nashm',
    liveUrl: '#',
    image: '/nashm.png'
  },
  {
    id: 'flowstack360',
    title: {
      en: 'FlowStack360',
      ar: 'منصة FlowStack360'
    },
    description: {
      en: 'Visual node-based pipeline builder and workflow execution interface built for mapping and automating complex system integrations. Engineered with modular frontend components via structured AI assistance.',
      ar: 'منصة مرئية لبناء مسارات العمل وسلاسل المعالجة باستخدام العقد البرمجية وتتبع أداء الأنظمة بشكل متكامل، تم هندسة واجهاتها وأكوادها بشكل منظّم ومنطقي بالاستعانة بالذكاء الاصطناعي.'
    },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    gradient: 'from-violet-600 to-indigo-700',
    repoUrl: 'https://github.com/aabuzaid1/FlowStack360',
    liveUrl: 'https://flowstack360.vercel.app',
    image: undefined
  },
  {
    id: 'ragchatbot-uni',
    title: {
      en: 'Academic RAG Chatbot (Huuniun)',
      ar: 'مساعد الجامعة الذكي (RAG Chatbot)'
    },
    description: {
      en: 'Retrieval-Augmented Generation chatbot designed for academic advising, course catalog searches, and campus life queries using vector search. Built using LLM reasoning loops and clean system patterns.',
      ar: 'مساعد ذكي يعتمد على تقنية التوليد المدعم بالاسترجاع (RAG) للإجابة على استفسارات الطلاب الأكاديمية والبحث في الخطط الدراسية، تم تطويره بأسلوب برمجي متين بمساعدة نماذج التفكير الذكية.'
    },
    tech: ['TypeScript', 'Python', 'LangChain', 'MongoDB', 'VectorSearch'],
    gradient: 'from-sky-500 to-blue-600',
    repoUrl: 'https://github.com/aabuzaid1/RagChatbothuuniun',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'whatsapp-booking',
    title: {
      en: 'WhatsApp Booking Assistant Bot',
      ar: 'مساعد الحجز التلقائي عبر واتساب'
    },
    description: {
      en: 'Automated booking agent integrated with WhatsApp Cloud API to schedule appointments, send reminder notifications, and sync calendars. Optimized via AI-driven debugging and clean session caching.',
      ar: 'مساعد حجز آلي متكامل مع واجهة واتساب السحابية وجدولة المواعيد وإرسال التنبيهات وتأكيد المواعيد تلقائياً. تم تطوير وهندسة منطق الجلسات وإدارة الكاش بمساعدة الذكاء الاصطناعي.'
    },
    tech: ['TypeScript', 'Node.js', 'Express', 'WhatsApp Cloud API', 'Redis'],
    gradient: 'from-green-600 to-emerald-700',
    repoUrl: 'https://github.com/aabuzaid1/WhatsApp-Booking-Bot',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'mutatawi',
    title: {
      en: 'Mutatawi Volunteering Platform',
      ar: 'منصة متطوع الرقمية'
    },
    description: {
      en: 'Comprehensive web portal designed to connect volunteers with charitable initiatives, managing hours, events, and community impact. Built with clean code guidelines under AI guidance.',
      ar: 'بوابة رقمية متكاملة لربط المتطوعين بالمبادرات الخيرية، وإدارة الساعات التطوعية وفعاليات المجتمع المحلي، تم إنشاؤها وفقاً لمعايير برمجية حديثة بالاستفادة من الذكاء الاصطناعي.'
    },
    tech: ['Next.js', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
    gradient: 'from-blue-600 to-indigo-700',
    repoUrl: 'https://github.com/aabuzaid1/Mutatawi',
    liveUrl: 'https://www.mutatawi.com/',
    image: '/mutatawi.jpg.png'
  },
  {
    id: 'mutatawi-app',
    title: {
      en: 'Mutatawi Mobile App',
      ar: 'تطبيق متطوع للهواتف'
    },
    description: {
      en: 'Cross-platform mobile application companion for Mutatawi, allowing volunteers to discover opportunities, scan QR check-ins, and track profiles. Built using structured AI design workflows.',
      ar: 'تطبيق هاتف محمول متعدد المنصات مرافق لمنصة متطوع، يتيح استكشاف الفرص، تسجيل الحضور عبر QR، ومتابعة ساعات التطوع، صمم بأسلوب متقن مدعوم بالذكاء الاصطناعي.'
    },
    tech: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    gradient: 'from-indigo-500 to-purple-600',
    repoUrl: 'https://github.com/aabuzaid1/Mutatawi-App',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'taskhub',
    title: {
      en: 'TaskHub Service',
      ar: 'مركز إدارة المهام (TaskHub)'
    },
    description: {
      en: 'Robust task management and job queuing backend service handling persistence, user roles, and high-performance execution flows.',
      ar: 'نظام إدارة مهام خلفي وجدولة العمليات البرمجية يدعم حفظ البيانات، صلاحيات المستخدمين، وإدارة طوابير المهام.'
    },
    tech: ['Java', 'Spring Boot', 'MySQL', 'Hibernate'],
    gradient: 'from-cyan-600 to-teal-700',
    repoUrl: 'https://github.com/aabuzaid1/TaskHub',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'ominidesk',
    title: {
      en: 'OminiDesk Helpdesk Dashboard',
      ar: 'لوحة دعم العملاء (OminiDesk)'
    },
    description: {
      en: 'Helpdesk ticketing and CRM system for managing client tickets, live support requests, and support agent workflows in a central panel.',
      ar: 'نظام إدارة الدعم الفني وتذاكر العملاء، يجمع طلبات الدعم المباشر ومتابعة المهام لفريق الدعم التقني.'
    },
    tech: ['JavaScript', 'Express.js', 'MongoDB', 'HTML5/CSS3'],
    gradient: 'from-amber-500 to-orange-600',
    repoUrl: 'https://github.com/aabuzaid1/OminiDesk',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'abuzaid-store',
    title: {
      en: 'AbuZaid Fruits & Vegetables Website',
      ar: 'موقع خضار وفواكه أبو زيد'
    },
    description: {
      en: 'Full e-commerce website for fresh produce with online ordering and delivery.',
      ar: 'موقع تجارة إلكترونية متكامل للخضار والفواكه الطازجة مع خدمة الطلب والتوصيل.'
    },
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    gradient: 'from-green-500 to-emerald-600',
    repoUrl: 'https://github.com/aabuzaid1/Abuzaid-f-v',
    liveUrl: 'https://abuzaidstore.com/',
    image: '/abuzaid-store.jpg'
  },
  {
    id: 'ragchatbot-proto',
    title: {
      en: 'RAG Chatbot Prototype',
      ar: 'نموذج محاكاة محادثة RAG'
    },
    description: {
      en: 'Client-side interface prototype demonstrating semantic context search and retrieval in standard documents using browser APIs.',
      ar: 'واجهة تجريبية تفاعلية تحاكي عمليات البحث الدلالي واسترجاع السياق من الملفات والمستندات النصية في المتصفح.'
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    gradient: 'from-teal-600 to-cyan-500',
    repoUrl: 'https://github.com/aabuzaid1/RagChatbot',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'volunteer-ledger',
    title: {
      en: 'Volunteer Ledger Backend',
      ar: 'خلفية سجل ساعات التطوع'
    },
    description: {
      en: 'TypeScript utility backend service facilitating the calculation and logging of community engagement hours and achievement badges.',
      ar: 'خدمة خلفية برمجية بلغة TypeScript مخصصة لحساب وإدارة وتسجيل الساعات التطوعية وتوزيع شارات التميز للمتطوعين.'
    },
    tech: ['TypeScript', 'Node.js', 'Express', 'MongoDB'],
    gradient: 'from-emerald-600 to-cyan-700',
    repoUrl: 'https://github.com/aabuzaid1/volunteer',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'shabab-alkhair',
    title: {
      en: 'Shabab Al-Khair Volunteer Team Website',
      ar: 'موقع فريق شباب الخير التطوعي'
    },
    description: {
      en: 'Full website presenting initiatives, activities, and community impact.',
      ar: 'موقع كامل يعرض المبادرات والأنشطة وأثر الفريق على المجتمع.'
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    gradient: 'from-emerald-500 to-teal-600',
    repoUrl: 'https://github.com/aabuzaid1/shabab-alkhair',
    liveUrl: 'https://shabab-alkhair-bpt2.vercel.app/',
    image: '/shabab-alkhair.jpg'
  },
  {
    id: 'youthofgood',
    title: {
      en: 'Youth of Good Portal',
      ar: 'بوابة فريق شباب الخير الرقمية'
    },
    description: {
      en: 'Landing page and campaign manager for the Youth of Good Volunteering Team, facilitating online volunteer signups.',
      ar: 'صفحة هبوط مخصصة لتنظيم المبادرات وتلقي طلبات الانضمام للفريق التطوعي وعرض تقارير الأثر.'
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    gradient: 'from-blue-500 to-cyan-600',
    repoUrl: 'https://github.com/aabuzaid1/youthofgood',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'html-portfolio',
    title: {
      en: 'Classic Developer Portfolio',
      ar: 'موقع المحفظة الكلاسيكي'
    },
    description: {
      en: 'Early-stage static developer resume site highlighting skills, project showcases, and personal contact info using vanilla web tools.',
      ar: 'نسخة كلاسيكية ثابتة من معرض أعمالي الشخصي تعرض المهارات والمشاريع الأساسية ووسائل التواصل.'
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    gradient: 'from-slate-600 to-zinc-700',
    repoUrl: 'https://github.com/aabuzaid1/html-portfolio',
    liveUrl: '#',
    image: undefined
  },
  {
    id: 'abuzaid-store-db',
    title: {
      en: 'AbuZaid Store Database Template',
      ar: 'قاعدة بيانات متجر أبو زيد'
    },
    description: {
      en: 'Structured schema template and database design representing transactions, inventory management, and client relationships for agricultural trade.',
      ar: 'مخطط قاعدة بيانات وبنية جداول متكاملة تصف المعاملات المالية، إدارة المخزون، والعملاء لتجارة المنتجات الزراعية.'
    },
    tech: ['SQL', 'Database Design'],
    gradient: 'from-neutral-700 to-stone-800',
    repoUrl: 'https://github.com/aabuzaid1/AbuzaidStore',
    liveUrl: '#',
    image: undefined
  }
];

// ============================================
// VOLUNTEERING / IMPACT
// ============================================

export const volunteerRoles: VolunteerRole[] = [
  {
    organization: {
      en: 'Ruwwad for Development',
      ar: 'رواد للتنمية'
    },
    role: {
      en: 'IT Department Volunteer & Tech Instructor',
      ar: 'متطوع في قسم تكنولوجيا المعلومات ومدرب تقني'
    },
    period: '2024–Present',
    activities: [
      { en: 'Technical Support: Maintaining center IT infrastructure and digital tools.', ar: 'الدعم التقني: صيانة البنية التحتية لتكنولوجيا المعلومات وإدارة الأدوات الرقمية في المركز.' },
      { en: 'Programming Instructor: Designing and teaching programming basics to adolescents.', ar: 'تدريب البرمجة: تصميم وتقديم ورش عمل لتعليم أساسيات البرمجة للناشئين واليافعين.' },
      { en: 'Coding Club Leader: Mentoring students in logic, coding projects, and algorithms.', ar: 'نادي البرمجة: قيادة نادي البرمجة وإرشاد الطلاب في بناء مشاريعهم وحل المسائل البرمجية.' }
    ]
  },
  {
    organization: {
      en: 'Shabab Al-Khair Volunteer Team',
      ar: 'فريق شباب الخير التطوعي'
    },
    role: {
      en: 'Responsible Member & Volunteer',
      ar: 'عضو مسؤول ومتطوع'
    },
    period: '2024–Present',
    activities: [
      { en: 'Executed most charitable initiatives', ar: 'تنفيذ معظم المبادرات الخيرية' },
      { en: 'Community campaigns & orphans events', ar: 'حملات مجتمعية وفعاليات للأيتام' },
      { en: 'Ramadan iftar organization', ar: 'تنظيم إفطارات رمضان' },
      { en: 'Content & photo contribution', ar: 'المساهمة في المحتوى والتصوير' }
    ]
  }
];

// ============================================
// SOFT SKILLS (CAPABILITIES)
// ============================================

export const softSkills: SoftSkill[] = [
  { name: { en: 'Problem Solving', ar: 'حل المشكلات' }, icon: 'puzzle' },
  { name: { en: 'Leadership', ar: 'القيادة' }, icon: 'crown' },
  { name: { en: 'Teamwork', ar: 'العمل الجماعي' }, icon: 'users' },
  { name: { en: 'Communication', ar: 'التواصل' }, icon: 'message-circle' },
  { name: { en: 'Time Management', ar: 'إدارة الوقت' }, icon: 'clock' }
];

// ============================================
// METHODOLOGY
// ============================================

export const methodology: MethodologyStep[] = [
  {
    id: 'discover',
    label: { en: 'Discover', ar: 'استكشاف' },
    description: { en: 'Research problems, understand users, define goals', ar: 'البحث في المشكلات، فهم المستخدمين، تحديد الأهداف' }
  },
  {
    id: 'architect',
    label: { en: 'Architect', ar: 'هندسة' },
    description: { en: 'Design solutions, plan structure, map systems', ar: 'تصميم الحلول، تخطيط الهيكل، رسم الأنظمة' }
  },
  {
    id: 'develop',
    label: { en: 'Develop', ar: 'تطوير' },
    description: { en: 'Write clean code, build components, iterate fast', ar: 'كتابة كود نظيف، بناء المكونات، التكرار السريع' }
  },
  {
    id: 'iterate',
    label: { en: 'Iterate', ar: 'تحسين' },
    description: { en: 'Test, refine, optimize for impact', ar: 'الاختبار، التحسين، التهيئة للأثر' }
  }
];

// ============================================
// NAVIGATION SECTIONS
// ============================================

export const navSections: NavSection[] = [
  { id: 'system-status', label: { en: 'System Status', ar: 'حالة النظام' } },
  { id: 'impact-metrics', label: { en: 'Impact Metrics', ar: 'مؤشرات الأثر' } },
  { id: 'gallery', label: { en: 'Gallery', ar: 'معرض الصور' } },
  { id: 'deployments', label: { en: 'Deployments', ar: 'المشاريع' } },
  { id: 'protocols', label: { en: 'Protocols', ar: 'المنهجية' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } }
];

// ============================================
// UI TEXT
// ============================================

export const ui = {
  bootSequence: [
    { en: 'Initializing Abdelrahman_Profile...', ar: 'جارٍ تهيئة ملف_عبدالرحمن...' },
    { en: 'Loading ImpactLab Modules...', ar: 'جارٍ تحميل وحدات مختبر_الأثر...' },
    { en: 'Connecting to Impact Network...', ar: 'جارٍ الاتصال بشبكة الأثر...' },
    { en: 'System Ready.', ar: 'النظام جاهز.' }
  ],
  cta: {
    viewDeployments: { en: 'View Deployments', ar: 'عرض المشاريع' },
    initiateContact: { en: 'Initiate Contact', ar: 'بدء التواصل' }
  },
  metrics: {
    volunteerHours: { en: 'Volunteer Hours', ar: 'ساعات التطوع' },
    websites: { en: 'Websites', ar: 'مواقع' },
    impactStart: { en: 'Impact Start', ar: 'بداية الأثر' },
    gpa: { en: 'GPA', ar: 'المعدل' }
  },
  labels: {
    viewRepo: { en: 'View Repo', ar: 'عرض المستودع' },
    liveDemo: { en: 'Live Demo', ar: 'عرض مباشر' },
    capabilities: { en: 'Core Capabilities', ar: 'القدرات الأساسية' },
    courses: { en: 'Technical Protocols', ar: 'البروتوكولات التقنية' },
    sendMessage: { en: 'Send Transmission', ar: 'إرسال الرسالة' },
    name: { en: 'Name', ar: 'الاسم' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    message: { en: 'Message', ar: 'الرسالة' }
  }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getText(bilingual: BilingualText, lang: Language): string {
  return bilingual[lang];
}

export function formatDate(dateStr: string, lang: Language): string {
  const date = new Date(dateStr);
  const locale = lang === 'ar' ? 'ar-JO' : 'en-US';
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatTime(lang: Language): string {
  const now = new Date();
  const locale = lang === 'ar' ? 'ar-JO' : 'en-US';
  return now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: lang === 'en',
    timeZone: 'Asia/Amman'
  });
}
