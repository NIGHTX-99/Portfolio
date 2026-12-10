import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { HeroTypography } from "@/components/HeroTypography";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { RevealCanvas } from "@/components/RevealCanvas";
import type { SiteConfig } from "@/lib/site-types";

type SiteFrameProps = {
  config: SiteConfig;
};

export function SiteFrame({ config }: SiteFrameProps) {
  const { hero, social, about } = config;
const { email } = config.contact;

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
              nameLine1={hero.nameLine1}
              nameLine2={hero.nameLine2}
              profileImage={hero.profileImage}
              role={hero.role}
              heroStats={hero.heroStats}
              social={social}
              email={email}
            />
          </div>
        </main>
      </section>

      <AboutSection about={about} contact={config.contact} social={social} />
      <ProjectsShowcase />
      <ProcessSection />
      <Footer />
    </div>
  );
}
