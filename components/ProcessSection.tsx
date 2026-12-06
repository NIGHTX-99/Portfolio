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

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
              {PROCESS_STEPS.map((step, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center text-center space-y-2">
                  <div className="h-16 w-16 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center transition-all hover:shadow-md">
                    {step.icon}
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-sm font-bold text-zinc-900">{step.number}</span>
                    <h3 className="text-[9px] font-bold text-zinc-900 tracking-wider uppercase">{step.title}</h3>
                    <p className="text-[9px] text-zinc-500 leading-relaxed px-1 max-w-[100px]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
