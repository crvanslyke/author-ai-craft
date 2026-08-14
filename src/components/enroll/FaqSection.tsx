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
  { question: "What if I don't have enough content?", answer: null },
  { question: "What AI tools do I need, and do they cost extra?", answer: null },
  { question: "Do I need to be technical?", answer: null },
  { question: "What if I can't make a session?", answer: null },
  { question: "When exactly do the live sessions meet?", answer: null },
  { question: "Who owns what I produce?", answer: null },
  {
    question: "What if I have guests on my podcast — can I use those episodes?",
    answer: null,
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
