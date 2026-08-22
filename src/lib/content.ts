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

export const common = {
  name: {
    en: 'Abdelrahman Abuzaid',
    ar: 'عبد الرحمن أبو زيد',
  } as BilingualText,

  field: {
    en: 'IT Technical Support',
    ar: 'الدعم الفني لتكنولوجيا المعلومات',
  } as BilingualText,

  roleShort: {
    en: 'IT Technical Support Specialist | Software Engineering Student | AI-Assisted Software Builder',
    ar: 'أخصائي دعم فني لتكنولوجيا المعلومات | طالب هندسة برمجيات | مطوّر برمجيات بمساعدة الذكاء الاصطناعي',
  } as BilingualText,

  university: {
    en: 'Applied Science Private University, Jordan',
    ar: 'جامعة العلوم التطبيقية الخاصة، الأردن',
  } as BilingualText,

  level: {
    en: 'B.Sc. candidate in Software Engineering',
    ar: 'طالب بكالوريوس هندسة برمجيات',
  } as BilingualText,

  tagline: {
    en: 'Supporting people, resolving technical issues, and building practical projects with AI-assisted tools.',
    ar: 'أدعم المستخدمين، أحل المشكلات التقنية، وأبني مشاريع عملية بمساعدة أدوات الذكاء الاصطناعي.',
  } as BilingualText,

  email: 'abdelrahmanabuzaid311@gmail.com',
  phone: '+962 790796457',
  location: {
    en: 'Amman, Jordan',
    ar: 'عمّان، الأردن',
  } as BilingualText,
  linkedInUrl: 'https://www.linkedin.com/in/abdelrahman-abuzaid-9a93a33a1/',
  githubUrl: 'https://github.com/aabuzaid1',
  cvUrl: '/Abdelrahman-Abuzaid-CV-Part-Time-2026-v2.docx',
};

export const languages: LanguageInfo[] = [
  {
    language: { en: 'Arabic', ar: 'العربية' },
    level: { en: 'Native', ar: 'لغة أم' },
  },
  {
    language: { en: 'English', ar: 'الإنجليزية' },
    level: { en: 'Professional working proficiency', ar: 'كفاءة مهنية في العمل' },
  },
];

export const courses: Course[] = [
  { name: { en: 'Programming Fundamentals I and II', ar: 'أساسيات البرمجة 1 و2' } },
  { name: { en: 'Digital Design', ar: 'التصميم الرقمي' } },
  { name: { en: 'Data Structures and Algorithms', ar: 'تراكيب البيانات والخوارزميات' } },
  { name: { en: 'Databases and Applications', ar: 'قواعد البيانات وتطبيقاتها' } },
  { name: { en: 'Systems Analysis and Design', ar: 'تحليل وتصميم الأنظمة' } },
  { name: { en: 'Operating Systems', ar: 'نظم التشغيل' } },
  { name: { en: 'Introduction to Software Engineering', ar: 'مقدمة في هندسة البرمجيات' } },
  { name: { en: 'Requirements Engineering', ar: 'هندسة المتطلبات' } },
  { name: { en: 'Calculus', ar: 'التفاضل والتكامل' } },
  { name: { en: 'Discrete Mathematics', ar: 'الرياضيات المتقطعة' } },
  { name: { en: 'Linear Algebra', ar: 'الجبر الخطي' } },
  { name: { en: 'Statistics and Probability', ar: 'الإحصاء والاحتمالات' } },
  { name: { en: 'Numerical Analysis', ar: 'التحليل العددي' } },
  { name: { en: 'Technical Communication', ar: 'الاتصال والكتابة التقنية' } },
];

