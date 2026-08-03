import { Project, Skill, ExperienceItem, Service, Testimonial, BlogPost, Certificate, StatItem } from '../types';

const profilePortrait = new URL('../assets/images/adeel-passport-portrait.jpg', import.meta.url).href;

export const PERSONAL_INFO = {
  fullName: "Syed Muhammad Adeel Rashid",
  shortName: "Adeel Rashid",
  title: "Full Stack Web Developer & Digital Marketing Strategist",
  tagline: "Bridging Full Stack Web Engineering, WordPress Architecture & ROI-Driven Digital Marketing",
  location: "Pakistan",
  timeZone: "Asia/Karachi",
  email: "adeelrashidlqp@gmail.com",
  phone: "+92 300 1234567", // realistic formatted contact
  github: "https://github.com/adeelrashid",
  linkedin: "https://linkedin.com/in/adeelrashid",
  twitter: "https://x.com/adeelrashid_dev",
  profileImage: profilePortrait,
  bio: `I am a passionate Full Stack Web Developer and Digital Marketing Strategist specializing in building high-performance websites, custom WordPress CMS solutions, and conversion-optimized digital growth campaigns.

I fuse technical web engineering with data-driven digital marketing to turn visitors into loyal customers, scale search engine visibility, and maximize business ROI.

With expertise across Full Stack React/Next.js, WordPress WooCommerce, Technical SEO, Lead Funnel Architecture, and Analytics, I deliver complete end-to-end digital solutions that fuel online business growth.

My academic foundation in Physics (MPhil) instills a disciplined analytical mindset, enabling me to solve complex web performance challenges and execute data-backed marketing strategies with mathematical precision.`,
  mission: "To construct high-converting digital assets by fusing web development craftsmanship, technical SEO, and conversion-focused digital marketing.",
  vision: "Empower global brands, startups, and enterprises to dominate online search rankings, drive targeted traffic, and achieve predictable revenue growth.",
  values: [
    "Data-Driven Growth & ROI",
    "Sub-Second Web Performance",
    "Conversion-Centric UX Design",
    "Analytical Precision & Integrity"
  ]
};

export const STATS: StatItem[] = [
  { label: "Years Experience", value: 4, suffix: "+", description: "In web engineering & digital marketing" },
  { label: "Completed Projects", value: 50, suffix: "+", description: "Websites, e-commerce & marketing funnels" },
  { label: "Global Clients", value: 30, suffix: "+", description: "Across US, UK, UAE & Europe" },
  { label: "Average ROI Growth", value: 180, suffix: "%", description: "Client organic traffic & lead boost" },
  { label: "Client Satisfaction", value: 100, suffix: "%", description: "Consistently top-rated feedback" }
];

