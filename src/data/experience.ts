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
      "FavHiker Business: Multi-Business Management Platform — a multi-tenant SaaS platform for many kinds of businesses, focused on restaurant operations. Tech stack: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query; Node.js, Express, MongoDB, Socket.io; OpenAI; AWS, Terraform, GitHub Actions, Jest, Vitest, Playwright.",
    points: [
      "Owned and built Favhiker's SaaS platform from scratch, end to end: a restaurant operations suite (POS, order management, QR table and captain ordering, table and waitlist management, KOT/KDS, AI menu extraction from photos, menu management and designer, daily specials, catering and drive-in orders, guest feedback, restaurant analytics) with real-time order flow over Socket.io.",
      "Built delivery rider management and a rider companion web app where riders accept orders, verify pickup and drop-off, track earnings and payouts, with live updates and offline sync.",
      "Added marketing tools (campaigns and coupons) and role-based access control (RBAC) for staff.",
      "Maintained AWS hosting (ECS, CloudFront, S3) with Terraform and CI/CD on GitHub Actions.",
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