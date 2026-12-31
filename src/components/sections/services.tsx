import BookArrow from "@/components/book-arrow";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";

export default function Services() {
  return (
    <Section id="services" surface aria-labelledby={services.headingId}>
      <SectionHeading align="center" title={services.title} lead={services.lead} headingId={services.headingId} />

      <ul data-reveal-group="" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((service, index) => (
          <li key={service.title} data-reveal="">
            <article className={`card-hover group/card grid h-full content-start gap-3 rounded-card border p-6 ${index === 0 ? "border-navy-950 bg-navy-950 text-white" : "border-border bg-background"}`}>
              <span className={`grid size-11 place-items-center rounded-md transition-colors duration-220 ease-standard group-hover/card:bg-primary group-hover/card:text-primary-foreground ${index === 0 ? "bg-white/10 text-blue-200" : "bg-accent text-accent-foreground"}`}>
                <service.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-h4 font-medium">{service.title}</h3>
              <p className={`text-body ${index === 0 ? "text-slate-on-dark" : "text-muted-foreground"}`}>{service.text}</p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        <a href={clinic.bookingHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg")}>
          {clinic.labels.book}
          <BookArrow />
          <span className="sr-only">({clinic.labels.opensInNewTab})</span>
        </a>
      </div>
    </Section>
  );
}