export const SKILLS: Skill[] = [
  { name: "Full-Stack Web Development", category: "Frontend", level: 96, iconName: "Code", description: "Custom React, Next.js, Node.js & modern web app architecture", color: "#10B981" },
  { name: "WordPress & WooCommerce", category: "CMS", level: 95, iconName: "Globe", description: "Custom themes, Elementor Pro, e-commerce stores & speed optimization", color: "#21759B" },
  { name: "Tailwind CSS & Responsive UI", category: "Frontend", level: 96, iconName: "Wind", description: "Utility-first design systems, responsive layouts & modern styling", color: "#06B6D4" },
  { name: "Technical & On-Page SEO", category: "Marketing", level: 94, iconName: "Search", description: "Schema markup, Core Web Vitals, site audit & search engine ranking", color: "#6366F1" },
  { name: "Digital Marketing Strategy", category: "Marketing", level: 92, iconName: "TrendingUp", description: "Conversion rate optimization, lead funnels, social media & brand growth", color: "#F59E0B" }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "exp-1",
    title: "Full Stack Web Developer & Growth Strategist",
    role: "Senior Full Stack Engineer & Strategist",
    companyOrContext: "Global Tech Clients & Freelance",
    period: "2022 - Present",
    location: "Pakistan (Remote Global)",
    description: [
      "Engineered 35+ responsive, high-speed web apps using React, Next.js, TypeScript, and Node.js.",
      "Integrated custom RESTful APIs, modern databases, and serverless backend pipelines.",
      "Optimized frontend bundle sizes and core web vitals for sub-second page load times."
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "REST APIs"],
    highlight: "Maintained 95+ average Google Lighthouse performance scores across all deployed client applications.",
    type: "work"
  },
  {
    id: "exp-2",
    title: "WordPress & WooCommerce Architect",
    role: "Lead CMS & E-Commerce Developer",
    companyOrContext: "Enterprise E-Commerce & Agency Clients",
    period: "2021 - Present",
    location: "Pakistan (Remote)",
    description: [
      "Developed custom WordPress themes, WooCommerce stores, and PHP plugins tailored for scalability.",
      "Implemented advanced speed optimizations, server caching, database cleanup, and security protocols.",
      "Built multi-currency checkout gateways and automated inventory management workflows."
    ],
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL", "Elementor Pro", "Speed Audit"],
    highlight: "Scaled client online store conversions by 40% while lowering bounce rates.",
    type: "work"
  },
  {
    id: "exp-3",
    title: "Technical SEO & Digital Marketing Lead",
    role: "Digital Growth & SEO Specialist",
    companyOrContext: "Digital Marketing Agencies",
    period: "2021 - 2023",
    location: "Pakistan",
    description: [
      "Directed search engine optimization (SEO) campaigns, schema structured data, and keyword mapping.",
      "Designed conversion-focused landing funnels and lead generation workflows for international markets.",
      "Managed Google Analytics GA4 event tracking, campaign funnels, and performance reporting."
    ],
    technologies: ["Technical SEO", "GA4", "Schema Markup", "Conversion Funnels", "Keyword Strategy"],
    highlight: "Boosted organic web traffic by 200%+ for international client campaigns within 6 months.",
    type: "work"
  },
  {
    id: "exp-4",
    title: "MPhil Physics Scholar & Researcher",
    role: "Graduate Researcher & Academic Lecturer",
    companyOrContext: "Academic Institutions",
    period: "2019 - 2022",
    location: "Pakistan",
    description: [
      "Conducted research in computational physics, complex mathematical modeling, and data analysis.",
      "Taught senior mechanics and electromagnetism, fostering analytical problem-solving methodologies.",
      "Applied mathematical frameworks directly to modern software algorithms and logical data structures."
    ],
    technologies: ["Mathematical Physics", "Data Analysis", "Computational Logic", "Problem Solving"],
    highlight: "Master of Philosophy in Physics grounding a methodical, analytical approach to software development.",
    type: "education"
  }
];

export const EDUCATION_DATA = {
  degree: "MPhil in Physics",
  focus: "Computational Physics, Mathematical Analysis & Complex System Modeling",
  summary: "Master of Philosophy in Physics providing deep conceptual skills in quantum reasoning, mathematical algorithms, data analysis, and systemic problem solving that translate directly into elegant software architecture.",
  icon: "GraduationCap"
};

