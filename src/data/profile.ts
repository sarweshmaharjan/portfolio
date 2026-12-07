// Everything on the page comes from this file. Edit here, not in the page.
// Public site: no client names, internal system names, patient data or employer secrets.
// Leave a link as "" to hide it.

export const profile = {
  name: "Sarwesh Maharjan",
  role: "Senior Software Engineer",
  location: "Kathmandu, Nepal",
  tagline:
    "I build and migrate backend systems for US healthcare: serverless AWS, clear APIs, and the automation that keeps them running.",
  links: {
    github: "https://github.com/sarweshmaharjan",
    linkedin: "", // TODO: add your LinkedIn URL
    email: "", // TODO: add an email (e.g. me@sarweshmaharjan.dev once the domain is live)
    notes: "", // TODO: https://notes.sarweshmaharjan.dev once the knowledge site is live
    cv: "", // TODO: link to a PDF CV in /public, e.g. "/cv.pdf"
  },
  about: [
    "I am a Senior Software Engineer at Leapfrog Technology. I lead a fulfillment pod of four engineers on a direct-to-patient digital pharmacy platform in the US.",
    "My work sits where pharmacy fulfillment, insurance claims and eligibility meet. I design serverless pipelines on AWS, move features out of a large monolith, and build tools that make partner integrations fast.",
    "I am also doing a Master of Information Technology. My thesis looks at AI-driven coverage checking for pharmacy claims.",
  ],
};

export type CaseStudy = {
  title: string;
  problem: string;
  approach: string[];
  result: string;
  stack: string[];
};

// Generic descriptions of real work. Numbers are ones you have measured.
export const caseStudies: CaseStudy[] = [
  {
    title: "Serverless claims pipeline on AWS",
    problem:
      "A cash-pharmacy claims flow ran inside a monolith and depended on an RPA bot step, which made it hard to scale, observe and retry safely.",
    approach: [
      "Orchestrated each claim with Step Functions: API Gateway in, Lambda steps for auth, request and response, DynamoDB for partner config and claim logs.",
      "Kept the RPA step asynchronous with a callback token, and added SQS with dead-letter queues for safe retries.",
      "Followed a measure-first migration: Lambda by default, containers only where SLAs demand it.",
    ],
    result: "Each claim is traceable step by step, failed steps retry through queues, and the flow deploys separately from the monolith.",
    stack: ["AWS SAM", "Step Functions", "Lambda", "DynamoDB", "SQS / DLQ", "API Gateway"],
  },
  {
    title: "Partner pharmacy API framework",
    problem: "Each partner pharmacy integration was built differently, so every new partner meant new code paths and new bugs.",
    approach: [
      "Designed a plugin-based framework with one contract for every partner.",
      "Moved existing partners onto the framework one at a time.",
    ],
    result: "4–6 partners migrated to one standard, with new partners added as plugins instead of custom code.",
    stack: ["API design", "Plugin architecture"],
  },
  {
    title: "Pharmacy simulator for partner integrations",
    problem: "Integrating a new partner meant waiting on their test environments.",
    approach: ["Built a mock tool that simulates partner pharmacy behaviour, including failure cases, so teams test on day one."],
    result: "Partner integration time dropped from about 2 weeks to 1 day.",
    stack: ["Simulation", "Developer tooling"],
  },
  {
    title: "Monolith extraction and an AI knowledge base",
    problem: "A large monolith slowed every change, and engineers and AI agents lacked shared context on how it works.",
    approach: [
      "Wrote the extraction strategy: which capabilities move first, how data ownership moves, and how to roll back.",
      "Built a structured knowledge base of the monolith for engineers and AI coding agents.",
    ],
    result: "A phased migration plan, and shared context that engineers and AI agents both use.",
    stack: ["Strangler fig", "Architecture docs", "AI agents"],
  },
  {
    title: "AI-assisted engineering: measuring cost and quality",
    problem: "AI code generation was useful but expensive and inconsistent.",
    approach: ["Benchmarked two approaches to the same code-generation task with the Claude API and compared cost, speed and output quality."],
    result: "70% lower cost, 58% faster, 81% fewer output tokens and 67% fewer compile errors in the better setup.",
    stack: ["Claude API", "Benchmarking", "Prompt design"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Study Quest",
    blurb: "A retro RPG for studying on iPhone. 15-minute rounds, a hero party that reacts when you miss a day, spaced review, and explanations scored on-device with Apple Intelligence.",
    tags: ["Swift", "SwiftUI", "SwiftData", "Foundation Models"],
  },
  {
    name: "Coin Quest",
    blurb: "A pixel-art expense tracker that splits personal and shared spending, with widgets, receipt scanning and a budget game.",
    tags: ["Swift", "SwiftUI", "WidgetKit"],
  },
  {
    name: "System Design Playground",
    blurb: "Drag cloud components onto a 3D canvas and watch live traffic flow through them. Event-sourced simulation engine with tests.",
    tags: ["React", "react-three-fiber", "Zustand", "Vitest"],
  },
  {
    name: "diagram-mcp",
    blurb: "A Model Context Protocol server. Open source.",
    tags: ["MCP", "Open source"],
    url: "https://github.com/sarweshmaharjan/diagram-mcp",
  },
  {
    name: "api-simulator",
    blurb: "An API simulator. Open source.",
    tags: ["Open source"],
    url: "https://github.com/sarweshmaharjan/api-simulator",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Cloud", items: ["AWS Lambda", "Step Functions", "SQS", "DynamoDB", "API Gateway", "EventBridge", "IAM", "Cloudflare Workers"] },
  { group: "Infrastructure", items: ["Terraform", "AWS SAM", "CI/CD"] },
  { group: "Languages", items: ["Go", "TypeScript", "Swift"] },
  { group: "AI", items: ["Claude API", "Agents", "MCP", "Prompt design", "Evals"] },
  { group: "Practice", items: ["System design", "Monolith migration", "API design", "Team leadership"] },
];

export const now: string[] = [
  "Preparing for the Claude Certified Architect – Foundations exam.",
  "Preparing for AWS Solutions Architect – Associate.",
  "Writing my Master's thesis on AI-driven coverage checking.",
  "Learning in public: notes on system design, AI and AWS (coming soon).",
];
