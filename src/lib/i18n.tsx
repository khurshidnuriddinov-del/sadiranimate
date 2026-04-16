import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "en" | "uz" | "ru";

interface HeroSlide {
  badge: string;
  title1: string;
  title2: string;
  desc: string;
}

export interface Translations {
  home: string;
  services: string;
  models: string;
  contact: string;
  getQuote: string;
  servicesDropdown: { modeling: string; animation: string; video: string };
  heroSlides: HeroSlide[];
  heroCats: string[];
  exploreServices: string;
  viewPortfolio: string;
  aboutLabel: string;
  aboutTitle: string;
  aboutTitleAccent: string;
  aboutDesc: string;
  yearsExp: string;
  projectsDel: string;
  happyClients: string;
  whatWeDo: string;
  ourServices: string;
  ourServicesAccent: string;
  svc3d: string;
  svc3dDesc: string;
  svcAnim: string;
  svcAnimDesc: string;
  svcGame: string;
  svcGameDesc: string;
  svcVideo: string;
  svcVideoDesc: string;
  portfolio: string;
  featuredModels: string;
  featuredModelsAccent: string;
  ourFurniture: string;
  ourFurnitureAccent: string;
  modelsDesc: string;
  all: string;
  chairs: string;
  tables: string;
  shelves: string;
  sofas: string;
  desks: string;
  bedroom: string;
  meetThe: string;
  founder: string;
  founderSubtitle: string;
  founderName: string;
  founderRole: string;
  founderDesc: string;
  email: string;
  studioLocation: string;
  studioLocationDesc: string;
  workingHours: string;
  workingHoursDesc: string;
  responseTime: string;
  responseTimeDesc: string;
  servicesLabel: string;
  ourMenu: string;
  menuDesc: string;
  order3d: string;
  orderAnim: string;
  videoProd: string;
  chairModeling: string;
  tableModeling: string;
  shelfModeling: string;
  customFurniture: string;
  cartoonAnim: string;
  productAnim: string;
  explainerAnim: string;
  gameAnim: string;
  videoEditing: string;
  motionGraphics: string;
  promoVideos: string;
  requestQuote: string;
  requestQuoteDesc: string;
  yourName: string;
  emailAddress: string;
  describeProject: string;
  sendRequest: string;
  thankYou: string;
  creativeTools: string;
  workplace: string;
  workplaceDesc: string;
  modeling3d: string;
  modeling3dDesc: string;
  animWorkplace: string;
  animWorkplaceDesc: string;
  comingSoon: string;
  allRights: string;
}

