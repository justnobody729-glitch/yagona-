
import React from 'react';
import { 
  Monitor, 
  Code2, 
  ShieldAlert, 
  Users, 
  ClipboardCheck, 
  Trophy, 
  Rocket, 
  RefreshCcw,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  BookOpen
} from 'lucide-react';

export type Language = 'en' | 'uz' | 'ru';

export const TRANSLATIONS: Record<Language, any> = {
  en: {
    nav: [
      { label: 'Courses', href: '#courses' },
      { label: 'Process', href: '#process' },
      { label: 'Team', href: '#team' },
      { label: 'FAQ', href: '#faq' },
    ],
    hero: {
      tag: 'Professional Career in IT',
      title: 'YAGONA IT ACADEMY',
      subtitle: 'The best place to learn modern technologies and professional skills. Start your journey with us today.',
      ctaPrimary: 'Telegram Consultation',
      ctaSecondary: 'Our Courses'
    },
    courses: {
      tag: 'Our Premium Courses',
      title: 'Master Modern IT Skills',
      subtitle: 'Get deep knowledge in the most in-demand areas of the modern IT industry.',
      pricePrefix: 'Monthly:',
      totalPrefix: 'Total (15% off):',
      enroll: 'Enroll Now',
      discount: '15% Discount',
      premium: 'PREMIUM'
    },
    process: {
      tag: 'LEARNING PROCESS',
      title: 'Learning Process',
      subtitle: 'Master your knowledge through a systematic and effective learning process',
      items: [
        { title: 'Exams', desc: 'Knowledge assessment after each module' },
        { title: 'Winning Tests', desc: 'Testing practical skills with rewards' },
        { title: 'Project Day', desc: 'Working on real-world business projects' },
        { title: 'Revision', desc: '2 weeks of deep review and final touches' }
      ]
    },
    services: {
      tag: 'Extra Services',
      title: 'Beyond Just Learning',
      subtitle: 'We provide everything you need to succeed in your IT career.'
    },
    work: {
      tag: 'Success Stories',
      title: 'Student Portfolio',
      cta: 'View All Projects'
    },
    approach: {
      tag: 'Our Approach',
      title: 'Why Choose Yagona',
      subtitle: 'We focus on practical skills and career growth.',
      items: ['Personalized Learning', 'Modern Tech Stack', 'Fast Performance', 'Transparent Process']
    },
    team: {
      tag: 'Our Mentors',
      title: 'Learn from Professionals',
    },
    testimonials: {
      tag: 'Student Stories',
      title: 'What our students say'
    },
    partners: {
      title: 'Our Partners'
    },
    ai: {
      tag: 'AI Course Advisor',
      title: 'Find Your IT Path',
      subtitle: 'Tell us your interests, and our AI will suggest the best course.',
      placeholder: 'What are you interested in?',
      status: 'Ready',
      reset: 'Hi! Which IT field are you interested in?',
      thinking: 'Thinking...'
    },
    stats: [
      { label: 'Graduates', value: '500+' },
      { label: 'Employment', value: '85%' },
      { label: 'Mentors', value: '10+' },
      { label: 'Partner Brands', value: '12+' },
    ],
    contact: {
      title: 'Contact Us',
      formTitle: 'Send a Message',
      name: 'Name',
      phone: 'Phone',
      course: 'Selected Course',
      method: 'Contact Method',
      send: 'Send'
    }
  },
  uz: {
    nav: [
      { label: 'Kurslar', href: '#courses' },
      { label: 'Jarayon', href: '#process' },
      { label: 'Jamoa', href: '#team' },
      { label: 'FAQ', href: '#faq' },
    ],
    hero: {
      tag: 'IT Sohasida Professional Kasbga',
      title: 'YAGONA IT ACADEMY',
      subtitle: 'Zamonaviy texnologiyalar va professional ko\'nikmalarni o\'rganish uchun eng yaxshi joy. Biz bilan bugun boshlang.',
      ctaPrimary: 'Konsultatsiya (Telegram)',
      ctaSecondary: 'Bizning Kurslar'
    },
    courses: {
      tag: 'Bizning Premium Kurslar',
      title: 'IT Ko\'nikmalarini Egallang',
      subtitle: 'Zamonaviy IT sohasining eng talab yuqori yo\'nalishlarida chuqur bilim oling.',
      pricePrefix: 'Oylik to\'lov:',
      totalPrefix: 'To\'liq (15% chegirma):',
      enroll: 'Kursga yozilish',
      discount: '15% chegirma',
      premium: 'PREMIUM'
    },
    process: {
      tag: 'DARS JARAYONI',
      title: "O'quv Jarayoni",
      subtitle: 'Tizimli va samarali o\'qish jarayoni orqali bilimlarni chuqur o\'zlashtiring',
      items: [
        { title: 'Imtihon', desc: 'Har mavzu yakunida bilimni baholash' },
        { title: 'Yutuqli test', desc: 'Amaliy ko\'nikmalarni tekshirish' },
        { title: 'Project kuni', desc: 'Real loyihalar ustida ishlash' },
        { title: 'Takrorlash', desc: '2 hafta chuqur takrorlash' }
      ]
    },
    services: {
      tag: 'Qo\'shimcha Xizmatlar',
      title: 'Faqatgina o\'qish emas',
      subtitle: 'Biz sizga IT karyerangizda muvaffaqiyat qozonishingiz uchun hamma narsani taqdim etamiz.'
    },
    work: {
      tag: 'Muvaffaqiyatlar',
      title: 'O\'quvchilar Portfoliosi',
      cta: 'Barcha loyihalarni ko\'rish'
    },
    approach: {
      tag: 'Bizning Yondashuv',
      title: 'Nega Yagonani tanlashadi',
      subtitle: 'Biz amaliy ko\'nikmalar va karyera o\'sishiga e\'tibor qaratamiz.',
      items: ['Shaxsiy o\'qitish', 'Zamonaviy texnologiyalar', 'Yuqori tezlik', 'Shaffof jarayon']
    },
    team: {
      tag: 'Bizning Jamoa',
      title: 'Tajribali mutaxassislar',
    },
    testimonials: {
      tag: 'O\'quvchilar Fikri',
      title: 'Bizning o\'quvchilar nima deyishadi'
    },
    partners: {
      title: 'Bizning Hamkorlar'
    },
    ai: {
      tag: 'AI Konsultant',
      title: 'Yo\'nalish tanlang',
      subtitle: 'Qiziqishingizni yozing, biz eng mos kursni aytamiz.',
      placeholder: 'Sizga nima qiziq?',
      status: 'Tayyor',
      reset: 'Salom! Qaysi IT sohasi sizga qiziq?',
      thinking: 'O\'ylamoqda...'
    },
    stats: [
      { label: 'Bitiruvchilar', value: '500+' },
      { label: 'Ishga joylashish', value: '85%' },
      { label: 'Mentorlar', value: '10+' },
      { label: 'Hamkorlar', value: '12+' },
    ],
    contact: {
      title: 'Bog\'lanish',
      formTitle: 'Xabar yuborish',
      name: 'Ism',
      phone: 'Telefon',
      course: 'Qiziqtirgan kurs',
      method: 'Bog\'lanish usuli',
      send: 'Yuborish'
    }
  },
  ru: {
    nav: [
      { label: 'Курсы', href: '#courses' },
      { label: 'Процесс', href: '#process' },
      { label: 'Команда', href: '#team' },
      { label: 'FAQ', href: '#faq' },
    ],
    hero: {
      tag: 'Профессиональная карьера в IT',
      title: 'YAGONA IT ACADEMY',
      subtitle: 'Лучшее место для изучения современных технологий и профессиональных навыков. Начните свой путь с нами.',
      ctaPrimary: 'Консультация (Telegram)',
      ctaSecondary: 'Наши Курсы'
    },
    courses: {
      tag: 'Наши Премиум Курсы',
      title: 'Освойте IT навыки',
      subtitle: 'Получите глубокие знания в самых востребованных направлениях современной IT-индустрии.',
      pricePrefix: 'Ежемесячно:',
      totalPrefix: 'Всего (скидка 15%):',
      enroll: 'Записаться',
      discount: 'Скидка 15%',
      premium: 'ПРЕМИУМ'
    },
    process: {
      tag: 'УЧЕБНЫЙ ПРОЦЕСС',
      title: 'Процесс обучения',
      subtitle: 'Глубоко осваивайте знания через систематический и эффективный процесс обучения',
      items: [
        { title: 'Экзамены', desc: 'Оценка знаний после каждого модуля' },
        { title: 'Тесты', desc: 'Проверка практических навыков' },
        { title: 'День Проекта', desc: 'Работа над реальными проектами' },
        { title: 'Повторение', desc: '2 недели глубокого закрепления' }
      ]
    },
    services: {
      tag: 'Дополнительные услуги',
      title: 'Больше чем просто обучение',
      subtitle: 'Мы предоставляем все необходимое для вашего успеха в IT.'
    },
    work: {
      tag: 'Истории успеха',
      title: 'Портфолио студентов',
      cta: 'Смотреть все проекты'
    },
    approach: {
      tag: 'Наш подход',
      title: 'Почему выбирают Yagona',
      subtitle: 'Мы фокусируемся на практических навыках и карьерном росте.',
      items: ['Персонализированное обучение', 'Современный стек', 'Высокая производительность', 'Прозрачный процесс']
    },
    team: {
      tag: 'Наша Команда',
      title: 'Учитесь у профи',
    },
    testimonials: {
      tag: 'Отзывы студентов',
      title: 'Что говорят наши ученики'
    },
    partners: {
      title: 'Наши Партнеры'
    },
    ai: {
      tag: 'AI Консультант',
      title: 'Выберите направление',
      subtitle: 'Напишите об интересах, и AI подберет курс.',
      placeholder: 'Что вам интересно?',
      status: 'Готов',
      reset: 'Привет! Какая сфера IT вам интересна?',
      thinking: 'Думает...'
    },
    stats: [
      { label: 'Выпускников', value: '500+' },
      { label: 'Трудоустройство', value: '85%' },
      { label: 'Менторов', value: '10+' },
      { label: 'Партнеров', value: '12+' },
    ],
    contact: {
      title: 'Контакты',
      formTitle: 'Отправить сообщение',
      name: 'Имя',
      phone: 'Телефон',
      course: 'Интересующий курс',
      method: 'Способ связи',
      send: 'Отправить'
    }
  }
};

