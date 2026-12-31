import { Plus } from "lucide-react";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { faqs } from "@/data/faqs";
import { visit } from "@/data/visit";

export default function Faqs() {
  return (
    <Section id="faqs" aria-labelledby="faqs-heading" surface containerClassName="grid gap-12 max-md:gap-8">
      <div className="grid gap-8 border-b border-border pb-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:pb-16">
        <SectionHeading headingId={visit.headingId} title={visit.title} lead={visit.lead} className="content-start" />
        <ol data-reveal-group="" className="border-t border-border">
          {visit.steps.map((step, index) => (
            <li key={step.title} data-reveal="" className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 border-b border-border py-4 last:border-b-0 lg:first:border-t-0">
              <span className="grid size-11 place-items-center rounded-md bg-accent text-h4 font-medium text-accent-foreground">{index + 1}</span>
              <div className="grid gap-0.5">
                <h3 className="text-h4 font-medium tracking-title">{step.title}</h3>
                <p className="text-body text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <SectionHeading headingId="faqs-heading" align="center" title={faqs.title} lead={faqs.lead} />
      <div className="mx-auto w-full max-w-[880px] rounded-card border border-border bg-background px-5 py-1 md:px-7 md:py-2">
        {faqs.items.map((faq) => (
          <details key={faq.question} className="group border-b border-border last:border-b-0">
            <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between gap-4 py-4 text-h4 font-medium tracking-title [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus aria-hidden="true" size={20} className="shrink-0 text-link transition-transform duration-220 ease-standard group-open:rotate-45" />
            </summary>
            <p className="pb-5 text-body text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
