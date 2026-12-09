import { faqs, packs, problems, services, steps, values } from "./content";
import type { LeadLanguage } from "./lead";

const en = {
  skip: "Skip to content",
  home: "TadUp home",
  nav: {
    main: "Main navigation", footer: "Footer navigation", menu: "Menu", close: "Close",
    dismiss: "Dismiss navigation", talk: "Let’s talk", contact: "Contact",
    links: { "#solutions": "Solutions", "#services": "Services", "#packs": "Packs", "#partners": "Partners", "#about": "About" },
  },
  hero: {
    kicker: "Where ideas get built", title: "You have the", emphasis: "idea\u00a0?", subtitle: "Let’s build what comes next",
    intro: "TadUp is a studio for students and project founders. We turn your idea into a",
    detail: "business plan, a brand, a prototype and a pitch, with a team that builds alongside you.",
    start: "Start your project", browse: "Our services", diagnostic: "Get a free diagnostic",
  },
  problem: {
    label: "The problem", start: "Most great ideas", emphasis: "Never", end: "leave the notebook",
    cards: problems.map(({ title, text }) => [title, text]),
  },
  solution: {
    label: "The solution", start: "We don’t just guide you. We", emphasis: "Build", end: "with you",
    description: "TadUp steps in where thinking has to become doing. We work with you step by step, and every step ends with something real in your hands.",
    cards: steps.map(({ title, text }) => [title, text]),
  },
  services: { title: "One studio. All the skills your project needs.", jump: "Jump to a service" },
  packs: {
    label: "Packs", start: "A path for every stage of your", emphasis: "project",
    description: "Not sure what you need? Choose the path that matches your goal. Every pack ends with deliverables you keep.",
    choose: "Choose the pack", track: "TadUp packs", pagination: "Choose a pack to view",
    show: "Show", previous: "Previous pack", next: "Next pack",
  },
  about: {
    label: "About us", start: "We believe", emphasis: "ideas", end: "deserve execution",
    description: "TadUp is a studio created to support students and project owners from the first idea to a labelled startup. Our team combines strategy, business, marketing, design and development, backed by a network of talents. We keep our offers accessible and our work concrete.",
    cards: values.map(({ title, text }) => [title, text]),
  },
  partners: {
    title: "Incubators, universities and clubs: let’s build together!",
    description: "We run workshops, competitions and support programs with incubators, universities and student clubs. Let’s design a partnership that fits your members.",
    action: "Become a partner", photo: "Two people shaking hands across a table",
  },
  faq: {
    label: "FAQ", start: "Big questions.", emphasis: "Clear", end: "answers.",
    description: "A little clarity before your next big step.",
    cards: faqs.map(({ question, answer }) => [question, answer]),
  },
  contact: { label: "Contact us", start: "Ready to take your idea", emphasis: "further", end: "?", description: "Tell us about your project" },
};