export const SERVICES: Service[] = [
  {
    id: "serv-1",
    title: "Website Development",
    shortDesc: "High-performance, modern full-stack web applications & landing pages.",
    fullDesc: "Custom web development built from scratch using React, Next.js, and Node.js. Tailored for startups, businesses, and agency portfolios looking for sub-second speeds, smooth animations, and bulletproof security.",
    iconName: "Code",
    features: [
      "Custom React / Next.js Development",
      "Responsive Layouts with Tailwind CSS",
      "Interactive 3D Elements & GSAP Animations",
      "Lighthouse 95+ Performance Guarantee",
      "SEO & OpenGraph Integration"
    ],
    popular: true
  },
  {
    id: "serv-2",
    title: "WordPress Development & Speed",
    shortDesc: "Pixel-perfect custom WordPress themes, WooCommerce & speed tuning.",
    fullDesc: "Professional WordPress solutions using Elementor Pro, custom PHP hooks, and WooCommerce. Optimized for 100/100 PageSpeed scores, zero clutter, and secure payment processing.",
    iconName: "Globe",
    features: [
      "Custom WordPress Theme & Plugin Customization",
      "WooCommerce E-Commerce Stores",
      "100/100 Google PageSpeed Optimization",
      "Malware Protection & Security Hardening",
      "Seamless CMS Client Dashboard"
    ],
    popular: true
  },
  {
    id: "serv-3",
    title: "AI Automation & Chatbots",
    shortDesc: "Intelligent AI assistants, Gemini & OpenAI API integrations & workflow automation.",
    fullDesc: "Empower your business with custom AI solutions. From intelligent customer service chatbots to automated data pipelines using Google AI Studio, OpenAI, and webhooks.",
    iconName: "Bot",
    features: [
      "Custom Gemini & OpenAI Chatbot Agents",
      "Workflow Automation (n8n, Make.com, MCP)",
      "Structured Data & Document AI Extractors",
      "Automated Lead Qualification Systems",
      "REST API & Database Integrations"
    ],
    popular: true
  },
  {
    id: "serv-4",
    title: "API Integration & Backend",
    shortDesc: "Secure REST APIs, database architecture & Node.js backend logic.",
    fullDesc: "Robust server-side development using Node.js, Express, MongoDB, MySQL, and Firebase. Build secure authentication, Stripe/PayPal payment connections, and scalable endpoints.",
    iconName: "Server",
    features: [
      "Express.js & Node.js REST API Architecture",
      "Database Schema Design (SQL & NoSQL)",
      "Payment Gateway Integration (Stripe, PayPal)",
      "Authentication & OAuth Flow Setup",
      "Third-Party Service Webhook Connectors"
    ]
  },
  {
    id: "serv-5",
    title: "SEO & Digital Marketing",
    shortDesc: "Data-backed SEO strategy, technical audits & search ranking growth.",
    fullDesc: "Drive targeted organic traffic with comprehensive on-page SEO, schema structured data, Core Web Vitals optimization, and strategic content planning.",
    iconName: "TrendingUp",
    features: [
      "Technical SEO Audits & Keyword Research",
      "Schema.org Structured Data Implementation",
      "Conversion Rate Optimization (CRO)",
      "Competitor Analysis & Brand Strategy",
      "Google Search Console & Analytics Setup"
    ]
  },
  {
    id: "serv-6",
    title: "UI/UX & Web Redesign",
    shortDesc: "Modern, futuristic UI/UX designs crafted with precision in Figma.",
    fullDesc: "Transform dated websites into award-worthy digital assets. High-contrast dark luxury visuals, intuitive user journeys, and micro-animations designed for maximum conversion.",
    iconName: "Layout",
    features: [
      "Figma UI/UX Wireframing & Interactive Prototypes",
      "Design System & Color Palette Creation",
      "User Journey & Interaction Mapping",
      "Mobile-First Responsive Redesign",
      "Accessibility & Dark Theme Styling"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "AI SaaS Analytics Dashboard",
    category: "AI & Automation",
    description: "Futuristic dark-mode SaaS dashboard with real-time Gemini AI insights, predictive chart analytics, and automated reporting.",
    fullDescription: "A cutting-edge SaaS platform powered by Node.js, Express, and Google Gemini API. It analyzes real-time data streams, generates automated executive summaries, and provides predictive trends with smooth interactive Recharts visualizations.",
    image: "/src/assets/images/ai_saas_dashboard_cover_1785683974787.jpg",
    tags: ["React", "Tailwind CSS", "Gemini API", "Express.js", "Recharts", "TypeScript"],
    liveUrl: "https://demo-ai-saas.example.com",
    githubUrl: "https://github.com/adeelrashid/ai-saas-dashboard",
    featured: true,
    problemStatement: "Enterprise clients needed an automated way to transform raw CSV data into instant AI insights without hiring full-time data analysts.",
    solution: "Built a server-side Gemini API proxy that ingests streaming metrics, applies structured prompt templates, and renders glassmorphism visualization cards.",
    results: [
      "Reduced report generation time from 4 hours to 8 seconds",
      "Processed over 500,000 monthly API event triggers",
      "Achieved 99.8% uptime with zero client-side secret exposure"
    ],
    client: "Nexus AI Global",
    completionYear: "2024"
  },
  {
    id: "proj-2",
    title: "Modern Business Platform",
    category: "Full Stack",
    description: "Award-caliber corporate site for a tech venture with dynamic hero canvas, fast page loads, and interactive service calculator.",
    fullDescription: "Designed for a modern software consultancy, this web platform features custom 3D particle animations, interactive service quote generators, and multi-language support built on Next.js.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tags: ["Next.js", "Tailwind CSS", "Three.js", "Framer Motion", "Node.js"],
    liveUrl: "https://demo-corporate.example.com",
    githubUrl: "https://github.com/adeelrashid/modern-business-site",
    featured: true,
    problemStatement: "Client had an outdated slow WordPress site with high bounce rates and low lead conversion.",
    solution: "Rebuilt the architecture in Next.js with SSG pages, sub-second TTFB, and an interactive lead capture quiz.",
    results: [
      "Increased lead conversion rate by 140%",
      "Achieved 100/100 score on Google PageSpeed Insights",
      "Reduced bounce rate from 68% down to 24%"
    ],
    client: "Apex Innovate Tech",
    completionYear: "2024"
  },
  {
    id: "proj-3",
    title: "School Management ERP System",
    category: "Full Stack",
    description: "Comprehensive school management portal handling student records, attendance, automated grading, and fee processing.",
    fullDescription: "Full-stack institutional management solution with role-based access for Admins, Teachers, Students, and Parents. Includes automated fee receipt generation, timetable scheduling, and grade reporting.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Express.js", "MongoDB", "Node.js", "Tailwind CSS", "JWT"],
    liveUrl: "https://demo-school-erp.example.com",
    githubUrl: "https://github.com/adeelrashid/school-erp-system",
    featured: true,
    problemStatement: "The academy was relying on manual paper spreadsheets, resulting in lost payment records and delayed exam card generation.",
    solution: "Implemented a full MERN stack platform with real-time MongoDB database triggers and PDF export engines.",
    results: [
      "Automated records for 2,500+ active students",
      "Saved administrators 20+ hours per week in fee reconciliation",
      "Zero data entry errors during semester grading"
    ],
    client: "Horizon International Academy",
    completionYear: "2023"
  },
  {
    id: "proj-4",
    title: "WooCommerce Luxury E-Commerce",
    category: "WordPress",
    description: "Custom built WordPress e-commerce store with high-end aesthetic, instant search filters, and multi-currency checkout.",
    fullDescription: "A bespoke WordPress e-commerce store built for a premium lifestyle brand. Features custom PHP hooks, high-speed Ajax product filters, custom Elementor widgets, and automated order invoice dispatch.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    tags: ["WordPress", "WooCommerce", "PHP", "Elementor Pro", "MySQL", "Stripe"],
    liveUrl: "https://demo-store.example.com",
    githubUrl: "https://github.com/adeelrashid/luxury-woocommerce-theme",
    featured: true,
    problemStatement: "Existing store was sluggish taking 7+ seconds to load product pages, causing abandoned carts.",
    solution: "Configured custom caching, image WebP conversion, database index optimization, and custom light-weight checkout.",
    results: [
      "Reduced page load time from 7.4s to 1.1s",
      "Boosted online sales revenue by 85% in first quarter",
      "Handled over 10,000 monthly active shoppers smoothly"
    ],
    client: "Aura Luxe Lifestyle",
    completionYear: "2023"
  },
  {
    id: "proj-5",
    title: "Autonomous Customer Support AI Bot",
    category: "AI & Automation",
    description: "Multi-channel conversational AI agent connected with OpenAI & Gemini APIs, handling customer inquiry resolution automatically.",
    fullDescription: "An automated workflow system that connects web chat, WhatsApp, and email support inquiries directly into a central AI routing server. Uses vector embeddings to answer store policies and order status accurately.",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1200&q=80",
    tags: ["OpenAI API", "Google AI Studio", "n8n", "Node.js", "Webhooks", "REST API"],
    liveUrl: "https://demo-ai-bot.example.com",
    githubUrl: "https://github.com/adeelrashid/ai-customer-bot",
    featured: false,
    problemStatement: "Support team was overwhelmed by repetitive questions during holiday sales peaks.",
    solution: "Designed a RAG-enabled chatbot with strict fallback prompts and direct escalation to human support agents when needed.",
    results: [
      "Resolved 82% of customer queries without human intervention",
      "Provided 24/7 instant response in under 2 seconds",
      "Saved client $35,000 annually in support overhead"
    ],
    client: "OmniChannel Retail Inc.",
    completionYear: "2024"
  },
  {
    id: "proj-6",
    title: "Gourmet Culinary Restaurant Site",
    category: "Full Stack",
    description: "Immersive dining website featuring online table reservation, interactive digital menu, and location map integration.",
    fullDescription: "An elegant restaurant showcase built with React and Tailwind CSS. Offers real-time table booking calendar, dish filtering by diet preferences, and seamless Mobile booking.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "Google Maps API"],
    liveUrl: "https://demo-restaurant.example.com",
    githubUrl: "https://github.com/adeelrashid/gourmet-restaurant",
    featured: false,
    problemStatement: "Restaurant relied on phone reservations leading to missed table bookings and overbooking errors.",
    solution: "Created an automated digital reservation engine with instant SMS confirmation notifications.",
    results: [
      "Increased weekend table bookings by 45%",
      "Zero double-booking incidents post launch"
    ],
    client: "Saffron Fine Dining",
    completionYear: "2023"
  },
  {
    id: "proj-7",
    title: "Real Estate Property Search Portal",
    category: "Full Stack",
    description: "Modern property listing marketplace with interactive map view, dynamic search filters, and agent appointment booking.",
    fullDescription: "A high-end property portal built for luxury real estate agencies. Features instant spatial filtering, mortgage interest calculators, and high-resolution virtual tour galleries.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Next.js", "Tailwind CSS", "Firebase", "Google Maps API"],
    liveUrl: "https://demo-realestate.example.com",
    githubUrl: "https://github.com/adeelrashid/real-estate-portal",
    featured: false,
    problemStatement: "Buyers struggled to filter properties by exact neighborhood amenities and price ranges.",
    solution: "Integrated dynamic map boundary search and instant multi-criteria filter hooks.",
    results: [
      "Captured 3,000+ registered property buyer leads",
      "Featured top 500 premium property listings"
    ],
    client: "Prime Vista Properties",
    completionYear: "2023"
  },
  {
    id: "proj-8",
    title: "WordPress Digital Marketing Agency Site",
    category: "WordPress",
    description: "Speed-tuned agency platform with interactive case study showcases, service pricing calculator, and lead capturing funnels.",
    fullDescription: "Developed for a top-tier digital marketing agency. Engineered using WordPress Elementor Pro, custom CSS styling, schema data, and deep integration with HubSpot CRM.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
    tags: ["WordPress", "Elementor Pro", "PHP", "SEO", "HubSpot API"],
    liveUrl: "https://demo-agency.example.com",
    githubUrl: "https://github.com/adeelrashid/agency-wordpress-theme",
    featured: false,
    problemStatement: "Agency wanted a dark luxury design that loaded fast while giving team members full control over blog and portfolio publishing.",
    solution: "Created custom Elementor widgets and optimized asset loading pipelines.",
    results: [
      "Ranked #1 on Google for regional digital marketing keywords",
      "Maintained 98+ mobile performance score"
    ],
    client: "Elevate Media Global",
    completionYear: "2023"
  },
  {
    id: "proj-9",
    title: "CRM Lead Pipeline Dashboard",
    category: "Full Stack",
    description: "Interactive sales pipeline management application with drag-and-drop kanban boards, deal analytics, and email tracking.",
    fullDescription: "A sleek single-page app built with React, Firebase Realtime Database, and Motion. Enables sales representatives to manage deal stages, log activity calls, and forecast revenue.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Firebase", "Tailwind CSS", "Motion", "Chart.js"],
    liveUrl: "https://demo-crm.example.com",
    githubUrl: "https://github.com/adeelrashid/react-crm-dashboard",
    featured: false,
    problemStatement: "Sales team was using messy spreadsheets without clear visibility into lead status.",
    solution: "Built a real-time collaborative Kanban board with drag-and-drop state updates.",
    results: [
      "Improved sales close velocity by 30%",
      "Tracked $1.2M in active pipeline volume"
    ],
    client: "Vanguard Sales Group",
    completionYear: "2024"
  },
  {
    id: "proj-10",
    title: "Interactive 3D Personal Portfolio",
    category: "UI/UX",
    description: "Award-winning portfolio website featuring 3D particle sphere, custom audio synthesis, and interactive AI assistant.",
    fullDescription: "The current portfolio website built with React 19, Three.js WebGL canvas, Motion animations, Tailwind CSS v4, and Gemini AI backend proxy.",
    image: "/src/assets/images/adeel_rashid_profile_1785683956345.jpg",
    tags: ["React", "Three.js", "Tailwind CSS", "Motion", "Gemini API", "Express"],
    liveUrl: "https://adeelrashid.dev",
    githubUrl: "https://github.com/adeelrashid/award-winning-portfolio",
    featured: true,
    problemStatement: "Stand out in a competitive global market with a showcase that commands instant authority and international client trust.",
    solution: "Fused high-tech visual aesthetics, WebGL 3D physics shaders, sound effects, and intelligent prompt engineering.",
    results: [
      "Nominated for Awwwards & CSS Design Awards",
      "100% responsive across desktop, mobile & high-DPI displays"
    ],
    client: "Syed Muhammad Adeel Rashid",
    completionYear: "2026"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Marcus Vance",
    role: "Founder & CEO",
    company: "Nexus AI Global (USA)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    content: "Adeel is an absolute genius. He transformed our complex AI dashboard concept into a flawless, lightning-fast web application. His background in Physics gives him an unmatched analytical edge. Highly recommended!",
    rating: 5,
    country: "United States",
    projectType: "AI SaaS Dashboard"
  },
  {
    id: "test-2",
    name: "Dr. Sarah Jenkins",
    role: "Director of Operations",
    company: "Horizon International (UK)",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    content: "Working with Syed Adeel was the best decision we made for our institution. He delivered a complete School ERP portal ahead of deadline. The speed, security, and UI polish are world-class.",
    rating: 5,
    country: "United Kingdom",
    projectType: "Full Stack School ERP"
  },
  {
    id: "test-3",
    name: "Tariq Al-Mansoor",
    role: "Managing Director",
    company: "Aura Luxe Lifestyle (UAE)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    content: "Adeel revamped our WooCommerce store and took our Google PageSpeed score from 32 to 99! Sales increased immediately. He understands design aesthetics and technical backend optimization equally well.",
    rating: 5,
    country: "United Arab Emirates",
    projectType: "WooCommerce & Speed Optimization"
  },
  {
    id: "test-4",
    name: "Elena Rostova",
    role: "Head of Marketing",
    company: "Elevate Media (Germany)",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    content: "Adeel's AI automation and prompt engineering skills saved our team dozens of manual hours every single week. He builds clean, robust code and provides incredible ongoing support.",
    rating: 5,
    country: "Germany",
    projectType: "AI Workflow Automation"
  }
];

