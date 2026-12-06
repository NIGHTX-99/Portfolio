"use client";

import type { ReactNode } from "react";
import GlobeIcon from "@/components/ui/globe-icon";
import MailFilledIcon from "@/components/ui/mail-filled-icon";
import { motion } from "motion/react";

type SocialLinksProps = {
  website: string;
  email: string;
  github?: string;
  instagram?: string;
  linkedin?: string;
};

const iconClass = "h-5 w-5 text-zinc-900";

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
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="rounded-full bg-white/80 p-3 shadow-[0_2px_16px_rgba(0,0,0,0.1)] backdrop-blur-sm transition-colors hover:bg-white"
    >
      {children}
    </motion.a>
  );
}

export function SocialLinks({ website, email, github, instagram, linkedin }: SocialLinksProps) {
  return (
    <div className="pointer-events-auto flex items-center gap-4">
      <SocialIcon href={website} label="Website">
        <GlobeIcon size={20} className={iconClass} />
      </SocialIcon>
      <SocialIcon href={email} label="Email">
        <MailFilledIcon size={20} className={iconClass} />
      </SocialIcon>
    </div>
  );
}
