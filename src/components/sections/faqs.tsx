import { Plus } from "lucide-react";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { faqs } from "@/data/faqs";

export default function Faqs() {
  return (
    <Section id="faqs" aria-labelledby="faqs-heading" surface containerClassName="grid gap-12 max-md:gap-8">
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
