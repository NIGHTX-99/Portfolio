"use client";

import { motion } from "motion/react";
<<<<<<< HEAD
=======

>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
import { SocialLinks } from "@/components/SocialLinks";

type HeroTypographyProps = {
  greeting: string;
  nameLine1: string;
  nameLine2: string;
<<<<<<< HEAD
  backgroundImage: string;
  social: {
    website: string;
    email: string;
    github?: string;
    instagram?: string;
    linkedin?: string;
=======
  social: {
    github: string;
    instagram: string;
    linkedin: string;
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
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
<<<<<<< HEAD
  backgroundImage,
=======
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
  social,
}: HeroTypographyProps) {
  return (
    <div className="pointer-events-none relative z-20 flex flex-col items-center justify-center px-6 text-center">
<<<<<<< HEAD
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
=======
      <motion.p
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="font-script mb-2 text-3xl text-zinc-500 sm:text-4xl md:text-5xl"
      >
        {greeting}
      </motion.p>
      <motion.h1
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="font-display text-[clamp(3.5rem,14vw,9rem)] leading-[0.88] tracking-tight text-zinc-900 uppercase [text-shadow:0_1px_2px_rgba(255,255,255,0.9),0_0_32px_rgba(255,255,255,0.95)]"
      >
        {nameLine1}
      </motion.h1>
      <motion.h1
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="font-display text-[clamp(3.5rem,14vw,9rem)] leading-[0.88] tracking-tight text-zinc-900 uppercase [text-shadow:0_1px_2px_rgba(255,255,255,0.9),0_0_32px_rgba(255,255,255,0.95)]"
      >
        {nameLine2}
      </motion.h1>
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
      <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp} className="mt-10">
        <SocialLinks {...social} />
      </motion.div>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
