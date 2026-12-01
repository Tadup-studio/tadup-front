export const business = {
  email: "tadup.contact@gmail.com",
  phone: { label: "+213 799 96 12 30", href: "tel:+213799961230" },
  linkedin: { label: "TadUp linkedin", href: "https://www.linkedin.com/company/tadup-company" },
  instagrame: { label: "TadUp instagram", href: "https://www.instagram.com/tadup__?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==" },
  diagnostic: "A free 60–90 minute video call to clarify your idea, review your market and recommend your next step. You leave with a two-page summary.",
};

export const navigation = [
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "Packs", href: "#packs" },
  { label: "Events", href: "#events" },
  { label: "About", href: "#about" },
];

export const problems = [
  { title: "No clear direction", text: "You are not sure which step comes first, or if the idea can really work.", icon: "frame59.svg" },
  { title: "No structure or plan", text: "The idea lives in your head. There is no model, no numbers, no roadmap.", icon: "frame60.svg" },
  { title: "Missing skills", text: "Design, code, marketing, finance: nobody has them all.", icon: "frame61.svg" },
  { title: "Not ready to pitch", text: "Juries and investors need a clear story. You need the confidence to tell it.", icon: "frame62.svg" },
];

export const steps = [
  { title: "Understand", text: "A diagnostic to clarify your idea, your market and your goals.", color: "purple" },
  { title: "Plan", text: "A clear roadmap, a business model and the pack that fits your stage.", color: "yellow" },
  { title: "Build", text: "Brand, prototype, MVP and pitch, delivered by one complementary team.", color: "pink" },
];

export const services = [
  {
    id: "strategy", title: "Diagnosis & Strategy", purpose: "Clarity", color: "purple",
    summary: "Turn a loose idea into a clear plan with a market view and a roadmap.",
    detail: "We help you identify what matters, uncover opportunities and make informed decisions before taking the next step.",
    images: [20, 23, 21, 22],
  },
  {
    id: "branding", title: "Branding", purpose: "Identity", color: "yellow",
    summary: "A name, a logo and a visual identity people remember.",
    detail: "We create a consistent brand experience that reflects your vision and builds a connection with your audience.",
    images: [24, 25, 26, 27],
  },
  {
    id: "development", title: "Digital & Development", purpose: "Creation", color: "pink",
    summary: "Landing pages, websites, prototypes and MVPs that work.",
    detail: "We turn concepts into tangible digital experiences, giving your project something real to test, share and improve.",
    images: [28, 29, 30, 31],
  },
  {
    id: "business-model", title: "Business Model", purpose: "Viability", color: "purple",
    summary: "Who pays, for what, and how your project becomes sustainable.",
    detail: "We challenge assumptions, explore revenue opportunities and ensure your idea has the foundations to grow.",
    images: [32, 33, 34, 35],
  },
  {
    id: "pitch-deck", title: "Pitch Deck", purpose: "Persuasion", color: "yellow",
    summary: "A story and slides that make juries and investors listen.",
    detail: "We structure your message to communicate value, demonstrate potential and leave a lasting impression.",
    images: [36, 37, 38, 39],
  },
  {
    id: "startup-label", title: "Startup Label Preparation", purpose: "Validation", color: "pink",
    summary: "A strong application file and a rehearsed pitch for the committee.",
    detail: "We guide you through the requirements, anticipate committee expectations and help you approach the evaluation with confidence.",
    images: [40, 41, 42, 43],
  },
] as const;

export const packs = [
  { id: "student", tag: "Student", title: "PFE to Prototype", text: "Graduate and prepare your Startup Label with a prototype, a file and a pitch.", icon: ["frame63.svg"], color: "yellow" },
  { id: "idea", tag: "Idea", title: "Idea to Business", text: "Test your idea, define your model and get a clear plan.", icon: ["vector1.svg", "group.svg"], color: "pink" },
  { id: "brand", tag: "Brand", title: "Brand Launch", text: "Name, identity and a brand kit ready to use.", icon: ["frame64.svg"], color: "yellow" },
  { id: "build", tag: "Build", title: "Startup MVP", text: "Prototype, MVP, landing page and pitch deck for your launch.", icon: ["frame65.svg"], color: "pink" },
  { id: "single-service", tag: "Single Service", title: "", text: "You know what you need? Pick it directly.", icon: ["vector2.svg", "group1.svg"], color: "yellow" },
] as const;

export const values = [
  { title: "Execution", text: "We deliver, not only advise.", icon: "exclude1.svg" },
  { title: "Accessibility", text: "Offers made for student and young founder budgets.", icon: "union1.svg" },
  { title: "Transparency", text: "Clear scope, clear deadlines, clear prices after diagnosis.", icon: "subtract.svg" },
];

export const faqs = [
  { question: "How much does it cost?", answer: "It depends on your goal and your stage. You get a clear quote after the diagnostic, with no surprise." },
  { question: "Will you do my graduation project for me?", answer: "No. We guide and co-build with you. The work remains yours." },
  { question: "How long does it take?", answer: "From two weeks for a single service to a few months for an MVP." },
  { question: "Can I start with just one service?", answer: "Yes. Many founders start with a logo, a pitch deck or a landing page." },
];
