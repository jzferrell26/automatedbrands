/**
 * All user-facing copy. Paste-ready strings from Rio Version 1.
 * [CONFIRM: ...] markers stay visible for review. Do not invent replacements.
 */

export const brandName = "AutomatedBrands";

export const paidLinkDisclosure =
  "Paid link. AutomatedBrands earns a commission if you buy through it.";

export const meta = {
  titleTemplate: "%s | AutomatedBrands",
  home: {
    title: "AutomatedBrands | Labeled AI Hosts for Courses and AI Tools",
    description: "AutomatedBrands is building a team of fictional AI hosts for courses, AI tools and affiliate basics. Every host is labeled AI. No fake reviews or results.",
  },
  personas: {
    title: "Meet the AI Hosts: Nora, Tessa, Maren, Leila | AutomatedBrands",
    description: "Four fictional AI hosts, one topic each. See what each AI host does, what she never does and where she stands today. None is a real person.",
  },
  waitlist: {
    title: "Persona Kit Waitlist for Labeled AI Hosts | AutomatedBrands",
    description: "Join the Persona Kit waitlist. No sale, no price, no payment. A planned set of checklists for building one labeled AI host for your business.",
  },
  disclosure: {
    title: "AI Host and Paid Link Disclosure | AutomatedBrands",
    description: "How AutomatedBrands labels its AI hosts, paid links and its own courses. Every host is AI-generated. No fake reviews and no results claims.",
  },
};

export const og = {
  home: {
    kicker: "AUTOMATEDBRANDS",
    headline: "AI hosts. Labeled AI.",
    support: "Courses. AI tools. Affiliate basics. No fake people.",
    footer: "Every host is AI-generated. Not a real person.",
    alt: "AutomatedBrands. AI hosts, labeled AI. Every host is AI-generated and not a real person.",
  },
  personas: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Meet the AI hosts.",
    support: "Four fictional hosts. One topic each. All labeled AI.",
    footer: "Every host is AI-generated. Not a real person.",
    alt: "Meet the AutomatedBrands AI hosts. All four are fictional, AI-generated and labeled.",
  },
  waitlist: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Persona Kit waitlist.",
    support: "No sale. No price. No payment.",
    footer: "Every host is AI-generated. Not a real person.",
    alt: "AutomatedBrands Persona Kit waitlist. No sale, no price, no payment.",
  },
  disclosure: {
    kicker: "AUTOMATEDBRANDS",
    headline: "Disclosure, in plain words.",
    support: "AI hosts. Paid links. No fake reviews.",
    footer: "Every host is AI-generated. Not a real person.",
    alt: "AutomatedBrands disclosure. AI hosts are labeled, paid links are marked and no host gives reviews.",
  },
};

export const chrome = {
  skipToContent: "Skip to content",
  homeAria: "AutomatedBrands home",
  openNav: "Open navigation",
  closeNav: "Close navigation",
  primaryNavAria: "Primary navigation",
  mobileNavAria: "Mobile navigation",
  noJsNavAria: "Navigation without JavaScript",
};

export const strip = {
  text: "Every host on this site is AI-generated. Not a real person. Always labeled.",
  link: "How we label",
  href: "/disclosure",
};

export const nav = {
  links: [
    { label: "AI hosts", href: "/personas" },
    { label: "Waitlist", href: "/waitlist" },
    { label: "Disclosure", href: "/disclosure" },
  ],
  cta: { label: "Join the waitlist", href: "/waitlist" },
};

export const footer = {
  line1: "AutomatedBrands",
  line2: "Founded by Jonathan Ferrell.",
  line3: "Every host on this site is a fictional, AI-generated persona. Not a real person.",
  line4: paidLinkDisclosure,
  line5: "This line marks any paid link that ever appears on a post or page. No host has a paid link today.",
  links: [
    { label: "AI hosts", href: "/personas" },
    { label: "Persona Kit waitlist", href: "/waitlist" },
    { label: "Disclosure", href: "/disclosure" },
  ],
  privacy: "Privacy [CONFIRM: privacy page and link]",
  contact: "[CONFIRM: contact email]",
  copyright: "© 2026 AutomatedBrands. [CONFIRM: legal entity name]",
};

