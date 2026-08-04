import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ValueProposition } from "@/components/landing/ValueProposition";
import { CurriculumSection } from "@/components/landing/CurriculumSection";
import { ProcessSection } from "@/components/landing/ProcessSection";
import { AudienceSection } from "@/components/landing/AudienceSection";
import { LeadersSection } from "@/components/landing/LeadersSection";
import { Footer } from "@/components/landing/Footer";

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "AI-Assisted Author: The Book You've Already Written",
  description:
    "A step-by-step course for content creators who want to turn podcasts, blogs, and videos into a published book using AI as a collaborative colleague.",
  provider: {
    "@type": "Organization",
    name: "AI-Assisted Author",
    url: "https://author-ai-craft.lovable.app/",
  },
  instructor: [
    { "@type": "Person", name: "Dr. Brad Miller" },
    { "@type": "Person", name: "Dr. Craig Van Slyke" },
  ],
  url: "https://author-ai-craft.lovable.app/course",
  educationalLevel: "Adult continuing education",
  teaches: [
    "Content organization",
    "AI-assisted outlining",
    "NotebookLM workflow",
    "Manuscript drafting",
    "Author voice preservation",
  ],
};

const Course = () => {
  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>The Course — AI-Assisted Author</title>
        <meta
          name="description"
          content="Learn the proven workflow to turn your podcasts, blogs, and videos into a published book with Dr. Brad and Dr. Craig."
        />
        <link rel="canonical" href="https://author-ai-craft.lovable.app/course" />
        <meta property="og:title" content="The Course — AI-Assisted Author" />
        <meta
          property="og:description"
          content="Learn the proven workflow to turn your podcasts, blogs, and videos into a published book with Dr. Brad and Dr. Craig."
        />
        <meta property="og:url" content="https://author-ai-craft.lovable.app/course" />
        <meta property="og:image" content="https://author-ai-craft.lovable.app/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(courseSchema)}
        </script>
      </Helmet>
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
