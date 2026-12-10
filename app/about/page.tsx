"use client";

import Link from "next/link";
import { motion } from "motion/react";
import site from "@/data/site.json";
import {
  FiShield,
  FiPenTool,
  FiSend,
  FiBox,
  FiLayers,
  FiDownload,
  FiBriefcase,
  FiAward,
  FiCheck,
  FiUser,
  FiStar,
  FiCode,
  FiTerminal,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";

/* ---------- data (static, from site.json where it exists) ---------- */

const SKILLS = [
  { group: "Cybersecurity", icon: <FiTerminal className="h-3.5 w-3.5" />, items: ["Networking", "Web Security", "Malware", "Ethical Hacking", "Linux", "Cryptography"] },
  { group: "Design", icon: <FiPenTool className="h-3.5 w-3.5" />, items: ["UI / UX", "Web Design", "Branding", "Prototyping", "Design Systems", "Typography"] },
];

const STATS = [
  { value: "12+", label: "Courses", icon: <FiAward className="h-4 w-4" /> },
  { value: "08", label: "CTFs", icon: <FiStar className="h-4 w-4" /> },
  { value: "15+", label: "Projects", icon: <FiCode className="h-4 w-4" /> },
  { value: "05", label: "Certs", icon: <FiCheck className="h-4 w-4" /> },
];

const EXPERIENCE = [
  { role: "Cybersecurity Student", organization: "University", period: "2024 – Present" },
  { role: "UI Engineering Intern", organization: "Product Studio", period: "2023 – 2024" },
  { role: "Open Source Contributor", organization: "Community", period: "2023 – Present" },
  { role: "Tech Club Lead", organization: "University", period: "2022 – 2023" },
];

const SOCIALS = [
  { label: "GitHub", href: site.social.github, icon: <FiGithub className="h-4 w-4" /> },
  { label: "LinkedIn", href: site.social.linkedin, icon: <FiLinkedin className="h-4 w-4" /> },
  { label: "Instagram", href: site.social.instagram, icon: <FiInstagram className="h-4 w-4" /> },
  { label: "Email", href: `mailto:${site.contact.email}`, icon: <FiMail className="h-4 w-4" /> },
];

/* ---------- helpers ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">{children}</span>
      <div className="h-px w-10 bg-zinc-200" />
    </div>
  );
}

const CHIP = "flex items-center justify-center rounded-xl bg-zinc-50 border border-zinc-100 shadow-[0_2px_8px_rgba(0,0,0,0.05)]";

/* ---------- page ---------- */

export default function About() {
  const avatar = site.hero.profileImage;

  return (
    <main className="min-h-dvh bg-white px-6 py-16 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-4xl space-y-16">

        {/* ===== Top block: eyebrow + two-line headline + time row ===== */}
        <div>
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-zinc-500">
            <span>Student at</span>
            <span className="text-xs">🎓</span>
            <span className="font-semibold text-zinc-900">University</span>
          </div>

          <div className="space-y-4 font-sans text-[clamp(2rem,6vw,3.75rem)] font-bold tracking-tight text-zinc-900 leading-[1.2]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span>Hey, I'm</span>
              <div className="inline-flex h-[1.3em] w-[1.3em] items-center justify-center rounded-2xl bg-[#fef8ed] p-1 shadow-[0_12px_28px_rgba(0,0,0,0.12)] border border-amber-100/50">
                <img src={avatar} alt="Aashutosh" className="h-full w-full rounded-xl object-cover" />
              </div>
              <span>Aashutosh</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span>And I Do</span>
              <div className="inline-flex h-[1.3em] w-[1.3em] items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
                <FiShield className="h-[0.55em] w-[0.55em]" />
              </div>
              <span>Cybersecurity and</span>
              <div className="inline-flex h-[1.3em] w-[1.3em] items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
                <FiPenTool className="h-[0.55em] w-[0.55em]" />
              </div>
              <span>Design</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-zinc-500">
            <div className="flex items-center gap-2">
              <span>Full Time</span>
              <div className={`${CHIP} p-2 text-zinc-700`}><FiSend className="h-3.5 w-3.5" /></div>
            </div>
            <div className="flex items-center gap-2">
              <span>Part-Time</span>
              <div className="flex items-center gap-1.5">
                <div className={`${CHIP} p-2 text-zinc-700`}><FiBox className="h-3.5 w-3.5" /></div>
                <div className={`${CHIP} p-2 text-zinc-700`}><FiLayers className="h-3.5 w-3.5" /></div>
                <div className={`${CHIP} p-2 text-zinc-700`}><FiDownload className="h-3.5 w-3.5" /></div>
              </div>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-zinc-100" />

        {/* ===== About Me + Stats ===== */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_220px]"
        >
          <div>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Learning security, <br className="hidden sm:block" />
              crafting clean design.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">
              {site.about.bio}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              My work sits at the intersection of <span className="font-medium text-zinc-900">cybersecurity</span> and{" "}
              <span className="font-medium text-zinc-900">product design</span>, and I enjoy securing systems and the
              equally careful craft of designing the interfaces people actually trust.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            {STATS.map((s, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50/50 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">{s.icon}</div>
                <div>
                  <div className="text-base font-bold text-zinc-900">{s.value}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="h-px w-full bg-zinc-100" />

        {/* ===== Experience ===== */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
        >
          <SectionLabel>Experience</SectionLabel>
          <div className="space-y-3">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex items-center gap-4 rounded-xl border border-zinc-100 bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white">
                  <FiBriefcase className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-zinc-900">{job.role}</div>
                  <div className="flex items-center gap-1 text-xs text-zinc-500">
                    <FiUser className="h-3 w-3" />
                    {job.organization}
                  </div>
                </div>
                <span className="mono flex-shrink-0 rounded-full border border-zinc-100 px-3 py-1 text-[10px] text-zinc-400">
                  {job.period}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="h-px w-full bg-zinc-100" />

        {/* ===== Skills ===== */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
        >
          <SectionLabel>Skills</SectionLabel>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {SKILLS.map((skill, i) => (
              <div key={i}>
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-900">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 text-white">{skill.icon}</div>
                  {skill.group}
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * j, duration: 0.3 }}
                      className="rounded-full border border-zinc-100 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="h-px w-full bg-zinc-100" />

        {/* ===== Social + CTA ===== */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center gap-6 py-4"
        >
          <div className="text-center">
            <h3 className="text-lg font-bold text-zinc-900">Let's connect</h3>
            <p className="mt-1 text-sm text-zinc-500">Find me on the web or reach out directly.</p>
          </div>
          <div className="flex items-center gap-3">
            {SOCIALS.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target={s.label === "Email" ? undefined : "_blank"}
                rel={s.label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={s.label}
                className={`${CHIP} p-3 text-zinc-700 hover:bg-zinc-900 hover:text-white transition-colors`}
              >
                {s.icon}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={site.contact.cvUrl}
              className="flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:shadow-md"
            >
              <FiDownload className="h-4 w-4" />
              Download Resume
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Contact <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