export const projects: Project[] = [
  {
    id: 'nashm',
    title: {
      en: 'Nashm',
      ar: 'نشم',
    },
    description: {
      en: 'A customized, self-hosted AI conversation platform. I used AI-assisted tools for project scope, implementation guidance, testing, documentation, and deployment review.',
      ar: 'منصة محادثة ذكاء اصطناعي مستضافة ذاتيًا ومعدلة. استخدمت أدوات مدعومة بالذكاء الاصطناعي لتحديد نطاق المشروع، توجيه التنفيذ، الاختبار، التوثيق، ومراجعة النشر.',
    },
    tech: ['AI-assisted development', 'Self-hosted platform', 'Railway'],
    gradient: 'from-red-600 to-stone-900',
    repoUrl: 'https://github.com/aabuzaid1/Nashm',
    liveUrl: 'https://nashm.up.railway.app/c/new',
    image: '/nashm.png',
  },
  {
    id: 'mutatawi',
    title: {
      en: 'Mutatawi Website',
      ar: 'موقع متطوع',
    },
    description: {
      en: 'A web platform project for volunteering. I directed AI-assisted implementation and testing for its web flows and bilingual interface.',
      ar: 'مشروع منصة ويب للتطوع. وجّهت تنفيذًا واختبارًا بمساعدة الذكاء الاصطناعي لتدفقات الموقع وواجهته الثنائية اللغة.',
    },
    tech: ['Next.js', 'Firebase', 'AI-assisted development'],
    gradient: 'from-blue-600 to-indigo-700',
    repoUrl: 'https://github.com/aabuzaid1/Mutatawi',
    image: '/mutatawi.jpg.png',
  },
  {
    id: 'mutatawi-app',
    title: {
      en: 'Mutatawi Mobile App',
      ar: 'تطبيق متطوع للهواتف',
    },
    description: {
      en: 'A volunteer-focused mobile application project. I used AI-assisted workflows to plan, build, test, and refine the application.',
      ar: 'مشروع تطبيق هاتف يركز على التطوع. استخدمت سير عمل مدعومًا بالذكاء الاصطناعي لتخطيط التطبيق وبنائه واختباره وتحسينه.',
    },
    tech: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    gradient: 'from-indigo-500 to-purple-600',
    repoUrl: 'https://github.com/aabuzaid1/Mutatawi-App',
  },
  {
    id: 'ominidesk',
    title: {
      en: 'OminiDesk Customization',
      ar: 'تخصيص OminiDesk',
    },
    description: {
      en: 'A customization of an open-source customer-support dashboard, with ticket workflows and Gemini-assisted knowledge-base replies.',
      ar: 'تخصيص للوحة دعم عملاء مفتوحة المصدر، يتضمن تدفقات تذاكر الدعم وردود قاعدة معرفة بمساعدة Gemini.',
    },
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Docker'],
    gradient: 'from-amber-500 to-orange-600',
    repoUrl: 'https://github.com/aabuzaid1/OminiDesk',
  },
];

export const volunteerRoles: VolunteerRole[] = [
  {
    organization: {
      en: 'Ruwwad Al-Tanmeya',
      ar: 'مؤسسة رواد التنمية',
    },
    role: {
      en: 'IT Technical Support Specialist',
      ar: 'أخصائي دعم فني لتكنولوجيا المعلومات',
    },
    period: '2026 - Present',
    activities: [
      { en: 'Provide first-line support for employee hardware, software, connectivity, and workplace digital tools.', ar: 'أقدم دعمًا فنيًا من المستوى الأول لمشكلات الأجهزة والبرامج والاتصال والأدوات الرقمية للموظفين.' },
      { en: 'Assist with day-to-day network administration and keep technology available for staff work.', ar: 'أساعد في الإدارة اليومية للشبكة والحفاظ على جاهزية التقنية لعمل الموظفين.' },
      { en: 'Document issues and solutions, then escalate infrastructure problems when specialist support is needed.', ar: 'أوثق المشكلات والحلول وأصعّد مشكلات البنية التحتية عند الحاجة إلى دعم متخصص.' },
    ],
  },
  {
    organization: {
      en: 'Ruwwad Al-Tanmeya',
      ar: 'مؤسسة رواد التنمية',
    },
    role: {
      en: 'Youth Programs and Event Support',
      ar: 'دعم البرامج الشبابية والفعاليات',
    },
    period: '2025 - 2026',
    activities: [
      { en: 'Supported children’s program activities and event organization for participants and staff.', ar: 'دعمت أنشطة برنامج الطفل وساعدت في تنظيم الفعاليات للمشاركين والموظفين.' },
      { en: 'Contributed to the Trio summer club and delivered football training as part of program activities.', ar: 'ساهمت في النادي الصيفي Trio وقدمت تدريب كرة قدم ضمن أنشطة البرنامج.' },
      { en: 'Completed the six-month Know Yourself and Leave Your Impact fellowship.', ar: 'أنهيت زمالة اعرف نفسك واترك أثرك لمدة ستة أشهر.' },
    ],
  },
];

