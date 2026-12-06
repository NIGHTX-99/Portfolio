import Link from "next/link";

import { AboutSection } from "@/components/AboutSection";
import { HeroTypography } from "@/components/HeroTypography";
import { ProcessSection } from "@/components/ProcessSection";
import { RevealCanvas } from "@/components/RevealCanvas";
import type { SiteConfig } from "@/lib/site-types";

type SiteFrameProps = {
  config: SiteConfig;
};

export function SiteFrame({ config }: SiteFrameProps) {
  const { hero, contact, social, about } = config;

  return (
    <div className="relative bg-white">
      <section className="relative flex min-h-dvh flex-col">
        <main className="relative min-h-dvh flex-1">
          <RevealCanvas
            key={`${hero.backgroundImage}-${hero.revealSeed}`}
            imageSrc={hero.backgroundImage}
            revealSeed={hero.revealSeed}
          />
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <HeroTypography
              greeting={hero.greeting}
              nameLine1={hero.nameLine1}
              nameLine2={hero.nameLine2}
              backgroundImage={hero.backgroundImage}
              social={social}
            />
          </div>
        </main>
      </section>

      <AboutSection about={about} contact={contact} social={social} />
      <ProcessSection />
    </div>
  );
}
