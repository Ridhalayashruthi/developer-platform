export const PROMPTS = [
  {
    title: 'Code Review & Security Audit',
    category: 'Code Quality',
    prompt:
      'Review the following TypeScript/React code for race conditions, memory leaks, XSS/injection vulnerabilities, and unnecessary re-renders. Provide refactored code with concise explanations.',
  },
  {
    title: 'System Design Architecture Breakdown',
    category: 'System Design',
    prompt:
      'Design a scalable architecture for [System Name] handling 50k requests/sec. Cover API design, database partitioning, caching strategy, failure modes, and trade-offs.',
  },
  {
    title: 'Unit & Integration Test Generator',
    category: 'Testing',
    prompt:
      'Write comprehensive Vitest/Jest unit tests for this function covering happy paths, boundary values, null/undefined inputs, and async error handling.',
  },
  {
    title: 'SQL Query Optimization',
    category: 'Database',
    prompt:
      'Analyze this PostgreSQL query and table schema. Suggest composite indexes, explain the likely query execution plan bottlenecks, and explain the trade-offs. Compare plans with EXPLAIN on representative data before choosing a change.',
  },
  {
    title: 'Strict JSON Schema Output Enforcement',
    category: 'LLM Engineering',
    prompt:
      'Extract structured entities from the following text and return ONLY valid RFC 8259 JSON matching this exact TypeScript interface: [Paste Interface]. Do not include markdown fences or commentary.',
  },
  {
    title: 'API Error & Incident Root-Cause Analyzer',
    category: 'Debugging',
    prompt:
      'Analyze these production stack traces and HTTP status logs. Identify the root cause, list reproduction steps, and propose both an immediate hotfix and a long-term safeguard.',
  },
  {
    title: 'Legacy JavaScript to Strict TypeScript Migration',
    category: 'Refactoring',
    prompt:
      "Convert this JavaScript module to strict TypeScript without using 'any'. Define discriminated unions for state transitions, add type guards for external inputs, and preserve runtime behavior.",
  },
  {
    title: 'RAG Chunking & Retrieval Evaluator',
    category: 'AI Architecture',
    prompt:
      'Evaluate this document chunking strategy for a Retrieval-Augmented Generation (RAG) pipeline. Recommend optimal chunk size, overlap percentage, metadata filters, and reranking steps.',
  },
];
