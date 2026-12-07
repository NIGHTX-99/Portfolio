"use client";

import { motion } from "motion/react";
import RocketIcon from "@/components/ui/rocket-icon";
import CodeIcon from "@/components/ui/code-icon";
import PenIcon from "@/components/ui/pen-icon";
import TerminalIcon from "@/components/ui/terminal-icon";
import HandHeartIcon from "@/components/ui/hand-heart-icon";
import MagnifierIcon from "@/components/ui/magnifier-icon";

type ExpertiseItem = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    title: "UI/UX DESIGN",
    description: "Creating intuitive and engaging user experiences.",
    icon: <PenIcon size={16} color="white" strokeWidth={1.5} />,
  },
  {
    title: "WEB DESIGN",
    description: "Designing modern, responsive and conversion-driven websites.",
    icon: <CodeIcon size={16} color="white" strokeWidth={1.5} />,
  },
  {
    title: "MOBILE DESIGN",
    description: "Crafting seamless mobile interfaces that users love.",
    icon: <TerminalIcon size={16} color="white" strokeWidth={1.5} />,
  },
  {
    title: "BRANDING",
    description: "Building strong visual identities that make an impact.",
    icon: <HandHeartIcon size={16} color="white" strokeWidth={1.5} />,
  },
];

type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    description: "I learn about your goals, audience, and challenges.",
    icon: <MagnifierIcon size={20} className="text-zinc-900" />,
  },
  {
    number: "02",
    title: "DESIGN",
    description: "I create wireframes and visuals focused on clarity.",
    icon: <PenIcon size={20} className="text-zinc-900" />,
  },
  {
    number: "03",
    title: "DEVELOP",
    description: "I collaborate with developers to bring ideas to life.",
    icon: <CodeIcon size={20} className="text-zinc-900" />,
  },
  {
    number: "04",
    title: "DELIVER",
    description: "I test, refine and deliver a high-quality product.",
    icon: <RocketIcon size={20} className="text-zinc-900" />,
  },
];

const PULSE = 5; // seconds per dot loop — slow, deliberate flow
const DOT_DELAY = 2.6; // wait for the line draw-in to finish
// When (as a fraction of the loop) the dot reaches each icon center, accounting for the dot's easeInOut motion
const PASS = [0, 0.437, 0.563, 1];

export function ProcessSection() {
  return (
    <section className="bg-[#f8f5f0] px-6 py-10 sm:px-10 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1.7fr] gap-8 lg:gap-12 items-start">

          {/* Left: Expertise */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-tight text-zinc-900 uppercase">EXPERTISE</h2>
            <div className="grid grid-cols-1 gap-4">
              {EXPERTISE_ITEMS.map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-lg bg-zinc-900 shadow-md">
                    {item.icon}
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="text-[11px] font-bold text-zinc-900 tracking-wide uppercase">{item.title}</h3>
                    <p className="text-[10px] text-zinc-600 leading-snug">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-[1px] h-[220px] bg-zinc-200 self-center" />

          {/* Right: Process */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-sm font-bold tracking-tight text-zinc-900 uppercase whitespace-nowrap">
                MY PROCESS
              </h2>
              <div className="h-[1px] bg-zinc-200 flex-grow" />
            </div>

            <div className="relative">
              {/* Connector line — spans only between the first and last icon centers */}
              <div
                className="pointer-events-none absolute top-8 hidden sm:block"
                style={{ left: "12.5%", right: "12.5%" }}
                aria-hidden="true"
              >
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#e8e5df]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.2, ease: "easeInOut" }}
                    className="h-full origin-left rounded-full bg-zinc-900"
                  />
                </div>
                <motion.div
                  initial={false}
                  animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: PULSE, repeat: Infinity, ease: "easeInOut", delay: DOT_DELAY }}
                  className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-zinc-900 shadow-[0_0_8px_rgba(24,24,27,0.5)]"
                />
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-4 gap-4">
                {PROCESS_STEPS.map((step, i) => {
                  // Nudge the icon up just as the dot reaches it
                  const at = PASS[i];
                  const w = 0.07;
                  const a = Math.max(0.001, at - w);
                  const c = Math.min(0.999, at + w);
                  const iconAnim = {
                    y: [0, 0, -5, 0, 0],
                    transition: {
                      duration: PULSE,
                      repeat: Infinity,
                      ease: "easeInOut" as const,
                      delay: DOT_DELAY,
                      times: [0, a, at, c, 1],
                    },
                  };
                  return (
                    <div key={i} className="relative z-10 flex flex-col items-center text-center space-y-2">
                      <motion.div
                        animate={iconAnim}
                        initial={false}
                        className="h-16 w-16 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center transition-all hover:shadow-md"
                      >
                        {step.icon}
                      </motion.div>
                      <div className="space-y-0.5">
                        <span className="block text-sm font-bold text-zinc-900">{step.number}</span>
                        <h3 className="text-[9px] font-bold text-zinc-900 tracking-wider uppercase">{step.title}</h3>
                        <p className="text-[9px] text-zinc-500 leading-relaxed px-1 max-w-[100px]">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
