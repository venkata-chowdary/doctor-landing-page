import Link from "next/link";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";

export default function Services() {
  return (
    <Section id="services" surface aria-labelledby={services.headingId}>
      <SectionHeading title={services.title} lead={services.lead} headingId={services.headingId} />

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((service) => (
          <li key={service.title}>
            <article className="grid h-full content-start gap-3 rounded-card border border-border bg-background p-6 hover:border-blue-200 hover:shadow-hover">
              <span className="grid size-11 place-items-center rounded-md bg-accent text-accent-foreground">
                <service.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-h4 font-medium">{service.title}</h3>
              <p className="text-body text-muted-foreground">{service.text}</p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Link href={clinic.bookingHref} className={buttonClasses("primary", "lg")}>
          {clinic.labels.book}
        </Link>
      </div>
    </Section>
  );
}
