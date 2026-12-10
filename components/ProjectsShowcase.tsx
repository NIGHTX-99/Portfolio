"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FiExternalLink } from "react-icons/fi";

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: "code" | "shield" | "paint";
  accent: string;
};

const PROJECTS: Project[] = [
  {
    title: "PhishNet",
    description:
      "A browser tool that flags phishing URLs in real time using on-device heuristics and a shared threat blocklist.",
    tags: ["Security", "TypeScript", "PWA"],
    icon: "shield",
    accent: "#18181b",
  },
  {
    title: "Ledger UI Kit",
    description:
      "A modular design system for fintech products, built from tokens, components, and motion specs that stay consistent end to end.",
    tags: ["Design", "Figma", "React"],
    icon: "paint",
    accent: "#18181b",
  },
  {
    title: "Netwatch",
    description:
      "A lightweight network monitor that visualises traffic, flags anomalies, and exports clean reports for audits.",
    tags: ["Security", "Go", "Charts"],
    icon: "code",
    accent: "#18181b",
  },
];

function ProjectIcon({ icon, className }: { icon: Project["icon"]; className?: string }) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
  };
  if (icon === "shield") {
    return (
      <svg {...common}>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
        <path d="M9.5 12l1.8 1.8L15 10" />
      </svg>
    );
  }
  if (icon === "paint") {
    return (
      <svg {...common}>
        <path d="M4 18c0-2 1.5-3.5 3.5-3.5S11 16 11 18c0 1.7-1.3 3-3 3s-3-1.3-3-3z" />
        <path d="M14 5l5 5-7.5 7.5L6 15l8-10z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M9 8l-4 4 4 4" />
      <path d="M15 8l4 4-4 4" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export function ProjectsShowcase() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading row */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Selected Work
              </span>
              <div className="h-px w-10 bg-zinc-200" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Projects I'm proud of
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 sm:flex"
          >
            View all <FiExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
            >
              {/* Icon tile */}
              <div className="mb-4 flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: project.accent }}
                >
                  <ProjectIcon icon={project.icon} className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-base font-bold text-zinc-900">{project.title}</h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-500">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-100 bg-zinc-50 px-2.5 py-1 text-[10px] font-medium text-zinc-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile-only view all */}
        <div className="mt-6 sm:hidden">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500"
          >
            View all projects <FiExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
