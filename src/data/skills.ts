export type TechStatus = "demonstrated" | "applied" | "exploring";

export interface TechItem {
  name: string;
  category: string;
  status: TechStatus;
  projectAssociation?: string;
}

export interface TechCategory {
  id: string;
  roman: string;
  title: string;
  caption: string;
  items: TechItem[];
}

export interface ExploringItem {
  name: string;
  area: string;
}

export const skillsInventory: TechCategory[] = [
  {
    id: "languages",
    roman: "I",
    title: "Programming Languages",
    caption: "Algorithmic problem-solving, ML pipelines, and full-stack applications.",
    items: [
      { name: "C++", category: "languages", status: "demonstrated", projectAssociation: "Competitive Programming" },
      { name: "Python", category: "languages", status: "demonstrated", projectAssociation: "Monsoon" },
      { name: "TypeScript", category: "languages", status: "demonstrated", projectAssociation: "SecurePlay · Portfolio" },
      { name: "JavaScript", category: "languages", status: "demonstrated", projectAssociation: "SentinelAI · SecurePlay" },
      { name: "SQL", category: "languages", status: "applied" },
    ],
  },
  {
    id: "frontend",
    roman: "II",
    title: "Frontend Development",
    caption: "Component architecture, responsive systems, and interactive interfaces.",
    items: [
      { name: "React", category: "frontend", status: "demonstrated", projectAssociation: "SentinelAI · SecurePlay · Monsoon" },
      { name: "Next.js", category: "frontend", status: "demonstrated", projectAssociation: "Portfolio" },
      { name: "Tailwind CSS", category: "frontend", status: "demonstrated", projectAssociation: "All Web Builds" },
      { name: "Vite", category: "frontend", status: "demonstrated", projectAssociation: "SecurePlay" },
      { name: "Framer Motion", category: "frontend", status: "demonstrated", projectAssociation: "SecurePlay" },
    ],
  },
  {
    id: "backend",
    roman: "III",
    title: "Backend Development",
    caption: "REST endpoints, event-driven telemetry streams, and microservices.",
    items: [
      { name: "Node.js", category: "backend", status: "demonstrated", projectAssociation: "SentinelAI" },
      { name: "Express.js", category: "backend", status: "demonstrated", projectAssociation: "SentinelAI" },
      { name: "FastAPI", category: "backend", status: "demonstrated", projectAssociation: "Monsoon" },
      { name: "Socket.IO", category: "backend", status: "demonstrated", projectAssociation: "SentinelAI" },
      { name: "REST APIs", category: "backend", status: "demonstrated", projectAssociation: "SentinelAI · Monsoon" },
    ],
  },
  {
    id: "databases",
    roman: "IV",
    title: "Databases",
    caption: "Document persistence and relational data modeling.",
    items: [
      { name: "MongoDB", category: "databases", status: "demonstrated", projectAssociation: "SentinelAI" },
      { name: "PostgreSQL", category: "databases", status: "applied" },
      { name: "MySQL", category: "databases", status: "applied" },
    ],
  },
  {
    id: "devops",
    roman: "V",
    title: "DevOps & Infrastructure",
    caption: "Cloud hosting, Unix environments, and container fundamentals.",
    items: [
      { name: "Vercel", category: "devops", status: "demonstrated", projectAssociation: "Monsoon · Portfolio" },
      { name: "Docker", category: "devops", status: "applied" },
      { name: "Linux", category: "devops", status: "applied" },
      { name: "AWS", category: "devops", status: "applied" },
    ],
  },
  {
    id: "tools",
    roman: "VI",
    title: "Tools & Platforms",
    caption: "Version control, branching workflows, and engineering tooling.",
    items: [
      { name: "Git", category: "tools", status: "demonstrated" },
      { name: "GitHub", category: "tools", status: "demonstrated" },
      { name: "VS Code", category: "tools", status: "demonstrated" },
    ],
  },
  {
    id: "ai-ml",
    roman: "VII",
    title: "AI & Applied ML",
    caption: "LLM reasoning, calibrated forecasting models, and client-side inference.",
    items: [
      { name: "Google Gemini API", category: "ai-ml", status: "demonstrated", projectAssociation: "SentinelAI · SecurePlay" },
      { name: "XGBoost", category: "ai-ml", status: "demonstrated", projectAssociation: "Monsoon" },
      { name: "Scikit-learn", category: "ai-ml", status: "demonstrated", projectAssociation: "Monsoon" },
      { name: "Isotonic Regression", category: "ai-ml", status: "demonstrated", projectAssociation: "Monsoon" },
      { name: "Face-api.js", category: "ai-ml", status: "demonstrated", projectAssociation: "SecurePlay" },
    ],
  },
];

export const currentlyExploring: ExploringItem[] = [
  { name: "Docker & Containers", area: "DevOps" },
  { name: "Kubernetes", area: "Orchestration" },
  { name: "Redis", area: "Caching" },
  { name: "Kafka", area: "Streaming" },
  { name: "System Design", area: "Architecture" },
  { name: "OAuth2 & Auth", area: "Security" },
];