export const COURSES = [
  {
    id: 'comp-lit',
    title: 'Kompyuter Savodxonligi',
    duration: '1-oy',
    type: 'Offline',
    monthly: '500,000',
    total: '500,000',
    oldTotal: '700,000',
    desc: 'Kompyuterni 0 dan boshlovchilar uchun maxsus bir oylik kursimiz.',
    icon: 'Monitor'
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    duration: '9 oy',
    type: 'Offline',
    monthly: '500,000',
    total: '3,670,000',
    oldTotal: '4,000,000',
    desc: 'Web dasturlarni dizaynini 0 dan yasab chiqishni o\'rgatamiz.',
    icon: 'Code2'
  },
  {
    id: 'cyber',
    title: 'Kiberxavfsizlik',
    duration: '8 oy',
    type: 'Offline',
    monthly: '1,000,000',
    total: '6,800,000',
    oldTotal: '8,000,000',
    desc: 'Tarmoq xavfsizligi, ethical hacking va ma\'lumotlarni himoyalash.',
    icon: 'ShieldAlert'
  }
];

export const SERVICES = [
  {
    id: 'career',
    title: 'Career Support',
    description: 'We help you find your first job in IT through our partner network.',
    icon: 'Rocket'
  },
  {
    id: 'mentoring',
    title: '1-on-1 Mentoring',
    description: 'Personal guidance from industry experts throughout your learning journey.',
    icon: 'Users'
  },
  {
    id: 'projects',
    title: 'Real World Projects',
    description: 'Build a portfolio with actual projects for local businesses.',
    icon: 'Trophy'
  }
];

