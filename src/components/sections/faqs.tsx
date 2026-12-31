import { Minus, Plus } from "lucide-react";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { faqs } from "@/data/faqs";

export default function Faqs() {
  return (
    <Section id="faqs" aria-labelledby="faqs-heading" containerClassName="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <SectionHeading headingId="faqs-heading" title={faqs.title} lead={faqs.lead} />

      <div data-reveal-group="" className="grid gap-3 lg:gap-4">
        {faqs.items.map((faq, index) => (
          <details key={faq.question} data-reveal="" open={index === 0} className="group rounded-card border border-border">
            <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between gap-4 rounded-card p-4 text-h4 font-medium tracking-title group-open:pb-3 lg:p-6 lg:group-open:pb-3 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus aria-hidden="true" className="size-5 shrink-0 text-link group-open:hidden" />
              <Minus aria-hidden="true" className="hidden size-5 shrink-0 text-link group-open:block" />
            </summary>
            <p className="px-4 pb-4 text-body-sm text-muted-foreground lg:px-6 lg:pb-6 lg:text-body">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
