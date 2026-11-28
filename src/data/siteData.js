/**
 * ============================================================================
 * SITEDATA.JS - Centralized Data Store
 * ============================================================================
 *
 * This file contains all static content and configuration data for the website.
 * Centralizing data here makes it easy to:
 * - Update content without touching component code
 * - Maintain consistency across pages
 * - Potentially connect to a CMS in the future
 *
 * SECTIONS:
 * 1. Company Info - Basic company details
 * 2. Navigation Links - Header/Footer navigation
 * 3. Social Links - Social media profiles
 * 4. Services - Service offerings
 * 5. Founders - Team member info
 * 6. FAQs - Frequently asked questions
 * 7. Technologies - Tech stack list
 * 8. Why Choose Us - Value propositions
 *
 * ICONS:
 * Icons are stored as string names (e.g., "Code2") and mapped to
 * actual Lucide React components in the consuming components.
 * ============================================================================
 */

// =============================================================================
// COMPANY INFORMATION
// =============================================================================
// Basic company details used across the site (footer, contact, meta tags)
export const companyInfo = {
  name: "Anjaya Systems",
  tagline: "Software Solutions for Growing Businesses",
  description:
    "Founded by software engineers with experience building business applications across different domains, Anjaya Systems helps businesses transform ideas into reliable software solutions. From custom business software and SaaS products to automation tools and web applications, we focus on building practical solutions that create real value.",
  email: "contact@anjayasystems.com",
  phone: "8104773690",
  location: "Mumbai, India",
  founded: 2024,
  website: "https://anjayasystems.com",
  // Phone in international format for tel: links. FOUNDERS: confirm.
  phoneIntl: "+918104773690",
  phoneDisplay: "+91 81047 73690",
  // WhatsApp number in international digits only (e.g. "918104773690").
  // Leave null until the founders confirm which number takes WhatsApp
  // enquiries — the new site hides WhatsApp buttons while this is null.
  whatsapp: null,
};

// =============================================================================
// PRIMARY NAVIGATION (new design system — Navbar.jsx and Footer.jsx)
// =============================================================================
// All primary sections now have their own pages.
// The older /services page is kept but no longer linked from navigation.
export const primaryNav = [
  { name: "Products", path: "/products" },
  { name: "Custom Software", path: "/custom-software-development" },
  { name: "Industries", path: "/industries" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

// =============================================================================
// NAVIGATION LINKS
// =============================================================================
// Used in Navbar and Footer. Path must match routes in App.jsx
// Note: Paths starting with # are section anchors on the home page (smooth scroll)
export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/#projects" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

// =============================================================================
// SOCIAL MEDIA LINKS
// =============================================================================
// Icon names correspond to Lucide icons (mapped in components)
export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/anjayasystems",
    icon: "Linkedin",
  },
  // {
  //   name: "Instagram",
  //   url: "https://instagram.com/anjayasystems",
  //   icon: "Instagram",
  // },
];