export const PROJECTS = [
  {
    id: 'proj1',
    title: 'E-commerce Platform',
    category: 'Web Development',
    description: 'A full-stack online store built with React and Node.js.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2000&auto=format&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    link: '#'
  },
  {
    id: 'proj2',
    title: 'Security Audit Tool',
    category: 'Cybersecurity',
    description: 'Automated vulnerability scanner for web applications.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop',
    tags: ['Python', 'Network', 'Security'],
    link: '#'
  }
];

export const TEAM = [
  {
    name: 'Kholmatov Amriddin',
    role: 'CEO & Founder',
    skills: ['Leadership', 'Management', 'Strategy'],
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amriddin'
  },
  {
    name: 'Isoqov Og\'abek',
    role: 'Frontend Developer & AI Manager',
    skills: ['React', 'Next.js', 'Node.js', 'AI'],
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ogabek'
  },
  {
    name: 'Ubaydullo Oripov',
    role: 'Cybersecurity Expert',
    skills: ['Network Security', 'Pen Testing', 'Risk'],
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ubaydullo'
  },
  {
    name: 'Ziyoda Xushvaqtova',
    role: 'Frontend Developer',
    skills: ['UI/UX Design', 'React', 'Tailwind'],
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ziyoda'
  }
];

export const PARTNERS = [
  { name: 'John IELTS', logo: 'JI' },
  { name: 'PCUZ', logo: 'PC' },
  { name: 'Effective Academy', logo: 'EA' },
  { name: 'ZimZim', logo: 'ZZ' },
  { name: 'YesPos', logo: 'YP' },
  { name: 'HammasiBirda', logo: 'HB' }
];

export const ICON_MAP: Record<string, any> = {
  Monitor, Code2, ShieldAlert, Users, ClipboardCheck, Trophy, Rocket, RefreshCcw, CheckCircle2, Mail, Phone, MapPin, BookOpen
};
