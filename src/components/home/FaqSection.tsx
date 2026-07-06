"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does a typical AI project take?",
    answer: "Typical projects range from 8 to 16 weeks depending on complexity, data availability, and specific feature requirements.",
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes, we offer flexible maintenance packages and dedicated 24/7 support to ensure your system remains performant and secure.",
  },
  {
    question: "Can you integrate with our existing stack?",
    answer: "Our team specializes in creating seamless integrations with legacy systems and modern cloud architectures using secure APIs.",
  },
];

export function FaqSection() {
  return (
    <section className="py-section bg-surface-container-low">
      <div className="max-w-3xl mx-auto px-lg">
        {/* Title block */}
        <div className="text-center mb-xl">
          <h2 className="font-heading text-headline-lg font-bold text-on-surface">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordions */}
        <Accordion className="space-y-md w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="bg-white rounded-lg border border-outline-variant/30 overflow-hidden px-lg py-sm dark:bg-surface-container-lowest"
            >
              <AccordionTrigger className="font-heading font-bold text-body-lg text-on-surface hover:text-primary transition-colors text-left hover:no-underline py-sm">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-on-surface-variant text-body-md font-sans leading-relaxed pt-xs pb-sm border-t border-outline-variant/10">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
