import { ArchitectureSection } from "@/components/architecture-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectGallery } from "@/components/project-gallery";
import { ResumeGrid } from "@/components/resume-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StorySection } from "@/components/story-section";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-glow" />
      <div className="absolute inset-0 -z-20 grid-overlay opacity-40" />
      <SiteHeader />
      <HeroSection />
      <StorySection />
      <ProjectGallery />
      <ArchitectureSection />
      <ResumeGrid />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