export const personas = {
  aiBadge: "AI-generated host. Not a real person.",
  items: [
    {
      id: "nora",
      name: "Nora",
      topic: "Courses",
      status: "pilot" as const,
      statusLabel: "Pilot host, planned",
      homeLine: "Explains courses and says who each one is not for.",
      homeLink: "See Nora's full card (AI host)",
      audience: "Operators and agency owners who know they need AI but have no system, and are deciding which course fits.",
      does: "Explains what a course covers, who it fits and who it does not. Asks one question in every video. Stays honest about who should skip a course.",
      never: "Says she took, finished or loved a course. Reads or retells a student's words. Quotes results, reviews or income. Uses a countdown that is not real.",
      doesLabel: "What AI host Nora does",
      neverLabel: "What she never does",
      knowThis: "AI host Nora points to courses sold by the team behind AutomatedBrands. When she does, the video says: AutomatedBrands is made by the team that sells this course. [CONFIRM: own-product line wording and course names]",
      note: "One of two hosts planned for a 30-day pilot. [CONFIRM: Jonathan has approved Nora and Tessa for the pilot]",
    },
    {
      id: "tessa",
      name: "Tessa",
      topic: "AI tools and engagement",
      status: "pilot" as const,
      statusLabel: "Pilot host, planned",
      homeLine: "One AI tool, one real screen recording, one question for you.",
      homeLink: "See Tessa's full card (AI host)",
      audience: "Curious small-business owners who scroll for one quick, usable idea.",
      does: "Shows one AI tool at a time with a real screen recording. Runs polls. Sorts myth from fact with a dated source on screen. Turns each video into a question you can answer in the comments.",
      never: "Says she tried, tested or loves a tool. Names a favorite. Invents comments or plants questions. Pretends someone is typing live.",
      doesLabel: "What AI host Tessa does",
      neverLabel: "What she never does",
      knowThis: "When a host's account answers comments, the replies are written by people on the team and signed \"AutomatedBrands team.\" [CONFIRM: applies to every host]",
      note: "One of two hosts planned for a 30-day pilot. [CONFIRM: pilot approval, same as Nora]",
    },
    {
      id: "maren",
      name: "Maren",
      topic: "CRM and automation explainers",
      status: "pending" as const,
      statusLabel: "Pending. Not active.",
      homeLine: "On hold until the platform she explains answers in writing.",
      homeLink: "See Maren's full card (AI host)",
      audience: "Agency owners and small-business owners who are new to a CRM and automation platform or comparing options.",
      does: "Explain what a feature does and how to set it up, from the platform's own documentation or a real recording by the team, with the page and date on screen.",
      never: "Say she uses the platform. Give an opinion as a user. Claim results, revenue or time saved. Offer discounts or bonuses.",
      doesLabel: "What AI host Maren will do, once approved",
      neverLabel: "What she will never do",
      knowThis: "She stays off until the platform she explains confirms in writing that an AI-labeled host may promote its partner program. Until then she has no posts and no links. [CONFIRM: say this publicly, and keep the platform unnamed]",
      note: "If a link that pays AutomatedBrands is ever attached to her content, it will carry this line: Paid link. AutomatedBrands earns a commission if you buy through it.",
    },
    {
      id: "leila",
      name: "Leila",
      topic: "Affiliate marketing basics",
      status: "backup" as const,
      statusLabel: "Backup host",
      homeLine: "Reads the fine print so you do not have to guess.",
      homeLink: "See Leila's full card (AI host)",
      audience: "Freelancers, creators and side-hustlers weighing affiliate programs, and affiliates who have never read the terms.",
      does: "Explains in general how affiliate payouts work, what a disclosure is and how to read a program's terms, with the page and date on screen. She says it is general information, not legal advice.",
      never: "Says she earns, earned or will earn money. Shows payouts, dashboards or earnings. Talks about passive income. Acts as a lawyer or says a specific post is compliant.",
      doesLabel: "What AI host Leila does",
      neverLabel: "What she never does",
      knowThis: "A backup. She can step in as the second pilot host if the plan changes. Nothing is scheduled.",
      note: "",
    },
  ],
};

export type Persona = (typeof personas.items)[number];

