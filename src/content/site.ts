/**
 * All user-facing copy. Paste-ready strings from Rio Version 2.
 * [CONFIRM: ...] markers stay visible for review. Do not invent replacements.
 * FK NOTE lines and the NOTES BLOCK were not pasted.
 */

export const brandName = "AutomatedBrands";

export const paidLinkDisclosure =
  "Paid link. AutomatedBrands earns a commission if you buy through it.";

export const meta = {
  titleTemplate: "%s | AutomatedBrands",
  home: {
    title: "AutomatedBrands | We Build Brands: Content and Websites",
    description: "AutomatedBrands is a done-for-you brand team. We build your content and your website together. Every AI creator is clearly labeled as AI.",
  },
  ugcContent: {
    title: "UGC and AI Content, Made for Your Brand | AutomatedBrands",
    description: "Short UGC-style videos for TikTok, Reels and Shorts. Made with clearly labeled AI creators, your own footage, or both. You approve every batch.",
  },
  webDesign: {
    title: "Web Design That Matches Your Content | AutomatedBrands",
    description: "Defined-scope websites with brand voice and copy support, built to sit alongside your content. Optional monthly Site Care. Start a project.",
  },
  work: {
    title: "Work: Real Projects, Plainly Described | AutomatedBrands",
    description: "Real projects, described by what was built. No invented results, no borrowed logos. See the work AutomatedBrands shows today.",
  },
  howItWorks: {
    title: "How It Works: Brief, Plan, Build, Approve | AutomatedBrands",
    description: "Four steps from brief to launch. You approve every piece before it goes live, and every AI creator is labeled as AI.",
  },
  contact: {
    title: "Start a Project | AutomatedBrands",
    description: "Tell AutomatedBrands what you need: content, a website or both. A short brief, then a call. No promises of results, leads or sales.",
  },
  disclosure: {
    title: "Disclosure: AI Creators and Paid Links | AutomatedBrands",
    description: "How AutomatedBrands labels AI creators and paid links, why AI creators never give reviews, and how we handle the details you send us.",
  },
};

export const og = {
  home: {
    kicker: "AUTOMATEDBRANDS",
    headline: "We Build Brands!",
    support: "Content and a website, built together.",
    alt: "AutomatedBrands. We Build Brands! Content and a website, built together.",
  },
  ugcContent: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Short videos, approved by you.",
    support: "Every AI creator is labeled as AI.",
    alt: "AutomatedBrands content. Short videos approved by you, with every AI creator labeled as AI.",
  },
  webDesign: {
    kicker: "AUTOMATEDBRANDS",
    headline: "A website that matches your content.",
    support: "Defined scope. Your brand voice.",
    alt: "AutomatedBrands web design. A website that matches your content.",
  },
  work: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Work, plainly described.",
    support: "What was built. No invented results.",
    alt: "AutomatedBrands work. Real projects described by what was built.",
  },
  howItWorks: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Brief. Plan. Build. Approve.",
    support: "You approve every piece.",
    alt: "AutomatedBrands process. Brief, plan, build, approve.",
  },
  contact: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Start a project.",
    support: "Content, a website or both.",
    alt: "Start a project with AutomatedBrands. Content, a website or both.",
  },
  disclosure: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Disclosure, in plain words.",
    support: "AI creators labeled. Paid links marked.",
    alt: "AutomatedBrands disclosure. AI creators are labeled and paid links are marked.",
  },
};

export const chrome = {
  skipToContent: "Skip to content",
  homeAria: "AutomatedBrands home",
  openNav: "Open menu",
  closeNav: "Close menu",
  primaryNavAria: "Primary navigation",
  mobileNavAria: "Mobile navigation",
  noJsNavAria: "Navigation without JavaScript",
  logoAlt: "AutomatedBrands",
};

export const nav = {
  links: [
    { label: "Content", href: "/ugc-content" },
    { label: "Web Design", href: "/web-design" },
    { label: "Work", href: "/work" },
    { label: "How It Works", href: "/how-it-works" },
  ],
  cta: { label: "Start a project", href: "/contact" },
};

export const cta = {
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "Get a brand audit", href: "/contact?service=audit" },
};

