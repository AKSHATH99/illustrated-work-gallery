/**
 * Technologies actually used across the work shown on this site,
 * grouped by where they sit. Add or remove items only to match reality.
 */
export interface TechGroup {
  title: string;
  items: string[];
}

export const techGroups: TechGroup[] = [
  {
    title: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & data",
    items: [
      "NestJS",
      "Next.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Prisma",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQL",
      "JWT",
      "OAuth",
      "RBAC",
      "WebRTC",
    ],
  },
  {
    title: "Infra & real-time",
    items: [
      "AWS",
      "ECS",
      "CloudFront",
      "S3",
      "Terraform",
      "CI/CD",
      "GitHub Actions",
      "Git/GitHub",
      "Redis",
      "Docker",
      "Kubernetes",
      "Socket.IO",
    ],
  },
  {
    title: "AI & ML",
    items: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "XGBoost",
      "LightGBM",
      "NLP",
      "RAG",
      "Sentence Transformers",
      "BM25",
      "Gemini API",
      "OpenAI",
      "Ollama",
      "Tree-sitter",
    ],
  },
  {
    title: "Testing",
    items: ["Jest", "Vitest", "Playwright"],
  },
];
