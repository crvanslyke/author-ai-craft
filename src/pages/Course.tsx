import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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

      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Ready to Start?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Reserve your place in the self-paced course, or apply for one of ten seats in the
            January 2027 live cohort.
          </p>
          <Button asChild size="lg" className="h-12 px-8 gap-2">
            <Link to="/enroll">
              See enrollment options
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Course;