export const home = {
  hero: {
    eyebrow: "AutomatedBrands",
    title: "AI hosts. Labeled AI. Every single time.",
    subhead: "AutomatedBrands is building a small team of fictional AI hosts for short, creator-style videos about courses, AI tools and affiliate basics. They never pose as real people. They never fake a review. They never claim a result.",
    primary: { label: "Join the Persona Kit waitlist", href: "/waitlist" },
    secondary: { label: "Meet the AI hosts", href: "/personas" },
    status: "In preparation. No host accounts are live yet. [CONFIRM: OK to state this publicly, and who updates it at launch?]",
  },
  whatWeMake: {
    title: "What the AI hosts will cover",
    intro: "AutomatedBrands is building short, creator-style videos hosted by fictional AI personas. Each host owns one topic: courses, AI tools, CRM and automation, or affiliate basics. Every video carries its AI label, and every claim comes with a real source or a real screen recording.",
    items: [
      {
        title: "Courses",
        copy: "AI host Nora explains courses sold by the team behind AutomatedBrands. Who each one fits. Who it does not. [CONFIRM: course names, if Jonathan wants them listed]",
      },
      {
        title: "AI tools and engagement",
        copy: "AI host Tessa shows one AI tool at a time, runs polls and sorts myth from fact, with the source on screen.",
      },
      {
        title: "CRM and automation explainers",
        copy: "AI host Maren explains how CRM and automation features work. She sticks to the platform's own documentation. On hold. Not active.",
      },
      {
        title: "Affiliate basics",
        copy: "AI host Leila explains how affiliate programs work in general and how to read the fine print. Backup host.",
      },
    ],
    neverTitle: "What the AI hosts will never do",
    never: [
      "Say they used, tried or loved a product.",
      "Give a review, a testimonial or a result.",
      "Promise income, leads or sales.",
      "Pose as a real person or a credentialed expert.",
      "Hide or delete a comment that calls them AI.",
    ],
  },
  personaSection: {
    title: "Meet the AI hosts",
    intro: "Four fictional AI hosts. One topic each. Each card says what she does, what she never does and where she stands today.",
    button: "See all four AI hosts",
    href: "/personas",
  },
  howItWorks: {
    title: "How every AI host video gets made",
    intro: "Six steps. The same six for every host. None of them is skipped.",
    steps: [
      {
        title: "Pick the topic",
        copy: "Each host owns one topic. A person on the team chooses the angles before anything is written.",
      },
      {
        title: "Write for a presenter",
        copy: "Scripts are written for a presenter, not a customer. A host explains, shows and asks. She never says \"I used it.\"",
      },
      {
        title: "Build the host from words",
        copy: "Each host has one fixed look, described in words. No real person's photo is used as a reference.",
      },
      {
        title: "Show real proof",
        copy: "Every video includes something real on screen: a screen recording, a source or a terms page, with the date.",
      },
      {
        title: "Label it everywhere",
        copy: "The AI label goes in the video, the bio, the caption and the platform's AI setting.",
      },
      {
        title: "A person signs off",
        copy: "Nothing goes out until a person on the team checks the label, the sources, the claims and any paid-link line.",
      },
    ],
    closing: "No fake engagement either. Hosts never like, reply to or tag each other, and comments come from real people.",
  },
  waitlistCta: {
    title: "Want your own labeled AI host? Join the Persona Kit waitlist.",
    intro: "The Persona Kit is a planned set of checklists and worksheets for building one labeled AI host for your business. It is not for sale. There is no price and nothing to buy. The waitlist shows whether anyone wants it. [CONFIRM: Kit description approved for public, license check still open]",
    body: "Joining takes your first name, your email and your business type. That is all.",
    pushAway: "If you want a promise of leads or sales, skip this. Nobody can honestly make one.",
    button: "Join the Persona Kit waitlist",
    href: "/waitlist",
  },
  personaTeams: {
    title: "Persona teams for your business",
    intro: "Some businesses want AI hosts of their own. AutomatedBrands is exploring a labeled AI host team that explains a business's offers and answers common questions in short videos. It is not open yet. Nothing is for sale, and no price exists. [CONFIRM: promise wording approved for public]",
    line2: "It will not promise you leads, sales or income. Every host would be labeled AI.",
    line3: "Not open to mortgage or real estate businesses right now. [CONFIRM: say this publicly?]",
    button: "Tell us about your business",
    href: "#business-form",
    microcopy: "A note, not an order. Nothing is for sale yet.",
  },
  disclosure: {
    title: "Disclosure, in plain words",
    items: [
      {
        title: "AI hosts",
        text: "Every host on this site is a fictional, AI-generated persona. None is a real person.",
      },
      {
        title: "Paid links",
        text: "If a post or page ever carries a link that pays AutomatedBrands, it says:",
        paidLine: paidLinkDisclosure,
        small: "No host has a paid link today.",
      },
      {
        title: "Our own courses",
        text: "When an AI host points to a course sold by the team behind AutomatedBrands, the video says so: AutomatedBrands is made by the team that sells this course. [CONFIRM: own-product line wording]",
      },
      {
        title: "No testimonials from hosts",
        text: "A fictional host has no experience to report. She never gives a review, a testimonial or a result.",
      },
    ],
    more: "Read the full disclosure",
    href: "/disclosure",
  },
  faq: {
    title: "Questions people ask",
    items: [
      {
        question: "What is AutomatedBrands?",
        answer: "AutomatedBrands is a company building a small team of fictional AI hosts for short, creator-style videos. Each host covers one topic, such as courses, AI tools, CRM and automation, or affiliate basics. Every host is labeled AI everywhere she appears. Founded by Jonathan Ferrell.",
      },
      {
        question: "Are the hosts real people?",
        answer: "No. Every host is a fictional, AI-generated persona. None is a real person, and none is built from a real person's photo. Each one says so near the start of every video, in the profile bio, in the caption and in the platform's AI label setting where one exists.",
      },
      {
        question: "Do the AI hosts use the products they talk about?",
        answer: "No. A host is a presenter, not a customer. She never says she used, tried, switched to or loves a product. She explains what a product does from its own documentation or a real screen recording, with the source and date on screen.",
      },
      {
        question: "What does \"Paid link\" mean?",
        answer: "If a post or page carries a link that pays AutomatedBrands when you buy, it says so in plain text. The line reads: \"Paid link. AutomatedBrands earns a commission if you buy through it.\" No host carries a paid link today.",
      },
      {
        question: "Can I buy the Persona Kit?",
        answer: "Not yet. The Persona Kit is a planned set of checklists and worksheets for building one labeled AI host. Right now there is only a waitlist. There is no price, no checkout and no payment form. Joining costs nothing and commits you to nothing.",
      },
      {
        question: "Can my business get its own AI host team?",
        answer: "Not yet. It is not open, and nothing is for sale. You can tell us about your business, and we will email you if that changes. Mortgage and real estate businesses are not being accepted right now. No one is promised leads or sales. [CONFIRM: say the exclusion publicly?]",
      },
      {
        question: "Will AI hosts get me leads or sales?",
        answer: "AutomatedBrands makes no such promise, and no one honestly can. A labeled AI host publishes explainer and engagement videos. Whether anyone watches, clicks or buys depends on many things outside our control. Be wary of any page that guarantees leads, sales or income from an AI host.",
      },
      {
        question: "Are any AI host accounts live?",
        answer: "No. AutomatedBrands is preparing its first hosts, and no host accounts or posts are live yet. When that changes, this site will list each host's real accounts. Until then, treat any account that claims to be an AutomatedBrands host with caution. [CONFIRM: update at launch]",
      },
    ],
  },
};

