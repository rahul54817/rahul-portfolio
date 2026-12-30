import project11 from "../../assets/project-1-1.png";
import project12 from "../../assets/project-1-2.png";
import project13 from "../../assets/project-1-3.png";

import project21 from "../../assets/project-2-1.png";
import project22 from "../../assets/project-2-2.png";
import project23 from "../../assets/project-2-3.png";
import project24 from "../../assets/project-2-4.png";
import project25 from "../../assets/project-2-5.png";

import project61 from "../../assets/project-6-1.png";
import project62 from "../../assets/project-6-2.png";
import project63 from "../../assets/project-6-3.png";

import project71 from "../../assets/project-7-1.png";
import project72 from "../../assets/project-7-2.png";
import project73 from "../../assets/project-7-3.png";

export type Category = "Full Stack" | "AI / ML" | "Automation";

export interface ProjectItem {
  title: string;
  description: string;
  category: Category;
  tech: string[];
  images: string[];
  github: string;
  /** Link to the live site. The "Live demo" link is hidden when this is missing. */
  demo?: string;
  /** Featured projects get a large row above the grid. */
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    title: "Shortlist: Automated Job Search Agent",
    description:
      "A Python agent that runs every two hours, collects openings from job boards and company career pages, removes duplicates, scores each one against my skills and sends Telegram alerts. A React dashboard tracks applications, companies and follow-ups. Includes email-verified sign up, admin approval and role-based access enforced with PostgreSQL row-level security.",
    category: "Automation",
    tech: ["Python", "ReactJs", "Supabase", "PostgreSQL", "GitHub Actions", "Telegram Bot"],
    images: [project61, project62, project63],
    github: "https://github.com/rahul54817",
    featured: true,
  },
  {
    title: "DocuChat: Chat with Your PDFs (RAG)",
    description:
      "Upload PDFs and ask questions in plain language. Answers come only from your documents, with the source and page numbers, and it says so when the answer isn't there. Built with vector search on pgvector, private per-user libraries and document versioning.",
    category: "AI / ML",
    tech: ["Next.js", "TypeScript", "NodeJs", "ExpressJs", "PostgreSQL + pgvector", "Prisma", "OpenAI API", "Docker"],
    images: [project71, project72, project73],
    github: "https://github.com/rahul54817/virallens-docuchat",
    featured: true,
  },
  {
    title: "Car Rental Service",
    description:
      "A full-stack car rental platform that allows users to browse, book, and manage rental vehicles online. Built with ReactJs, NodeJs, and MongoDB, featuring responsive UI, authentication, and booking management functionality.",
    category: "Full Stack",
    tech: ["ReactJs", "NodeJs", "MongoDB"],
    images: [project11, project12, project13],
    github: "https://github.com/rahul54817",
  },
  {
    title: "Sandesh Pharma",
    description:
      "A pharma e-commerce web application developed for managing medicines, categories, and online orders. Built using React, NodeJs, ExpressJs, and MongoDB with secure admin management and user-friendly product browsing.",
    category: "Full Stack",
    tech: ["React", "NodeJs", "ExpressJs", "MongoDB"],
    images: [project21, project22, project23, project24, project25],
    github: "https://github.com/rahul54817",
  },
];
