import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, BookOpen } from "lucide-react";

export function HeroSection() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Please enter your email",
        variant: "destructive",
      });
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
        // Fire-and-forget internal notification — never block the visitor.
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
                source: "Website signup form",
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
    <section className="relative min-h-[90vh] flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 text-muted-foreground text-sm mb-8">
          <BookOpen className="w-4 h-4" />
          <span>A Course for Content Creators Ready to Write Their Book</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground leading-tight mb-6 text-balance">
          AI-Assisted Author:{" "}
          <span className="text-primary">The Book You've Already Written</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          You've created hundreds of hours of podcasts, blog posts, YouTube videos, and insights. 
          Learn the proven workflow to transform that gold mine into a book that's uniquely you—with AI as your colleague, not your ghostwriter.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            id="hero-email"
            type="email"
            placeholder="Enter your email"
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 bg-card border-border text-foreground placeholder:text-muted-foreground"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            size="lg" 
            className="h-12 px-6 gap-2"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send me the Free Guide"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

      </div>
    </section>
  );
}