export const personasPage = {
  title: "Meet the AI hosts. All four are labeled AI.",
  intro: "AutomatedBrands is building four fictional AI hosts. Each one owns one topic and follows the same rules: she is labeled AI, she never claims personal experience, and every claim she makes comes with a real source or a real recording. None is a real person.",
  status: "In preparation. No host accounts are live yet. [CONFIRM: same as landing]",
  audienceLabel: "Who it is for",
  knowThisLabel: "Know this",
  whyHoldLabel: "Why she is on hold",
  paidLinksLabel: "Paid links",
  statusNoteLabel: "Status note",
  pilotNoteLabel: "Pilot note",
  rules: {
    title: "The same rules for every AI host",
    items: [
      "Labeled AI in every video, bio and caption.",
      "Presenter voice only. No \"I used it\" and no \"in my experience.\"",
      "No results, savings or income, spoken, shown or implied.",
      "A real source or a real recording on screen, with the date.",
      "Paid links carry this line: Paid link. AutomatedBrands earns a commission if you buy through it.",
      "No fake engagement. Hosts never like, reply to or tag each other.",
    ],
    disclosure: "Read the full disclosure",
    disclosureHref: "/disclosure",
    waitlist: "Join the Persona Kit waitlist",
    waitlistHref: "/waitlist",
  },
};

