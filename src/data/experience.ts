/**
 * Experience entries, newest first.
 *
 * Don't fabricate dates, employer names, or metrics — leave fields as ""
 * or the array empty and they won't be rendered.
 */
export interface ExperienceEntry {
  role: string;
  company: string;
  dateRange: string; // e.g. "2024 — Present"
  description: string;
  points: string[]; // two or three responsibilities or accomplishments
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineer (SDE I)",
    company: "Favhiker — Delnie",
    dateRange: "Nov 2025 — Present",
    description:
      "Favhiker Business: multi-tenant SaaS platform for restaurants and other businesses. Tech stack: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query · Node.js, Express, MongoDB, Socket.io · OpenAI · AWS, Terraform, GitHub Actions · Jest, Vitest, Playwright.",
    points: [
      "Owned and built the platform from scratch, end to end: POS, QR table and captain ordering, KOT/KDS, table booking, AI menu extraction from photos, and analytics, with real-time order flow over Socket.IO.",
      "Built a delivery rider app with live order assignment, pickup/drop-off verification, earnings tracking, and offline sync.",
      "Added marketing tools (campaigns, coupons) and role-based access control, and ran AWS hosting (ECS, CloudFront, S3) with Terraform and CI/CD.",
    ],
  },
  {
    role: "Full-Stack Engineering Intern",
    company: "BookMyPooja",
    dateRange: "Dec 2024 — May 2025",
    description:
      "Six months of full-stack product development with Next.js and NestJS, learning how requirements actually turn into features that reach users.",
    points: [
      "Contributed to web app development with Next.js and NestJS.",
      "Feature work, debugging, performance, and UI polish that made it into production.",
    ],
  },
];