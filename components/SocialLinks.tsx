"use client";

import type { ReactNode } from "react";
import { HiMail, HiOutlineLink } from "react-icons/hi";
import { IoLogoInstagram } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { motion } from "motion/react";

type SocialLinksProps = {
  github: string;
  instagram: string;
  linkedin: string;
  email: string;
};

const iconClass = "h-6 w-6 text-zinc-600";

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.1, y: -1 }}
      whileTap={{ scale: 0.95 }}
      className="rounded-full bg-zinc-50 p-2 shadow-sm border border-zinc-100 transition-colors hover:bg-zinc-100"
    >
      {children}
    </motion.a>
  );
}

export function SocialLinks({ github, instagram, linkedin, email }: SocialLinksProps) {
  return (
    <div className="pointer-events-auto flex items-center gap-3">
      <SocialIcon href={github} label="GitHub">
        <FaTwitter className={iconClass} />
      </SocialIcon>
      <SocialIcon href={instagram} label="Instagram">
        <IoLogoInstagram className={iconClass} />
      </SocialIcon>
      <SocialIcon href={linkedin} label="LinkedIn">
        <HiOutlineLink className={iconClass} />
      </SocialIcon>
      <SocialIcon href={`mailto:${email}`} label="Email">
        <HiMail className={iconClass} />
      </SocialIcon>
    </div>
  );
}