export const softSkills: SoftSkill[] = [
  { name: { en: 'Technical Troubleshooting', ar: 'استكشاف المشكلات التقنية' }, icon: 'puzzle' },
  { name: { en: 'Customer and Employee Support', ar: 'دعم العملاء والموظفين' }, icon: 'users' },
  { name: { en: 'Documentation and Follow-up', ar: 'التوثيق والمتابعة' }, icon: 'message-circle' },
  { name: { en: 'AI-Assisted Delivery', ar: 'التنفيذ بمساعدة الذكاء الاصطناعي' }, icon: 'crown' },
  { name: { en: 'Time Management', ar: 'إدارة الوقت' }, icon: 'clock' },
];

export const methodology: MethodologyStep[] = [
  {
    id: 'discover',
    label: { en: 'Understand', ar: 'فهم' },
    description: { en: 'Clarify the issue, the user, and the goal', ar: 'أوضح المشكلة والمستخدم والهدف' },
  },
  {
    id: 'architect',
    label: { en: 'Plan', ar: 'تخطيط' },
    description: { en: 'Break work into practical steps', ar: 'أقسم العمل إلى خطوات عملية' },
  },
  {
    id: 'develop',
    label: { en: 'Build', ar: 'تنفيذ' },
    description: { en: 'Use AI-assisted tools with clear requirements', ar: 'أستخدم أدوات مدعومة بالذكاء الاصطناعي بمتطلبات واضحة' },
  },
  {
    id: 'iterate',
    label: { en: 'Test and document', ar: 'اختبار وتوثيق' },
    description: { en: 'Check results, fix issues, and record what works', ar: 'أفحص النتائج وأصلح المشكلات وأوثق ما يعمل' },
  },
];

export const navSections: NavSection[] = [
  { id: 'system-status', label: { en: 'Profile', ar: 'الملف الشخصي' } },
  { id: 'impact-metrics', label: { en: 'Experience', ar: 'الخبرة' } },
  { id: 'deployments', label: { en: 'Projects', ar: 'المشاريع' } },
  { id: 'protocols', label: { en: 'Skills and study', ar: 'المهارات والدراسة' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
];

export const ui = {
  bootSequence: [
    { en: 'Loading Abdelrahman Abuzaid...', ar: 'جارٍ تحميل ملف عبد الرحمن أبو زيد...' },
    { en: 'Preparing IT support and project details...', ar: 'جارٍ تجهيز تفاصيل الدعم الفني والمشاريع...' },
    { en: 'Profile ready.', ar: 'الملف جاهز.' },
  ],
  cta: {
    viewDeployments: { en: 'View Projects', ar: 'عرض المشاريع' },
    initiateContact: { en: 'Get in touch', ar: 'تواصل معي' },
  },
  metrics: {
    volunteerHours: { en: 'Current role', ar: 'الدور الحالي' },
    websites: { en: 'Project focus', ar: 'تركيز المشاريع' },
    impactStart: { en: 'Experience', ar: 'الخبرة' },
    gpa: { en: 'Education', ar: 'التعليم' },
  },
  labels: {
    viewRepo: { en: 'View repository', ar: 'عرض المستودع' },
    liveDemo: { en: 'Open live demo', ar: 'فتح العرض المباشر' },
    capabilities: { en: 'Core skills', ar: 'المهارات الأساسية' },
    courses: { en: 'Completed coursework', ar: 'المساقات المنجزة' },
    sendMessage: { en: 'Send message', ar: 'إرسال رسالة' },
    name: { en: 'Name', ar: 'الاسم' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    message: { en: 'Message', ar: 'الرسالة' },
  },
};

export function getText(bilingual: BilingualText, lang: Language): string {
  return bilingual[lang];
}

export function formatTime(lang: Language): string {
  const now = new Date();
  const locale = lang === 'ar' ? 'ar-JO' : 'en-US';
  return now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: lang === 'en',
    timeZone: 'Asia/Amman',
  });
}