// =============================================================================
// SERVICES DATA
// =============================================================================
// Each service has: id, title, descriptions, icon, benefits, and industries
// Icon names are mapped to Lucide components in Services.jsx
export const services = [
  {
    id: 1,
    title: "Custom Business Software",
    shortDescription:
      "Software built around your business processes and daily operations.",
    description:
      "We develop custom software solutions that help businesses manage operations, employees, customers, data, and workflows more efficiently. Every solution is designed specifically for your business requirements.",
    icon: "Code2",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    benefits: [
      "Built around your workflow",
      "Improved operational efficiency",
      "Scalable and maintainable",
      "Long-term support",
    ],
    industries: [
      "Startups",
      "SMEs",
      "Healthcare",
      "Operations Teams",
      "Growing Businesses",
    ],
  },
  {
    id: 2,
    title: "SaaS Development",
    shortDescription:
      "Build and launch SaaS products with modern technologies.",
    description:
      "We help founders and businesses turn ideas into SaaS products. From MVP development to production-ready platforms, we build secure, scalable applications that support long-term growth.",
    icon: "Cloud",
    technologies: ["React", "Node.js", "MongoDB", "AWS"],
    benefits: [
      "Fast MVP development",
      "Subscription-ready systems",
      "Scalable architecture",
      "Cloud deployment",
    ],
    industries: ["Startups", "Product Companies", "B2B Businesses"],
  },
  {
    id: 3,
    title: "CRM & ERP Systems",
    shortDescription:
      "Centralized systems for managing customers, operations, and business processes.",
    description:
      "We build CRM and ERP solutions that help businesses manage customers, inventory, sales, employees, and operations from a single platform.",
    icon: "Users",
    technologies: ["React", "Node.js", "PostgreSQL"],
    benefits: [
      "Centralized business management",
      "Automated workflows",
      "Better reporting",
      "Improved productivity",
    ],
    industries: [
      "Retail",
      "Manufacturing",
      "Healthcare",
      "Logistics",
      "Sales Teams",
    ],
  },
  {
    id: 4,
    title: "Web Application",
    shortDescription:
      "Modern web applications designed for performance and business growth.",
    description:
      "We create secure and scalable web applications that help businesses deliver better experiences to customers, employees, and partners.",
    icon: "Globe",
    technologies: ["React", "Tailwind CSS", "Node.js"],
    benefits: [
      "Responsive design",
      "Fast performance",
      "Secure architecture",
      "Easy maintenance",
    ],
    industries: ["Startups", "SMEs", "Healthcare", "Education", "Finance"],
  },
  {
    id: 5,
    title: "Mobile App Development",
    shortDescription: "Cross-platform mobile applications for Android and iOS.",
    description:
      "We build mobile applications that help businesses reach customers, improve engagement, and provide services on the go.",
    icon: "Smartphone",
    technologies: ["React Native", "Expo", "Firebase"],
    benefits: [
      "Android & iOS support",
      "Single codebase",
      "Faster development",
      "Easy maintenance",
    ],
    industries: ["Startups", "E-commerce", "Healthcare", "Service Businesses"],
  },
  {
    id: 6,
    title: "API Development & Integrations",
    shortDescription:
      "Connect systems, applications, and third-party services seamlessly.",
    description:
      "We build secure APIs and integrations that allow different applications, software platforms, and business systems to communicate efficiently.",
    icon: "Webhook",
    technologies: ["REST API", "GraphQL", "Node.js"],
    benefits: [
      "System integrations",
      "Secure data exchange",
      "Scalable architecture",
      "Reliable performance",
    ],
    industries: [
      "SaaS Platforms",
      "Web Applications",
      "Healthcare",
      "Enterprise Systems",
    ],
  },
];

// Stats Data
export const stats = [
  {
    value: "3+",
    label: "Years Experience",
    icon: "Calendar",
  },
  {
    value: "Multiple",
    label: "Production Projects",
    icon: "Rocket",
  },
  {
    value: "Modern",
    label: "Tech Stack",
    icon: "Cpu",
  },
  {
    value: "Direct",
    label: "Developer Communication",
    icon: "MessageCircle",
  },
];

export const whyChooseUs = [
  {
    title: "Direct Developer Communication",
    description:
      "Work directly with the developers building your software. Clear communication means faster decisions and better results.",
    icon: "MessageCircle",
  },

  {
    title: "Solutions Built Around Your Business",
    description:
      "We don't believe in one-size-fits-all software. Every solution is designed around your processes, goals, and requirements.",
    icon: "Code2",
  },

  {
    title: "Modern & Scalable Technology",
    description:
      "We use modern technologies and development practices to build secure, reliable, and scalable applications.",
    icon: "Cpu",
  },

  {
    title: "Transparent Development Process",
    description:
      "Regular updates, clear timelines, and complete visibility throughout the development journey.",
    icon: "Zap",
  },

  {
    title: "Startup & Business Friendly",
    description:
      "Whether you're launching a startup or improving existing operations, we focus on practical solutions that deliver value.",
    icon: "Rocket",
  },

  {
    title: "Long-Term Support",
    description:
      "Our relationship doesn't end after deployment. We continue to support, maintain, and improve your software as your business grows.",
    icon: "HeartHandshake",
  },
];

