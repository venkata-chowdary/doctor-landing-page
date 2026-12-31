import { Clock, MapPin } from "lucide-react";

import BookButton from "@/components/book-button";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { clinic } from "@/data/clinic";
import { timingsContent } from "@/data/contact";

export default function Timings() {
  return (
    <Section id="timings" surface aria-labelledby="timings-heading" containerClassName="grid gap-6 lg:gap-12">
      <SectionHeading headingId="timings-heading" title={timingsContent.title} lead={timingsContent.lead} />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="flex flex-col gap-4 rounded-card border border-border bg-background p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
              <Clock aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-h4 font-medium tracking-title">{clinic.timings.days}</h3>
              <p className="text-body-sm text-muted-foreground">{timingsContent.hoursCaption}</p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {clinic.timings.sessions.map((session) => (
              <div key={session.label} className="grid gap-1 rounded-md bg-accent p-3 md:p-4">
                <dt className="text-body-sm text-muted-foreground">{session.label}</dt>
                <dd className="text-body font-medium whitespace-nowrap md:text-h4">{session.time}</dd>
              </div>
            ))}
          </dl>
          <p className="text-body-sm text-muted-foreground">
            {clinic.timings.closed}. {timingsContent.onlineNote}.
          </p>
          <BookButton className="mt-auto w-full" />
        </div>

        <div className="flex flex-col gap-4 rounded-card border border-border bg-background p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
              <MapPin aria-hidden="true" className="size-5" />
            </span>
            <h3 className="text-h4 font-medium tracking-title">{timingsContent.locationHeading}</h3>
          </div>
          <div
            role="img"
            aria-label={timingsContent.mapLabel}
            className="grid h-40 place-items-center rounded-md border border-border bg-muted p-4 text-center text-body-sm text-muted-foreground"
          >
            {timingsContent.mapPlaceholder}
          </div>
          <p className="text-body text-muted-foreground">{clinic.address}</p>
        </div>
      </div>
    </Section>
  );
}
