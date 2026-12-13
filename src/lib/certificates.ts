import type { BilingualText } from './content';

type T = BilingualText;

export type Certificate = {
  id: string;
  src: string;
  /** width / height of the image */
  ratio: number;
  title: T;
  issuer: T;
  detail: T;
  when: T;
};

export type CertificateGroup = { id: string; label: T; note: T; items: Certificate[] };

export const certificatesCopy = {
  eyebrow: { en: 'On paper', ar: 'موثّق' } as T,
  title: { en: 'Recognised along the way', ar: 'شهادات على الطريق' } as T,
  note: {
    en: 'Certificates from the organisations I volunteered, trained and grew with. Open any of them to read it in full.',
    ar: 'شهادات من الجهات التي تطوعت وتدربت ونموت معها. افتح أي شهادة لتقرأها كاملة.',
  } as T,
  stats: [
    { value: 8, label: { en: 'certificates', ar: 'شهادات' } as T },
    { value: 6, label: { en: 'organisations', ar: 'جهات' } as T },
    { value: 100, label: { en: 'hours written on them', ar: 'ساعة مكتوبة عليها' } as T },
  ],
  view: { en: 'View', ar: 'عرض' } as T,
  close: { en: 'Close', ar: 'إغلاق' } as T,
  prev: { en: 'Previous certificate', ar: 'الشهادة السابقة' } as T,
  next: { en: 'Next certificate', ar: 'الشهادة التالية' } as T,
  of: { en: 'of', ar: 'من' } as T,
};