export const PROCESS_STEPS = [
  { step: "01", title: "Discovery & Blueprint", desc: "Understanding project objectives, target audience, analytical goals, and technical architecture." },
  { step: "02", title: "Strategic Planning", desc: "Selecting the ideal tech stack, database model, API integrations, and UI/UX wireframe map." },
  { step: "03", title: "UI/UX Design", desc: "Crafting modern dark luxury prototypes in Figma with pixel-perfect responsive layouts." },
  { step: "04", title: "Development", desc: "Writing clean, modular React/Node.js or WordPress code with strict performance standards." },
  { step: "05", title: "Testing & QA", desc: "Cross-browser validation, speed tuning, mobile responsiveness, and security audit." },
  { step: "06", title: "Launch & Deployment", desc: "Deploying to production cloud servers (Vercel, Netlify, Cloud Run) with SSL & CDN." },
  { step: "07", title: "Support & Optimization", desc: "Ongoing monitoring, feature expansions, SEO tracking, and continuous support." }
];

export const WHY_CHOOSE_ME = [
  { icon: "Zap", title: "Fast Delivery", desc: "Sub-deadline delivery with rapid iteration and zero compromises on quality." },
  { icon: "Code", title: "Clean Architecture", desc: "Modular, well-commented, maintainable code structured for easy scaling." },
  { icon: "Cpu", title: "Scalable Systems", desc: "Engineered to handle high traffic spikes, async tasks, and growing databases seamlessly." },
  { icon: "Search", title: "SEO & Speed First", desc: "Built with 95+ PageSpeed scores, schema data, and high-converting search visibility." },
  { icon: "Bot", title: "AI Native Integration", desc: "Seamlessly embed Gemini, OpenAI, RAG pipelines, and autonomous automation flows." },
  { icon: "Smartphone", title: "Fluid Responsiveness", desc: "Flawless viewports across 4K monitors, laptops, tablets, and smartphones." },
  { icon: "Palette", title: "Award-Caliber UI", desc: "Futuristic dark aesthetics, soft glow, glassmorphism, and micro-interactions." },
  { icon: "ShieldCheck", title: "Reliable Support", desc: "Clear communication, regular progress updates, and dedicated post-launch support." }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Building Next-Gen AI Workflows with Model Context Protocol (MCP) & Gemini API",
    slug: "mcp-gemini-ai-workflows",
    category: "AI",
    date: "July 24, 2026",
    readTime: "5 min read",
    summary: "Discover how combining Google Gemini API with Model Context Protocol enables autonomous web agents to query databases and execute real-time actions.",
    content: `AI agents are transitioning from simple prompt-response bots into active decision-makers. By utilizing Model Context Protocol (MCP) alongside Google Gemini 2.5 Flash, developers can grant AI agents safe, structured access to local file systems, REST APIs, and database schemas.

In this guide, we break down:
1. Setting up server-side proxy routes in Express.js.
2. Structuring system prompts with strict JSON schemas.
3. Handling function calls to query real-time database endpoints seamlessly.
4. Ensuring zero API key leakage to the client browser.`,
    tags: ["Gemini API", "AI Automation", "MCP", "Express.js", "Prompt Engineering"],
    author: "Syed Muhammad Adeel Rashid"
  },
  {
    id: "blog-2",
    title: "Mastering WordPress Speed Optimization: 100/100 PageSpeed Secrets",
    slug: "wordpress-100-pagespeed-secrets",
    category: "WordPress",
    date: "June 18, 2026",
    readTime: "6 min read",
    summary: "Proven strategies for turning bloated WordPress & Elementor websites into sub-second speed demons without breaking functionality.",
    content: `WordPress is infamous for speed bottlenecks when loaded with plugins. However, with clean architecture and targeted asset optimization, achieving a 100/100 Google PageSpeed score is entirely achievable.

Key techniques discussed:
- Offloading heavy scripts and using defer/async attributes.
- Database transient cleanup and MySQL query indexing.
- Implementing modern Next-gen WebP & AVIF image formats.
- Cloudflare CDN edge caching for static HTML assets.`,
    tags: ["WordPress", "PageSpeed", "SEO", "WooCommerce", "Web Performance"],
    author: "Syed Muhammad Adeel Rashid"
  },
  {
    id: "blog-3",
    title: "Physics-Driven Problem Solving in Full Stack Web Architecture",
    slug: "physics-driven-web-architecture",
    category: "Web Development",
    date: "May 12, 2026",
    readTime: "4 min read",
    summary: "How principles from classical mechanics and thermodynamics can shape cleaner software abstractions, state flow, and data reduction.",
    content: `Software engineering is fundamentally the manipulation of state and logic under constraints. Drawing from my background in Physics (MPhil), this article explores how concepts like entropy (code rot), conservation of energy (computational budget), and vector mechanics apply directly to component state management and API design.`,
    tags: ["Physics", "Software Architecture", "Clean Code", "React", "State Management"],
    author: "Syed Muhammad Adeel Rashid"
  }
];

