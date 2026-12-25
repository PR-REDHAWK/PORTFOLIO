export type TechStatus = "demonstrated" | "applied" | "exploring";

export interface TechItem {
  name: string;
  category: string;
  status: TechStatus;
  projectAssociation?: string;
  summary: string;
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
  summary: string;
}

export const skillsInventory: TechCategory[] = [
  {
    id: "languages",
    roman: "I",
    title: "Programming Languages",
    caption: "Algorithmic problem-solving, ML pipelines, and full-stack applications.",
    items: [
      {
        name: "C++",
        category: "languages",
        status: "demonstrated",
        projectAssociation: "Competitive Programming",
        summary: "Primary language for data structures, algorithms, and timed contests across 1,350+ solved problems.",
      },
      {
        name: "Python",
        category: "languages",
        status: "demonstrated",
        projectAssociation: "Monsoon",
        summary: "Used to build calibrated XGBoost forecasting pipelines, FastAPI endpoints, and automated PDF reporting.",
      },
      {
        name: "TypeScript",
        category: "languages",
        status: "demonstrated",
        projectAssociation: "SecurePlay · Portfolio",
        summary: "Strongly typed frontend and full-stack Next.js application logic with strict compile-time safety.",
      },
      {
        name: "JavaScript",
        category: "languages",
        status: "demonstrated",
        projectAssociation: "SentinelAI · SecurePlay",
        summary: "Powers interactive React interfaces, Express microservices, and real-time Socket.IO event streams.",
      },
      {
        name: "SQL",
        category: "languages",
        status: "applied",
        summary: "Relational schema design, joins, indexing fundamentals, and structured querying across databases.",
      },
    ],
  },
  {
    id: "frontend",
    roman: "II",
    title: "Frontend Development",
    caption: "Component architecture, responsive systems, and interactive interfaces.",
    items: [
      {
        name: "React",
        category: "frontend",
        status: "demonstrated",
        projectAssociation: "SentinelAI · SecurePlay · Monsoon",
        summary: "Core UI library behind live telemetry dashboards, parental guard consoles, and forecast sandboxes.",
      },
      {
        name: "Next.js",
        category: "frontend",
        status: "demonstrated",
        projectAssociation: "Portfolio",
        summary: "App Router architecture with server route handlers, streaming AI responses, and optimized static/dynamic pages.",
      },
      {
        name: "Tailwind CSS",
        category: "frontend",
        status: "demonstrated",
        projectAssociation: "All Web Builds",
        summary: "Utility-first design systems, custom theme tokens, glassmorphism surfaces, and responsive layouts.",
      },
      {
        name: "Vite",
        category: "frontend",
        status: "demonstrated",
        projectAssociation: "SecurePlay",
        summary: "Fast local bundling and hot-module replacement for interactive client-side TypeScript web apps.",
      },
      {
        name: "Framer Motion",
        category: "frontend",
        status: "demonstrated",
        projectAssociation: "SecurePlay",
        summary: "Smooth state transitions and micro-interactions for multi-step approval and checkout flows.",
      },
    ],
  },
  {
    id: "backend",
    roman: "III",
    title: "Backend Development",
    caption: "REST endpoints, event-driven telemetry streams, and microservices.",
    items: [
      {
        name: "Node.js",
        category: "backend",
        status: "demonstrated",
        projectAssociation: "SentinelAI",
        summary: "Event-driven runtime orchestrating simulated e-commerce microservices and telemetry ingestion.",
      },
      {
        name: "Express.js",
        category: "backend",
        status: "demonstrated",
        projectAssociation: "SentinelAI",
        summary: "Lightweight HTTP service layer handling chaos-simulation routes, health telemetry, and operator actions.",
      },
      {
        name: "FastAPI",
        category: "backend",
        status: "demonstrated",
        projectAssociation: "Monsoon",
        summary: "High-throughput Python API serving real-time monsoon probability forecasts and advisory dossiers.",
      },
      {
        name: "Socket.IO",
        category: "backend",
        status: "demonstrated",
        projectAssociation: "SentinelAI",
        summary: "Low-latency bidirectional streams pushing live incidents and human-in-the-loop approvals to the UI.",
      },
      {
        name: "REST APIs",
        category: "backend",
        status: "demonstrated",
        projectAssociation: "SentinelAI · Monsoon",
        summary: "Structured request/response contracts, validation, and OpenAPI-documented service boundaries.",
      },
    ],
  },
  {
    id: "databases",
    roman: "IV",
    title: "Databases",
    caption: "Document persistence and relational data modeling.",
    items: [
      {
        name: "MongoDB",
        category: "databases",
        status: "demonstrated",
        projectAssociation: "SentinelAI",
        summary: "Flexible document storage for normalized telemetry events, incident records, and causal snapshots.",
      },
      {
        name: "PostgreSQL",
        category: "databases",
        status: "applied",
        summary: "Relational modeling, ACID transactions, and structured SQL queries for backend systems.",
      },
      {
        name: "MySQL",
        category: "databases",
        status: "applied",
        summary: "Schema normalization, foreign-key constraints, and core relational database operations.",
      },
    ],
  },
  {
    id: "devops",
    roman: "V",
    title: "DevOps & Infrastructure",
    caption: "Cloud hosting, Unix environments, and container fundamentals.",
    items: [
      {
        name: "Vercel",
        category: "devops",
        status: "demonstrated",
        projectAssociation: "Monsoon · Portfolio",
        summary: "Zero-config CI/CD deployments, serverless API routes, and edge-cached Next.js production hosting.",
      },
      {
        name: "Docker",
        category: "devops",
        status: "applied",
        summary: "Containerizing services for reproducible builds and multi-service local development.",
      },
      {
        name: "Linux",
        category: "devops",
        status: "applied",
        summary: "Shell tooling, process diagnostics, networking basics, and server environment management.",
      },
      {
        name: "AWS",
        category: "devops",
        status: "applied",
        summary: "Cloud compute, object storage, and foundational deployment architecture concepts.",
      },
    ],
  },
  {
    id: "tools",
    roman: "VI",
    title: "Tools & Platforms",
    caption: "Version control, branching workflows, and engineering tooling.",
    items: [
      {
        name: "Git",
        category: "tools",
        status: "demonstrated",
        summary: "Daily version control, feature branching, rebasing, and clean commit hygiene across projects.",
      },
      {
        name: "GitHub",
        category: "tools",
        status: "demonstrated",
        summary: "Repository hosting, pull-request collaboration, and automated deployment triggers.",
      },
      {
        name: "VS Code",
        category: "tools",
        status: "demonstrated",
        summary: "Primary IDE configured with TypeScript diagnostics, ESLint, and integrated debugging.",
      },
    ],
  },
  {
    id: "ai-ml",
    roman: "VII",
    title: "AI & Applied ML",
    caption: "LLM reasoning, calibrated forecasting models, and client-side inference.",
    items: [
      {
        name: "Google Gemini API",
        category: "ai-ml",
        status: "demonstrated",
        projectAssociation: "SentinelAI · SecurePlay",
        summary: "Structured LLM reasoning over live telemetry and risk signals with evidence-grounded outputs.",
      },
      {
        name: "XGBoost",
        category: "ai-ml",
        status: "demonstrated",
        projectAssociation: "Monsoon",
        summary: "Ensemble of 12 gradient-boosted models forecasting monsoon onset and break spells across 4 horizons.",
      },
      {
        name: "Scikit-learn",
        category: "ai-ml",
        status: "demonstrated",
        projectAssociation: "Monsoon",
        summary: "Feature pipelines, cross-validation, ROC-AUC evaluation, and probability calibration workflows.",
      },
      {
        name: "Isotonic Regression",
        category: "ai-ml",
        status: "demonstrated",
        projectAssociation: "Monsoon",
        summary: "Post-hoc probability calibration achieving a 0.042 Brier Score against observed rainfall.",
      },
      {
        name: "Face-api.js",
        category: "ai-ml",
        status: "demonstrated",
        projectAssociation: "SecurePlay",
        summary: "Privacy-preserving in-browser facial landmark analysis for real-time minor age estimation.",
      },
    ],
  },
];

export const currentlyExploring: ExploringItem[] = [
  {
    name: "Docker & Containers",
    area: "DevOps",
    summary: "Multi-stage container builds, Compose networking, and reproducible service packaging.",
  },
  {
    name: "Kubernetes",
    area: "Orchestration",
    summary: "Pods, deployments, service discovery, and declarative container scaling fundamentals.",
  },
  {
    name: "Redis",
    area: "Caching",
    summary: "In-memory caching, TTL strategies, pub/sub messaging, and distributed rate limiting.",
  },
  {
    name: "Kafka",
    area: "Streaming",
    summary: "Partitioned event logs, consumer groups, and decoupled high-throughput data pipelines.",
  },
  {
    name: "System Design",
    area: "Architecture",
    summary: "Scalability trade-offs, load balancing, consistency models, and fault-tolerant backends.",
  },
  {
    name: "OAuth2 & Auth",
    area: "Security",
    summary: "Token lifecycles, PKCE flows, session security, and role-based access control.",
  },
];
