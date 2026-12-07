// Entries for the "Search my experience" section (js/experience.js reads this).
// Each entry: a short blurb and the tags a visitor might type to find it.
// Tags are lowercase. Multi-word tags are fine ("machine learning").
// aliases: other spellings that should find a tag, as "typed": "tag".
window.EXPERIENCE = {
  entries: [
    {
      blurb: "At Groove (later Clari), I owned 4 customer-facing web-based apps and integrations that helped automate user workflows for sales teams.",
      tags: ["saas", "sales software", "workflow automation", "full stack", "integrations", "product engineering", "AWS", "deployments", "technical design", "cross-functional collaboration"],
    },
    {
      blurb: "My day-to-day stack at Groove and Clari: React, TypeScript, react-query, zustand and GraphQL on the front end; Ruby on Rails and PostgreSQL on the back end; CI/CD through CircleCI and Heroku.",
      tags: ["react", "typescript", "graphql", "react-query", "zustand", "ruby", "ruby on rails", "postgresql", "circleci", "heroku", "AWS", "deployments", "ci/cd"],
    },
    {
      blurb: "Helped build the Groove Outlook Add-in from 0 to 1 with Microsoft OfficeJS APIs and Microsoft Graph webhooks, backend pipelines for syncing mailboxes and calendars for 50K+ users. An automated background workflow I added raised weekly active users by 60%, from 20K to 32K.",
      tags: ["outlook add-in", "officejs", "microsoft graph", "microsoft 365", "webhooks", "email sync", "calendar sync", "user adoption"],
    },
    {
      blurb: "Kept Salesforce sync email and calendar event pipelines in Ruby on Rails reliable, with monitoring in Splunk, Sentry and Mixpanel to keep availability high and track product health and usage.",
      tags: ["salesforce", "data sync", "ruby on rails", "observability", "reliability", "databases", "splunk", "sentry", "mixpanel", "data pipelines", "product"],
    },
    {
      blurb: "Identified performance bottlenecks, user pain points, process roadblocks or inefficiancies, and rallied our team towards implementing solutions to improve throughput, reduce latency, and enhance user experience.",
      tags: ["performance", "optimization", "process improvement", "throughput", "latency", "user adoption", "technical leadership"],
    },
    {
      blurb: "Interviewed, mentored, and onboarded engineers as Groove scaled, raised technical standards and shared knowledge across teams. Earlier, I mentored new hires at Cerner through Cerner DevAcademy.",
      tags: ["mentoring", "interviewing", "hiring", "onboarding", "team culture"],
    },
    // Cerner (healthcare software)
    {
      blurb: "At Cerner, on the Clearinghouse team, I built Django apps, Python scripts and SQL procedures that turned EHR data from hundreds of healthcare clients (1M+ data points) into dashboards, from executive summaries down to patient-level detail, under HIPAA.",
      tags: ["healthcare", "ehr", "emr", "hipaa", "compliance", "python", "django", "sql", "dashboards", "data visualization"],
    },
    {
      blurb: "Migrated my team's applications at Cerner from Python and Django to Ruby on Rails and React, as part of a company-wide technology move.",
      tags: ["migration", "modernization", "django", "ruby on rails", "react"],
    },
    {
      blurb: "Worked with Cerner's data warehousing team on ETL mappings and schemas for daily loads from hundreds of clients, and kept that data consistent.",
      tags: ["data warehousing", "etl", "data modeling", "data integrity", "databases", "informatica", "talend", "oracle", "sql"],
    },
    // AI work
    {
      blurb: "Built an LLM-augmented optimizer that blends statistical signals with AI-generated confidence scores from Claude and Gemini.",
      tags: ["llm", "claude", "gemini", "optimization", "statistics", "confidence scoring"],
    },
    // Hobby projects
    {
      blurb: "(Hobby project below) How are we: a dashboard of how the world's regions are doing, scored by the tone of their news. A weekly job queries GDELT on Google BigQuery within the free tier and publishes static JSON for a plain JavaScript front end.",
      tags: ["bigquery", "gdelt", "data pipelines", "javascript", "node.js", "github actions", "cloudflare"],
    },
    {
      blurb: "(Hobby project below) Myth Trees: a searchable atlas of mythologies with entity cards, family trees and a relationship finder. A Python pipeline pulls from Wikidata SPARQL and Wikipedia into validated JSON; a React and TypeScript app reads it, with code-drawn faces for each figure.",
      tags: ["python", "pydantic", "sparql", "wikidata", "vite", "vitest", "playwright", "core web vitals", "search"],
    },
    {
      blurb: "(Hobby project below) AutoEtymon: a multi-step agent pipeline that grows a cross-linked word-origin atlas each week. Deterministic guardrails, an LLM judge and human-approved prompt lessons keep every claim tied to a verbatim Wiktionary quote, and untrusted source text is screened for prompt injection.",
      tags: ["ai agents", "agent harness", "llm", "llm judge", "guardrails", "gemini", "evals", "prompt injection", "knowledge base", "cloudflare pages"],
    },
    {
      blurb: "(Hobby project below) Alfred: a domain-agnostic TypeScript agent harness with a tool-calling loop, schema-validated retries and vector search, shown through a movie recommender. Rules answer most requests instantly, embeddings handle free text, and an LLM runs only for multi-step tasks, all on the Cloudflare free plan.",
      tags: ["ai agents", "agent harness", "llm", "tool calling", "embeddings", "vector search", "semantic search", "vectorize", "workers ai", "cloudflare workers", "zod", "recommender systems"],
    },
    // Other skills, education, research
    {
      blurb: "I have also worked with Next.js, Java, C++, MySQL, MongoDB, Redis, Redux, D3.js, Chrome extensions, Datadog, and Sidekiq.",
      tags: ["next.js", "java", "c++", "mysql", "mongodb", "redis", "redux", "d3.js", "chrome extensions", "datadog", "sidekiq"],
    },
    {
      blurb: "Master of Science in Computer Engineering from the University of Florida, and Bachelor of Engineering in Computer Engineering from PICT, University of Pune.",
      tags: ["computer engineering", "algorithms", "dynamic programming", "bioinformatics", "c++", "lex"],
    },
  ],
  aliases: {
    "js": "javascript",
    "ts": "typescript",
    "node": "node.js",
    "next": "next.js",
    "nodejs": "node.js",
    "reactjs": "react",
    "react query": "react-query",
    "tanstack query": "react-query",
    "rails": "ruby on rails",
    "ror": "ruby on rails",
    "postgres": "postgresql",
    "gql": "graphql",
    "office js": "officejs",
    "sfdc": "salesforce",
    "led": "leadership",
    "ci": "ci/cd",
    "d3": "d3.js",
    "ai": "llm",
    "genai": "llm",
    "llms": "llm",
    "agents": "ai agents",
    "rag": "embeddings",
    "gcp": "bigquery",
    "electronic health records": "ehr",
    "mentorship": "mentoring",
  },
};
