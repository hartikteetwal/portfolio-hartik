import { HeroSection } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { ExperienceSection } from "@/components/sections/Experience";
import { ProjectsSection } from "@/components/sections/Projects";
import { ContactSection } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <HeroSection />

      {/* Experience Section */}
      <section id="experience" className="py-16">
        <div className="container mx-auto px-4 xl:px-24">
          <ExperienceSection />
        </div>
      </section>

      {/* Tech Stack / Skills Section */}
      <section id="skills" className="py-16 bg-slate-950/30">
        <div className="container mx-auto px-4 xl:px-24">
          <TechStack />
        </div>
      </section>

      <ProjectsSection />
      <ContactSection />
    </div>
  );
}