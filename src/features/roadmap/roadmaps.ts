interface MilestoneItem {
  label: string;
  hours: string;
  docLabel: string;
  docUrl: string;
  practiceLabel?: string;
  practiceHref?: string;
}

export interface RoadmapTrack {
  id: string;
  title: string;
  duration: string;
  description: string;
  capstone: string;
  milestones: MilestoneItem[];
}

export const STORAGE_KEY = "devtoolkit-roadmap-progress-v1";

export const PATHS: RoadmapTrack[] = [
  {
    id: "frontend",
    title: "Frontend Engineer",
    duration: "12–16 Weeks",
    description:
      "Master modern responsive UI architecture, strict TypeScript, React 19 patterns, and Next.js App Router performance.",
    capstone:
      "Build a full-featured, accessible dashboard with URL-synced filters, optimistic updates, and a measured performance budget.",
    milestones: [
      {
        label: "Semantic HTML5, CSS Grid, Flexbox & Responsive Design",
        hours: "15 hrs",
        docLabel: "MDN CSS Layout",
        docUrl: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout",
        practiceLabel: "Color Picker Tool",
        practiceHref: "/tools/color-picker",
      },
      {
        label: "Modern ES2024+ JavaScript, Closures & Async Event Loop",
        hours: "20 hrs",
        docLabel: "JavaScript.info",
        docUrl: "https://javascript.info/",
        practiceLabel: "JS Event Loop Q&A",
        practiceHref: "/interview",
      },
      {
        label: "TypeScript Strict Mode, Generics & Discriminated Unions",
        hours: "18 hrs",
        docLabel: "TypeScript Handbook",
        docUrl: "https://www.typescriptlang.org/docs/handbook/intro.html",
        practiceLabel: "TypeScript Interview Q&A",
        practiceHref: "/interview",
      },
      {
        label: "React Hooks, State Architecture & Reconciliation Optimization",
        hours: "25 hrs",
        docLabel: "React Official Docs",
        docUrl: "https://react.dev/learn",
        practiceLabel: "React Fiber Q&A",
        practiceHref: "/interview",
      },
      {
        label: "Next.js App Router, Server Components, SEO & Vercel CI/CD",
        hours: "22 hrs",
        docLabel: "Next.js Docs",
        docUrl: "https://nextjs.org/docs",
        practiceLabel: "Regex Tester",
        practiceHref: "/tools/regex-tester",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    duration: "12–16 Weeks",
    description:
      "Design resilient REST/GraphQL APIs, relational PostgreSQL schemas, stateless authentication, and Redis caching layers.",
    capstone:
      "Build a rate-limited multi-tenant REST API with JWT refresh rotation, PostgreSQL migrations, and automated integration tests.",
    milestones: [
      {
        label: "Node.js Runtime, REST API Design, Validation & Error Handling",
        hours: "20 hrs",
        docLabel: "Node.js Guides",
        docUrl: "https://nodejs.org/en/learn",
        practiceLabel: "JSON Formatter",
        practiceHref: "/tools/json-formatter",
      },
      {
        label: "PostgreSQL Schema Design, Composite Indexes & Query Tuning",
        hours: "22 hrs",
        docLabel: "PostgreSQL Docs",
        docUrl: "https://www.postgresql.org/docs/",
        practiceLabel: "UUID v4 Generator",
        practiceHref: "/tools/uuid-generator",
      },
      {
        label: "JWT Authentication, OAuth 2.0 & Role-Based Access Control",
        hours: "18 hrs",
        docLabel: "JWT RFC Guide",
        docUrl: "https://jwt.io/introduction",
        practiceLabel: "JWT Decoder Tool",
        practiceHref: "/tools/jwt-decoder",
      },
      {
        label: "Redis Caching, Token-Bucket Rate Limiting & Job Queues",
        hours: "16 hrs",
        docLabel: "Redis Docs",
        docUrl: "https://redis.io/docs/latest/",
        practiceLabel: "System Design Q&A",
        practiceHref: "/interview",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    duration: "10–14 Weeks",
    description:
      "Automate CI/CD testing pipelines, multi-stage Docker builds, reverse proxies, and zero-downtime cloud deployments.",
    capstone:
      "Containerize a full-stack app with multi-stage Dockerfiles, GitHub Actions CI checks, HTTPS reverse proxy, and health monitoring.",
    milestones: [
      {
        label: "Git Branching Strategies & Automated GitHub Actions CI",
        hours: "12 hrs",
        docLabel: "GitHub Actions Docs",
        docUrl: "https://docs.github.com/en/actions",
        practiceLabel: "Password Generator",
        practiceHref: "/tools/password-generator",
      },
      {
        label: "Docker Multi-Stage Builds, Networking & Docker Compose",
        hours: "18 hrs",
        docLabel: "Docker Docs",
        docUrl: "https://docs.docker.com/get-started/",
        practiceLabel: "IPv4 Subnet Calculator",
        practiceHref: "/tools/subnet-calculator",
      },
      {
        label: "Linux Server Hardening, Nginx Reverse Proxy & SSL/TLS",
        hours: "16 hrs",
        docLabel: "Nginx Docs",
        docUrl: "https://nginx.org/en/docs/",
      },
      {
        label: "Edge Caching, Observability & Zero-Downtime Cloud Deploys",
        hours: "15 hrs",
        docLabel: "Vercel Docs",
        docUrl: "https://vercel.com/docs",
      },
    ],
  },
  {
    id: "ai",
    title: "AI Application Engineer",
    duration: "8–12 Weeks",
    description:
      "Build production LLM features using structured JSON schemas, tool calling, streaming UIs, and Retrieval-Augmented Generation.",
    capstone:
      "Ship a citation-backed technical docs assistant with streaming responses, token cost tracking, and deterministic JSON output validation.",
    milestones: [
      {
        label: "System Instructions, Prompt Patterns & Strict JSON Schemas",
        hours: "14 hrs",
        docLabel: "Gemini API Docs",
        docUrl: "https://ai.google.dev/gemini-api/docs",
        practiceLabel: "AI tools",
        practiceHref: "/ai",
      },
      {
        label: "Streaming Responses (SSE) & Function / Tool Calling",
        hours: "16 hrs",
        docLabel: "Vercel AI SDK",
        docUrl: "https://sdk.vercel.ai/docs",
        practiceLabel: "JSON Validator",
        practiceHref: "/tools/json-formatter",
      },
      {
        label: "Embeddings, Chunking & Retrieval-Augmented Generation (RAG)",
        hours: "20 hrs",
        docLabel: "RAG Architecture Guide",
        docUrl: "https://ai.google.dev/gemini-api/docs/embeddings",
      },
      {
        label: "Token Budgeting, Latency Optimization & Guardrail Evals",
        hours: "14 hrs",
        docLabel: "Prompt Engineering",
        docUrl: "https://ai.google.dev/gemini-api/docs/prompting-strategies",
        practiceLabel: "LLM Token Estimator",
        practiceHref: "/ai",
      },
    ],
  },
];

export type Progress = Record<string, boolean>;

const stepKeys = new Set(PATHS.flatMap((track) =>
  track.milestones.map((_, index) => `${track.id}-${index}`)
));

export const MAX_BACKUP_BYTES = 32_768;

function asRecord(input: unknown): Record<string, unknown> | null {
  return input !== null && typeof input === 'object' && !Array.isArray(input)
    ? input as Record<string, unknown>
    : null;
}

// Keep the existing v1 milestone keys; validate before using browser or file data.
export function readProgress(input: unknown): Progress | null {
  const record = asRecord(input);
  if (!record) return null;
  const entries = Object.entries(record);
  const meaningful = entries.filter(([key]) => stepKeys.has(key));
  if ((entries.length && !meaningful.length) || meaningful.some(([, value]) => typeof value !== 'boolean')) return null;
  return Object.fromEntries(meaningful.filter(([, value]) => value === true)) as Progress;
}

export function readBackup(input: unknown): Progress | null {
  const record = asRecord(input);
  if (!record) return null;
  if ('progress' in record) {
    if ('app' in record && record.app !== 'DevWorkKit' && record.app !== 'RidhaStack' && record.app !== 'DevToolkit Hub') return null;
    return readProgress(record.progress);
  }
  return readProgress(record);
}
