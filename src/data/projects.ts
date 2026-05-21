export type ProjectLevel = "Beginner" | "Intermediate" | "Advanced";
export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export type Project = {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  status: ProjectStatus;
  github: string;
  demo: string;
  youtube: string;
  level: ProjectLevel;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A personal portfolio website showcasing projects and skills with a modern design, responsive layout, and smooth animations.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    github: "https://github.com/Hanif8193/portfolio-web.git",
    demo: "https://portfolio-web-lemon-three.vercel.app/",
    youtube: "https://youtu.be/KSIXI3p8uTw",
    level: "Beginner",
  },
  {
    id: 2,
    title: "Authentication ToDo App",
    description:
      "A full-featured Todo application with secure user authentication, protected routes, and complete CRUD operations for task management.",
    techStack: ["Next.js", "NextAuth.js", "MongoDB", "Tailwind CSS"],
    status: "Completed",
    github: "https://github.com/Hanif8193/todo.git",
    demo: "https://todo-five-sage-18.vercel.app/login",
    youtube: "https://youtu.be/KSIXI3p8uTw",
    level: "Beginner",
  },
  {
    id: 3,
    title: "Blog Platform",
    description:
      "A modern blogging platform featuring a rich text editor, category and tag filtering, comment system, and SEO-optimized dynamic routing.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    status: "Completed",
    github: "https://github.com/Hanif8193/blog.git",
    demo: "https://blog-nexe-agent.vercel.app/blog",
    youtube: "https://youtu.be/82aqEE_fIxU",
    level: "Intermediate",
  },
  {
    id: 4,
    title: "E-Commerce Website",
    description:
      "A complete e-commerce solution with dynamic product listings, shopping cart state management, and a fully functional Stripe checkout flow.",
    techStack: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS", "Zustand"],
    status: "Completed",
    github: "https://github.com/Hanif8193/e-commerce.git",
    demo: "https://e-commerce-nexe-agent.vercel.app/",
    youtube: "https://youtu.be/o83B_pqA_EA",
    level: "Intermediate",
  },
  {
    id: 5,
    title: "SaaS Dashboard",
    description:
      "A comprehensive SaaS analytics dashboard with real-time data visualization, interactive charts, team management, and role-based access control.",
    techStack: ["Next.js", "TypeScript", "Chart.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    status: "Completed",
    github: "https://github.com/Hanif8193/nexe-saas-dashboard.git",
    demo: "https://nexe-saas-dashboard.vercel.app/",
    youtube: "https://youtu.be/47DZdy-MfAM",
    level: "Advanced",
  },
  {
    id: 6,
    title: "AI Resume Analyzer",
    description:
      "An AI-powered resume analyzer that provides in-depth insights, improvement suggestions, and ATS compatibility scores using large language models.",
    techStack: ["Next.js", "TypeScript", "OpenAI API", "Vercel AI SDK", "Tailwind CSS"],
    status: "Completed",
    github: "https://github.com/Hanif8193/AI_Integrated_-Web_-App.git",
    demo: "https://ai-integrated-web-app.vercel.app/",
    youtube: "https://youtu.be/-T9uGAJw58c",
    level: "Advanced",
  },
];

export const projectsByLevel: Record<ProjectLevel, Project[]> = {
  Beginner: projects.filter((p) => p.level === "Beginner"),
  Intermediate: projects.filter((p) => p.level === "Intermediate"),
  Advanced: projects.filter((p) => p.level === "Advanced"),
};
