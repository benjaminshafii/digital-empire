export const ZERO_FINANCE_CONTENT = {
  dollars: {
    hero: {
      badge: "Personal Website",
      headline: {
        prefix: "Crypto",
        highlight: "Builder",
        suffix: "& Founder",
      },
      description:
        "I'm Ben. I've been working in crypto since 2018. Started as a developer, then moved into product and now I'm a founder. I'm currently building 0.finance, an insured savings account for businesses.",
      sub: "Scroll down to see what I've built.",
      subLink: "#work",
      cta: {
        primary: "View Work →",
        secondary: "Contact Me",
      },
      image: "/hero-raw.png",
      imageCaption: "Fig 1. Getting ready to ship crypto apps in 2018",
    },
    features: {
      title: "Selected Work",
      subtitle: "Case Studies",
      items: [
        {
          role: "Founder",
          year: "2025",
          title: "0.finance",
          url: "https://0.finance",
          logo: "https://www.0.finance/_next/image?url=%2Fnew-logo-bluer.png&w=48&q=75",
          previewImage: "/preview-0finance.png",
          desc: "Insured savings account for businesses. Non-custodial yield aggregator with on-chain insurance. Secured pre-seed funding.",
        },
        {
          role: "Founding Engineer",
          year: "2023",
          title: "Gnosis Pay",
          url: "https://gnosispay.com",
          logo: "/gnosispay-logo.svg",
          previewImage: "/preview-gnosispay.png",
          desc: "Built the consumer dashboard for the world's first stablecoin-backed debit card. Now powering ~$100M in transaction volume.",
        },
        {
          role: "Director of Apps",
          year: "2018",
          title: "Request Network",
          url: "https://request.network",
          logo: "https://cryptologos.cc/logos/request-req-logo.png",
          previewImage: "/preview-request.png",
          desc: "Led the Apps team building payment protocol tooling. Shipped type-safe SDKs and gas-optimized batching.",
        },
        {
          role: "Founder",
          year: "2024",
          title: "Note Companion",
          url: "https://www.notecompanion.ai/",
          logo: "https://www.notecompanion.ai/_next/image?url=%2Fnotecompanion.png&w=64&q=75",
          previewImage: "/preview-notecompanion.png",
          desc: "AI-powered document organizer for Obsidian. Built and sold as a micro-SaaS.",
        },
      ],
    },
    howItWorks: {
      title: "Product Philosophy",
      subtitle: "Why > How",
      steps: [
        {
          id: "1",
          title: "Customer Obsession",
          desc: "Crypto and AI allow us to ship faster than ever, shifting focus from 'how' to 'why'. I spend time with customers to understand their drivers, not just their requests.",
        },
        {
          id: "2",
          title: "Right Abstractions",
          desc: "DeFi will replace TradFi bit by bit. My focus is creating the right level of abstraction for each user—transforming programmable money into meaningful business tools like complex escrow or automated vaults.",
        },
        {
          id: "3",
          title: "Taste & Metrics",
          desc: "Decisions are taste-based bets measured against rigorous metrics. I strive for 'hard to vary' solutions—neat answers to specific problems that often have unexpected reach.",
        },
      ],
    },
    footer: {
      tagline: "Let's Build Together",
      desc: "Currently building 0.finance. Always open to interesting conversations.",
      cta: "Say Hi →",
    },
  },
};

export const TECHNICAL_WORK = [
  {
    id: 'openwork', title: 'OpenWork', year: 'Now', role: 'Founder & CEO',
    url: 'https://openworklabs.com',
    description: 'We’re building an open-source desktop app for AI agents. Give one a folder of invoices and it’ll hand you back a spreadsheet.',
  },
  {
    id: '0finance', title: '0.finance', year: '2025', role: 'Founder',
    url: 'https://0.finance',
    description: 'We built a savings account for businesses that wanted to earn interest on idle cash and keep the keys to their funds.',
  },
  {
    id: 'notecompanion', title: 'Note Companion', year: '2024', role: 'Founder',
    url: 'https://www.notecompanion.ai/',
    description: 'I built an Obsidian plugin so I could write a note without deciding where to file it. It organized millions of documents before I sold it.',
  },
  {
    id: 'gnosis', title: 'Gnosis Pay', year: '2023', role: 'Founding engineer',
    url: 'https://gnosispay.com',
    description: 'Tap a Visa card to pay for coffee, and the money comes straight from your crypto wallet. I built the dashboard for that card.',
  },
  {
    id: 'request', title: 'Request Network', year: '2018', role: 'Director of Apps',
    url: 'https://request.network',
    description: 'I joined as an engineer and went on to lead a team of seven. We built the API that lets businesses send invoices and track payments onchain.',
  },
] as const;