export const footer = {
  brandLine: "AutomatedBrands. Content and websites, built together.",
  founded: "Founded by Jonathan Ferrell.",
  links: [
    { label: "Content", href: "/ugc-content" },
    { label: "Web Design", href: "/web-design" },
    { label: "Work", href: "/work" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Contact", href: "/contact" },
    { label: "Disclosure", href: "/disclosure" },
  ],
  contact: "[CONFIRM: contact email]",
  copyright: "© 2026 AutomatedBrands. [CONFIRM: legal entity]",
};

export const calendar = {
  url: "",
  label: "Pick a time for a call [CONFIRM: calendar URL]",
};

export const creators = {
  aiBadge: "AI-generated creator. Fictional character.",
  items: [
    {
      id: "nora",
      name: "Nora",
      topic: "Courses",
      status: "pilot" as const,
      statusLabel: "Pilot creator, planned [CONFIRM: statuses]",
      line: "Explains courses and says plainly who each one is not for.",
      note: "",
    },
    {
      id: "tessa",
      name: "Tessa",
      topic: "AI tools and engagement",
      status: "pilot" as const,
      statusLabel: "Pilot creator, planned",
      line: "Shows one AI tool at a time and turns it into a question for viewers.",
      note: "",
    },
    {
      id: "maren",
      name: "Maren",
      topic: "CRM and automation explainers",
      status: "pending" as const,
      statusLabel: "On hold. Not active.",
      line: "Waits for the platform she explains to confirm in writing. No posts and no links until then. [CONFIRM: Maren wording]",
      note: "",
    },
    {
      id: "leila",
      name: "Leila",
      topic: "Affiliate marketing basics",
      status: "backup" as const,
      statusLabel: "Backup creator",
      line: "Explains how affiliate programs work and how to read the terms.",
      note: "",
    },
  ],
};

export type Creator = (typeof creators.items)[number];

export const home = {
  hero: {
    title: "We Build Brands!",
    subhead: "Content and a website, built together. Every AI creator is clearly labeled as AI. You approve every piece before it goes live.",
    primary: cta.primary,
    secondary: cta.secondary,
  },
  services: {
    title: "What we build",
    rows: [
      {
        name: "Brand Audit [CONFIRM: track names]",
        line: "We review your site, socials and content. You get a short recorded walkthrough, three content ideas and a one-page plan.",
        href: "/contact?service=audit",
        linkLabel: "Get a brand audit",
      },
      {
        name: "Content Engine",
        line: "A monthly batch of short videos, with scripts and hook variants. Labeled AI creators, your own footage, or both. You approve each batch.",
        href: "/ugc-content",
        linkLabel: "See content",
      },
      {
        name: "Site Build and Site Care",
        line: "A website built to a defined scope, with brand voice and copy support. Optional monthly care for hosting, updates and a check-in.",
        href: "/web-design",
        linkLabel: "See web design",
      },
      {
        name: "Brand Build",
        line: "Site Build and Content Engine under one kickoff and one shared calendar, with a quarterly refresh.",
        href: "/contact?service=both",
        linkLabel: "Ask about Brand Build",
      },
      {
        name: "Brand Club",
        line: "A hook bank, script and clip templates, a label checklist and a monthly group call. For brands that want to do some of it themselves.",
        href: "/contact",
        linkLabel: "Ask about Brand Club",
      },
    ],
  },
  selectedWork: {
    title: "Selected work",
    moreLabel: "See all work",
    moreHref: "/work",
  },
  howItWorks: {
    title: "How it works",
    moreLabel: "See the full process",
    moreHref: "/how-it-works",
    steps: [
      { label: "Brief", copy: "Tell us what you need and what you want it to do." },
      { label: "Plan", copy: "We review what you have and send a plan for your content, your site or both." },
      { label: "Build", copy: "We write, edit and design. Every AI creator is labeled as AI." },
      { label: "Approve", copy: "You approve every piece before it goes live." },
    ],
  },
  closing: {
    title: "Have a project in mind?",
    primary: cta.primary,
  },
};

export const ugcPage = {
  hero: {
    title: "Short videos. Approved by you before they go live.",
    subhead: "UGC-style videos for TikTok, Reels and Shorts, made with clearly labeled AI creators, your own footage, or both.",
    primary: { label: cta.primary.label, href: "/contact?service=content" },
  },
  whatWeMake: {
    title: "What we make",
    items: [
      { name: "Short videos", line: "Vertical videos built for TikTok, Instagram Reels and YouTube Shorts." },
      { name: "Scripts and hooks", line: "Script and hook variants for every video, written in your brand voice." },
      { name: "AI creator videos", line: "Videos presented by a labeled AI creator. The label is always on screen." },
      { name: "Your footage, edited", line: "Send us your own clips. We cut them into short videos." },
    ],
    under: "Delivered as a monthly batch. Each batch gets an approval round, and a monthly review keeps it on track. [CONFIRM: process promises]",
  },
  creators: {
    title: "Meet our AI creators",
    intro: "Four AI-generated creators. Each one is labeled as AI on its card and in any video it appears in.",
    labeling: "Every AI creator is labeled as AI. None gives a review or claims a result.",
    disclosureLabel: "Read the disclosure",
    disclosureHref: "/disclosure",
  },
  closing: {
    title: "Ready for your first batch?",
    primary: cta.primary,
    secondary: cta.secondary,
  },
};

export const webPage = {
  hero: {
    title: "A website that matches your content.",
    subhead: "Defined-scope websites, built in your brand voice and launched with support.",
    primary: { label: cta.primary.label, href: "/contact?service=web" },
  },
  whatWeBuild: {
    title: "What we build",
    items: [
      { name: "Websites", line: "The page count and revision rounds are set before we start." },
      { name: "Landing pages and funnels", line: "Focused pages for one offer and one action." },
      { name: "Brand voice and copy", line: "Copy support so the site sounds like your content." },
      { name: "Launch support", line: "We help you get it live and check it once it is." },
    ],
    care: "Optional Site Care: monthly hosting, updates and a check-in. [CONFIRM: process promises]",
  },
  work: {
    title: "Web design work",
    moreLabel: "See all work",
    moreHref: "/work",
  },
  closing: {
    title: "Need a site that fits?",
    primary: cta.primary,
    secondary: cta.secondary,
  },
};

export const workPage = {
  title: "Work",
  intro: "Real projects, described by what was built. This page shows one today.",
  liveLabel: "Visit the live site [CONFIRM: work card details and link]",
  closing: {
    title: "Want your project on this page?",
    primary: cta.primary,
  },
};

export const visibleWork = [
  {
    id: "jonathanferrell",
    category: "Personal brand website",
    name: "jonathanferrell.com",
    bullets: [
      "Home, About, Speaking, Services, Work and Contact pages in one site",
      "A Speaking page with event photos",
      "A questions section on the home page",
    ],
    href: "https://jonathanferrell.com",
    linkLabel: "Visit the live site [CONFIRM: work card details and link]",
  },
] as const;

/**
 * Hidden until Jonathan confirms naming clients. Not rendered on any page.
 * Two held candidates from the brief are omitted entirely (salon 404, and a
 * mortgage site that also 404s).
 */
export const hiddenWork = [
  // [CONFIRM: can /work show Cuantico work?]
  {
    id: "momentum-builder",
    category: "Event app",
    name: "Momentum Builder App",
    note: "Cuantico client. Hidden pending Jonathan OK to name the client.",
    href: "https://event-beast.vercel.app",
  },
  {
    id: "quote-engine",
    category: "Private app",
    name: "Quote Engine",
    note: "Private client mortgage quoting application. Hidden pending Jonathan OK. Probably not showable.",
    href: "",
  },
  {
    id: "dscr-empire",
    category: "Mortgage site",
    name: "DSCR Empire",
    note: "Park Cities Lending mortgage site. Hidden pending Jonathan OK. Mortgage guardrails apply.",
    href: "https://dscrempire.com",
  },
  {
    id: "level-up-mortgage",
    category: "Mortgage site",
    name: "Level Up Mortgage Lending",
    note: "Park Cities Lending mortgage site. Hidden pending Jonathan OK. Do not use a hero screenshot. Rate trigger language on the live site.",
    href: "https://levelupmtglending.com",
  },
  {
    id: "ten-min-heloc",
    category: "Mortgage site",
    name: "10MinHELOC",
    note: "Park Cities Lending HELOC site. Hidden pending Jonathan OK. Mortgage guardrails apply.",
    href: "https://www.10minheloc.com",
  },
] as const;

export const howPage = {
  title: "How it works",
  intro: "Four steps. You approve every piece before it goes live.",
  steps: [
    { label: "Brief", copy: "Send a short brief: what you need, who you are and what you want it to do." },
    { label: "Plan", copy: "We review what you already have and send a plan for your content, your site or both." },
    { label: "Build", copy: "We write, edit and design. Every AI creator is labeled as AI." },
    { label: "Approve", copy: "You approve every piece before it goes live. Nothing publishes without your yes." },
  ],
  after: {
    title: "What happens after you book",
    lines: [
      "We review your site, your socials and any content you already have.",
      "The call covers what you need, what we would build and how we would work together.",
      "What we do not promise: results, leads or sales. We build the content and the site. What happens after they go live depends on your market and your offer.",
    ],
  },
  closing: {
    title: "Ready to send your brief?",
    primary: cta.primary,
  },
};

export const contactPage = {
  title: "Start a project",
  intro: "Five short questions. Tell us what you need and we will take it from there.",
  emailLine: "Prefer email? Write to [CONFIRM: contact email].",
};

export const disclosurePage = {
  title: "Disclosure",
  intro: "",
  updated: "[CONFIRM: date at publish]",
  sections: [
    {
      title: "AI creators are labeled AI",
      text: "The creators in our showcase, AI creators Nora, Tessa, Maren and Leila, are fictional, AI-generated characters. None is a real person. Each is labeled as AI on its card and in any video it appears in. An AI creator never says she used a product and never claims a result. Maren is on hold and not active. When an AI creator points to a course sold by the team behind AutomatedBrands, the video says: AutomatedBrands is made by the team that sells this course. [CONFIRM: counsel review, own-product line]",
    },
    {
      title: "Paid links",
      text: "",
      paidLine: paidLinkDisclosure,
      after: "No paid link appears on this site today. If one ever does, this line sits next to it.",
    },
    {
      title: "No fake reviews",
      text: "AI creators never give reviews or testimonials. A fictional character has no experience to report. If we ever show a customer's words, they will be that customer's own, shown with written permission and with any connection to us stated next to them. This site shows none today.",
    },
    {
      title: "Form information",
      text: "The project brief form asks for your name, email, business details and goal. We use them only to reply about your project. We do not sell them. [CONFIRM: privacy page]",
    },
    {
      title: "Corrections",
      text: "See a missing label or a claim that does not hold up? Write to [CONFIRM: contact email] and we will fix it.",
    },
  ],
};

export const notFound = {
  title: "That page is not here.",
  body: "It may have moved. Here are two ways back.",
  home: "Go to the home page",
  homeHref: "/",
  project: "Start a project",
  projectHref: "/contact",
};

export const serviceOptions = [
  { value: "content", label: "Content" },
  { value: "web", label: "Website" },
  { value: "both", label: "Both" },
  { value: "audit", label: "Brand audit" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const aiComfortOptions = [
  "Yes",
  "Only our own footage",
  "Not sure",
] as const;

export const forms = {
  project: {
    kind: "project" as const,
    heading: "Your project brief",
    intro: "",
    needLabel: "What do you need?",
    needPlaceholder: "Choose one",
    needConfirm: "[CONFIRM: track names]",
    needError: "Choose the option that fits best.",
    companyLabel: "Business name and website",
    companyPlaceholder: "Your business name and web address",
    companyError: "Add your business name.",
    nameLabel: "Your name",
    namePlaceholder: "First and last name",
    nameError: "Add your name.",
    emailLabel: "Email",
    emailPlaceholder: "you@yourbusiness.com",
    emailError: "Enter a valid email address, like name@company.com.",
    goalLabel: "Your main goal, in one sentence",
    goalPlaceholder: "What should this project do for your brand?",
    goalError: "Add one sentence about your goal, at least 20 characters.",
    aiLabel: "Are you comfortable with AI creators that are clearly labeled as AI?",
    aiPlaceholder: "Choose one",
    aiError: "Choose one so we can plan the right way.",
    consent: "Yes, you can email me about this project. I can unsubscribe any time.",
    consentError: "Tick the box so we know it is okay to email you.",
    privacy: "We use your details only to reply about your project. We do not sell them. [CONFIRM: privacy page]",
    submit: "Prepare my email",
    sending: "Sending",
    failure: "Something went wrong and your brief was not sent. Please try again in a minute.",
    confirmation: "Your message is ready, [first name]. Nothing has been sent yet. Open the draft in your email app and press send.",
    openDraft: "Open email draft",
  },
};

export const emailCopy = {
  projectSubject: "AutomatedBrands project brief",
  greeting: "Hi Jonathan,",
  projectIntent: "I would like to start a project with AutomatedBrands.",
  nameLabel: "Name:",
  emailLabel: "Email:",
  companyLabel: "Business name and website:",
  needLabel: "What I need:",
  goalLabel: "Main goal:",
  aiLabel: "Labeled AI creators:",
  notProvided: "Not provided",
  preparedOn: "Prepared on the AutomatedBrands website.",
};

export const publicRoutes = [
  "/",
  "/ugc-content",
  "/web-design",
  "/work",
  "/how-it-works",
  "/contact",
  "/disclosure",
] as const;

export const oldModelRoutes = [
  "/partners",
  "/partners/distribution",
  "/partners/opportunities",
  "/build-with-us",
] as const;

export const droppedV1Routes = ["/personas", "/waitlist"] as const;

export const safetyNetRoutes = ["/packages", "/pricing"] as const;