// Company Values
export const companyValues = [
  {
    title: "Honest Communication",
    description:
      "We believe in clear communication, realistic expectations, and keeping clients informed throughout every stage of the project.",
    icon: "Eye",
  },
  {
    title: "Quality & Reliability",
    description:
      "We focus on building reliable software solutions that businesses can depend on every day.",
    icon: "Award",
  },
  {
    title: "Business-Focused Solutions",
    description:
      "Technology should solve real business problems. We build software that creates measurable value and improves operations.",
    icon: "CheckCircle",
  },
  {
    title: "Long-Term Partnerships",
    description:
      "Our goal is not just delivering projects but building lasting relationships with the businesses we work with.",
    icon: "Users",
  },
  {
    title: "Continuous Improvement",
    description:
      "We constantly learn, improve our processes, and adopt modern technologies to deliver better solutions.",
    icon: "TrendingUp",
  },
  {
    title: "Ownership & Accountability",
    description:
      "We take responsibility for the quality, performance, and success of every project we deliver.",
    icon: "Lightbulb",
  },
];
export const developmentProcess = [
  {
    step: 1,
    title: "Requirement Discussion",
    description:
      "We start by understanding your business, challenges, goals, and project requirements.",
  },

  {
    step: 2,
    title: "Planning & Proposal",
    description:
      "We define the project scope, features, timeline, and development approach.",
  },

  {
    step: 3,
    title: "Design & Prototyping",
    description:
      "We create user-friendly designs and workflows before development begins.",
  },

  {
    step: 4,
    title: "Development",
    description:
      "Our team builds the application using modern technologies and best practices.",
  },

  {
    step: 5,
    title: "Testing & Review",
    description:
      "We thoroughly test the system and review it with you to ensure everything works as expected.",
  },

  {
    step: 6,
    title: "Launch",
    description:
      "The application is deployed and made available for your team or customers.",
  },

  {
    step: 7,
    title: "Ongoing Support",
    description:
      "We provide maintenance, updates, improvements, and technical support after launch.",
  },
];

// =============================================================================
// ONGOING PROJECTS
// =============================================================================
// Premium showcase of projects currently in active development
export const ongoingProjects = [
  {
    id: 1,
    name: "Task Tracker",
    status: "Ongoing Development",
    shortDescription:
      "A modern project and task management platform designed to help businesses organize their work, improve team collaboration, and monitor project progress from planning to completion.",
    fullDescription:
      "Task Tracker is a comprehensive project management system that enables organizations to manage projects, assign tasks, track development progress, coordinate testing activities, maintain complete task history, and improve communication between developers, testers, managers, and administrators.",
    liveUrl: "http://tasktracker.anjayasystems.com/",
    keyFeatures: [
      {
        title: "Project Management",
        description: "Organize and manage multiple projects with centralized information",
        icon: "FolderOpen",
      },
      {
        title: "Task Assignment",
        description: "Assign tasks to team members and track progress in real-time",
        icon: "CheckSquare",
      },
      {
        title: "Team Collaboration",
        description: "Improve communication between developers, testers, and managers",
        icon: "Users",
      },
      {
        title: "Development Workflow",
        description: "Structured workflow ensuring clear development process",
        icon: "GitBranch",
      },
      {
        title: "Testing Management",
        description: "Coordinate testing activities and manage test cases",
        icon: "Zap",
      },
      {
        title: "Activity History",
        description: "Maintain complete task history and timeline tracking",
        icon: "Clock",
      },
      {
        title: "Role Management",
        description: "Organization-based teams with role-based access control",
        icon: "Shield",
      },
      {
        title: "Real-time Monitoring",
        description: "Monitor project progress and task status instantly",
        icon: "Eye",
      },
    ],
    businessBenefits: [
      "Improve team productivity",
      "Organize projects efficiently",
      "Track every stage of development",
      "Reduce communication gaps",
      "Maintain complete project history",
      "Streamline software delivery",
      "Increase project transparency",
      "Better collaboration between development and testing teams",
    ],
  },
];

