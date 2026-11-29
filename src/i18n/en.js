/**
 * English dictionary — real copy sourced from the live portfolio
 * (mohanadtawfik.lovable.app). Numbers, dates and claims are the site owner's
 * own published statements; nothing here is estimated or invented.
 */
const en = {
  common: {
    skip: "Skip to main content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    language: "Language",
    close: "Close",
    backToTop: "Back to top",
  },

  commands: {
    title: "Command menu",
    open: "Open command menu",
    placeholder: "Type a command or search…",
    empty: "No matching commands",
    navigate: "Navigate",
    select: "Select",
    dismiss: "Close",
    switchLang: "Switch language",
  },

  nav: {
    home: "Home",
    about: "About",
    expertise: "Skills",
    projects: "Projects",
    github: "GitHub",
    experience: "Experience",
    contact: "Contact",
    hireMe: "Hire Me",
    ariaLabel: "Primary navigation",
  },

  hero: {
    badge: "Available for Full-Time Roles & Freelance Projects",
    role: "Full-Stack Developer · AI Agents & Automation",
    name: "Mohanad Tawfik Sultan Abdulaziz",
    valueProp:
      "I engineer production web platforms, REST APIs, and AI automation pipelines that eliminate manual business operations.",
    viewWork: "View Work",
    downloadCV: "Download CV",
    workTogether: "Hire Me",
    photoAlt: "Portrait of Mohanad Tawfik Sultan Abdulaziz, Full-Stack Developer",
    location: "Yemen · Remote Worldwide",
    float1: "AI Agents",
    float2: "ERP Systems",
    stats: {
      systems: { value: "6+", label: "Production systems delivered" },
      clients: { value: "15+", label: "Clients served since 2022" },
      onTime: { value: "100%", label: "On-time delivery over 3+ years" },
      automation: { value: "40%", label: "Operational effort cut via automation" },
    },
  },

  trust: {
    items: [
      "AI Agents & Automation",
      "REST APIs",
      "ERP & Accounting Systems",
      "Arabic NLP",
      "Production Web & Mobile",
    ],
    connect: "Find me on",
  },

  about: {
    label: "About",
    title: "Turning manual processes into software that runs itself.",
    intro:
      "Software Engineer (B.Sc., Taiz University) shipping AI platforms, REST APIs, ERP systems, and workflow automation for real businesses. Since 2022, I have partnered with 15+ clients across accounting, tourism, and e-commerce with a 100% on-time delivery record.",
    intro2:
      "I combine full-stack architecture with practical AI agent workflows — bridging business logic, clean interfaces, and measurable operational speed.",
    philosophyLabel: "What sets my engineering apart",
    philosophy:
      "I combine full-stack architecture with practical AI agent workflows (tool-calling, webhooks, n8n, Arabic NLP) and domain fluency in financial accounting and ERP systems — bridging business logic, clean interfaces, and measurable operational speed.",
    focusLabel: "What I Focus On",
    focus: [
      "AI Agents & Tool Calling",
      "n8n Automation",
      "Arabic NLP",
      "ERP & Accounting",
      "REST APIs",
      "Workflow Automation",
    ],
    locationLabel: "Based in",
    languagesLabel: "Languages",
    langArabic: "Arabic — Native",
    langEnglish: "English — Upper Intermediate (B2)",
    educationLabel: "Education",
    degree: "B.Sc. in Software Engineering",
    university: "Faculty of Computer and Information Technology, Taiz University",
    specialization: "Specialization: AI, NLP, and Software Systems",
    eduPeriod: "Jan 2020 — Aug 2025",
    awardLabel: "National Recognition",
    awardTitle: "2nd Place Winner — Front-end Web Hackathon 2",
    awardMeta: "National UI/UX Competition, Yemen · 2024 (4 competitive rounds)",
  },

  expertise: {
    label: "Skills",
    title: "Engineered across the full stack.",
    subtitle:
      "Focused on maintainable systems, clean APIs, and applied AI automation.",
    cats: {
      frontend: {
        title: "Frontend & Mobile",
        desc: "Product interfaces, mobile apps and accessibility-first UI.",
      },
      backend: {
        title: "Backend & APIs",
        desc: "Services and APIs designed around clean domain logic.",
      },
      ai: {
        title: "AI, NLP & Automation",
        desc: "Agents, pipelines and applied Arabic language processing.",
      },
      databases: {
        title: "Databases & Data",
        desc: "Relational modeling and query performance that scales.",
      },
      devops: {
        title: "DevOps, Tools & Methods",
        desc: "Tooling, methods and the discipline that keeps delivery predictable.",
      },
    },
  },

  experience: {
    label: "Experience",
    title: "Proven delivery across industries.",
    current: "Current",
    badges: { secondPlace: "2nd Place" },
    items: {
      consultant: {
        role: "Independent Software Consultant",
        company: "Self-Employed · Accounting, Tourism & E-commerce",
        period: "Jan 2022 — Present",
        bullets: [
          "Delivered 6+ production solutions for 15+ clients using PHP, Laravel, React, Node.js, Flutter, and Python.",
          "Reduced client operational effort by 40% through automated reporting and workflow pipelines.",
          "Maintained 100% on-time delivery and architected scalable databases handling 10,000+ records.",
        ],
      },
      mohaseb: {
        role: "Team Lead — Analyst & Developer",
        company: "Mohaseb — Accounting ERP System",
        period: "2024",
        bullets: [
          "Led architecture and development of a modern SMB accounting ERP with real-time updates, accelerating processing by 30%.",
        ],
      },
      oas: {
        role: "AI / NLP Developer",
        company: "Opinion Analysis System (OAS)",
        period: "2024",
        bullets: [
          "Built an Arabic sentiment analysis platform processing 774+ surveys at 85%+ classification accuracy with K-Means clustering.",
        ],
      },
      hackathon: {
        role: "UI/UX & Frontend Developer",
        company: "National UI/UX Hackathon Project",
        period: "Jan 2024",
        bullets: [
          "Placed 2nd nationally across 4 rounds with WCAG-compliant dark and light responsive interfaces.",
        ],
      },
      albaha: {
        role: "Full-Stack Developer",
        company: "Albaha Tourism Platform",
        period: "2023",
        bullets: [
          "Built a multilingual city attractions showcase covering 80+ destinations, lifting mobile engagement by 60%.",
        ],
      },
    },
  },

  projects: {
    label: "Selected Work",
    title: "Production systems & applied AI.",
    subtitle:
      "Synced with my latest public GitHub releases alongside confidential client and academic AI systems.",
    featured: "Featured Project",
    filters: { all: "All", ai: "AI / NLP", erp: "ERP & HR", fullstack: "Full-Stack", mobile: "Mobile" },
    status: {
      open_source: "Public · GitHub",
      private_client: "Private · Client System",
      private_academic: "Private · Academic / Research",
    },
    confidential: "Confidential source",
    caseStudy: "Case study",
    modal: {
      overview: "Overview",
      highlights: "Highlights",
      tech: "Technology",
      result: "Result",
    },
    demo: "Live demo",
    source: "View on GitHub",
    items: {
      expenses: {
        title: "Expenses Management & Financial Decision System",
        period: "Dec 2024 — Aug 2025",
        summary:
          "Graduation project: an AI decision-support platform categorizing Arabic text expenses — including Yemeni dialects — into actionable spending insights and proactive budget alerts.",
        highlights: [
          "Trained on 15,000+ Arabic samples fine-tuned with CAMeLBERT.",
          "Named Entity Recognition extracting financial details at 90%+ precision.",
          "Interactive analytics dashboard for spending patterns and budget alerts.",
        ],
      },
      mohaseb: {
        title: "MOHASEB — Accounting & ERP Suite",
        period: "2024 — 2026",
        summary:
          "Desktop ERP and accounting system built in C# & Windows Forms covering general ledger, sales, purchasing, inventory, and company administration.",
        highlights: [
          "Full accounting core: journals, currencies, cashboxes, and accounting periods.",
          "End-to-end sales, purchasing, stock transfers, and multi-unit inventory control.",
          "Entity Framework 6 + SQL Server with DevExpress UI and 30% faster processing.",
        ],
      },
      employees: {
        title: "Employees Management System",
        period: "2026",
        summary:
          "Complete HR and workforce administration web platform automating employee records, attendance, company assets, and electronic leave approvals.",
        highlights: [
          "Multi-level RBAC permissions separating Admin and Employee workflows.",
          "Attendance tracking, assigned asset custody, and electronic leave requests.",
          "Built-in administrative reports, statistics, and database backups.",
        ],
      },
      nabd: {
        title: "Nabd — Personal Finance Mobile App",
        period: "2025",
        summary:
          "Cross-platform Flutter mobile application for tracking daily income and expenses, setting financial goals, and visualizing spending habits.",
        highlights: [
          "Intuitive dashboard tracking real-time cash flow and goal progress.",
          "Fast transaction logging with structured spending habit reports.",
          "Clean responsive mobile experience engineered in Flutter & Dart.",
        ],
      },
      laundry: {
        title: "Laundry Service & Order Management",
        period: "2026",
        summary:
          "Bilingual (Arabic/English) full-stack web platform for laundry businesses to manage service catalogs, customer orders, cart checkout, and staff operations.",
        highlights: [
          "Dual customer and staff portals with role-specific workflows.",
          "Shopping cart, order status tracking, and automated notifications.",
          "Secure PHP/PDO + MySQL backend with responsive Bootstrap UI.",
        ],
      },
      oas: {
        title: "Opinion Analysis System (OAS)",
        period: "2024",
        summary:
          "Arabic sentiment analysis engine paired with live dashboards for institutional survey research.",
        highlights: [
          "Processed 774+ Arabic survey responses end-to-end.",
          "Achieved 85%+ sentiment classification accuracy.",
          "Automated topic grouping via K-Means clustering.",
        ],
      },
      plants: {
        title: "Plant Diseases Web Platform",
        period: "2024",
        summary:
          "Interactive web application helping users browse, identify, and learn about plant diseases with a clean, fast frontend deployed on Vercel.",
        highlights: [
          "Responsive modern interface crafted with React and Tailwind CSS.",
          "Live production deployment on Vercel with instant page navigation.",
        ],
      },
      albaha: {
        title: "Albaha Tourism Platform",
        period: "2023",
        summary:
          "Multilingual city guide showcasing regional attractions, hospitality, and visitor services.",
        highlights: [
          "Indexed 80+ attractions and local services with fast AJAX filtering.",
          "Increased mobile visitor engagement by 60%.",
        ],
      },
    },
  },

  github: {
    label: "GitHub Activity",
    title: "Public contributions & open repositories.",
    subtitle:
      "Live public activity from @MohanadTawfik. Confidential client and private repositories are excluded.",
    stats: { repos: "Public repos", followers: "Followers" },
    viewProfile: "View GitHub Profile",
    contributionTitle: "Public Contribution Graph",
    contributionAlt: "MohanadTawfik public GitHub contribution graph",
    fallbackNotice: "Showing cached public repositories while GitHub API rate-limits requests.",
    live: "Live",
    updated: "Updated",
    items: {
      mohaseb: {
        desc: "C# Windows Forms accounting & ERP suite with general ledger, sales, purchasing, inventory, and SQL Server.",
        updated: "Nov 2026",
      },
      employees: {
        desc: "Full-stack PHP & MySQL HR platform for employee records, attendance, assets, leave approvals, and RBAC.",
        updated: "Nov 2026",
      },
      laundry: {
        desc: "Bilingual AR/EN laundry service & order management web app with customer/staff portals and cart checkout.",
        updated: "Nov 2026",
      },
      nabd: {
        desc: "Flutter personal finance app to track income, expenses, financial goals, and spending analytics.",
        updated: "Aug 2025",
      },
      plants: {
        desc: "Interactive web guide for plant diseases built with React and Tailwind CSS, deployed on Vercel.",
        updated: "May 2024",
      },
      ecommerce: {
        desc: "PHP & MySQL e-commerce platform with product catalog, shopping cart, user profiles, and admin dashboard.",
        updated: "May 2023",
      },
    },
  },

  credentials: {
    label: "Credentials",
    title: "Education & certifications.",
    education: "Education",
    certifications: "Certifications",
    verify: "Verify credential",
    items: {
      edu1: {
        name: "B.Sc. in Software Engineering",
        org: "Faculty of Computer and Information Technology, Taiz University",
        date: "Jan 2020 — Aug 2025",
        detail: "Specialization: AI, NLP, and Software Systems",
      },
      award1: {
        name: "2nd Place Winner — Front-end Web Hackathon 2",
        org: "National UI/UX Competition, Yemen",
        date: "2024",
      },
      c1: { name: "Onyx ERP System Training", org: "Ultimate Solutions", date: "2025" },
      c2: { name: "Motakamel Plus ERP Training", org: "Ultimate Solutions", date: "2025" },
      c3: { name: "Financial Accounting A", org: "Ultimate Solutions", date: "2025" },
      c4: { name: "Financial Accounting B", org: "Ultimate Solutions", date: "2025" },
      c5: { name: "ICDL", org: "Star New Rise Institute", date: "2023" },
    },
  },

  contact: {
    label: "Contact",
    title: "Let's build something reliable.",
    text: "Hiring for a Full-Stack Developer role or looking to automate a business workflow? Reach out directly via WhatsApp, email, or LinkedIn.",
    whatsappCta: "Chat on WhatsApp",
    whatsappSub: "Fastest response · Direct message",
    localTime: "Local time (Asia/Aden · UTC+3)",
    methods: {
      whatsapp: {
        title: "WhatsApp",
        value: "(+967) 775-132-702",
        cta: "Start a conversation",
      },
      email: {
        title: "Email",
        value: "mohanad.t.abdulaziz@gmail.com",
        cta: "Write an email",
      },
      linkedin: {
        title: "LinkedIn",
        value: "linkedin.com/in/mohanadtawfik",
        cta: "Connect on LinkedIn",
      },
      github: {
        title: "GitHub",
        value: "@MohanadTawfik",
        cta: "View repositories",
      },
    },
    form: {
      title: "Send a message",
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "How should I address you?",
      emailPlaceholder: "you@company.com",
      messagePlaceholder: "A couple of sentences about the role or project…",
      send: "Send message",
      success: "Thanks — your message is on its way. I'll get back to you soon.",
      mailtoNote:
        "No form backend is configured yet, so this opens your email app with the message prefilled. Wire Formspree or Netlify Forms for in-page delivery (docs/MAINTENANCE.md).",
      errors: {
        name: "Please tell me your name.",
        email: "Please enter a valid email address.",
        message: "Please add a short message (at least 10 characters).",
      },
    },
  },

  footer: {
    role: "Full-Stack Developer · AI Agents & Automation",
    tagline: "Production systems & applied AI.",
    status: "Open to work · Remote worldwide · Yemen · UTC+3",
    nav: "Navigate",
    connect: "Connect",
    rights: "All rights reserved.",
    built: "Built with React, Tailwind CSS and Framer Motion.",
  },

  a11y: {
    primaryNav: "Primary",
    socials: "Social profiles",
    form: "Contact form",
    heroVisual: "Portrait of Mohanad Tawfik Sultan Abdulaziz",
  },
};

export default en;
