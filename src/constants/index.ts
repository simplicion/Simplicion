// ============================================================================
// Simplicion — Constants & Static Content
// ============================================================================

import type {
  NavItem,
  Product,
  TechnologyCategory,
  Industry,
  ResearchArea,
  TimelineMilestone,
  Stat,
  SocialLink,
  FooterColumn,
  LabProject,
  JobPosting,
} from "@/types";

// ---------------------------------------------------------------------------
// Brand
// ---------------------------------------------------------------------------
export const BRAND = {
  name: "SIMPLICION",
  tagline: "Engineering Intelligence.",
  subtitle:
    "Building Technologies That Shape The Future.",
  description:
    "Building software, AI, cloud infrastructure, and intelligent technologies that empower the next generation of businesses and society.",
  url: "https://simplicion.com",
  founded: "2026",
} as const;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "Simplicion Labs", href: "/labs" },
  { label: "Company", href: "/company" },
  { label: "Careers", href: "/careers" },
];

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------
export const PRODUCTS: Product[] = [
  {
    id: "pitchin180",
    name: "Pitchin180",
    tagline: "Founder Networking Platform",
    description:
      "Pitchin180 is an AI-powered founder networking platform by Simplicion. Connect founders, angel investors, mentors, and startups through intelligent matchmaking algorithms. Built to accelerate startup growth and professional networking.",
    status: "live",
    href: "https://pitchin180.com",
    icon: "network",
  },
  {
    id: "workspace",
    name: "Pitchin180 Workspace",
    tagline: "Business Operating System",
    description:
      "Pitchin180 Workspace is an AI-powered Business Operating System (BOS) for startups and growing businesses. It features an integrated CRM, HR management, finance tracking, project management, and automated documentation built by Simplicion.",
    status: "live",
    href: "https://workspace.pitchin180.com",
    icon: "layout-dashboard",
  },
  {
    id: "join-cab",
    name: "JoinCab",
    tagline: "Long-Distance Ride & Travel Community",
    description:
      "JoinCab is a long-distance ride-sharing and travel community app under development by Simplicion Labs. Book intercity rides, explore curated tour packages, and build a verified travel community with people on the same routes.",
    status: "under-development",
    href: "/labs/join-cab",
    icon: "car",
  },
];

// ---------------------------------------------------------------------------
// Statistics
// ---------------------------------------------------------------------------
export const STATS: Stat[] = [
  { label: "Founded", value: "2026", isNumeric: false },
  { label: "Products", value: "3", isNumeric: true },
  { label: "Countries", value: "Global", isNumeric: false },
  { label: "Technologies", value: "25", suffix: "+", isNumeric: true },
  { label: "Users", value: "Growing", isNumeric: false },
];

