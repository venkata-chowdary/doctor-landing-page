import { CalendarCheck, Clock, MapPin } from "lucide-react";

import BookArrow from "@/components/book-arrow";
import { buttonClasses } from "@/components/button-styles";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { clinic } from "@/data/clinic";
import { timingsContent } from "@/data/contact";

export default function Timings() {
  return (
    <Section id="timings" aria-labelledby="timings-heading" containerClassName="grid gap-12 max-md:gap-8">
      <SectionHeading headingId="timings-heading" title={timingsContent.title} lead={timingsContent.lead} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid content-start gap-5 card-hover rounded-card border border-border bg-background p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-sm bg-accent text-accent-foreground">
              <Clock aria-hidden="true" size={20} />
            </span>
            <h3 className="text-h4 font-medium tracking-title">{timingsContent.hoursHeading}</h3>
          </div>
          <div className="grid gap-1">
            <p className="text-body-lg font-medium">{clinic.timings.days}</p>
            {clinic.timings.hours.map((hours) => (
              <p key={hours} className="text-body-lg text-muted-foreground">
                {hours}
              </p>
            ))}
            <p className="text-body text-muted-foreground">{clinic.timings.closed}</p>
          </div>
          <a href={clinic.bookingHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg", false, "justify-self-start")}>
            <CalendarCheck aria-hidden="true" size={18} />
            {clinic.labels.book}
            <BookArrow />
            <span className="sr-only">({clinic.labels.opensInNewTab})</span>
          </a>
        </div>
        <div className="grid content-start gap-4 card-hover rounded-card border border-border bg-background p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-sm bg-accent text-accent-foreground">
              <MapPin aria-hidden="true" size={20} />
            </span>
            <h3 className="text-h4 font-medium tracking-title">{timingsContent.locationHeading}</h3>
          </div>
          <div
            role="img"
            aria-label={timingsContent.mapLabel}
            className="grid min-h-48 place-items-center rounded-md border border-dashed border-border-strong bg-surface p-4 text-center text-body-sm text-muted-foreground"
          >
            {timingsContent.mapPlaceholder}
          </div>
          <p className="text-body text-muted-foreground">{clinic.address}</p>
        </div>
      </div>
    </Section>
  );
}