export const waitlistPage = {
  title: "Join the Persona Kit waitlist.",
  subhead: "A planned set of checklists and worksheets for building one labeled AI host for your business. Not for sale. No price. No payment. [CONFIRM: Kit description approved for public]",
  status: "This is a waitlist only. Nothing is being sold.",
  joiningTitle: "What you are joining",
  joining: "The Persona Kit waitlist is a list, not a purchase. You give your first name, your email and your business type. We email you when there is real news about the Kit. We do not charge you, and we never ask for payment details here.",
  plannedTitle: "What the Kit is planned to be",
  planned: "Step-by-step checklists and worksheets for planning one labeled AI host: choosing a topic, writing a script that stays honest, and checking labels and claims before anything goes out. [CONFIRM: contents approved for public]",
  skipTitle: "Who should skip it",
  skip: [
    "Anyone who wants a promise of leads, sales or income.",
    "Anyone who wants to hide that a host is AI.",
    "Mortgage and real estate businesses, for now. [CONFIRM: say this publicly?]",
  ],
  nextTitle: "What happens next",
  next: "Nothing, until there is something real to tell you. When there is, you get one email. You can unsubscribe from it any time.",
  smallPrint: "Every AI host mentioned on this site is a fictional, AI-generated persona. Paid link line, if one ever applies: Paid link. AutomatedBrands earns a commission if you buy through it.",
};

export const disclosurePage = {
  title: "Disclosure: AI hosts, paid links and who is behind this.",
  intro: "AutomatedBrands is building fictional AI hosts for short videos. This page lists the rules every host follows. Every host is labeled AI. No host gives a review or claims a result. Any paid link is marked in plain text. Founded by Jonathan Ferrell.",
  updated: "This page describes AutomatedBrands' own rules. It is not legal advice. Last updated: [CONFIRM: date at publish]",
  sections: [
    {
      title: "Every host is AI",
      text: "Every host on this site is a fictional, AI-generated persona. None is a real person, and none is built from a real person's photo. The label appears:",
      list: [
        "In the video, near the start.",
        "In the profile bio.",
        "In the caption.",
        "In the platform's AI-content setting, wherever one exists.",
      ],
      line: "The four hosts are Nora, Tessa, Maren and Leila. All four are AI-generated hosts.",
    },
    {
      title: "Paid links",
      text: "If a post or page carries a link that pays AutomatedBrands when you buy, it carries this line, in plain text:",
      paidLine: paidLinkDisclosure,
      after: "No host carries a paid link today. The host who would explain a partner program, AI host Maren, is on hold.",
    },
    {
      title: "Courses sold by the team behind AutomatedBrands",
      text: "Some hosts point to courses sold by the same team that makes AutomatedBrands. When one does, the video says: AutomatedBrands is made by the team that sells this course. That is an own-product line, not a paid-link line. [CONFIRM: own-product line wording]",
    },
    {
      title: "No testimonials from AI hosts",
      text: "A fictional host has no experience to report. She never gives a review, a testimonial or a result. This site shows no customer testimonials and no results today. If it ever does, the words will be the customer's own, shown with written permission, with any connection to AutomatedBrands stated next to them.",
    },
    {
      title: "What an AI host never does",
      list: [
        "Says she used, tried, switched to or loves a product.",
        "Claims income, savings, time saved, leads or sales.",
        "Poses as a real person, an employee or a credentialed expert.",
        "Likes, replies to or tags another AI host.",
        "Hides or deletes a reply that says she is AI.",
      ],
    },
    {
      title: "Comments and replies",
      text: "When a host's account answers a comment, the reply is written by a person on the team and signed \"AutomatedBrands team.\" A host never pretends someone is typing live. [CONFIRM: applies to every host]",
    },
    {
      title: "Who is behind AutomatedBrands",
      text: "Founded by Jonathan Ferrell.",
    },
    {
      title: "Corrections and questions",
      text: "See a label missing or a claim that does not hold up? Tell us at [CONFIRM: contact email] and we will fix it.",
    },
  ],
};

export const notFound = {
  title: "That page is not here.",
  body: "It may have moved, or it may never have existed. The AI hosts and the Persona Kit waitlist are still easy to find.",
  hosts: "Meet the AI hosts",
  hostsHref: "/personas",
  home: "Go to the home page",
  homeHref: "/",
};

