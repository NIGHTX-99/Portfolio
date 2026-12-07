"use client";

import { motion } from "motion/react";
import { FaStar } from "react-icons/fa";
import { SocialLinks } from "@/components/SocialLinks";

type HeroTypographyProps = {
  nameLine1: string;
  nameLine2: string;
  profileImage: string;
  role: string;
  heroStats: { label: string; value: string; icon: "people" | "play" }[];
  social: {
    github: string;
    instagram: string;
    linkedin: string;
  };
  email: string;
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

const TAGS = [
  "#UI Design",
  "#UX Design",
  "#Product Design",
  "#User Flow",
  "#Prototyping",
  "#Typography",
  "#Design System",
];

export function HeroTypography({
  nameLine1,
  nameLine2,
  profileImage,
  role,
  heroStats,
  social,
  email,
}: HeroTypographyProps) {
  return (
    <div className="pointer-events-none relative z-20 flex flex-col items-center justify-center px-6 text-center">
      {/* Image centered in page, stats pinned to its right */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-9 relative flex flex-col items-center justify-center sm:flex-row sm:gap-12"
      >
        {/* Profile image with star badge top-right */}
        <div className="relative inline-block">
          <img
            src={profileImage}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover shadow-[0_20px_50px_rgba(0,0,0,0.12)] border-4 border-white/50"
          />
          <div className="absolute right-0 top-0">
            <div className="bg-zinc-900 p-2 rounded-full shadow-md">
              <FaStar className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>

        {/* Right: stacked stat badges */}
        <div className="mt-5 flex flex-col gap-3 sm:gap-4 min-w-[190px] sm:absolute sm:mt-0 sm:left-[calc(50%+5.5rem)] sm:top-1/2 sm:-translate-y-1/2">
          {heroStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-2 rounded-xl bg-zinc-50 px-3 py-1.5 shadow-sm border border-zinc-100"
            >
              <div className="flex items-center justify-center w-4 h-4 rounded-full bg-white border border-zinc-100 shadow-sm">
                {stat.icon === "people" ? (
                  <svg className="w-2 h-2 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium text-zinc-700 tracking-tight">
                {stat.value} {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Name */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-3 sm:mb-6"
      >
        <h1 className="font-sans text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight leading-tight">
          {nameLine1} {nameLine2}
        </h1>
      </motion.div>

      {/* Role */}
      <motion.p className="mb-6 sm:mb-8">
        <span className="text-sm text-zinc-500">{role}</span>
      </motion.p>

      {/* Social links */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex justify-center space-x-4"
      >
        <SocialLinks
          github={social.github}
          instagram={social.instagram}
          linkedin={social.linkedin}
          email={email}
        />
      </motion.div>

      {/* Hashtag tags */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex flex-wrap justify-center gap-2 mt-10"
      >
        {TAGS.map((tag, i) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.05 }}
            className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-400 tracking-tight shadow-sm border border-zinc-100"
          >
            {tag}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
