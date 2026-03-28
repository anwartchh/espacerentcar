import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

const translations = {
  fr: {
    nav: {
      home: "Accueil",
      cars: "Voitures",
      bookings: "Réservations",
      favorites: "Favoris",
      dashboard: "Tableau de bord",
      login: "Connexion",
      register: "S'inscrire",
      logout: "Déconnexion",
      switchToAr: "العربية",
      switchToFr: "Français",
    },
    footer: {
      tagline:
        "Espace Rent Car — locations simples et abordables au Maroc. Réservez en ligne, récupérez votre véhicule, prenez la route.",
      quickLinks: "Liens rapides",
      browseCars: "Parcourir les voitures",
      contact: "Contact",
      hours: "Horaires",
      week: "Lun — Ven : 8h — 20h",
      sat: "Samedi : 9h — 18h",
      sun: "Dimanche : 10h — 16h",
      rights: "Tous droits réservés.",
      followUs: "Suivez-nous",
      newsletterTitle: "Restez informé",
      newsletterPlaceholder: "Votre adresse e-mail",
      newsletterCta: "S'inscrire",
      newsletterHint: "Offres et nouveautés — pas de spam.",
      terms: "Conditions",
      privacy: "Confidentialité",
      morocco: "Maroc",
    },
    hero: {
      badge: "Locations faciles et abordables",
      title1: "Louez une voiture,",
      title2: "Prenez la route",
      desc: "Parcourez notre flotte de véhicules fiables. Réservez en quelques minutes et conduisez en toute confiance.",
      ctaCars: "Voir les voitures",
      ctaRegister: "Créer un compte",
      f1t: "Entièrement assuré",
      f1d: "Tous les véhicules couverts",
      f2t: "Support 24/7",
      f2d: "Toujours à votre écoute",
      f3t: "Retrait flexible",
      f3d: "Plusieurs points de retrait",
    },
    home: {
      howTitle: "Comment ça",
      howAccent: "marche",
      howSub: "Cinq étapes pour une location simple et sereine",
      step: "Étape",
      s1t: "Parcourez le catalogue",
      s1d: "Comparez modèles citadins, berlines et SUV — prix et équipements affichés clairement.",
      s2t: "Choisissez votre modèle",
      s2d: "Sélectionnez la voiture qui correspond à votre budget et à votre usage (ville, route, famille).",
      s3t: "Réservez en ligne",
      s3d: "Indiquez vos dates, l’agence de retrait et validez en quelques clics.",
      s4t: "Préparez vos documents",
      s4d: "CNI, permis de conduire et caution : tout est expliqué avant le jour J.",
      s5t: "Récupérez et partez",
      s5d: "Contrôle du véhicule avec notre équipe, puis vous êtes sur la route.",
      popularTitle: "Voitures",
      popularAccent: "populaires",
      popularSub: "Une sélection de véhicules du marché marocain",
      seeAll: "Voir tout",
      seeAllMobile: "Voir tous les véhicules",
      stepsBadge: "Parcours client",
      stepsLead: "De la première recherche au départ, chaque étape est guidée pour vous faire gagner du temps.",
    },
    carsPage: {
      title: "Notre",
      titleAccent: "flotte",
      subtitle: "Filtrez par marque, prix et disponibilité — trouvez votre voiture en un instant.",
      searchPlaceholder: "Rechercher (marque, modèle…)",
      allBrands: "Toutes les marques",
      statusAll: "Tous les statuts",
      statusYes: "Disponible",
      statusNo: "Indisponible",
      maxPriceLabel: "Budget max.",
      perDayShort: "/j",
      sortName: "Nom (A–Z)",
      sortPriceLow: "Prix : croissant",
      sortPriceHigh: "Prix : décroissant",
      sortRating: "Mieux notées",
      empty: "Aucun véhicule ne correspond à ces critères. Essayez d’élargir le budget ou la marque.",
      filtersTitle: "Affiner la recherche",
      resultsCount: "{{count}} véhicule(s)",
      pageLabel: "Page",
    },
    detail: {
      back: "Retour",
      notFound: "Véhicule introuvable.",
      seats: "Places",
      transmission: "Transmission",
      fuel: "Carburant",
      reviews: "Avis clients",
      reviewsCount: "{{n}} avis",
      noReviews: "Pas encore d’avis pour ce modèle.",
      leaveReview: "Laisser un avis",
      reviewPlaceholder: "Partagez votre expérience…",
      submitReview: "Publier l’avis",
      pickup: "Date de retrait",
      return: "Date de retour",
      lineDays: "{{price}} × {{days}} jour(s)",
      insurance: "Assurance de base",
      free: "Incluse",
      total: "Total estimé",
      book: "Réserver maintenant",
      unavailable: "Indisponible",
      toastLogin: "Connectez-vous pour réserver.",
      toastDates: "Sélectionnez les dates de location.",
      toastRange: "La date de fin doit être après le début.",
      toastAvail: "Ce véhicule n’est pas disponible.",
      toastConflict: "Déjà réservé sur ces dates.",
      toastBookOk: "Réservation confirmée !",
      toastReviewLogin: "Connectez-vous pour laisser un avis.",
      toastReviewEmpty: "Écrivez un commentaire.",
      toastReviewOk: "Merci, votre avis a été publié.",
    },
    carCard: {
      unavailable: "Indisponible",
      perDay: "/jour",
      details: "Voir les détails",
      auto: "Automatique",
      manual: "Manuelle",
      petrol: "Essence",
      diesel: "Diesel",
      electric: "Électrique",
      hybrid: "Hybride",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      cars: "السيارات",
      bookings: "الحجوزات",
      favorites: "المفضلة",
      dashboard: "لوحة التحكم",
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
      logout: "تسجيل الخروج",
      switchToAr: "العربية",
      switchToFr: "Français",
    },
    footer: {
      tagline:
        "إسباس رينت كار — تأجير سيارات بسيط وبأسعار مناسبة في المغرب. احجز عبر الإنترنت، استلم سيارتك، وانطلق.",
      quickLinks: "روابط سريعة",
      browseCars: "استعراض السيارات",
      contact: "اتصل بنا",
      hours: "أوقات العمل",
      week: "الإثنين — الجمعة : 8h — 20h",
      sat: "السبت : 9h — 18h",
      sun: "الأحد : 10h — 16h",
      rights: "جميع الحقوق محفوظة.",
      followUs: "تابعنا",
      newsletterTitle: "كن على اطلاع",
      newsletterPlaceholder: "بريدك الإلكتروني",
      newsletterCta: "اشترك",
      newsletterHint: "عروض وآخر الأخبار — بدون إزعاج.",
      terms: "الشروط",
      privacy: "الخصوصية",
      morocco: "المغرب",
    },
    hero: {
      badge: "تأجير سهل وبأسعار مناسبة",
      title1: "أجر سيارة،",
      title2: "وانطلق بثقة",
      desc: "استكشف أسطولنا من المركبات الموثوقة. احجز في دقائق وقد بأمان وراحة.",
      ctaCars: "استعرض السيارات",
      ctaRegister: "إنشاء حساب",
      f1t: "تأمين كامل",
      f1d: "جميع المركبات مشمولة",
      f2t: "دعم على مدار الساعة",
      f2d: "نحن هنا من أجلك",
      f3t: "استلام مرن",
      f3d: "عدة نقاط للاستلام",
    },
    home: {
      howTitle: "كيف",
      howAccent: "يعمل",
      howSub: "خمس خطوات لتأجير بسيط ومريح",
      step: "الخطوة",
      s1t: "تصفح الكتالوج",
      s1d: "قارن بين السيارات المدنية والسيدان والدفع الرباعي — السعر والتجهيزات واضحة.",
      s2t: "اختر الموديل",
      s2d: "اختر السيارة حسب ميزانيتك واستعمالك: مدينة، طريق أو عائلة.",
      s3t: "احجز عبر الإنترنت",
      s3d: "حدد التواريخ ونقطة الاستلام وأكد الحجز ببضع نقرات.",
      s4t: "جهّز الوثائق",
      s4d: "الهوية، الرخصة والضمان: كل التفاصيل قبل يوم الاستلام.",
      s5t: "استلم وانطلق",
      s5d: "فحص السيارة مع الفريق ثم انطلق بأمان.",
      popularTitle: "سيارات",
      popularAccent: "رائجة",
      popularSub: "مختارة من أسطول يناسب السوق المغربي",
      seeAll: "عرض الكل",
      seeAllMobile: "عرض جميع المركبات",
      stepsBadge: "رحلتك معنا",
      stepsLead: "من أول بحث إلى المغادرة، نرافقك في كل خطوة لتوفير الوقت.",
    },
    carsPage: {
      title: "أسطولنا",
      titleAccent: "الكامل",
      subtitle: "صفِّ حسب الماركة والسعر والتوفر — اعثر على سيارتك بسرعة.",
      searchPlaceholder: "ابحث (ماركة، موديل…)",
      allBrands: "كل الماركات",
      statusAll: "كل الحالات",
      statusYes: "متوفرة",
      statusNo: "غير متوفرة",
      maxPriceLabel: "الحد الأقصى للسعر",
      perDayShort: "/يوم",
      sortName: "الاسم (أ–ي)",
      sortPriceLow: "السعر: من الأقل للأعلى",
      sortPriceHigh: "السعر: من الأعلى للأقل",
      sortRating: "الأعلى تقييماً",
      empty: "لا توجد نتائج. جرّب توسيع الميزانية أو تغيير الماركة.",
      filtersTitle: "تصفية النتائج",
      resultsCount: "{{count}} مركبة",
      pageLabel: "صفحة",
    },
    detail: {
      back: "رجوع",
      notFound: "المركبة غير موجودة.",
      seats: "المقاعد",
      transmission: "ناقل الحركة",
      fuel: "الوقود",
      reviews: "آراء العملاء",
      reviewsCount: "{{n}} تقييم",
      noReviews: "لا توجد آراء بعد لهذا الموديل.",
      leaveReview: "أضف رأيك",
      reviewPlaceholder: "شارك تجربتك…",
      submitReview: "نشر الرأي",
      pickup: "تاريخ الاستلام",
      return: "تاريخ الإرجاع",
      lineDays: "{{price}} درهم × {{days}} يوم",
      insurance: "تأمين أساسي",
      free: "مشمول",
      total: "المجموع التقريبي",
      book: "احجز الآن",
      unavailable: "غير متوفرة",
      toastLogin: "سجّل الدخول للحجز.",
      toastDates: "اختر تواريخ الإيجار.",
      toastRange: "تاريخ النهاية يجب أن يكون بعد البداية.",
      toastAvail: "هذه السيارة غير متوفرة.",
      toastConflict: "محجوزة في هذه التواريخ.",
      toastBookOk: "تم تأكيد الحجز!",
      toastReviewLogin: "سجّل الدخول لإضافة رأي.",
      toastReviewEmpty: "اكتب تعليقاً.",
      toastReviewOk: "شكراً، تم نشر رأيك.",
    },
    carCard: {
      unavailable: "غير متوفرة",
      perDay: "/يوم",
      details: "التفاصيل",
      auto: "أوتوماتيك",
      manual: "يدوي",
      petrol: "بنزين",
      diesel: "ديزل",
      electric: "كهربائي",
      hybrid: "هجين",
    },
  },
};

function getString(obj, path) {
  const parts = path.split(".");
  let cur = obj;
  for (const p of parts) {
    if (cur == null) return null;
    cur = cur[p];
  }
  return typeof cur === "string" ? cur : null;
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("fr");

  useEffect(() => {
    const html = document.documentElement;
    html.lang = language === "ar" ? "ar" : "fr";
    html.dir = language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("lang-ar", language === "ar");
  }, [language]);

  const toggleLanguage = () => setLanguage((prev) => (prev === "fr" ? "ar" : "fr"));

  const t = (path, vars) => {
    let str = getString(translations[language], path);
    if (!str) str = getString(translations.fr, path);
    if (typeof str !== "string") return path;
    if (vars && typeof vars === "object") {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(new RegExp(`\\{\\{${k}\\}\\}`, "g"), String(v));
      });
    }
    return str;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const interpolate = (str, vars) => {
  if (typeof str !== "string" || !vars) return str;
  let out = str;
  Object.entries(vars).forEach(([k, v]) => {
    out = out.replace(new RegExp(`\\{\\{${k}\\}\\}`, "g"), String(v));
  });
  return out;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: "fr",
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: (path, vars) => interpolate(getString(translations.fr, path) ?? path, vars),
    };
  }
  return context;
};
