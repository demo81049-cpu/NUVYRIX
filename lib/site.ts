import {
  AppWindow,
  Cloud,
  Globe,
  LayoutDashboard,
  Palette,
  Plug,
  ShoppingCart,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "NUVYRIX",
  fullName: "NUVYRIX TECHNOLOGIES",
  tagline: "Build. Launch. Grow.",
  description:
    "NUVYRIX TECHNOLOGIES is a software development company in Kolkata building web applications, CRM and admin dashboards, mobile apps, e-commerce platforms and business websites for companies across India.",
  serviceAreas: ["Kolkata", "West Bengal", "India"],
  email: "rishibakshi1234@gmail.com",
  phone: "8617384050",
  phoneDisplay: "+91 86173 84050",
  phoneHref: "tel:+918617384050",
  whatsappHref: "https://wa.me/918617384050",
  url: "https://nuvyrix.online",
  city: "Kolkata",
  region: "West Bengal",
  country: "India",
};

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/payment", label: "Pay" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  /** One-line summary used on cards. */
  description: string;
  /** Longer paragraph used on the service's own page. */
  intro: string;
  /** Short tag line shown under cards. */
  points: string[];
  builds: string[];
  deliverables: string[];
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "web-application-development",
    title: "Web application development",
    shortTitle: "Web applications",
    icon: AppWindow,
    description:
      "Custom web apps and SaaS products with logins, user roles, payments and integrations — built to scale.",
    intro:
      "We build custom web applications that replace spreadsheets and manual work: secure logins, user roles, payments, notifications and integrations, on a modern Next.js and Node.js stack that any developer can maintain.",
    points: ["SaaS", "Portals", "Booking systems"],
    builds: [
      "SaaS products and MVPs",
      "Customer and vendor portals",
      "Booking and scheduling systems",
      "Internal tools and workflow apps",
    ],
    deliverables: [
      "Written scope and fixed quote",
      "Weekly demos on a staging link",
      "Full source code ownership",
      "Launch support and documentation",
    ],
    seoTitle: "Web Application Development Company in Kolkata",
    seoDescription:
      "Custom web application and SaaS development in Kolkata. NUVYRIX builds portals, booking systems and internal tools with Next.js and Node.js.",
  },
  {
    slug: "crm-dashboard-development",
    title: "CRM & admin dashboard development",
    shortTitle: "CRM & dashboards",
    icon: LayoutDashboard,
    description:
      "Track leads, customers, orders and staff in one place, with reports and charts your team actually uses.",
    intro:
      "We build CRMs and admin panels shaped around how your team sells and operates — leads, customers, orders, invoices, inventory and staff — with role-based access and reports you can trust.",
    points: ["CRM", "ERP modules", "Analytics"],
    builds: [
      "Custom CRM systems",
      "Admin and back-office panels",
      "ERP modules for inventory and billing",
      "Analytics and reporting dashboards",
    ],
    deliverables: [
      "Role-based access control",
      "Exports to Excel and PDF",
      "Email and WhatsApp alerts",
      "Data migration from your spreadsheets",
    ],
    seoTitle: "CRM & Admin Dashboard Development in Kolkata",
    seoDescription:
      "Custom CRM, admin panel and dashboard development in Kolkata. Manage leads, customers, orders, invoices and staff in one secure system.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile app development",
    shortTitle: "Mobile apps",
    icon: Smartphone,
    description:
      "Android and iOS apps from one codebase, published on Google Play and the App Store.",
    intro:
      "We build cross-platform mobile apps with React Native — one codebase for Android and iOS, published to Google Play and the App Store, and connected to your web dashboard.",
    points: ["React Native", "Android", "iOS"],
    builds: [
      "Customer and ordering apps",
      "Delivery and field-staff apps",
      "Booking and membership apps",
      "Companion apps for web products",
    ],
    deliverables: [
      "Google Play and App Store publishing",
      "Push notifications",
      "Crash and usage analytics",
      "Admin dashboard to manage the app",
    ],
    seoTitle: "Mobile App Development Company in Kolkata (Android & iOS)",
    seoDescription:
      "Android and iOS mobile app development in Kolkata with React Native. NUVYRIX builds ordering, delivery, booking and rewards apps.",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce & marketplace development",
    shortTitle: "E-commerce",
    icon: ShoppingCart,
    description:
      "Online stores and marketplaces with catalogues, carts, Razorpay and UPI payments, and order tracking.",
    intro:
      "We build online stores and multi-vendor marketplaces with fast catalogues, carts, Razorpay and UPI checkout, order tracking and an admin panel to run it all.",
    points: ["Stores", "Marketplaces", "D2C"],
    builds: [
      "D2C online stores",
      "Multi-vendor marketplaces",
      "Grocery and delivery platforms",
      "B2B wholesale ordering portals",
    ],
    deliverables: [
      "Razorpay, UPI and cash-on-delivery",
      "Order and stock management",
      "Search-friendly product pages",
      "Customer accounts and order history",
    ],
    seoTitle: "E-commerce Website & Marketplace Development in Kolkata",
    seoDescription:
      "E-commerce website, online store and marketplace development in Kolkata with Razorpay and UPI payments, order tracking and admin panels.",
  },
  {
    slug: "website-development",
    title: "Business website development",
    shortTitle: "Business websites",
    icon: Globe,
    description:
      "Fast, search-friendly company websites and landing pages that turn visitors into enquiries.",
    intro:
      "We design and build fast, mobile-first company websites and landing pages, set up for search engines from day one and designed to turn visitors into enquiries.",
    points: ["Company sites", "Landing pages", "SEO"],
    builds: [
      "Company and corporate websites",
      "Landing pages for campaigns",
      "Brand and portfolio websites",
      "Website redesigns",
    ],
    deliverables: [
      "Technical SEO setup",
      "Google Analytics and Search Console",
      "Mobile-first, fast-loading pages",
      "Contact forms that email your team",
    ],
    seoTitle: "Website Design & Development Company in Kolkata",
    seoDescription:
      "Business website design and development in Kolkata. Fast, mobile-first, SEO-ready company websites and landing pages by NUVYRIX.",
  },
  {
    slug: "ui-ux-design",
    title: "UI / UX design",
    shortTitle: "UI / UX design",
    icon: Palette,
    description:
      "Wireframes, prototypes and polished interfaces that are clear, on-brand and easy to build.",
    intro:
      "We design product interfaces that are clear and on-brand — from user flows and wireframes to clickable prototypes and a component library your developers can build from.",
    points: ["Figma", "Prototypes", "Design systems"],
    builds: [
      "App and dashboard interfaces",
      "Website and landing page design",
      "Clickable prototypes",
      "Design systems and component libraries",
    ],
    deliverables: [
      "Figma files you own",
      "Mobile and desktop layouts",
      "Developer-ready specs",
      "Review rounds before build",
    ],
    seoTitle: "UI/UX Design Services in Kolkata",
    seoDescription:
      "UI/UX design for web apps, dashboards, mobile apps and websites in Kolkata — wireframes, prototypes and design systems.",
  },
  {
    slug: "api-integration",
    title: "API & third-party integrations",
    shortTitle: "API & integrations",
    icon: Plug,
    description:
      "Connect payment gateways, WhatsApp, SMS, email and other services to your software.",
    intro:
      "We connect your software to the services your business already uses — payment gateways, WhatsApp, SMS, email and third-party APIs — and build clean APIs for your own apps.",
    points: ["REST APIs", "Webhooks", "Payments"],
    builds: [
      "Razorpay and payment gateway setup",
      "WhatsApp, SMS and email notifications",
      "REST APIs for web and mobile apps",
      "Webhooks and data sync between tools",
    ],
    deliverables: [
      "Secure server-side integration",
      "Error logging and retries",
      "API documentation",
      "Test-mode verification before going live",
    ],
    seoTitle: "API Development & Integration Services in Kolkata",
    seoDescription:
      "API development and third-party integration in Kolkata — Razorpay payments, WhatsApp, SMS and email notifications, webhooks and data sync.",
  },
  {
    slug: "cloud-hosting-devops",
    title: "Cloud hosting & deployment",
    shortTitle: "Cloud & hosting",
    icon: Cloud,
    description:
      "Secure deployment, backups and monitoring on Vercel, AWS or your own servers.",
    intro:
      "We deploy and run your software on reliable cloud platforms such as Vercel and AWS, with HTTPS, backups, monitoring and automatic deployments from your code repository.",
    points: ["Vercel", "AWS", "CI/CD"],
    builds: [
      "Production deployment on Vercel or AWS",
      "Domains, HTTPS and email setup",
      "Automated deployments from Git",
      "Backups and uptime monitoring",
    ],
    deliverables: [
      "Accounts in your name",
      "Security headers and HTTPS",
      "Environment and secrets setup",
      "Handover notes for your team",
    ],
    seoTitle: "Cloud Hosting & Deployment Services in Kolkata",
    seoDescription:
      "Cloud hosting, deployment and DevOps for web apps and websites in Kolkata — Vercel, AWS, HTTPS, backups and monitoring.",
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & support",
    shortTitle: "Maintenance & support",
    icon: Wrench,
    description:
      "Bug fixes, updates, new features and performance work on a monthly plan after launch.",
    intro:
      "After launch we keep your product healthy — bug fixes, security and dependency updates, performance work and new features, on a monthly plan with a team that already knows your code.",
    points: ["Updates", "Fixes", "New features"],
    builds: [
      "Bug fixes and small improvements",
      "Security and dependency updates",
      "Performance and SEO tuning",
      "New features on a roadmap",
    ],
    deliverables: [
      "Monthly summary of work done",
      "Agreed response times",
      "Priority fixes for production issues",
      "One team that knows your code",
    ],
    seoTitle: "Website & App Maintenance and Support in Kolkata",
    seoDescription:
      "Monthly maintenance and support for websites, web apps and mobile apps in Kolkata — bug fixes, updates, performance and new features.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  imageAlt: string;
  outcome: string;
  gradient: string;
  image: string;
  url: string;
};

