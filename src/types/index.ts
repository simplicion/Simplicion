// ============================================================================
// Simplicion — Type Definitions
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: "live" | "in-development" | "under-development" | "coming-soon";
  href: string;
  icon: string;
}

export interface Technology {
  name: string;
  icon?: string;
}

export interface TechnologyCategory {
  category: string;
  items: Technology[];
}

export interface Industry {
  name: string;
  icon: string;
}

export interface ResearchArea {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  status: "completed" | "current" | "upcoming";
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
  isNumeric: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface FooterColumn {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}

export interface LabProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  fullDescription: string;
  status: "working" | "development";
  image: string;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  openings: number;
  jobType: string;
  stipend: string;
  duration: string;
  location: string;
  workingDays: string;
  workingHours: string;
  icon: "video" | "share-2" | "trending-up";
  summary: string;
  about: string[];
  responsibilities: string[];
  requirements: string[];
  trainingAndGrowth: {
    text: string;
    highlight?: string;
  }[];
  conditions: {
    label: string;
    value: string;
  }[];
  whoShouldApply: string;
  closingNote: string;
}
