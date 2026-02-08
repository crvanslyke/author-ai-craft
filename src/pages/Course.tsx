import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ValueProposition } from "@/components/landing/ValueProposition";
import { CurriculumSection } from "@/components/landing/CurriculumSection";
import { ProcessSection } from "@/components/landing/ProcessSection";
import { AudienceSection } from "@/components/landing/AudienceSection";
import { LeadersSection } from "@/components/landing/LeadersSection";
import { Footer } from "@/components/landing/Footer";

const Course = () => {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <HeroSection />
      <ValueProposition />
      <CurriculumSection />
      <ProcessSection />
      <AudienceSection />
      <LeadersSection />
      <Footer />
    </main>
  );
};

export default Course;