export const projects: Project[] = [
  {
    slug: "bringbasket",
    title: "BringBasket",
    category: "Web + App",
    summary:
      "Fresh grocery delivery platform with wallet cashback, 45-minute delivery, and franchise growth across India.",
    imageAlt: "Fresh vegetables arranged on a supermarket display",
    outcome: "Live at bringbasket.in",
    gradient: "from-emerald-400 via-sky-500 to-violet-600",
    image: "/projects/bringbasket.jpg",
    url: "https://bringbasket.in/",
  },
  {
    slug: "cirkle",
    title: "cirKle Market",
    category: "Web + App",
    summary:
      "B2B kirana wholesale FMCG platform—wholesale pricing and 60-minute delivery for retailers in Noida & Greater Noida.",
    imageAlt: "A person using a laptop and phone at a cafe table",
    outcome: "Live at cirkle.market",
    gradient: "from-orange-400 via-rose-500 to-violet-600",
    image: "/projects/cirkle.jpg",
    url: "https://cirkle.market/",
  },
  {
    slug: "vnoras",
    title: "Vnoras",
    category: "Web",
    summary:
      "Founding membership site for international travel safety—human concierge, trip planning, and pre-launch reservations.",
    imageAlt: "Airplane wing above clouds at sunset",
    outcome: "Live at vnoras.com",
    gradient: "from-sky-400 via-indigo-500 to-violet-700",
    image: "/projects/vnoras.jpg",
    url: "https://vnoras.com/",
  },
  {
    slug: "paykash",
    title: "PayKash",
    category: "App",
    summary:
      "Cashback rewards app for recharges, bill pay, insurance, and credit card payments with instant redeemable savings.",
    imageAlt: "Retail customer completing a checkout with a payment terminal",
    outcome: "Live at paykash.in",
    gradient: "from-cyan-400 via-blue-600 to-fuchsia-500",
    image: "/projects/paykash.jpg",
    url: "https://paykash.in/",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "A free call to understand your goals, users and budget. You get a written scope and a fixed quote.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes and designs you approve before a line of code is written.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Regular demos on a live staging link, so you always see real progress.",
  },
  {
    step: "04",
    title: "Launch & grow",
    description:
      "Go live with monitoring and backups, then keep improving with ongoing support.",
  },
];

