import { ArrowRight } from "lucide-react";
import Link from "next/link";

import BookButton from "@/components/book-button";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { services } from "@/data/services";

export default function Services() {
  return (
    <Section id="services" surface aria-labelledby={services.headingId} containerClassName="grid gap-6 lg:gap-12">
      <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between md:gap-6">
        <SectionHeading title={services.title} lead={services.lead} headingId={services.headingId} />
        <Link href={services.pageHref} className="group/arrow touch-target inline-flex min-h-6 shrink-0 items-center gap-2 text-body-sm font-medium text-link no-underline">
          {services.viewAll}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 ease-standard group-hover/arrow:translate-x-1" />
        </Link>
      </div>

      <ul data-reveal-group="" className="grid gap-2 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {services.items.slice(0, 6).map((condition, index) => (
          <li key={condition.title} data-reveal="" className={index > 3 ? "max-md:hidden" : ""}>
            <article className="flex h-full items-center gap-3 rounded-card border border-border bg-background p-3 md:grid md:content-start md:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                <condition.icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-h4 font-medium tracking-title">{condition.title}</h3>
              <p className="text-body text-muted-foreground max-md:hidden">{condition.text}</p>
            </article>
          </li>
        ))}
      </ul>

      <BookButton className="sm:justify-self-center" />
    </Section>
  );
}