export const siteCopy: Record<LeadLanguage, typeof en> = {
  en,
  fr: {
    skip: "Aller au contenu",
    home: "Accueil TadUp",
    nav: {
      main: "Navigation principale", footer: "Navigation de pied de page", menu: "Menu", close: "Fermer",
      dismiss: "Fermer la navigation", talk: "Parlons-en", contact: "Contact",
      links: { "#solutions": "Solutions", "#services": "Services", "#packs": "Packs", "#partners": "Partenaires", "#about": "À propos" },
    },
    hero: {
      kicker: "Ici, les idées prennent forme", title: "Vous avez", emphasis: "l’idée\u00a0?", subtitle: "Construisons la suite ensemble",
      intro: "TadUp accompagne les étudiants et les porteurs de projet.",
      detail: "Notre équipe construit avec vous un plan d’affaires, une marque, un prototype et un pitch.",
      start: "Lancer mon projet", browse: "Nos services", diagnostic: "Demander un diagnostic gratuit",
    },
    problem: {
      label: "Le problème", start: "La plupart des bonnes idées ne quittent", emphasis: "jamais", end: "le carnet",
      cards: [
        ["Pas de cap clair", "Vous ne savez pas par où commencer ni si votre idée peut vraiment fonctionner."],
        ["Pas de structure ni de plan", "L’idée reste dans votre tête, sans modèle, chiffres ni feuille de route."],
        ["Des compétences manquantes", "Design, développement, marketing, finance : personne ne maîtrise tout."],
        ["Un pitch encore à préparer", "Jurys et investisseurs attendent un récit clair. Il faut être prêt à le raconter."],
      ],
    },
    solution: {
      label: "La solution", start: "Au-delà du conseil, nous", emphasis: "construisons", end: "avec vous",
      description: "TadUp intervient quand il faut passer de la réflexion à l’action. Nous avançons ensemble, étape par étape, avec un résultat concret à chaque fois.",
      cards: [
        ["Comprendre", "Un diagnostic pour préciser votre idée, votre marché et vos objectifs."],
        ["Planifier", "Une feuille de route, un modèle économique et le pack adapté à votre stade."],
        ["Construire", "Une marque, un prototype, un MVP et un pitch, réunis par une équipe complémentaire."],
      ],
    },
    services: { title: "Un studio. Toutes les compétences dont votre projet a besoin.", jump: "Aller à un service" },
    packs: {
      label: "Packs", start: "Un parcours pour chaque étape de votre", emphasis: "projet",
      description: "Vous hésitez encore ? Choisissez le parcours adapté à votre objectif. Vous gardez les livrables de chaque pack.",
      choose: "Choisir ce pack", track: "Packs TadUp", pagination: "Choisir un pack à afficher",
      show: "Afficher", previous: "Pack précédent", next: "Pack suivant",
    },
    about: {
      label: "À propos", start: "Nous croyons que les", emphasis: "idées", end: "méritent de se concrétiser",
      description: "TadUp accompagne les étudiants et les porteurs de projet, de la première idée à la startup labellisée. Notre équipe réunit stratégie, développement commercial, marketing, design et développement, avec l’appui d’un réseau de talents. Nos offres restent accessibles et nos résultats concrets.",
      cards: [
        ["Réalisation", "Nous livrons des résultats concrets et vous accompagnons pour y parvenir."],
        ["Accessibilité", "Des offres pensées pour le budget des étudiants et des jeunes entrepreneurs."],
        ["Transparence", "Un périmètre et des délais clairs, avec un prix annoncé après le diagnostic."],
      ],
    },
    partners: {
      title: "Incubateurs, universités et clubs : construisons ensemble !",
      description: "Nous organisons des ateliers, des concours et des programmes d’accompagnement avec des incubateurs, des universités et des clubs étudiants. Créons un partenariat adapté à vos membres.",
      action: "Devenez partenaire", photo: "Deux personnes se serrent la main de part et d’autre d’une table",
    },
    faq: {
      label: "FAQ", start: "Vos grandes questions.", emphasis: "Des réponses", end: "claires.",
      description: "Quelques repères avant de passer à la prochaine étape.",
      cards: [
        ["Combien ça coûte ?", "Tout dépend de votre objectif et du stade de votre projet. Vous recevez un devis clair après le diagnostic."],
        ["Ferez-vous mon projet de fin d’études à ma place ?", "Nous vous guidons et construisons avec vous. Le travail reste le vôtre."],
        ["Combien de temps cela prend-il ?", "De deux semaines pour un service ponctuel à quelques mois pour un MVP."],
        ["Puis-je commencer par un seul service ?", "Oui. Beaucoup commencent par un logo, une présentation de pitch ou une page d’atterrissage."],
      ],
    },
    contact: { label: "Contactez-nous", start: "Prêt à aller", emphasis: "plus loin", end: " avec votre idée ?", description: "Parlez-nous de votre projet" },
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    home: "الصفحة الرئيسية لـ TadUp",
    nav: {
      main: "التنقل الرئيسي", footer: "التنقل في تذييل الصفحة", menu: "القائمة", close: "إغلاق",
      dismiss: "إغلاق قائمة التنقل", talk: "لنتحدث", contact: "تواصل معنا",
      links: { "#solutions": "الحلول", "#services": "الخدمات", "#packs": "الباقات", "#partners": "الشركاء", "#about": "من نحن" },
    },
    hero: {
      kicker: "هنا تتحول الأفكار إلى مشاريع", title: "لديك", emphasis: "الفكرة؟", subtitle: "لنبنِ الخطوة التالية معاً",
      intro: "TadUp استوديو يرافق الطلاب وأصحاب المشاريع.",
      detail: "نعمل معك على خطة العمل والهوية والنموذج الأولي والعرض التقديمي.",
      start: "ابدأ مشروعك", browse: "خدماتنا", diagnostic: "اطلب تشخيصاً مجانياً",
    },
    problem: {
      label: "المشكلة", start: "تبقى معظم الأفكار المميزة", emphasis: "حبيسة", end: "دفاترنا",
      cards: [
        ["غياب الاتجاه الواضح", "لست متأكداً من أين تبدأ أو ما إذا كانت فكرتك قابلة للتنفيذ."],
        ["غياب الخطة والهيكلة", "الفكرة في ذهنك، لكن ينقصها نموذج وأرقام وخارطة طريق."],
        ["نقص بعض المهارات", "من الصعب أن يجمع شخص واحد بين التصميم والبرمجة والتسويق والمالية."],
        ["العرض يحتاج إلى إعداد", "تحتاج لجان التحكيم والمستثمرون إلى قصة واضحة، وتحتاج أنت إلى الثقة لعرضها."],
      ],
    },
    solution: {
      label: "الحل", start: "نتجاوز الإرشاد.", emphasis: "نبني", end: "معك",
      description: "يتدخل TadUp عندما يحين وقت الانتقال من التفكير إلى التنفيذ. نتقدم معك خطوة بخطوة، وفي كل مرحلة تحصل على نتيجة ملموسة.",
      cards: [
        ["نفهم", "تشخيص يساعدك على توضيح فكرتك وسوقك وأهدافك."],
        ["نخطط", "خارطة طريق واضحة ونموذج أعمال وباقة تناسب مرحلة مشروعك."],
        ["نبني", "هوية ونموذج أولي ومنتج قابل للتجربة وعرض تقديمي، مع فريق متكامل."],
      ],
    },
    services: { title: "استوديو واحد. كل المهارات التي يحتاجها مشروعك.", jump: "انتقل إلى خدمة" },
    packs: {
      label: "الباقات", start: "مسار يناسب كل مرحلة من مراحل", emphasis: "مشروعك",
      description: "لست متأكداً مما تحتاج؟ اختر المسار الذي يناسب هدفك. مع كل باقة تحصل على نتائج يمكنك الاحتفاظ بها.",
      choose: "اختر هذه الباقة", track: "باقات TadUp", pagination: "اختر باقة لعرضها",
      show: "اعرض", previous: "الباقة السابقة", next: "الباقة التالية",
    },
    about: {
      label: "من نحن", start: "نؤمن بأن", emphasis: "الأفكار", end: "تستحق التنفيذ",
      description: "يرافق استوديو TadUp الطلاب وأصحاب المشاريع من الفكرة الأولى حتى الحصول على علامة شركة ناشئة. يجمع فريقنا بين الاستراتيجية والأعمال والتسويق والتصميم والتطوير، بدعم من شبكة من المواهب. نحرص على تقديم عروض ميسّرة ونتائج ملموسة.",
      cards: [
        ["التنفيذ", "نرافقك حتى تحصل على نتائج ملموسة."],
        ["سهولة الوصول", "عروض تناسب ميزانية الطلاب ورواد الأعمال الشباب."],
        ["الشفافية", "نطاق عمل ومواعيد واضحة، وتسعير محدد بعد التشخيص."],
      ],
    },
    partners: {
      title: "لنبنِ معاً مع الحاضنات والجامعات والنوادي!",
      description: "ننظم ورش عمل ومسابقات وبرامج دعم مع الحاضنات والجامعات والنوادي الطلابية. لنصمم شراكة تناسب أعضاء مجتمعكم.",
      action: "كن شريكاً لنا", photo: "شخصان يتصافحان على جانبي طاولة",
    },
    faq: {
      label: "الأسئلة الشائعة", start: "أسئلتكم المهمة.", emphasis: "إجابات", end: "واضحة.",
      description: "بعض التوضيح قبل اتخاذ الخطوة التالية.",
      cards: [
        ["كم تبلغ التكلفة؟", "تعتمد على هدفك ومرحلة مشروعك. بعد التشخيص تحصل على عرض سعر واضح."],
        ["هل تنجزون مشروع تخرجي بدلاً عني؟", "نرشدك ونعمل معك، ويظل العمل عملك أنت."],
        ["كم يستغرق العمل؟", "من أسبوعين لخدمة واحدة إلى بضعة أشهر لإنجاز منتج أولي."],
        ["هل يمكنني البدء بخدمة واحدة؟", "نعم، يبدأ كثير من أصحاب المشاريع بشعار أو عرض تقديمي أو صفحة هبوط."],
      ],
    },
    contact: { label: "تواصل معنا", start: "هل أنت مستعد لتأخذ فكرتك", emphasis: "أبعد", end: "؟", description: "أخبرنا عن مشروعك" },
  },
};