export const values = [
  {
    title: "Craft over templates",
    description:
      "Every project gets intentional design and code—not a one-size-fits-all theme.",
  },
  {
    title: "Clarity in collaboration",
    description:
      "Plain language, visible milestones, and no surprise invoices. You’re always in the loop.",
  },
  {
    title: "Built to last",
    description:
      "Accessible, maintainable products that grow with you—not tech debt that holds you back.",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "PostgreSQL",
  "Razorpay",
  "Firebase",
  "AWS",
  "Vercel",
  "Figma",
] as const;

export const engagementModels = [
  {
    name: "Fixed-price project",
    description:
      "A defined scope delivered for one agreed price, quoted in writing before work starts.",
    bestFor: "New websites, apps and MVPs with clear requirements",
  },
  {
    name: "Dedicated developer",
    description:
      "A developer from our team working on your product every month, managed by us.",
    bestFor: "Growing products with a long roadmap",
  },
  {
    name: "Support retainer",
    description:
      "Monthly hours for fixes, updates, security patches and small features after launch.",
    bestFor: "Live products that need ongoing care",
  },
] as const;

export const faqs = [
  {
    q: "What kinds of software does NUVYRIX build?",
    a: "Web applications and SaaS products, CRM and admin dashboards, ERP modules, customer portals, e-commerce stores and marketplaces, business websites, and Android and iOS mobile apps — plus the APIs and integrations that connect them.",
  },
  {
    q: "How much does a website, web app or mobile app cost?",
    a: "It depends on the scope. After a free discovery call we send a written scope with a fixed quote, so you know the full cost before any work starts.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on size and features. Your proposal includes a step-by-step timeline, and you see progress on a live staging link while we build.",
  },
  {
    q: "Do I own the source code?",
    a: "Yes. Once the project is paid for, the code, designs and accounts are yours, and we hand over documentation.",
  },
  {
    q: "Do you work with clients outside Kolkata?",
    a: "Yes. We are based in Kolkata, West Bengal, and work with businesses across India and abroad over calls, WhatsApp and email.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer monthly support plans covering bug fixes, updates, security patches, monitoring and new features.",
  },
] as const;

export const projectTypes = [
  "Web application",
  "CRM / admin dashboard",
  "Mobile app",
  "E-commerce store",
  "Business website",
  "UI / UX design",
  "Ongoing support",
  "Not sure yet",
] as const;
