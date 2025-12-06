import { Lightbulb, Target, Sparkles } from "lucide-react";

export function ValueProposition() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Why This Matters
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            You've already done the hard work. Your podcast episodes, blog posts, and notes contain a book's worth of wisdom. The problem isn't content—it's organization.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Lightbulb className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-medium text-foreground mb-3">
              The Problem
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Creators freeze at the blank page or get overwhelmed by the sheer volume of their archives. Where do you even start?
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-medium text-foreground mb-3">
              The Solution
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              We don't ask AI to write your book. We use AI to do the heavy lifting—organization, structure, and rough drafting—the first 50%.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-medium text-foreground mb-3">
              The Goal
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Get you to a "messy first draft" and solid outline so you can apply your unique voice, stories, and polish to finish the book.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}