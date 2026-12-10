"use client";

import { useState } from "react";
import { motion } from "motion/react";
import site from "@/data/site.json";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiCopy,
  FiCheck,
  FiClock,
} from "react-icons/fi";

const CARD =
  "flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:bg-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]";

const CHANNELS = [
  {
    label: "GitHub",
    value: "github.com",
    href: site.social.github,
    icon: <FiGithub className="h-5 w-5" />,
  },
  {
    label: "LinkedIn",
    value: "in/aashutosh",
    href: site.social.linkedin,
    icon: <FiLinkedin className="h-5 w-5" />,
  },
  {
    label: "Instagram",
    value: "instagram",
    href: site.social.instagram,
    icon: <FiInstagram className="h-5 w-5" />,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = site.contact.email;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable, ignore */
    }
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-white px-6 py-16 sm:px-10 lg:px-24">
      <div className="mx-auto w-full max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-2 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Get in touch
            </span>
            <div className="h-px w-10 bg-zinc-200" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            Let&rsquo;s work together
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-500">
            Have a project, an idea, or just want to say hi? I&rsquo;m open to
            opportunities in security and design, so reach out and I&rsquo;ll get back
            to you soon.
          </p>
        </motion.div>

        {/* Email card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col gap-4 rounded-2xl border border-zinc-100 bg-zinc-50/50 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm">
              <FiMail className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Email
              </div>
              <a
                href={`mailto:${email}`}
                className="text-sm font-semibold text-zinc-900 hover:underline"
              >
                {email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyEmail}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              {copied ? (
                <>
                  <FiCheck className="h-4 w-4 text-emerald-600" /> Copied
                </>
              ) : (
                <>
                  <FiCopy className="h-4 w-4" /> Copy
                </>
              )}
            </button>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:shadow-md"
            >
              <FiMail className="h-4 w-4" /> Email
            </a>
          </div>
        </motion.div>

        {/* Channels */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CHANNELS.map((channel, i) => (
            <motion.a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 + i * 0.06 }}
              className={CARD}
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white">
                {channel.icon}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-zinc-900">
                  {channel.label}
                </div>
                <div className="truncate text-xs text-zinc-400">{channel.value}</div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Availability note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex items-center gap-2 text-xs text-zinc-400"
        >
          <FiClock className="h-3.5 w-3.5" />
          Usually respond within 1–2 days
        </motion.div>
      </div>
    </main>
  );
}