// Testimonials - Empty for now, add testimonials when available
export const testimonials = [];

/* Sample testimonials for future use:
[
  {
    id: 1,
    name: "Rahul Mehta",
    company: "QuickKart",
    role: "Founder",
    image: "/testimonials/rahul.jpg",
    text:
      "Anjaya Systems helped us build our internal dashboard and order management system. Communication was smooth and the final product worked exactly as expected.",
    rating: 5,
  },
]
*/

// Portfolio Projects
export const projects = [
  {
    id: 1,
    title: "SaaS Analytics Dashboard",
    category: "SaaS",
    description:
      "A modern analytics dashboard for tracking business performance and operational data.",
    technologies: ["React", "Node.js", "PostgreSQL", "Chart.js"],
  },

  {
    id: 2,
    title: "Inventory Management Platform",
    category: "ERP",
    description:
      "Inventory and operations platform with warehouse tracking and reporting.",
    technologies: ["React", "Python", "PostgreSQL", "AWS"],
  },

  {
    id: 3,
    title: "CRM Dashboard",
    category: "CRM",
    description:
      "Custom CRM system with lead tracking, sales management, and reporting tools.",
    technologies: ["React", "Node.js", "MongoDB"],
  },

  {
    id: 4,
    title: "Business Automation Portal",
    category: "Automation",
    description:
      "Automation system connecting multiple workflows and reducing repetitive operations.",
    technologies: ["Node.js", "PostgreSQL", "Docker"],
  },
];

// Project Categories
export const projectCategories = [
  "All",
  "SaaS",
  "CRM",
  "ERP",
  "Automation",
  "Web App",
];

// Founders
// FOUNDERS: the names and bios below came with the original site and have
// not been confirmed (the photo paths don't exist). The About page shows
// this list only when FOUNDERS_CONFIRMED is true. Replace the entries with
// real details, then set it to true.
export const FOUNDERS_CONFIRMED = false;
export const founders = [
  {
    name: "Arjun Sharma",
    role: "Co-Founder",
    image: "/team/arjun.jpg",
    bio: "Backend-focused software engineer with experience building scalable business applications and APIs. Interested in clean architecture, performance, and solving real operational problems through software.",
  },

  {
    name: "Vikram Patel",
    role: "Co-Founder",
    image: "/team/vikram.jpg",
    bio: "Full-stack developer working with React, Node.js, and cloud technologies. Focused on building fast, modern applications with clean user experiences and reliable systems.",
  },
];

// FAQ
export const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We primarily work with startups, SMEs, founders, and growing businesses looking to build modern software products or automate operations.",
  },

  {
    question: "Do you build MVPs for startups?",
    answer:
      "Yes. We help startups and founders build MVPs quickly so they can validate ideas and launch faster.",
  },

  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We provide maintenance, feature updates, and technical support after deployment.",
  },

  {
    question: "How do you communicate during projects?",
    answer:
      "We maintain direct communication through WhatsApp, Slack, email, and regular meetings depending on project requirements.",
  },

  {
    question: "What technologies do you work with?",
    answer:
      "We mainly work with React, Node.js, PostgreSQL, React Native, cloud services, and modern JavaScript ecosystems.",
  },
];

// Technologies
export const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "TypeScript", category: "Language" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "React Native", category: "Mobile" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Python", category: "Backend" },
  { name: "GraphQL", category: "API" },
  { name: "Firebase", category: "Backend" },
];