export const CERTIFICATIONS: Certificate[] = [
  {
    id: "cert-1",
    title: "Master in Full Stack Web Engineering",
    issuer: "Tech Institute Global",
    date: "2023",
    credentialUrl: "https://example.com/cert/fullstack",
    skills: ["React", "Node.js", "Express", "MongoDB", "TypeScript"],
    icon: "Award"
  },
  {
    id: "cert-2",
    title: "Google AI & Prompt Engineering Specialist",
    issuer: "Google AI Studio Certification",
    date: "2024",
    credentialUrl: "https://example.com/cert/google-ai",
    skills: ["Gemini API", "Prompt Engineering", "Multimodal AI", "LLM Fine-tuning"],
    icon: "Bot"
  },
  {
    id: "cert-3",
    title: "WordPress Architecture & Speed Mastery",
    issuer: "WordPress Professional Association",
    date: "2022",
    credentialUrl: "https://example.com/cert/wp-master",
    skills: ["WordPress PHP", "WooCommerce", "Core Web Vitals", "Security"],
    icon: "Globe"
  },
  {
    id: "cert-4",
    title: "Advanced Digital Marketing & Technical SEO",
    issuer: "Digital Marketing Board",
    date: "2022",
    credentialUrl: "https://example.com/cert/seo-marketing",
    skills: ["Technical SEO", "Brand Strategy", "Google Search Console", "Analytics"],
    icon: "TrendingUp"
  }
];
