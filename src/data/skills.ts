export type TechStatus = "demonstrated" | "applied" | "exploring";

export interface TechItem {
  name: string;
  category: string;
  status: TechStatus;
  description?: string;
  projectAssociation?: string;
}

export interface TechCategory {
  id: string;
  roman: string;
  title: string;
  shortDescription: string;
  items: TechItem[];
}

export interface ExploringItem {
  name: string;
  area: string;
  detail: string;
}

export const skillsInventory: TechCategory[] = [
  {
    id: "languages",
    roman: "I",
    title: "Programming Languages",
    shortDescription:
      "Core languages used for systems, algorithmic problem-solving, and full-stack software",
    items: [
      {
        name: "C++",
        category: "languages",
        status: "demonstrated",
        description: "Competitive programming, STL, and algorithmic problem-solving",
        projectAssociation: "LeetCode · CodeChef",
      },
      {
        name: "Python",
        category: "languages",
        status: "demonstrated",
        description: "Data pipelines, statistical modeling, and API services",
        projectAssociation: "Monsoon",
      },
      {
        name: "TypeScript",
        category: "languages",
        status: "demonstrated",
        description: "Strict static typing, interfaces, and resilient frontend architecture",
        projectAssociation: "SecurePlay · Portfolio",
      },
      {
        name: "JavaScript",
        category: "languages",
        status: "demonstrated",
        description: "Modern ECMAScript, Node runtimes, and asynchronous event flows",
        projectAssociation: "SentinelAI · SecurePlay",
      },
      {
        name: "SQL",
        category: "languages",
        status: "applied",
        description: "Relational schemas, structured queries, and data integrity",
      },
    ],
  },
  {
    id: "frontend",
    roman: "II",
    title: "Frontend Development",
    shortDescription:
      "Interactive interfaces, responsive design systems, and modern rendering architectures",
    items: [
      {
        name: "React",
        category: "frontend",
        status: "demonstrated",
        description: "Component architecture, state hooks, and real-time views",
        projectAssociation: "SentinelAI · SecurePlay · Monsoon",
      },
      {
        name: "Next.js",
        category: "frontend",
        status: "demonstrated",
        description: "App Router, Server Components, static generation & image optimization",
        projectAssociation: "Portfolio",
      },
      {
        name: "Tailwind CSS",
        category: "frontend",
        status: "demonstrated",
        description: "Design tokens, responsive layouts, and custom utility theming",
        projectAssociation: "SentinelAI · SecurePlay · Monsoon",
      },
      {
        name: "Vite",
        category: "frontend",
        status: "demonstrated",
        description: "Fast ESM bundling and modular frontend build pipelines",
        projectAssociation: "SecurePlay",
      },
      {
        name: "Framer Motion",
        category: "frontend",
        status: "demonstrated",
        description: "Declarative component motion and interactive state transitions",
        projectAssociation: "SecurePlay",
      },
      {
        name: "HTML5",
        category: "frontend",
        status: "demonstrated",
        description: "Semantic document structure and accessible landmarks",
      },
      {
        name: "CSS3",
        category: "frontend",
        status: "demonstrated",
        description: "Grid, flexbox, custom properties, and hardware-accelerated transitions",
      },
    ],
  },
  {
    id: "backend",
    roman: "III",
    title: "Backend Development",
    shortDescription:
      "API contracts, event-driven streams, and microservice coordination",
    items: [
      {
        name: "Node.js",
        category: "backend",
        status: "demonstrated",
        description: "Asynchronous I/O and server-side service runtimes",
        projectAssociation: "SentinelAI",
      },
      {
        name: "Express.js",
        category: "backend",
        status: "demonstrated",
        description: "REST routing, middleware pipelines, and simulated microservices",
        projectAssociation: "SentinelAI",
      },
      {
        name: "FastAPI",
        category: "backend",
        status: "demonstrated",
        description: "Typed Python inference endpoints and interactive OpenAPI docs",
        projectAssociation: "Monsoon",
      },
      {
        name: "Socket.IO",
        category: "backend",
        status: "demonstrated",
        description: "Low-latency bidirectional telemetry and live incident feeds",
        projectAssociation: "SentinelAI",
      },
      {
        name: "REST APIs",
        category: "backend",
        status: "demonstrated",
        description: "Endpoint design, validation, and service-to-service contracts",
        projectAssociation: "SentinelAI · Monsoon",
      },
    ],
  },
  {
    id: "databases",
    roman: "IV",
    title: "Databases",
    shortDescription:
      "Document and relational storage engines for structured and event data",
    items: [
      {
        name: "MongoDB",
        category: "databases",
        status: "demonstrated",
        description: "Document modeling, incident persistence, and aggregation flows",
        projectAssociation: "SentinelAI",
      },
      {
        name: "PostgreSQL",
        category: "databases",
        status: "applied",
        description: "Relational schema design, indexing, and ACID transactions",
      },
      {
        name: "MySQL",
        category: "databases",
        status: "applied",
        description: "Structured tables, joins, and relational query practice",
      },
    ],
  },
  {
    id: "devops",
    roman: "V",
    title: "DevOps & Infrastructure",
    shortDescription:
      "Cloud hosting, containerization fundamentals, and Unix operating environments",
    items: [
      {
        name: "Docker",
        category: "devops",
        status: "applied",
        description: "Container definitions, reproducible builds, and isolated services",
      },
      {
        name: "Linux",
        category: "devops",
        status: "applied",
        description: "Shell scripting, permissions, and process diagnostics",
      },
      {
        name: "AWS",
        category: "devops",
        status: "applied",
        description: "Cloud storage, compute fundamentals, and deployment concepts",
      },
      {
        name: "Vercel",
        category: "devops",
        status: "demonstrated",
        description: "Production frontend hosting, edge delivery, and CI previews",
        projectAssociation: "Monsoon · Portfolio",
      },
    ],
  },
  {
    id: "tools",
    roman: "VI",
    title: "Tools & Platforms",
    shortDescription:
      "Version control, collaborative engineering workflows, and development environments",
    items: [
      {
        name: "Git",
        category: "tools",
        status: "demonstrated",
        description: "Branching, rebasing, worktrees, and clean commit history",
      },
      {
        name: "GitHub",
        category: "tools",
        status: "demonstrated",
        description: "Source hosting, repository workflows, and collaborative delivery",
      },
      {
        name: "VS Code",
        category: "tools",
        status: "demonstrated",
        description: "Primary editing environment, debugging, and language tooling",
      },
    ],
  },
  {
    id: "ai-ml",
    roman: "VII",
    title: "AI & Applied ML",
    shortDescription:
      "Probabilistic models, LLM reasoning, and client-side inference used in flagship builds",
    items: [
      {
        name: "Google Gemini API",
        category: "ai-ml",
        status: "demonstrated",
        description: "Evidence-grounded incident reasoning & risk evaluation",
        projectAssociation: "SentinelAI · SecurePlay",
      },
      {
        name: "XGBoost",
        category: "ai-ml",
        status: "demonstrated",
        description: "12-model ensemble across 7–30 day meteorological horizons",
        projectAssociation: "Monsoon",
      },
      {
        name: "Scikit-learn",
        category: "ai-ml",
        status: "demonstrated",
        description: "Feature pipelines, ROC-AUC, and calibration evaluation",
        projectAssociation: "Monsoon",
      },
      {
        name: "Isotonic Regression",
        category: "ai-ml",
        status: "demonstrated",
        description: "Non-parametric probability calibration (0.042 test Brier score)",
        projectAssociation: "Monsoon",
      },
      {
        name: "Face-api.js",
        category: "ai-ml",
        status: "demonstrated",
        description: "Browser-local facial age estimation without biometric storage",
        projectAssociation: "SecurePlay",
      },
    ],
  },
];

export const currentlyExploring: ExploringItem[] = [
  {
    name: "Docker & Containerization",
    area: "DevOps",
    detail: "Multi-stage container builds and reproducible multi-service setups.",
  },
  {
    name: "Kubernetes",
    area: "Orchestration",
    detail: "Pod lifecycles, ingress routing, and resilient workload scaling.",
  },
  {
    name: "Redis",
    area: "Caching & Pub/Sub",
    detail: "In-memory caching, rate limiting, and low-latency message brokering.",
  },
  {
    name: "Kafka",
    area: "Event Streaming",
    detail: "Partitioned log architecture and asynchronous event-driven pipelines.",
  },
  {
    name: "Advanced System Design",
    area: "Architecture",
    detail: "Consistent hashing, consensus trade-offs, and fault-tolerant systems.",
  },
  {
    name: "OAuth2 & Auth Architecture",
    area: "Security",
    detail: "PKCE flows, token rotation, and scoped authorization patterns.",
  },
];
