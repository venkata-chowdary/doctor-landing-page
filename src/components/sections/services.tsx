import Link from "next/link";

import BookButton from "@/components/book-button";
import { buttonClasses } from "@/components/button-styles";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { services } from "@/data/services";

export default function Services() {
  return (
    <Section id="services" surface aria-labelledby={services.headingId} containerClassName="grid gap-6 lg:gap-12">
      <SectionHeading title={services.title} lead={services.lead} headingId={services.headingId} />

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

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <BookButton />
        <Link href={services.pageHref} className={buttonClasses("outline", "lg")}>
          {services.viewAll}
        </Link>
      </div>
    </Section>
  );
}
