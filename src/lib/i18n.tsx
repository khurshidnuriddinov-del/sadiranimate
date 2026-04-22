import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "uz" | "ru";

interface HeroSlide {
  badge: string;
  title1: string;
  title2: string;
  desc: string;
}

interface PortfolioItem {
  name: string;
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
  portfolioItems: PortfolioItem[];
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
  callStudio: string;
  telegramChat: string;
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
  back: string;
  open3dWorkplace: string;
  workplaceModelingFeatures: string[];
  workplaceAnimationFeatures: string[];
  modelingUi: {
    createObject: string;
    transform: string;
    move: string;
    rotate: string;
    scale: string;
    materialColor: string;
    actions: string;
    duplicate: string;
    delete: string;
    scene: string;
    noObjectsYet: string;
    view: string;
    showGrid: string;
    export: string;
    orbitHint: string;
    selected: string;
    shapes: {
      cube: string;
      cylinder: string;
      sphere: string;
      plane: string;
      cone: string;
      torus: string;
    };
  };
  allRights: string;
}

const translations: Record<Lang, Translations> = {
  en: {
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
    aboutLabel: "About Us",
    aboutTitle: "Crafting Digital",
    aboutTitleAccent: "Masterpieces",
    aboutDesc:
      "Sadir Animation is a professional creative studio specializing in high-fidelity 3D furniture modeling, animation production, game assets, and cinematic video editing. We transform ideas into stunning visual experiences with precision and artistry.",
    yearsExp: "Years Experience",
    projectsDel: "Projects Delivered",
    happyClients: "Happy Clients",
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
    portfolio: "Portfolio",
    featuredModels: "Featured",
    featuredModelsAccent: "Models",
    ourFurniture: "Our",
    ourFurnitureAccent: "Furniture",
    modelsDesc: "A showcase of our finest 3D furniture models — crafted with attention to every detail.",
    portfolioItems: [
      {
        name: "Nordic Dining Set",
        desc: "Scandinavian wooden dining chairs and table — clean lines, natural wood finish.",
      },
      {
        name: "Oslo Round Table",
        desc: "Modern round table with leather chairs — warm pedestal base design.",
      },
      {
        name: "Floating Shelves",
        desc: "Minimalist wall-mounted shelves with warm wood tones.",
      },
      {
        name: "Luxury Sofa",
        desc: "Premium cream sofa with plush cushions and elegant silhouette.",
      },
      {
        name: "Executive Desk",
        desc: "Professional walnut desk with clean modern styling.",
      },
      {
        name: "Modern Bedroom",
        desc: "Walnut bed frame with warm textiles and cozy atmosphere.",
      },
      {
        name: "Gaming Chair Pro",
        desc: "Ergonomic dark leather gaming chair with full adjustability.",
      },
      {
        name: "Wireframe Chair",
        desc: "3D wireframe model showcase — our modeling process in action.",
      },
    ],
    all: "All",
    chairs: "Chairs",
    tables: "Tables",
    shelves: "Shelves",
    sofas: "Sofas",
    desks: "Desks",
    bedroom: "Bedroom",
    meetThe: "Meet the",
    founder: "Founder",
    founderSubtitle: "Over 15 years of experience bringing creative visions to life.",
    founderName: "Sadriddin Akramov",
    founderRole: "Founder & Creative Director",
    founderDesc:
      "15+ years of professional experience in 3D modeling, cartoon animations, video editing, camera work, and tutoring. Has collaborated on international projects with US-based studios. Passionate about bringing creative ideas to life through cutting-edge technology.",
    email: "Email",
    studioLocation: "Studio Location",
    studioLocationDesc: "Based in Uzbekistan, serving clients worldwide.",
    workingHours: "Working Hours",
    workingHoursDesc: "Monday – Saturday, 9:00 AM – 6:00 PM (UTC+5)",
    responseTime: "Response Time",
    responseTimeDesc: "We typically respond within 24 hours.",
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
    callStudio: "Call Studio",
    telegramChat: "Telegram Chat",
    requestQuote: "Request a Quote",
    requestQuoteDesc: "Tell us about your project and we'll get back to you.",
    yourName: "Your Name",
    emailAddress: "Email Address",
    describeProject: "Describe your project...",
    sendRequest: "Send Request",
    thankYou: "Thank you! We'll contact you soon.",
    creativeTools: "Creative Tools",
    workplace: "Workplace",
    workplaceDesc: "Interactive creative tools directly in your browser. Start with 20 free sessions.",
    modeling3d: "3D Modeling Workplace",
    modeling3dDesc:
      "Build simple furniture models with our web-based 3D tool. Create cubes, cylinders, planes, and spheres. Transform with move, rotate, and scale tools.",
    animWorkplace: "Animation Workplace",
    animWorkplaceDesc:
      "Create short animations with timeline editing and keyframe controls. Animate object movement and camera paths.",
    comingSoon: "Coming Soon — 20 Free Trial Sessions",
    back: "Back",
    open3dWorkplace: "Open 3D Workplace",
    workplaceModelingFeatures: ["3D viewport", "Object creation", "Transform tools", "Material colors", "Export OBJ/GLTF"],
    workplaceAnimationFeatures: ["Timeline editor", "Keyframe animation", "Object animation", "Camera movement", "Preview playback"],
    modelingUi: {
      createObject: "Create Object",
      transform: "Transform",
      move: "Move",
      rotate: "Rotate",
      scale: "Scale",
      materialColor: "Material Color",
      actions: "Actions",
      duplicate: "Duplicate",
      delete: "Delete",
      scene: "Scene",
      noObjectsYet: "No objects yet",
      view: "View",
      showGrid: "Show Grid",
      export: "Export",
      orbitHint: "Orbit: Drag · Zoom: Scroll · Pan: Right-click",
      selected: "Selected",
      shapes: {
        cube: "Cube",
        cylinder: "Cylinder",
        sphere: "Sphere",
        plane: "Plane",
        cone: "Cone",
        torus: "Torus",
      },
    },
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
    aboutDesc:
      "Sadir Animation — yuqori sifatli 3D mebel modellash, animatsiya ishlab chiqarish, o'yin aktivlari va kinematografik video tahrirlashga ixtisoslashgan professional ijodiy studiya.",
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
    portfolioItems: [
      {
        name: "Nordik Ovqatlanish To'plami",
        desc: "Skandinaviya uslubidagi yog'och stullar va stol — toza chiziqlar, tabiiy yog'och bezak.",
      },
      {
        name: "Oslo Dumaloq Stol",
        desc: "Teri stullar bilan zamonaviy dumaloq stol — iliq pedestal asos dizayni.",
      },
      {
        name: "Suzuvchi Javonlar",
        desc: "Iliq yog'och rangli minimalist devor javonlari.",
      },
      {
        name: "Hashamatli Divan",
        desc: "Yumshoq yostiqli va nafis siluetli premium och rangli divan.",
      },
      {
        name: "Ijrochi Ish Stoli",
        desc: "Toza zamonaviy uslubdagi professional yong'oq rangli ish stoli.",
      },
      {
        name: "Zamonaviy Yotoqxona",
        desc: "Iliq tekstil va qulay kayfiyatga ega yong'oq rangli karavot ramkasi.",
      },
      {
        name: "Gaming Kreslo Pro",
        desc: "To'liq sozlanadigan ergonomik qora charm gaming kreslo.",
      },
      {
        name: "Karkas Stul",
        desc: "3D wireframe model namoyishi — bizning modellash jarayonimiz amalda.",
      },
    ],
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
    founderDesc:
      "3D modellash, multfilm animatsiyalari, video tahrirlash, kamera ishi va o'qituvchilik sohasida 15+ yillik tajriba. AQSh studiyalari bilan xalqaro loyihalarda hamkorlik qilgan.",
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
    callStudio: "Qo'ng'iroq qilish",
    telegramChat: "Telegram yozish",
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
    modeling3dDesc:
      "Veb-3D vositamiz yordamida oddiy mebel modellarini yarating. Kublar, silindrlar, tekisliklar va sferalar yarating.",
    animWorkplace: "Animatsiya Ish Joyi",
    animWorkplaceDesc: "Vaqt chizig'i tahrirlash va kalit kadr boshqaruvlari bilan qisqa animatsiyalar yarating.",
    comingSoon: "Tez kunda — 20 Bepul Sinov Sessiyasi",
    back: "Ortga",
    open3dWorkplace: "3D Ish Joyini Ochish",
    workplaceModelingFeatures: ["3D ko'rinish", "Obyekt yaratish", "Transform vositalari", "Material ranglari", "OBJ/GLTF eksport"],
    workplaceAnimationFeatures: ["Timeline muharriri", "Kalit kadr animatsiyasi", "Obyekt animatsiyasi", "Kamera harakati", "Ko'rib chiqish"],
    modelingUi: {
      createObject: "Obyekt Yaratish",
      transform: "Transform",
      move: "Ko'chirish",
      rotate: "Aylantirish",
      scale: "Masshtab",
      materialColor: "Material Rangi",
      actions: "Amallar",
      duplicate: "Nusxa Olish",
      delete: "O'chirish",
      scene: "Sahna",
      noObjectsYet: "Hali obyektlar yo'q",
      view: "Ko'rinish",
      showGrid: "Gridni Ko'rsatish",
      export: "Eksport",
      orbitHint: "Aylantirish: sudrash · Zoom: scroll · Pan: o'ng tugma",
      selected: "Tanlangan",
      shapes: {
        cube: "Kub",
        cylinder: "Silindr",
        sphere: "Sfera",
        plane: "Tekislik",
        cone: "Konus",
        torus: "Torus",
      },
    },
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
    aboutDesc:
      "Sadir Animation — профессиональная творческая студия, специализирующаяся на высококачественном 3D моделировании мебели, анимации, игровых ассетах и кинематографическом видеомонтаже.",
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
    portfolioItems: [
      {
        name: "Скандинавский Обеденный Набор",
        desc: "Скандинавские деревянные стулья и стол — чистые линии и натуральная отделка дерева.",
      },
      {
        name: "Круглый Стол Oslo",
        desc: "Современный круглый стол с кожаными стульями — тёплый дизайн пьедестала.",
      },
      {
        name: "Подвесные Полки",
        desc: "Минималистичные настенные полки в тёплых древесных тонах.",
      },
      {
        name: "Премиальный Диван",
        desc: "Светлый премиальный диван с мягкими подушками и элегантным силуэтом.",
      },
      {
        name: "Рабочий Стол Executive",
        desc: "Профессиональный ореховый стол в чистом современном стиле.",
      },
      {
        name: "Современная Спальня",
        desc: "Ореховая кровать с тёплым текстилем и уютной атмосферой.",
      },
      {
        name: "Игровое Кресло Pro",
        desc: "Эргономичное тёмное кожаное игровое кресло с полной настройкой.",
      },
      {
        name: "Каркасный Стул",
        desc: "Показ wireframe-модели — наш процесс моделирования в действии.",
      },
    ],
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
    founderDesc:
      "15+ лет профессионального опыта в 3D моделировании, мультипликации, видеомонтаже, операторской работе и преподавании. Сотрудничал с американскими студиями.",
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
    callStudio: "Позвонить",
    telegramChat: "Telegram чат",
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
    back: "Назад",
    open3dWorkplace: "Открыть 3D Рабочее Место",
    workplaceModelingFeatures: ["3D вид", "Создание объектов", "Инструменты трансформации", "Цвет материалов", "Экспорт OBJ/GLTF"],
    workplaceAnimationFeatures: ["Редактор таймлайна", "Ключевая анимация", "Анимация объектов", "Движение камеры", "Предпросмотр"],
    modelingUi: {
      createObject: "Создать Объект",
      transform: "Трансформация",
      move: "Перемещение",
      rotate: "Поворот",
      scale: "Масштаб",
      materialColor: "Цвет Материала",
      actions: "Действия",
      duplicate: "Дублировать",
      delete: "Удалить",
      scene: "Сцена",
      noObjectsYet: "Объектов пока нет",
      view: "Вид",
      showGrid: "Показать Сетку",
      export: "Экспорт",
      orbitHint: "Орбита: перетаскивание · Zoom: колесо · Pan: правая кнопка",
      selected: "Выбрано",
      shapes: {
        cube: "Куб",
        cylinder: "Цилиндр",
        sphere: "Сфера",
        plane: "Плоскость",
        cone: "Конус",
        torus: "Тор",
      },
    },
    allRights: "© 2026 Sadir Animation. Все права защищены.",
  },
};

const STORAGE_KEY = "sadir-language";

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
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "uz" || stored === "ru" || stored === "en" ? stored : "en";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