type ServiceTranslation = { title: string; purpose: string; summary: string; detail: string };

export const serviceCopy: Record<Exclude<LeadLanguage, "en">, Record<(typeof services)[number]["id"], ServiceTranslation>> = {
  fr: {
    strategy: {
      title: "Diagnostic et stratégie", purpose: "Clarté",
      summary: "Transformez une idée en plan clair, avec une vision du marché et une feuille de route.",
      detail: "Nous vous aidons à cerner les priorités, à repérer les opportunités et à prendre des décisions éclairées avant d’avancer.",
    },
    branding: {
      title: "Identité de marque", purpose: "Identité",
      summary: "Un nom, un logo et une identité visuelle dont on se souvient.",
      detail: "Nous créons une expérience de marque cohérente qui reflète votre vision et vous rapproche de votre public.",
    },
    development: {
      title: "Digital et développement", purpose: "Création",
      summary: "Des pages d’atterrissage, des sites, des prototypes et des MVP qui fonctionnent.",
      detail: "Nous donnons une forme concrète à vos idées pour que vous puissiez les tester, les partager et les améliorer.",
    },
    "business-model": {
      title: "Modèle économique", purpose: "Viabilité",
      summary: "Qui paie, pour quoi, et comment votre projet devient viable ?",
      detail: "Nous testons vos hypothèses, explorons vos sources de revenus et posons les bases de la croissance de votre projet.",
    },
    "pitch-deck": {
      title: "Présentation de pitch", purpose: "Persuasion",
      summary: "Un récit et des slides qui captent l’attention des jurys et des investisseurs.",
      detail: "Nous structurons votre message pour transmettre votre valeur, montrer votre potentiel et laisser une impression durable.",
    },
    "startup-label": {
      title: "Préparation au label Startup", purpose: "Validation",
      summary: "Un dossier solide et un pitch répété avant le passage devant le comité.",
      detail: "Nous vous guidons dans les démarches, anticipons les attentes du comité et vous aidons à aborder l’évaluation avec confiance.",
    },
  },
  ar: {
    strategy: {
      title: "التشخيص والاستراتيجية", purpose: "الوضوح",
      summary: "حوّل فكرتك إلى خطة واضحة برؤية للسوق وخارطة طريق.",
      detail: "نساعدك على تحديد الأولويات واكتشاف الفرص واتخاذ قرارات مدروسة قبل الانتقال إلى الخطوة التالية.",
    },
    branding: {
      title: "بناء العلامة التجارية", purpose: "الهوية",
      summary: "اسم وشعار وهوية بصرية يسهل تذكّرها.",
      detail: "نصمم تجربة متسقة لعلامتك تعكس رؤيتك وترسخ علاقتك بجمهورك.",
    },
    development: {
      title: "التصميم الرقمي والتطوير", purpose: "الابتكار",
      summary: "صفحات هبوط ومواقع ونماذج تفاعلية ومنتجات أولية تعمل فعلاً.",
      detail: "نحوّل المفاهيم إلى تجارب رقمية ملموسة يمكنك اختبارها ومشاركتها وتحسينها.",
    },
    "business-model": {
      title: "نموذج الأعمال", purpose: "الجدوى",
      summary: "من يدفع؟ ومقابل ماذا؟ وكيف يصبح مشروعك قابلاً للاستمرار؟",
      detail: "نختبر الافتراضات، ونستكشف فرص الإيرادات، ونضع الأسس اللازمة لنمو مشروعك.",
    },
    "pitch-deck": {
      title: "العرض التقديمي للمستثمرين", purpose: "الإقناع",
      summary: "قصة وشرائح عرض تجذبان انتباه لجان التحكيم والمستثمرين.",
      detail: "نرتب رسالتك لتوضح قيمة مشروعك وإمكاناته وتترك انطباعاً يدوم.",
    },
    "startup-label": {
      title: "التحضير لعلامة شركة ناشئة", purpose: "الاعتماد",
      summary: "ملف ترشح متين وعرض مدروس أمام اللجنة.",
      detail: "نرافقك لفهم المتطلبات وتوقّع أسئلة اللجنة والاستعداد للتقييم بثقة.",
    },
  },
};

export const packDescriptions: Record<Exclude<LeadLanguage, "en">, Record<(typeof packs)[number]["id"], string>> = {
  fr: {
    build: "Prototype, MVP, page d’atterrissage et pitch deck pour votre lancement.",
    student: "Validez votre PFE et préparez le label Startup avec un prototype, un dossier et un pitch.",
    idea: "Testez votre idée, définissez votre modèle économique et repartez avec un plan clair.",
    brand: "Un nom, une identité et un kit de marque prêts à l’emploi.",
    "single-service": "Vous savez ce dont vous avez besoin ? Choisissez ce service directement.",
  },
  ar: {
    build: "نموذج تفاعلي، ومنتج أولي، وصفحة هبوط، وعرض تقديمي استعداداً لإطلاق مشروعك.",
    student: "أكمل مشروع تخرجك واستعد لطلب علامة شركة ناشئة بنموذج أولي وملف وعرض تقديمي.",
    idea: "اختبر فكرتك وحدد نموذج أعمالك واحصل على خطة واضحة.",
    brand: "اسم وهوية وحزمة علامة تجارية جاهزة للاستخدام.",
    "single-service": "هل تعرف ما الذي تحتاجه؟ اختر الخدمة مباشرة.",
  },
};