const translations: Record<Lang, Translations> = {
  en: {
    // Nav
    home: "Home",
    services: "Services",
    models: "Models",
    contact: "Contact",
    getQuote: "Get a Quote",
    servicesDropdown: {
      modeling: "3D Modeling",
      animation: "Animation",
      video: "Video Production",
    },
    // Hero slides
    heroSlides: [
      {
        badge: "3D FURNITURE",
        title1: "Furniture",
        title2: "Reimagined",
        desc: "Photorealistic 3D models of chairs, tables, shelves, and more — designed to showcase your products beautifully.",
      },
      {
        badge: "CARTOON ANIMATION",
        title1: "Stories That",
        title2: "Come Alive",
        desc: "Playful, vibrant cartoon animations that captivate audiences and tell your story with charm and character.",
      },
      {
        badge: "VIDEO CUTS",
        title1: "Polished",
        title2: "Production",
        desc: "Professional video editing and cuts that transform raw footage into compelling visual stories.",
      },
      {
        badge: "OUR PROCESS",
        title1: "From Sketch",
        title2: "To Screen",
        desc: "Watch concepts evolve from wireframes to polished renders — our creative process delivers at every stage.",
      },
    ],
    heroCats: ["3D FURNITURE", "CARTOON ANIMATION", "VIDEO CUTS", "OUR PROCESS"],
    exploreServices: "Explore Services",
    viewPortfolio: "View Portfolio",
    // About
    aboutLabel: "About Us",
    aboutTitle: "Crafting Digital",
    aboutTitleAccent: "Masterpieces",
    aboutDesc: "Sadir Animation is a professional creative studio specializing in high-fidelity 3D furniture modeling, animation production, game assets, and cinematic video editing. We transform ideas into stunning visual experiences with precision and artistry.",
    yearsExp: "Years Experience",
    projectsDel: "Projects Delivered",
    happyClients: "Happy Clients",
    // Services section
    whatWeDo: "What We Do",
    ourServices: "Our",
    ourServicesAccent: "Services",
    svc3d: "3D Furniture Modeling",
    svc3dDesc: "High-fidelity 3D models of chairs, tables, shelves, and custom furniture.",
    svcAnim: "Animation Production",
    svcAnimDesc: "Professional cartoon, product, and explainer animations.",
    svcGame: "Game Assets",
    svcGameDesc: "Optimized 3D assets and animations ready for game engines.",
    svcVideo: "Video Editing",
    svcVideoDesc: "Cinematic cuts, motion graphics, and promotional videos.",
    // Featured
    portfolio: "Portfolio",
    featuredModels: "Featured",
    featuredModelsAccent: "Models",
    // Models page
    ourFurniture: "Our",
    ourFurnitureAccent: "Furniture",
    modelsDesc: "A showcase of our finest 3D furniture models — crafted with attention to every detail.",
    all: "All",
    chairs: "Chairs",
    tables: "Tables",
    shelves: "Shelves",
    sofas: "Sofas",
    desks: "Desks",
    bedroom: "Bedroom",
    // Contact
    meetThe: "Meet the",
    founder: "Founder",
    founderSubtitle: "Over 15 years of experience bringing creative visions to life.",
    founderName: "Sadriddin Akramov",
    founderRole: "Founder & Creative Director",
    founderDesc: "15+ years of professional experience in 3D modeling, cartoon animations, video editing, camera work, and tutoring. Has collaborated on international projects with US-based studios. Passionate about bringing creative ideas to life through cutting-edge technology.",
    email: "Email",
    studioLocation: "Studio Location",
    studioLocationDesc: "Based in Uzbekistan, serving clients worldwide.",
    workingHours: "Working Hours",
    workingHoursDesc: "Monday – Saturday, 9:00 AM – 6:00 PM (UTC+5)",
    responseTime: "Response Time",
    responseTimeDesc: "We typically respond within 24 hours.",
    // Menu page
    servicesLabel: "Services",
    ourMenu: "Our Menu",
    menuDesc: "Choose from our range of professional creative services.",
    order3d: "Order 3D Models",
    orderAnim: "Order Animations",
    videoProd: "Video Production",
    chairModeling: "Chair modeling",
    tableModeling: "Table modeling",
    shelfModeling: "Shelf modeling",
    customFurniture: "Custom furniture modeling",
    cartoonAnim: "Cartoon animation",
    productAnim: "Product animation",
    explainerAnim: "Explainer animation",
    gameAnim: "Game animation",
    videoEditing: "Video editing",
    motionGraphics: "Motion graphics",
    promoVideos: "Promotional videos",
    requestQuote: "Request a Quote",
    requestQuoteDesc: "Tell us about your project and we'll get back to you.",
    yourName: "Your Name",
    emailAddress: "Email Address",
    describeProject: "Describe your project...",
    sendRequest: "Send Request",
    thankYou: "Thank you! We'll contact you soon.",
    // Workplace
    creativeTools: "Creative Tools",
    workplace: "Workplace",
    workplaceDesc: "Interactive creative tools directly in your browser. Start with 20 free sessions.",
    modeling3d: "3D Modeling Workplace",
    modeling3dDesc: "Build simple furniture models with our web-based 3D tool. Create cubes, cylinders, planes, and spheres. Transform with move, rotate, and scale tools.",
    animWorkplace: "Animation Workplace",
    animWorkplaceDesc: "Create short animations with timeline editing and keyframe controls. Animate object movement and camera paths.",
    comingSoon: "Coming Soon — 20 Free Trial Sessions",
    // Footer
    allRights: "© 2026 Sadir Animation. All rights reserved.",
  },
  uz: {
    home: "Bosh sahifa",
    services: "Xizmatlar",
    models: "Modellar",
    contact: "Aloqa",
    getQuote: "Narx olish",
    servicesDropdown: {
      modeling: "3D Modellash",
      animation: "Animatsiya",
      video: "Video Ishlab Chiqarish",
    },
    heroSlides: [
      {
        badge: "3D MEBEL",
        title1: "Mebelni",
        title2: "Qayta Tasavvur",
        desc: "Stullar, stollar, javonlar va boshqalarning fotorealistik 3D modellari — mahsulotlaringizni chiroyli namoyish etish uchun.",
      },
      {
        badge: "MULTFILM ANIMATSIYA",
        title1: "Hikoyalar",
        title2: "Jonlanadi",
        desc: "Qiziqarli va yorqin multfilm animatsiyalari tomoshabinlarni maftun qiladi va hikoyangizni jozibador qilib aytib beradi.",
      },
      {
        badge: "VIDEO MONTAJ",
        title1: "Mukammal",
        title2: "Ishlab Chiqarish",
        desc: "Professional video tahrirlash va montaj xom kadrlarni jozibali vizual hikoyalarga aylantiradi.",
      },
      {
        badge: "BIZNING JARAYON",
        title1: "Eskizdan",
        title2: "Ekranga",
        desc: "Kontseptsiyalar eskizlardan tayyor renderlarga qanday aylanishini kuzating — bizning ijodiy jarayonimiz har bir bosqichda natija beradi.",
      },
    ],
    heroCats: ["3D MEBEL", "MULTFILM ANIMATSIYA", "VIDEO MONTAJ", "BIZNING JARAYON"],
    exploreServices: "Xizmatlarni Ko'rish",
    viewPortfolio: "Portfolioni Ko'rish",
    aboutLabel: "Biz haqimizda",
    aboutTitle: "Raqamli",
    aboutTitleAccent: "Durdonalar",
    aboutDesc: "Sadir Animation — yuqori sifatli 3D mebel modellash, animatsiya ishlab chiqarish, o'yin aktivlari va kinematografik video tahrirlashga ixtisoslashgan professional ijodiy studiya.",
    yearsExp: "Yillik Tajriba",
    projectsDel: "Tugallangan Loyihalar",
    happyClients: "Mamnun Mijozlar",
    whatWeDo: "Nima qilamiz",
    ourServices: "Bizning",
    ourServicesAccent: "Xizmatlar",
    svc3d: "3D Mebel Modellash",
    svc3dDesc: "Stullar, stollar, javonlar va maxsus mebellarning yuqori sifatli 3D modellari.",
    svcAnim: "Animatsiya Ishlab Chiqarish",
    svcAnimDesc: "Professional multfilm, mahsulot va tushuntirish animatsiyalari.",
    svcGame: "O'yin Aktivlari",
    svcGameDesc: "O'yin dvigatellari uchun optimallashtirilgan 3D aktivlar va animatsiyalar.",
    svcVideo: "Video Tahrirlash",
    svcVideoDesc: "Kinematografik montajlar, motion grafikalar va reklama videolari.",
    portfolio: "Portfolio",
    featuredModels: "Tanlangan",
    featuredModelsAccent: "Modellar",
    ourFurniture: "Bizning",
    ourFurnitureAccent: "Mebellar",
    modelsDesc: "Har bir tafsilotga e'tibor bilan yaratilgan eng yaxshi 3D mebel modellarimiz.",
    all: "Barchasi",
    chairs: "Stullar",
    tables: "Stollar",
    shelves: "Javonlar",
    sofas: "Divanlar",
    desks: "Ish stollari",
    bedroom: "Yotoqxona",
    meetThe: "Tanishing:",
    founder: "Asoschimiz",
    founderSubtitle: "Ijodiy g'oyalarni hayotga tatbiq etishda 15 yildan ortiq tajriba.",
    founderName: "Sadriddin Akramov",
    founderRole: "Asoschisi va Ijodiy Direktor",
    founderDesc: "3D modellash, multfilm animatsiyalari, video tahrirlash, kamera ishi va o'qituvchilik sohasida 15+ yillik tajriba. AQSh studiyalari bilan xalqaro loyihalarda hamkorlik qilgan.",
    email: "Elektron pochta",
    studioLocation: "Studiya joylashuvi",
    studioLocationDesc: "O'zbekistonda joylashgan, butun dunyo bo'ylab xizmat ko'rsatadi.",
    workingHours: "Ish vaqti",
    workingHoursDesc: "Dushanba – Shanba, 9:00 – 18:00 (UTC+5)",
    responseTime: "Javob vaqti",
    responseTimeDesc: "Biz odatda 24 soat ichida javob beramiz.",
    servicesLabel: "Xizmatlar",
    ourMenu: "Bizning Menyu",
    menuDesc: "Professional ijodiy xizmatlarimiz orasidan tanlang.",
    order3d: "3D Model Buyurtma",
    orderAnim: "Animatsiya Buyurtma",
    videoProd: "Video Ishlab Chiqarish",
    chairModeling: "Stul modellash",
    tableModeling: "Stol modellash",
    shelfModeling: "Javon modellash",
    customFurniture: "Maxsus mebel modellash",
    cartoonAnim: "Multfilm animatsiya",
    productAnim: "Mahsulot animatsiya",
    explainerAnim: "Tushuntirish animatsiya",
    gameAnim: "O'yin animatsiya",
    videoEditing: "Video tahrirlash",
    motionGraphics: "Motion grafikalar",
    promoVideos: "Reklama videolari",
    requestQuote: "Narx So'rash",
    requestQuoteDesc: "Loyihangiz haqida bizga aytib bering.",
    yourName: "Ismingiz",
    emailAddress: "Elektron pochta manzilingiz",
    describeProject: "Loyihangizni tasvirlab bering...",
    sendRequest: "So'rov yuborish",
    thankYou: "Rahmat! Tez orada siz bilan bog'lanamiz.",
    creativeTools: "Ijodiy Asboblar",
    workplace: "Ish joyi",
    workplaceDesc: "Brauzeringizda to'g'ridan-to'g'ri interaktiv ijodiy vositalar. 20 ta bepul sessiya bilan boshlang.",
    modeling3d: "3D Modellash Ish Joyi",
    modeling3dDesc: "Veb-3D vositamiz yordamida oddiy mebel modellarini yarating. Kublar, silindrlar, tekisliklar va sferalar yarating.",
    animWorkplace: "Animatsiya Ish Joyi",
    animWorkplaceDesc: "Vaqt chizig'i tahrirlash va kalit kadr boshqaruvlari bilan qisqa animatsiyalar yarating.",
    comingSoon: "Tez kunda — 20 Bepul Sinov Sessiyasi",
    allRights: "© 2026 Sadir Animation. Barcha huquqlar himoyalangan.",
  },
  ru: {
    home: "Главная",
    services: "Услуги",
    models: "Модели",
    contact: "Контакты",
    getQuote: "Получить цену",
    servicesDropdown: {
      modeling: "3D Моделирование",
      animation: "Анимация",
      video: "Видеопроизводство",
    },
    heroSlides: [
      {
        badge: "3D МЕБЕЛЬ",
        title1: "Мебель",
        title2: "Переосмыслена",
        desc: "Фотореалистичные 3D модели стульев, столов, полок и многого другого — для красивой демонстрации вашей продукции.",
      },
      {
        badge: "МУЛЬТФИЛЬМ АНИМАЦИЯ",
        title1: "Истории",
        title2: "Оживают",
        desc: "Яркие мультипликационные анимации, которые увлекают зрителей и рассказывают вашу историю с шармом.",
      },
      {
        badge: "ВИДЕО МОНТАЖ",
        title1: "Отточенное",
        title2: "Производство",
        desc: "Профессиональный видеомонтаж, превращающий сырые кадры в увлекательные визуальные истории.",
      },
      {
        badge: "НАШ ПРОЦЕСС",
        title1: "От Эскиза",
        title2: "До Экрана",
        desc: "Смотрите, как концепции эволюционируют от каркасов к отполированным рендерам — наш творческий процесс на каждом этапе.",
      },
    ],
    heroCats: ["3D МЕБЕЛЬ", "МУЛЬТФИЛЬМ АНИМАЦИЯ", "ВИДЕО МОНТАЖ", "НАШ ПРОЦЕСС"],
    exploreServices: "Наши Услуги",
    viewPortfolio: "Портфолио",
    aboutLabel: "О нас",
    aboutTitle: "Создаём Цифровые",
    aboutTitleAccent: "Шедевры",
    aboutDesc: "Sadir Animation — профессиональная творческая студия, специализирующаяся на высококачественном 3D моделировании мебели, анимации, игровых ассетах и кинематографическом видеомонтаже.",
    yearsExp: "Лет Опыта",
    projectsDel: "Выполненных Проектов",
    happyClients: "Довольных Клиентов",
    whatWeDo: "Что мы делаем",
    ourServices: "Наши",
    ourServicesAccent: "Услуги",
    svc3d: "3D Моделирование Мебели",
    svc3dDesc: "Высококачественные 3D модели стульев, столов, полок и индивидуальной мебели.",
    svcAnim: "Анимационное Производство",
    svcAnimDesc: "Профессиональные мультфильмы, продуктовые и объясняющие анимации.",
    svcGame: "Игровые Ассеты",
    svcGameDesc: "Оптимизированные 3D ассеты и анимации для игровых движков.",
    svcVideo: "Видеомонтаж",
    svcVideoDesc: "Кинематографические монтажи, моушн графика и рекламные видео.",
    portfolio: "Портфолио",
    featuredModels: "Избранные",
    featuredModelsAccent: "Модели",
    ourFurniture: "Наша",
    ourFurnitureAccent: "Мебель",
    modelsDesc: "Лучшие 3D модели мебели — созданные с вниманием к каждой детали.",
    all: "Все",
    chairs: "Стулья",
    tables: "Столы",
    shelves: "Полки",
    sofas: "Диваны",
    desks: "Рабочие столы",
    bedroom: "Спальня",
    meetThe: "Знакомьтесь:",
    founder: "Основатель",
    founderSubtitle: "Более 15 лет опыта воплощения творческих идей в жизнь.",
    founderName: "Садриддин Акрамов",
    founderRole: "Основатель и Креативный Директор",
    founderDesc: "15+ лет профессионального опыта в 3D моделировании, мультипликации, видеомонтаже, операторской работе и преподавании. Сотрудничал с американскими студиями.",
    email: "Эл. почта",
    studioLocation: "Расположение студии",
    studioLocationDesc: "Базируется в Узбекистане, обслуживает клиентов по всему миру.",
    workingHours: "Часы работы",
    workingHoursDesc: "Понедельник – Суббота, 9:00 – 18:00 (UTC+5)",
    responseTime: "Время ответа",
    responseTimeDesc: "Обычно мы отвечаем в течение 24 часов.",
    servicesLabel: "Услуги",
    ourMenu: "Наше Меню",
    menuDesc: "Выберите из нашего спектра профессиональных творческих услуг.",
    order3d: "Заказать 3D Модели",
    orderAnim: "Заказать Анимации",
    videoProd: "Видеопроизводство",
    chairModeling: "Моделирование стульев",
    tableModeling: "Моделирование столов",
    shelfModeling: "Моделирование полок",
    customFurniture: "Индивидуальная мебель",
    cartoonAnim: "Мультипликация",
    productAnim: "Продуктовая анимация",
    explainerAnim: "Объясняющая анимация",
    gameAnim: "Игровая анимация",
    videoEditing: "Видеомонтаж",
    motionGraphics: "Моушн графика",
    promoVideos: "Рекламные видео",
    requestQuote: "Запросить Цену",
    requestQuoteDesc: "Расскажите нам о вашем проекте.",
    yourName: "Ваше имя",
    emailAddress: "Электронная почта",
    describeProject: "Опишите ваш проект...",
    sendRequest: "Отправить Запрос",
    thankYou: "Спасибо! Мы скоро свяжемся с вами.",
    creativeTools: "Творческие Инструменты",
    workplace: "Рабочее Место",
    workplaceDesc: "Интерактивные творческие инструменты прямо в вашем браузере. 20 бесплатных сессий.",
    modeling3d: "3D Моделирование",
    modeling3dDesc: "Создавайте простые модели мебели с нашим веб-инструментом. Кубы, цилиндры, плоскости и сферы.",
    animWorkplace: "Анимация",
    animWorkplaceDesc: "Создавайте короткие анимации с таймлайном и ключевыми кадрами.",
    comingSoon: "Скоро — 20 Бесплатных Пробных Сессий",
    allRights: "© 2026 Sadir Animation. Все права защищены.",
  },
} as const;

export type Translations = typeof translations.en;

const I18nContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = translations[lang];

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
