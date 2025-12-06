import { Mic, FileText, Brain, Edit, Book } from "lucide-react";

const steps = [
  {
    icon: Mic,
    title: "Gather Your Content",
    description: "Export your podcast transcripts, blog posts, notes, and any existing written content.",
  },
  {
    icon: FileText,
    title: "Clean & Organize",
    description: "Simple formatting and logical grouping to prepare your content for AI processing.",
  },
  {
    icon: Brain,
    title: "AI Structure Building",
    description: "Use NotebookLM to synthesize 250+ pages into a coherent book structure and outline.",
  },
  {
    icon: Edit,
    title: "Draft & Refine",
    description: "Move from outline to prose using AI drafting tools while maintaining your voice.",
  },
  {
    icon: Book,
    title: "Human Polish",
    description: "Add your stories, refine the language, and transform the draft into your finished book.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 px-4 bg-secondary/30" id="process">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            The Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A clear, repeatable workflow that takes you from scattered content to finished manuscript.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2 hidden sm:block" />

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className={`flex items-start gap-6 md:gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 md:w-[calc(50%-3rem)] ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <div className="bg-card rounded-lg p-6 border border-border">
                      <span className="text-xs font-medium text-primary mb-2 block">
                        Step {index + 1}
                      </span>
                      <h3 className="text-lg font-serif font-medium text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1 md:w-[calc(50%-3rem)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}