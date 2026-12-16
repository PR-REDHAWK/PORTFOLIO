export interface NavItem {
  number: string;
  label: string;
  shortLabel: string;
  href: string;
  sectionId: string;
  isAvailable: boolean;
  tag?: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string | null;
  username?: string;
  isAvailable: boolean;
  note?: string;
}

export interface ContactConfig {
  email: string | null;
  location: string;
  socials: SocialLink[];
  resume: {
    path: string;
    isAvailable: boolean;
  };
}

export interface SiteConfig {
  name: string;
  eyebrow: string;
  role: string;
  location: string;
  tagline: string;
  description: string;
  status: string;
  year: number;
  contact: ContactConfig;
  education: {
    degree: string;
    field: string;
    institution: string;
    location: string;
    graduationYear: number;
  };
  interests: string[];
  navItems: NavItem[];
}

export const siteConfig: SiteConfig = {
  name: "Priyanshu Panwar",
  eyebrow: "Software Engineer · Full-Stack Developer",
  role: "Software Engineer & Full-Stack Developer",
  location: "India",
  tagline:
    "Engineering resilient full-stack systems, AI-powered applications, and thoughtful software products.",
  description:
    "Computer Science undergraduate at ABES Institute of Technology building full-stack web software, AI-powered applications, and solving algorithmic challenges.",
  status: "EXHIBITION · CHAPTER I",
  year: 2026,
  contact: {
    email: "arpitpriyanshupanwar098@gmail.com",
    location: "Ghaziabad, Uttar Pradesh, India",
    socials: [
      {
        platform: "GitHub",
        label: "GitHub",
        url: "https://github.com/PR-REDHAWK",
        username: "PR-REDHAWK",
        isAvailable: true,
      },
      {
        platform: "LinkedIn",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/priyanshu-panwar098/",
        username: "priyanshu-panwar098",
        isAvailable: true,
      },
    ],
    resume: {
      path: "/Priyanshu_Panwar_Resume.pdf",
      isAvailable: true,
    },
  },
  education: {
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    institution: "ABES Institute of Technology",
    location: "Ghaziabad, Uttar Pradesh, India",
    graduationYear: 2028,
  },
  interests: [
    "Full-stack web development",
    "AI-powered applications",
    "Data structures and algorithms",
    "Competitive programming",
    "Open-source development",
    "Building practical software products",
  ],
  navItems: [
    {
      number: "01",
      label: "01 — The Beginning",
      shortLabel: "The Beginning",
      href: "/#beginning",
      sectionId: "beginning",
      isAvailable: true,
    },
    {
      number: "02",
      label: "02 — The Explorer",
      shortLabel: "The Explorer",
      href: "/#explorer",
      sectionId: "explorer",
      isAvailable: true,
    },
    {
      number: "03",
      label: "03 — The Workshop",
      shortLabel: "The Workshop",
      href: "/#workshop",
      sectionId: "workshop",
      isAvailable: true,
    },
    {
      number: "04",
      label: "04 — The Discovery",
      shortLabel: "The Discovery",
      href: "/#discovery",
      sectionId: "discovery",
      isAvailable: true,
    },
    {
      number: "05",
      label: "05 — The Academy",
      shortLabel: "The Academy",
      href: "/#academy",
      sectionId: "academy",
      isAvailable: true,
    },
    {
      number: "06",
      label: "06 — Beyond the Horizon",
      shortLabel: "Beyond the Horizon",
      href: "/#horizon",
      sectionId: "horizon",
      isAvailable: true,
    },
  ],
};