export const certificateGroups: CertificateGroup[] = [
  {
    id: 'ruwwad',
    label: { en: 'Ruwwad Al-Tanmeya', ar: 'رواد التنمية' },
    note: { en: 'Volunteering, a fellowship and the youth programme, since 2024.', ar: 'تطوع وزمالة وبرنامج شبابي، منذ 2024.' },
    items: [
      {
        id: 'ruwwad-excellence-2026',
        src: '/certificates/ruwwad-excellence-2026.webp',
        ratio: 4 / 3,
        title: { en: 'Certificate of Excellence', ar: 'شهادة تميز' },
        issuer: { en: 'Arab Foundation for Sustainable Development, Ruwwad', ar: 'المؤسسة العربية للتنمية المستدامة، رواد التنمية' },
        detail: {
          en: 'For community service, volunteering initiatives and the youth enrichment programme.',
          ar: 'للتميز في خدمة المجتمع ومبادرات التطوع والبرنامج الإثرائي الشبابي.',
        },
        when: { en: '2025 – 2026 academic year', ar: 'العام الدراسي 2025 – 2026' },
      },
      {
        id: 'ruwwad-fellowship',
        src: '/certificates/ruwwad-fellowship.webp',
        ratio: 4 / 3,
        title: { en: 'Know Yourself & Leave Your Impact', ar: 'اعرف نفسك واترك أثرك' },
        issuer: { en: 'Fellowship, Ruwwad Al-Tanmeya', ar: 'زمالة، رواد التنمية' },
        detail: {
          en: '60 training hours in communication, empathy, problem solving and emotional resilience.',
          ar: '60 ساعة تدريبية في التواصل والتعاطف وحل المشكلات والمرونة العصبية.',
        },
        when: { en: 'Oct 2024 – Feb 2025', ar: 'تشرين الأول 2024 – شباط 2025' },
      },
      {
        id: 'ruwwad-excellence-2025',
        src: '/certificates/ruwwad-excellence-2025.webp',
        ratio: 4 / 3,
        title: { en: 'Certificate of Excellence', ar: 'شهادة تميز' },
        issuer: { en: 'Arab Foundation for Sustainable Development, Ruwwad', ar: 'المؤسسة العربية للتنمية المستدامة، رواد التنمية' },
        detail: {
          en: 'For community service, volunteering initiatives and the youth enrichment component.',
          ar: 'للتميز في خدمة المجتمع ومبادرات التطوع والمكوّن الإثرائي الشبابي.',
        },
        when: { en: '2024 – 2025 academic year', ar: 'العام الدراسي 2024 – 2025' },
      },
    ],
  },
  {
    id: 'volunteering',
    label: { en: 'Volunteering', ar: 'التطوع' },
    note: { en: 'Out in Amman, with teams and charities.', ar: 'في الميدان بعمّان، مع فرق وجمعيات.' },
    items: [
      {
        id: 'gam-forests-walk',
        src: '/certificates/gam-forests-walk.webp',
        ratio: 4 / 3,
        title: { en: 'Amman Listens: 8th Amman Forests Walk', ar: 'مسير عمّان تستمع: مسير غابات عمّان الثامن' },
        issuer: { en: 'Greater Amman Municipality, Queen Rania Al-Abdullah Gardens', ar: 'أمانة عمّان الكبرى، دائرة حدائق الملكة رانيا العبدالله' },
        detail: { en: '10 hours of volunteer work.', ar: '10 ساعات عمل تطوعي.' },
        when: { en: '12 Apr 2025', ar: '12 نيسان 2025' },
      },
      {
        id: 'clothing-bank',
        src: '/certificates/clothing-bank.webp',
        ratio: 4 / 3,
        title: { en: 'Volunteer Certificate', ar: 'شهادة تطوع' },
        issuer: { en: 'Charity Clothing Bank, Jordan Hashemite Charity Organization', ar: 'بنك الملابس الخيري، الهيئة الخيرية الأردنية الهاشمية' },
        detail: { en: 'Volunteering in service of the local community.', ar: 'المساهمة بالعمل التطوعي في خدمة المجتمع المحلي.' },
        when: { en: 'Community service', ar: 'خدمة المجتمع' },
      },
      {
        id: 'tal-alrumman',
        src: '/certificates/tal-alrumman.webp',
        ratio: 4 / 3,
        title: { en: 'Certificate of Appreciation', ar: 'شكر وتقدير' },
        issuer: { en: 'Tal Al-Rumman Charity Association', ar: 'جمعية تل الرمس الخيرية' },
        detail: {
          en: 'With the Shabab Al-Khair volunteer team, for supporting the association.',
          ar: 'مع فريق شباب الخير التطوعي، على الجهود المبذولة في دعم الجمعية.',
        },
        when: { en: 'Shabab Al-Khair team', ar: 'فريق شباب الخير' },
      },
    ],
  },
  {
    id: 'training',
    label: { en: 'Training', ar: 'التدريب' },
    note: { en: 'Hands-on courses outside university.', ar: 'دورات عملية خارج الجامعة.' },
    items: [
      {
        id: 'harmonex-mobile',
        src: '/certificates/harmonex-mobile.webp',
        ratio: 4 / 3,
        title: { en: 'Mobile Maintenance Course', ar: 'دورة صيانة الموبايل' },
        issuer: { en: 'Harmonex Training Center', ar: 'مركز هارمونكس للتدريب' },
        detail: { en: '30 training hours, passed with an A.', ar: '30 ساعة تدريبية، بتقدير A.' },
        when: { en: '27 Aug 2024', ar: '27 آب 2024' },
      },
      {
        id: 'sparkassen-savings',
        src: '/certificates/sparkassen-savings.webp',
        ratio: 3 / 4,
        title: { en: 'Savings Methods Simulation', ar: 'تمرين محاكاة طرق الادخار' },
        issuer: { en: 'German Sparkassenstiftung & Association of Banks in Jordan', ar: 'جمعية بنوك الادخار الألمانية وجمعية البنوك في الأردن' },
        detail: {
          en: 'Financial literacy: household budgets, saving versus borrowing, inflation and interest.',
          ar: 'الثقافة المالية: ميزانية الأسرة، الادخار مقابل الاقتراض، التضخم والفائدة.',
        },
        when: { en: '29 – 30 Jun 2026', ar: '29 – 30 حزيران 2026' },
      },
    ],
  },
];

export const allCertificates = certificateGroups.flatMap((g) => g.items);