export const SIDE_PROJECTS = [
  {
    id: 'metal-cinema', title: 'Metal Cinema',
    description: 'I rendered this miniature solar system on my Mac. Metal Cinema takes a Blender animation straight to MP4 using Apple’s GPU and video encoder.',
  },
  {
    id: 'trail', title: 'Trail',
    description: 'The best bugs disappear when you try to show someone. Trail keeps the last five minutes of my screen locally so I can replay them for my agent.',
  },
  {
    id: 'room', title: 'Room',
    description: 'I gave my Mac a rule: keep 100 GB free. When space runs low, Room moves old videos to iCloud and stops when it hits the target.',
  },
] as const;

export const UI_LABELS = {
  // Navigation & Section Labels
  navAboutLink: 'About',
  aboutSectionLabel: 'ABOUT',
  aboutSectionHeader: 'ABOUT_ME',
  viewAboutButton: 'Learn More',
  printButton: 'Print',
  sectionPrefix: 'SECTION_07: ABOUT',
  portfolioTag: 'WORK',
  
  // Visibility flags - what to show/hide
  showCvSection: false,           // Hide formal CV layout
  showPrintButton: false,         // Hide print button
  showTimeline: false,            // Hide employment dates/periods
  showLocations: false,           // Hide job locations
  showJobTitles: false,           // Hide formal job titles
  showVenturesSection: false,     // Hide "Other Ventures" section
  showSkillsSection: false,       // Hide skills/competencies list
  
  // Section titles
  experienceTitle: 'Projects',    // Instead of "Experience"
  venturesTitle: 'Past Work',     // Instead of "Other Ventures"
};

export const BENJAMIN_PROFILE = {
  name: "Benjamin Shafii",
  tagline: "I build things at the intersection of crypto and AI",
  description: "Currently building 0.finance — an insured savings account for businesses. Previously shipped products at Gnosis Pay and Request Network.",
  category: "BUILDER",
  website: "https://0.finance",
  twitter: "https://x.com/hotkartoffel1",
  linkedin: "https://www.linkedin.com/in/ben-shafii-450039107/",
  github: "https://github.com/different-ai",
  email: "benjamin.shafii@gmail.com",
  // Projects - focus on what was built, not job history
  roles: [
    {
      id: "0finance",
      company: "0.finance",
      url: "https://0.finance",
      title: "Founder",
      period: "2024 — Present",
      location: "SF",
      description: "Non-custodial yield aggregator with on-chain insurance for businesses.",
    },
    {
      id: "gnosis",
      company: "Gnosis Pay",
      url: "https://gnosispay.com",
      title: "Engineer",
      period: "2023 — 2024",
      location: "Berlin",
      description: "Built the consumer dashboard for the first stablecoin debit card. ~$100M in volume.",
    },
    {
      id: "request",
      company: "Request Network",
      url: "https://request.network",
      title: "Engineer",
      period: "2018 — 2019",
      location: "Amsterdam",
      description: "Payment protocol tooling. Type-safe SDKs and gas-optimized batching.",
    },
  ],
  // Past projects - simplified
  history: [
    {
      company: "Note Companion",
      url: "https://notecompanion.ai",
      role: "Built & Sold",
      period: "2024",
      desc: "AI document organizer for Obsidian. Micro-SaaS exit.",
    },
    {
      company: "Embedbase",
      url: "https://github.com/different-ai/embedbase",
      role: "Co-built",
      period: "2023",
      desc: "Open-source vector database API for semantic search.",
    },
    {
      company: "prologe.io",
      role: "Co-built",
      period: "2019-2022",
      desc: "Startup studio. P2P video, podcast automation, early-stage product work.",
    },
  ],
};
