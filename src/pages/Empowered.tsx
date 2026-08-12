import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, BookOpen, Compass, Layers, Mic, Tag } from "lucide-react";

const PAGE_URL = "https://author-ai-craft.lovable.app/empowered";

const offerSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "AI-Assisted Author: The Book You've Already Written",
  description:
    "A practical workflow for podcasters to turn an episode archive into a book manuscript, with AI assisting rather than ghostwriting.",
  provider: {
    "@type": "Organization",
    name: "AI-Assisted Author",
    url: "https://author-ai-craft.lovable.app/",
  },
  instructor: [
    { "@type": "Person", name: "Dr. Brad Miller" },
    { "@type": "Person", name: "Dr. Craig Van Slyke" },
  ],
  url: PAGE_URL,
};

const steps = [
  {
    icon: Compass,
    number: "01",
    title: "Find the Book",
    description:
      "Identify the strongest theme, central message, and best material across your archive.",
  },
  {
    icon: Layers,
    number: "02",
    title: "Shape the Chapters",
    description:
      "Turn that material into a coherent chapter-by-chapter plan before drafting.",
  },
  {
    icon: Mic,
    number: "03",
    title: "Keep Your Voice",
    description:
      "Use AI for momentum while you supply the stories, perspective, and final judgment.",
  },
];

const Empowered = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast({ title: "Please enter your email", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const cleanEmail = email.trim();
      const { error } = await supabase.from("leads").insert({ email: cleanEmail });

      if (error) {
        if (error.code === "23505") {
          toast({
            title: "You're already on the list!",
            description: "Check your inbox for the guide.",
          });
        } else {
          throw error;
        }
      } else {
        supabase.functions
          .invoke("send-transactional-email", {
            body: {
              templateName: "new-lead-notification",
              idempotencyKey: `new-lead-${cleanEmail.toLowerCase()}`,
              templateData: {
                leadEmail: cleanEmail,
                submittedAt: new Date().toLocaleString("en-US", {
                  dateStyle: "long",
                  timeStyle: "short",
                }),
                source: "Empowered Podcasting Conference page",
              },
            },
          })
          .catch((notifyError) => {
            console.error("Lead notification failed:", notifyError);
          });

        toast({
          title: "You're on the list!",
          description: "Check your inbox for the guide.",
        });
        setEmail("");
      }
    } catch (error) {
      console.error("Error submitting email:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Empowered Podcasting Attendees — Save $50 with EPC50</title>
        <meta
          name="description"
          content="Empowered Podcasting Conference attendees save $50 on AI-Assisted Author with code EPC50. Turn your episode archive into the book you've already written."
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content="Empowered Podcasting Attendees — Save $50 with EPC50" />
        <meta
          property="og:description"
          content="Empowered Podcasting Conference attendees save $50 on AI-Assisted Author with code EPC50."
        />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content="https://author-ai-craft.lovable.app/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(offerSchema)}</script>
      </Helmet>

      <NavBar />

      {/* Hero */}
      <section className="relative px-4 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 text-muted-foreground text-sm mb-8">
            <BookOpen className="w-4 h-4" />
            <span>Empowered Podcasting Conference</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground leading-tight mb-6 text-balance">
            Your Podcast Is the Book{" "}
            <span className="text-primary">You've Already Written</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Your episodes, posts, and newsletters already contain the ideas, stories, and expertise a book needs. AI-Assisted Author gives you a practical way to find the throughline and shape the manuscript.
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 px-6 py-4 mb-10">
            <Tag className="w-5 h-5 text-primary" />
            <p className="text-foreground">
              <span className="font-medium">Empowered attendee bonus:</span> save $50 with code{" "}
              <span className="font-serif font-semibold text-primary tracking-wide">EPC50</span>
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <p className="text-sm text-muted-foreground mb-3">
              Free conference guide: <em>The 6 Hidden Barriers That Stop Content Creators From Writing Books</em>
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <Input
                id="empowered-email"
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-card border-border text-foreground placeholder:text-muted-foreground"
                disabled={isLoading}
              />
              <Button type="submit" size="lg" className="h-12 px-6 gap-2" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send me the Free Guide"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* The 50% Rule */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            The 50% Rule
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AI organizes, structures, and rough drafts. You bring the voice, stories, judgment, and polish that make the book yours. We teach you to write <em>your</em> book with AI's help—not to have AI write it for you.
          </p>
        </div>
      </section>

      {/* Path */}
      <section className="py-20 px-4">
        <div className="container max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
              A Clear Path From Podcast to Book
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A practical workflow that accelerates the work without surrendering your voice.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="rounded-xl border border-border bg-card p-8">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-xs tracking-widest text-muted-foreground mb-2">{step.number}</p>
                <h3 className="font-serif font-medium text-lg text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            See your possibilities, not your limitations.
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Use code <span className="font-serif font-semibold text-primary">EPC50</span> at checkout to save $50 on the course.
          </p>
          <Button asChild size="lg" className="h-12 px-8 gap-2">
            <Link to="/course">
              Explore the Course
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Empowered;
