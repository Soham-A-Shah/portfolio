export type Project = {
  title: string;
  description: string;
  tags: string[];
  metric: string;
  detailsHref?: string;
  githubHref?: string;
  demoHref?: string;
  accent: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
};

export const navigation = ["About", "Projects", "Experience", "Education", "Contact"] as const;

export const projects: Project[] = [
  {
    title: "Real-Time AI Content Moderation",
    description:
      "Built an event-driven content moderation platform that classifies user-generated text as safe or harmful in real time. The system uses Kafka-compatible Redpanda for asynchronous processing, an AI inference service for toxicity and policy-risk detection, and PostgreSQL for moderation results and audit history. Designed independent microservices for ingestion, moderation, notifications, and auditing, with Docker and Kubernetes for scalable deployment.",
    tags: ["React", "FastAPI", "Redpanda", "PostgreSQL", "AI Inference", "Kubernetes"],
    metric: "Event-driven AI inference",
    detailsHref: "",
    githubHref: "https://github.com/Soham-A-Shah/moderation-platform",
    demoHref: "",
    accent: "moderation",
  },
  {
    title: "Eleven Madison Park Q&A Chatbot",
    description:
      "Built a FastAPI-based RAG chatbot that answers questions about Eleven Madison Park using scraped restaurant website data. The system uses OpenAI embeddings with Pinecone vector search for retrieval, an OpenAI chat model for response generation, and a custom browser-based chat UI. Deployed on Render with a Hostinger-managed custom subdomain.",
    tags: ["FastAPI", "OpenAI API", "Pinecone", "RAG", "JavaScript", "Render"],
    metric: "Restaurant Q&A chatbot",
    detailsHref: "",
    githubHref: "https://github.com/Soham-A-Shah/leven-madison-qa-bot",
    demoHref: "https://eleven-madison-chatbot.thesohamshah.com",
    accent: "restaurant",
  },
];

export const experiences: Experience[] = [
  {
    company: "Stripe",
    role: "Full Stack Engineer",
    period: "Jun 2024 - Present",
    location: "San Francisco, CA",
    summary:
      "Engineered Python-based APIs, SDK integrations, and cloud-native microservices for high-volume payment workflows.",
    achievements: [
      "Engineered Python REST APIs for high-volume payment workflows, improving request processing efficiency by 32%.",
      "Reduced API response latency by 28% through optimized routing, caching strategies, and query execution.",
      "Improved developer integration success by 35% through clearer API usability, error handling, and documentation.",
      "Built Python and Node.js SDK integrations that abstracted API complexity for client applications.",
      "Implemented backward-compatible API versioning for stable feature rollouts and version-controlled contracts.",
      "Designed microservices for payment, billing, and identity workflows with independently deployable services.",
      "Integrated AWS SQS and Kinesis for reliable asynchronous event handling, retries, and failure scenarios.",
      "Deployed containerized services with Docker, Kubernetes, and AWS EKS for production-grade scalability.",
      "Improved observability with AWS CloudWatch, centralized logging, debugging workflows, and reliability tooling.",
    ],
    stack: ["Python", "REST APIs", "Node.js SDKs", "AWS", "Docker", "Kubernetes", "SQS", "Kinesis"],
  },
  {
    company: "Meta",
    role: "Software Engineer",
    period: "May 2020 - Jul 2023",
    location: "India",
    summary:
      "Built scalable backend services, data pipelines, and internal tools for high-volume content ingestion and moderation workflows.",
    achievements: [
      "Built Python backend services for content ingestion and moderation, improving processing efficiency by 35%.",
      "Reduced moderation latency by 40% by optimizing real-time content pipelines with ML inference and event streaming.",
      "Enhanced classification accuracy by 28% through ML scoring pipelines and refined feature processing logic.",
      "Developed Python, REST, and GraphQL APIs connecting ingestion systems, ML scoring services, and review applications.",
      "Engineered Python, SQL, and Apache Spark pipelines for batch and streaming feature processing.",
      "Integrated Kafka event streaming for asynchronous high-throughput content scoring and moderation flows.",
      "Designed modular microservices for ingestion, scoring, and review workflows across private cloud environments.",
      "Built React dashboards and API integrations for moderation decisions, tracking, and operational metrics.",
      "Implemented distributed data store and caching integrations for low-latency content processing.",
    ],
    stack: ["Python", "REST", "GraphQL", "React", "Kafka", "Spark", "SQL", "Microservices"],
  },
];

export const skills = [
  "Python",
  "SQL",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Django",
  "FastAPI",
  "Flask",
  "GraphQL",
  "Kafka",
  "Spark",
  "AWS",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "Redis",
  "OpenTelemetry",
  "LLM Systems",
];
