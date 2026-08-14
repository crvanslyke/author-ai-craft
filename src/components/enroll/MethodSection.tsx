import { TbdBlock } from "./TbdBlock";

export interface MethodStep {
  number: string;
  title: string;
  description: string | null;
}

export const methodSteps: MethodStep[] = [
  {
    number: "Step 0",
    title: "Mindset",
    description:
      "Come to terms with what AI can and can't do for your book, and where your judgment stays essential.",
  },
  {
    number: "Step 1",
    title: "Preparation and pre-processing",
    description:
      "Gather your archive and get it into a form the tools can actually work with.",
  },
  {
    number: "Step 2",
    title: "Thematic analysis",
    description:
      "Find the recurring ideas across everything you've made, and the throughline that becomes the book.",
  },
  { number: "Step 3", title: "Step 3", description: null },
  { number: "Step 4", title: "Step 4", description: null },
  { number: "Step 5", title: "Step 5", description: null },
  { number: "Step 6", title: "Step 6", description: null },
  { number: "Step 7", title: "Step 7", description: null },
];

export function MethodSection() {
  return (
    <section id="method" className="py-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            The Method, Step by Step
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Eight steps that take you from an archive of content to a manuscript that still sounds like you.
          </p>
        </div>

        <ol className="space-y-4">
          {methodSteps.map((step) => (
            <li
              key={step.number}
              className="rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-start gap-4"
            >
              <span className="text-xs uppercase tracking-widest text-muted-foreground sm:w-20 shrink-0 pt-1">
                {step.number}
              </span>
              <div className="flex-1">
                {step.description ? (
                  <>
                    <h3 className="font-serif font-medium text-lg text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </>
                ) : (
                  <TbdBlock label={`Name and one-line description for ${step.number}.`} />
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
