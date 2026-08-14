import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TbdBlock } from "./TbdBlock";

interface Faq {
  question: string;
  answer: string | null;
}

const faqs: Faq[] = [
  {
    question: "What if I don't have enough content?",
    answer:
      "Generally, we recommend that you have at least 20-30 substantial pieces of content (episodes, blog posts, newsletter articles, etc.). If you don't have enough content, AI Assisted Author may not be right for you. But we encourage you to email craig@aigoestocollege.com for a discussion. You may have more content than you realize.",
  },
  {
    question: "What AI tools do I need and do they cost extra?",
    answer:
      "We strongly recommend a paid subscription to either ChatGPT or Claude, although other AI tools can also work. The $20 per month plans are sufficient for most people. You'll also need access to Google NotebookLM, but if you have a Gmail account, you have access. AI tool subscriptions are not included in the AI Assisted Author fee.",
  },
  { question: "Do I need to be technical?", answer: "No." },
  {
    question: "What if I can't make a session?",
    answer:
      "Sessions will be recorded and Brad and Craig are available to answer any questions you may have.",
  },
  {
    question: "When do the live sessions meet?",
    answer:
      "We will meet every other week for 90 minutes per session. We'll poll participants to find a mutually agreeable time.",
  },
  { question: "Who owns what I produce?", answer: "You do." },
  {
    question: "What if I have guests on my podcast? Can I use those episodes?",
    answer:
      "Yes, although we recommend some caution. We'll have a course video to discuss this.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-20 px-4 bg-secondary/30">
      <div className="container max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-10 text-center">
          Questions
        </h2>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-serif text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                {faq.answer ? (
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                ) : (
                  <TbdBlock label="Answer to be written." />
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
