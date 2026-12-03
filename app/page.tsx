import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <KineticMarquee />
        <AboutSection />
        <ProjectsSection />
        <WorkflowSection />
      </main>
      <ContactFooter />
    </>
  );
}
