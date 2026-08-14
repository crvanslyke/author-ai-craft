import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Mic, FileText, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AI-Assisted Author",
  url: "https://author-ai-craft.lovable.app/",
  description:
    "Turn your existing content into a published book with an AI-assisted workflow.",
  publisher: {
    "@type": "Organization",
    name: "AI-Assisted Author",
    url: "https://author-ai-craft.lovable.app/",
  },
};

const Home = () => {
  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>AI-Assisted Author — Turn Your Content into a Published Book</title>
        <meta
          name="description"
          content="Transform your podcasts, blogs, and videos into a published book with Dr. Brad and Dr. Craig's AI-assisted author workflow."
        />
        <link rel="canonical" href="https://author-ai-craft.lovable.app/" />
        <meta property="og:title" content="AI-Assisted Author — Turn Your Content into a Published Book" />
        <meta
          property="og:description"
          content="Transform your podcasts, blogs, and videos into a published book with Dr. Brad and Dr. Craig's AI-assisted author workflow."
        />
        <meta property="og:url" content="https://author-ai-craft.lovable.app/" />
        <meta property="og:image" content="https://author-ai-craft.lovable.app/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
      </Helmet>
      <NavBar />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 py-20 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground leading-tight mb-6 text-balance">
            Your Content Is a Book{" "}
            <span className="text-primary">Waiting to Happen</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Dr. Brad and Dr. Craig help content creators transform podcasts, blog posts, and videos into published books—without losing what makes your voice yours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="h-12 px-8 gap-2">
              <Link to="/enroll">
                Enroll Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 gap-2">
              <Link to="/course">Explore the Course</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
              From Content Creator to Published Author
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              You've already done the hard work by creating a vast library of insights, stories, and expertise. We show you how to shape it into the book only you can write.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Mic,
                title: "Podcasts & Talks",
                description:
                  "Episodes full of your best thinking, ready to be distilled into chapters.",
              },
              {
                icon: FileText,
                title: "Blog Posts & Articles",
                description:
                  "Years of written insights that form the backbone of your book's narrative.",
              },
              {
                icon: Youtube,
                title: "Videos & Courses",
                description:
                  "Visual content rich with frameworks and ideas your audience already loves.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-8 rounded-xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif font-medium text-foreground text-lg mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the Guides */}
      <section className="py-20 px-4">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Meet Dr. Brad & Dr. Craig
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Two educators who believe your best book isn't something you write from scratch—it's something you've already created, one piece of content at a time. They developed a proven workflow that uses AI as a colleague to help you organize, refine, and publish your work while keeping it authentically yours.
          </p>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="/course#leaders">
              Learn More About Your Guides
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-3xl mx-auto text-center">
          <BookOpen className="w-10 h-10 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Ready to Write the Book You've Already Written?
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Discover the step-by-step process for turning your content library into a published book.
          </p>
          <Button asChild size="lg" className="h-12 px-8 gap-2">
            <Link to="/enroll">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;
