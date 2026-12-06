"use client";

import Link from "next/link";
import { motion } from "motion/react";
import CodeIcon from "@/components/ui/code-icon";
import PenIcon from "@/components/ui/pen-icon";
import TerminalIcon from "@/components/ui/terminal-icon";

import type { SiteConfig } from "@/lib/site-types";

type AboutSectionProps = {
  about: SiteConfig["about"];
  contact: SiteConfig["contact"];
  social: SiteConfig["social"];
};

const STATS = [
  { label: "100+", title: "Projects", icon: <CodeIcon size={14} className="text-zinc-900" /> },
  { label: "50+", title: "Clients", icon: <PenIcon size={14} className="text-zinc-900" /> },
  { label: "5+", title: "Years", icon: <TerminalIcon size={14} className="text-zinc-900" /> },
];

export function AboutSection({ about, contact, social }: AboutSectionProps) {
  return (
    <section className="bg-white px-6 pt-16 pb-16 sm:px-10 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_130px] gap-12 lg:gap-16 items-start">

          {/* Profile Image */}
          <div className="relative aspect-square w-full max-w-[240px] rounded-[2rem] bg-zinc-50 p-4 shadow-sm overflow-hidden flex items-center justify-center">
            <img
              src={about.badgeImage}
              alt="Profile"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* About Me */}
          <div className="flex flex-col justify-between h-full space-y-4 pt-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">About Me</span>
                <div className="h-px w-8 bg-zinc-200" />
              </div>

              <h2 className="text-3xl font-light tracking-tight text-zinc-900 leading-tight">
                Turning Ideas Into <br />
                <span className="text-zinc-800 font-normal italic">Meaningful Experiences</span>
              </h2>

              <p className="text-sm text-zinc-600 leading-relaxed max-w-none">
                I'm a developer and designer who loves building digital products that feel effortless.
                I focus on clean interfaces, thoughtful motion, and experiences that solve real
                problems — from first sketch to shipped code. My approach combines strategic thinking,
                modern design principles, and clean engineering to ensure every detail serves a purpose,
                delivering products that truly stand out.
              </p>
            </div>

            <div className="pt-2">
              <Link href={contact.cvUrl}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-medium transition-shadow hover:shadow-xl"
                >
                  Download Resume
                </motion.button>
              </Link>
            </div>
          </div>

          {/* Impact Stats (Shrunk to match height with download button) */}
          <div className="flex flex-col gap-2 pt-1">
            <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-0.5 text-center">Impact</h3>
            {STATS.map((stat, i) => (
              <div key={i} className="group relative flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-zinc-50/50 border border-zinc-100/50 transition-all hover:bg-white hover:shadow-sm w-full">
                <div className="mb-0.5 opacity-40 group-hover:opacity-100 transition-opacity">
                  {stat.icon}
                </div>
                <span className="text-sm font-bold text-zinc-900 mb-0">{stat.label}</span>
                <span className="text-[7px] font-semibold uppercase tracking-[0.06em] text-zinc-400 text-center leading-tight">
                  {stat.title}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