export const businessTypes = [
  "Course or coaching",
  "Agency or consultancy",
  "Software or online tool",
  "Local service business",
  "Online store or product brand",
  "Something else",
  "Mortgage or lending",
  "Real estate",
] as const;

export const restrictedTypes = ["Mortgage or lending", "Real estate"] as const;

export const forms = {
  waitlist: {
    kind: "waitlist" as const,
    heading: "Join the Persona Kit waitlist",
    intro: "First name, email, business type. No payment. No price. Nothing for sale.",
    nameLabel: "First name",
    namePlaceholder: "Your first name",
    nameError: "Add your first name.",
    emailLabel: "Email",
    emailPlaceholder: "you@yourbusiness.com",
    emailError: "Enter a valid email address, like name@company.com.",
    typeLabel: "What kind of business do you run?",
    typePlaceholder: "Choose one",
    typeConfirm: "[CONFIRM: option list]",
    typeError: "Choose the option that fits your business best.",
    consent: "Yes, email me about the Persona Kit waitlist. I can unsubscribe any time.",
    consentError: "Tick the box so we know it is okay to email you.",
    privacy: "We use your details only to tell you about the Persona Kit. We do not sell them. [CONFIRM: true, and privacy page link]",
    submit: "Prepare my email",
    restrictedNotice: "Thanks for being straight with us. AutomatedBrands is not taking mortgage or real estate businesses right now, so we cannot add you to this list. [CONFIRM: block the submit, or accept and hold quietly?]",
    confirmation: "Your message is ready, [first name]. Nothing has been sent or saved yet. Open the draft in your email app and press send to join the list.",
    openDraft: "Open email draft",
  },
  inquiry: {
    kind: "inquiry" as const,
    heading: "Tell us about your business",
    intro: "A few details. This is a note, not an order and not a quote. Nothing is for sale yet, and there is no price.",
    nameLabel: "Your name",
    namePlaceholder: "First and last name",
    nameError: "Add your name.",
    emailLabel: "Work email",
    emailPlaceholder: "you@yourbusiness.com",
    emailError: "Enter a valid email address, like name@company.com.",
    companyLabel: "Business name or website (optional)",
    companyPlaceholder: "Your business name or web address",
    typeLabel: "What kind of business is it?",
    typePlaceholder: "Choose one",
    typeConfirm: "[CONFIRM: option list]",
    typeError: "Choose the option that fits your business best.",
    detailLabel: "What would you want an AI host to explain?",
    detailPlaceholder: "An offer, a process, or the questions your customers keep asking",
    detailHint: "Keep it at the business level. Please do not include customer details or anything confidential.",
    detailError: "Tell us a little more, at least 20 characters.",
    extraLabel: "Anything else we should know? (optional)",
    extraPlaceholder: "Timing, tools you use, rules your industry has",
    consent: "Yes, email me about this. I can unsubscribe any time.",
    consentError: "Tick the box so we know it is okay to email you.",
    privacy: "We use your details only to reply about this. We do not sell them. [CONFIRM: true, and privacy page link]",
    submit: "Prepare my email",
    restrictedNotice: "Thanks for being straight with us. AutomatedBrands is not taking mortgage or real estate businesses right now. [CONFIRM: block the submit, or accept and hold quietly?]",
    confirmation: "Your message is ready, [first name]. Nothing has been sent yet. Open the draft in your email app and press send.",
    openDraft: "Open email draft",
  },
};

export const emailCopy = {
  waitlistSubject: "AutomatedBrands waitlist",
  inquirySubject: "AutomatedBrands persona team inquiry",
  greeting: "Hi Jonathan,",
  waitlistIntent: "I would like to join the AutomatedBrands Persona Kit waitlist.",
  inquiryIntent: "I would like to inquire about a persona team for my business.",
  nameLabel: "Name:",
  emailLabel: "Email:",
  companyLabel: "Business name or website:",
  typeLabel: "Business type:",
  detailLabel: "What would you want an AI host to explain?",
  extraLabel: "Anything else:",
  notProvided: "Not provided",
  preparedOn: "Prepared on the AutomatedBrands website.",
};

export const publicRoutes = ["/", "/personas", "/waitlist", "/disclosure"] as const;

export const oldModelRoutes = [
  "/partners",
  "/partners/distribution",
  "/partners/opportunities",
  "/build-with-us",
] as const;