// ---------------------------------------------------------------------------
// Technologies
// ---------------------------------------------------------------------------
export const TECHNOLOGIES: TechnologyCategory[] = [
  {
    category: "Artificial Intelligence",
    items: [
      { name: "Machine Learning" },
      { name: "Generative AI" },
      { name: "LLMs" },
      { name: "Agentic AI" },
      { name: "Computer Vision" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      { name: "Cloud Computing" },
      { name: "SaaS" },
      { name: "Cybersecurity" },
      { name: "Blockchain" },
    ],
  },
  {
    category: "Hardware & IoT",
    items: [
      { name: "Robotics" },
      { name: "Automation" },
      { name: "Embedded Systems" },
      { name: "IoT" },
    ],
  },
  {
    category: "Data & Platforms",
    items: [
      { name: "Data Analytics" },
      { name: "Developer Tools" },
      { name: "Enterprise Platforms" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Industries
// ---------------------------------------------------------------------------
export const INDUSTRIES: Industry[] = [
  { name: "Healthcare", icon: "heart-pulse" },
  { name: "Education", icon: "graduation-cap" },
  { name: "Finance", icon: "landmark" },
  { name: "Retail", icon: "shopping-bag" },
  { name: "Manufacturing", icon: "factory" },
  { name: "Construction", icon: "building-2" },
  { name: "Transportation", icon: "truck" },
  { name: "Logistics", icon: "package" },
  { name: "Government", icon: "shield" },
  { name: "Media", icon: "tv" },
  { name: "Agriculture", icon: "sprout" },
  { name: "Energy", icon: "zap" },
  { name: "Telecommunications", icon: "radio" },
  { name: "Consumer Electronics", icon: "smartphone" },
];

// ---------------------------------------------------------------------------
// Research Areas
// ---------------------------------------------------------------------------
export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "ai",
    name: "Artificial Intelligence",
    description:
      "Foundational and applied research in neural architectures, reasoning, and generalization.",
    icon: "brain",
  },
  {
    id: "robotics",
    name: "Robotics",
    description:
      "Intelligent robotic systems with perception, planning, and autonomous operation.",
    icon: "bot",
  },
  {
    id: "cloud",
    name: "Cloud Infrastructure",
    description:
      "Next-generation cloud computing, distributed systems, and scalable architecture.",
    icon: "cloud",
  },
  {
    id: "graph-ai",
    name: "Graph AI",
    description:
      "Graph neural networks, knowledge graphs, and relational reasoning systems.",
    icon: "git-branch",
  },
  {
    id: "distributed",
    name: "Distributed Systems",
    description:
      "Fault-tolerant, scalable systems for global-scale computation and data processing.",
    icon: "network",
  },
  {
    id: "multi-agent",
    name: "Multi-Agent Systems",
    description:
      "Cooperative and competitive multi-agent architectures for complex problem solving.",
    icon: "users",
  },
  {
    id: "llms",
    name: "Large Language Models",
    description:
      "Research in training, alignment, efficiency, and deployment of large language models.",
    icon: "message-square",
  },
  {
    id: "autonomous",
    name: "Autonomous Systems",
    description:
      "Self-governing systems that perceive, decide, and act in dynamic environments.",
    icon: "compass",
  },
  {
    id: "hci",
    name: "Human-Computer Interaction",
    description:
      "Designing intuitive, accessible, and human-centered interfaces and experiences.",
    icon: "monitor",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    description:
      "Advanced threat detection, zero-trust architectures, and security by design.",
    icon: "shield-check",
  },
  {
    id: "edge",
    name: "Edge Computing",
    description:
      "Low-latency computation at the edge for real-time processing and IoT applications.",
    icon: "cpu",
  },
  {
    id: "quantum",
    name: "Quantum-Inspired Computing",
    description:
      "Hybrid classical-quantum algorithms and quantum-inspired optimization techniques.",
    icon: "atom",
  },
];

// ---------------------------------------------------------------------------
// Timeline
// ---------------------------------------------------------------------------
export const TIMELINE: TimelineMilestone[] = [
  {
    year: "2026",
    title: "Launch Pitchin180",
    description: "Founder networking platform goes live.",
    status: "completed",
  },
  {
    year: "2026",
    title: "Launch Workspace",
    description: "AI-powered business operating system for startups.",
    status: "current",
  },
  {
    year: "2027",
    title: "Build AI Infrastructure",
    description: "Internal AI compute and model training infrastructure.",
    status: "upcoming",
  },
  {
    year: "2028",
    title: "Expand Globally",
    description: "Multi-region deployment and international operations.",
    status: "upcoming",
  },
  {
    year: "2029",
    title: "Launch Robotics",
    description: "First robotics products and intelligent hardware.",
    status: "upcoming",
  },
  {
    year: "2030+",
    title: "Future Computing",
    description: "Quantum-inspired computing and next-generation platforms.",
    status: "upcoming",
  },
];

// ---------------------------------------------------------------------------
// Social Links
// ---------------------------------------------------------------------------
export const SOCIAL_LINKS: SocialLink[] = [
  { name: "LinkedIn", href: "https://linkedin.com/company/simplicion", icon: "linkedin" },
  { name: "GitHub", href: "https://github.com/simplicion", icon: "github" },
  { name: "X", href: "https://x.com/simplicion", icon: "twitter" },
];

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { label: "Pitchin180", href: "https://pitchin180.com" },
      { label: "Workspace", href: "https://workspace.pitchin180.com" },
      { label: "Labs", href: "/labs" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Artificial Intelligence", href: "/research#ai" },
      { label: "Robotics", href: "/research#robotics" },
      { label: "Cloud Infrastructure", href: "/research#cloud" },
      { label: "All Research", href: "/research" },
    ],
  },
  {
    title: "Technology",
    links: [
      { label: "AI & ML", href: "/technology#ai" },
      { label: "Cloud", href: "/technology#cloud" },
      { label: "Platforms", href: "/technology#platforms" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "News", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Legal Links
// ---------------------------------------------------------------------------
export const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Security", href: "/security" },
];

// ---------------------------------------------------------------------------
// Lab Projects
// ---------------------------------------------------------------------------
export const LAB_PROJECTS: LabProject[] = [
  {
    id: "snap-air",
    name: "SnapAir",
    tagline: "Gesture-based System Controller",
    description: "Control your entire computer through a single application using hand gestures, eye tracking, and voice commands.",
    fullDescription: "SnapAir is a revolutionary human-computer interface designed to eliminate the need for traditional peripherals. By installing a single application, users can navigate their entire operating system and applications using intuitive hand gestures, precise eye-tracking, and natural voice commands. Engineered for accessibility, presentation environments, and spatial computing interfaces, SnapAir represents the next generation of seamless digital interaction.",
    status: "development",
    image: "/og-image.png"
  },
  {
    id: "snap-cli",
    name: "SnapCLI",
    tagline: "Infrastructure Development Toolkit",
    description: "Instantly bootstrap complex software architectures, from ecommerce to ride-sharing, with production-ready base infrastructure.",
    fullDescription: "SnapCLI is the ultimate developer productivity toolkit. Whether you're building a massively scalable ecommerce platform or a real-time ride-sharing application (like Rapido), SnapCLI provides the foundational architecture in seconds. It automatically provisions authentication, database schemas, and API gateways while adhering to strict High-Level Design (HLD) and Low-Level Design (LLD) principles. The generated codebase provides an enterprise-grade engineering base, saving months of initial setup time.",
    status: "development",
    image: "/og-image.png"
  },
];

// ---------------------------------------------------------------------------
// Careers — Open Internship Positions (1 post each)
// ---------------------------------------------------------------------------
const INTERNSHIP_BASE = {
  company: "Simplicion Private Limited",
  openings: 1,
  jobType: "Full-Time Internship",
  stipend: "₹5,000 per month",
  duration: "Initial 3 months",
  location: "Gayatri Nagar, Hyderabad, Telangana",
  workingDays: "Monday to Saturday",
  workingHours: "9:00 AM – 6:00 PM",
  aboutCompany:
    "Simplicion Private Limited is an IT and technology company working on software development, digital products, creative solutions, and innovative technology projects.",
  conditions: [
    { label: "Monthly Stipend", value: "₹5,000" },
    { label: "Internship Duration", value: "Initial 3 months" },
    { label: "Working Days", value: "Monday to Saturday" },
    { label: "Working Hours", value: "9:00 AM to 6:00 PM" },
    { label: "Work Location", value: "Gayatri Nagar, Hyderabad" },
    { label: "Personal Laptop", value: "Mandatory" },
  ],
};

function createInternshipPosting(
  fields: Omit<
    JobPosting,
    | "company"
    | "openings"
    | "jobType"
    | "stipend"
    | "duration"
    | "location"
    | "workingDays"
    | "workingHours"
    | "conditions"
    | "about"
  > & { aboutRole: string }
): JobPosting {
  const { aboutRole, ...rest } = fields;
  return {
    ...rest,
    company: INTERNSHIP_BASE.company,
    openings: INTERNSHIP_BASE.openings,
    jobType: INTERNSHIP_BASE.jobType,
    stipend: INTERNSHIP_BASE.stipend,
    duration: INTERNSHIP_BASE.duration,
    location: INTERNSHIP_BASE.location,
    workingDays: INTERNSHIP_BASE.workingDays,
    workingHours: INTERNSHIP_BASE.workingHours,
    about: [INTERNSHIP_BASE.aboutCompany, aboutRole],
    conditions: INTERNSHIP_BASE.conditions,
  };
}

export const CAREER_OPENINGS: JobPosting[] = [
  createInternshipPosting({
    id: "video-editor-intern",
    title: "Video Editor Intern",
    icon: "video",
    summary:
      "Create engaging short-form videos, reels, advertisements, and promotional content for our digital products and brand.",
    aboutRole:
      "We are looking for enthusiastic and creative individuals who are genuinely interested in learning video editing and developing their skills in a professional work environment.",
    responsibilities: [
      "Edit videos for social media, marketing, advertisements, and promotional content.",
      "Work on short-form videos, reels, and other creative video formats.",
      "Assist in creating engaging and visually appealing video content.",
      "Follow creative instructions and meet project deadlines.",
      "Learn and implement new editing techniques.",
      "Work closely with the creative and marketing teams.",
    ],
    requirements: [
      "A personal laptop is mandatory.",
      "Basic computer knowledge and familiarity with using digital tools.",
      "Genuine interest in video editing and content creation.",
      "Creativity, willingness to learn, and a positive attitude.",
      "Basic knowledge of video editing is an advantage, but not mandatory.",
      "Must be punctual, disciplined, and committed to learning.",
    ],
    trainingAndGrowth: [
      {
        text: "We will provide guidance and teach video editing skills to candidates who demonstrate genuine interest and willingness to learn.",
      },
      {
        text: "You will get practical experience working on real-world projects.",
      },
      {
        text: "You will have the opportunity to develop your creative and technical skills.",
      },
      {
        highlight: "After completing 3 months,",
        text: "candidates who demonstrate good performance, consistency, and improvement will be considered for a full-time position with a significantly better salary package.",
      },
    ],
    whoShouldApply:
      "This opportunity is ideal for freshers, students, and beginners who want to build a career in video editing. We value genuine interest, dedication, creativity, and willingness to learn more than existing editing experience.",
    closingNote:
      "Join Simplicion Private Limited and turn your interest in video editing into a professional skill and career.",
  }),
  createInternshipPosting({
    id: "social-media-manager-intern",
    title: "Social Media Manager Intern",
    icon: "share-2",
    summary:
      "Manage social media presence, plan content calendars, grow audience engagement, and collaborate on creative brand storytelling.",
    aboutRole:
      "We are looking for enthusiastic and creative individuals who are genuinely interested in learning social media management and developing their skills in a professional work environment.",
    responsibilities: [
      "Manage and schedule daily posts across social media platforms for marketing and promotional campaigns.",
      "Plan content calendars, write engaging captions, and research trending formats, reels, and hashtags.",
      "Assist in growing brand visibility and engaging with online communities across platforms.",
      "Follow creative instructions and meet project deadlines.",
      "Learn and implement new social media growth and content strategies.",
      "Work closely with the video editing, creative, and marketing teams.",
    ],
    requirements: [
      "A personal laptop is mandatory.",
      "Basic computer knowledge and familiarity with using social media platforms and digital tools.",
      "Genuine interest in social media management, trends, and content creation.",
      "Creativity, good communication, willingness to learn, and a positive attitude.",
      "Basic knowledge of social media handling or scheduling tools is an advantage, but not mandatory.",
      "Must be punctual, disciplined, and committed to learning.",
    ],
    trainingAndGrowth: [
      {
        text: "We will provide guidance and teach social media management skills to candidates who demonstrate genuine interest and willingness to learn.",
      },
      {
        text: "You will get practical experience working on real-world projects.",
      },
      {
        text: "You will have the opportunity to develop your creative, strategic, and communication skills.",
      },
      {
        highlight: "After completing 3 months,",
        text: "candidates who demonstrate good performance, consistency, and improvement will be considered for a full-time position with a significantly better salary package.",
      },
    ],
    whoShouldApply:
      "This opportunity is ideal for freshers, students, and beginners who want to build a career in social media management. We value genuine interest, dedication, creativity, and willingness to learn more than existing management experience.",
    closingNote:
      "Join Simplicion Private Limited and turn your interest in social media into a professional skill and career.",
  }),
  createInternshipPosting({
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    icon: "trending-up",
    summary:
      "Support online marketing campaigns, SEO, performance analytics, and digital growth initiatives for our products and solutions.",
    aboutRole:
      "We are looking for enthusiastic and creative individuals who are genuinely interested in learning digital marketing and developing their skills in a professional work environment.",
    responsibilities: [
      "Assist in planning and executing digital marketing campaigns for products, advertisements, and promotions.",
      "Support SEO, keyword research, content optimization, and online outreach activities.",
      "Help track campaign performance metrics and prepare regular insights.",
      "Follow creative and strategic instructions and meet project deadlines.",
      "Learn and implement new digital marketing tools and growth techniques.",
      "Work closely with the creative, video editing, and social media teams.",
    ],
    requirements: [
      "A personal laptop is mandatory.",
      "Basic computer knowledge and familiarity with using digital tools.",
      "Genuine interest in digital marketing, online growth, and brand promotion.",
      "Creativity, willingness to learn, and a positive attitude.",
      "Basic knowledge of digital marketing, SEO, or analytics is an advantage, but not mandatory.",
      "Must be punctual, disciplined, and committed to learning.",
    ],
    trainingAndGrowth: [
      {
        text: "We will provide guidance and teach digital marketing skills to candidates who demonstrate genuine interest and willingness to learn.",
      },
      {
        text: "You will get practical experience working on real-world projects.",
      },
      {
        text: "You will have the opportunity to develop your creative, analytical, and technical skills.",
      },
      {
        highlight: "After completing 3 months,",
        text: "candidates who demonstrate good performance, consistency, and improvement will be considered for a full-time position with a significantly better salary package.",
      },
    ],
    whoShouldApply:
      "This opportunity is ideal for freshers, students, and beginners who want to build a career in digital marketing. We value genuine interest, dedication, creativity, and willingness to learn more than existing marketing experience.",
    closingNote:
      "Join Simplicion Private Limited and turn your interest in digital marketing into a professional skill and career.",
  }),
];
