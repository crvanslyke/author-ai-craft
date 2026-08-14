import { Check } from "lucide-react";

const audienceItems = [
  {
    title: "Podcasters",
    description: "You have hours of episodes of interviews and insights that could become a book.",
  },
  {
    title: "Bloggers & Writers",
    description: "Years of blog posts, newsletters, and articles waiting to be synthesized.",
  },
  {
    title: "Coaches & Consultants",
    description: "Your methodology and frameworks deserve to be shared in book form.",
  },
  {
    title: "Subject Matter Experts",
    description: "You've built deep expertise through content but haven't organized it into a book.",
  },
  {
    title: "Time-Strapped Creators",
    description: "You know you have a book in you, but lack the time to start from scratch.",
  },
  {
    title: "AI-Curious Authors",
    description: "You want to use AI ethically—as an assistant, not a replacement for your voice.",
  },
];

export function AudienceSection() {
  return (
    <section className="py-20 px-4" id="audience">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Who This Is For
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This course is designed for content creators who have valuable archives but lack the structure to turn them into a book.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {audienceItems.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif font-medium text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}