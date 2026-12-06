"use client";

import { motion } from "motion/react";
import { SocialLinks } from "@/components/SocialLinks";

type HeroTypographyProps = {
  greeting: string;
  nameLine1: string;
  nameLine2: string;
  backgroundImage: string;
  social: {
    website: string;
    email: string;
    github?: string;
    instagram?: string;
    linkedin?: string;
  };
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.12,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export function HeroTypography({
  greeting,
  nameLine1,
  nameLine2,
  backgroundImage,
  social,
}: HeroTypographyProps) {
  return (
    <div className="pointer-events-none relative z-20 flex flex-col items-center justify-center px-6 text-center">
      {/* Circular avatar */}
      <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp} className="mb-4">
        <img
          src={backgroundImage}
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover shadow-[0_20px_50px_rgba(0,0,0,0.12)] border-4 border-white/50"
        />
      </motion.div>

      {/* Name */}
      <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp} className="mb-2">
        <h1 className="font-display text-[clamp(3rem,8vw,4rem)] font-medium tracking-tight text-zinc-900">
          {nameLine1} {nameLine2}
        </h1>
      </motion.div>

      {/* Tagline */}
      <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mb-8">
        <span className="text-lg text-zinc-600">{greeting}</span>
      </motion.p>

      {/* Social links */}
      <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp} className="mt-10">
        <SocialLinks {...social} />
      </motion.div>
    </div>
  );
}