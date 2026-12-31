import { CalendarCheck, Phone } from "lucide-react";

import BookArrow from "@/components/book-arrow";
import { buttonClasses } from "@/components/button-styles";
import Section from "@/components/section";
import { clinic } from "@/data/clinic";
import { closing } from "@/data/closing";

export default function ClosingPanel() {
  return (
    <Section band aria-labelledby={closing.headingId}>
      <div data-reveal="" className="flex flex-col gap-8 rounded-panel bg-navy-950 p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
        <div className="grid gap-2">
          <h2 id={closing.headingId} className="text-h2 font-medium tracking-heading">{closing.title}</h2>
          <p className="text-body-lg text-slate-on-dark">{closing.line}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={clinic.bookingHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg")}>
            <CalendarCheck aria-hidden="true" size={18} />
            {clinic.labels.book}
            <BookArrow />
            <span className="sr-only">({clinic.labels.opensInNewTab})</span>
          </a>
          <a href={clinic.phone.callHref} className={buttonClasses("ghost-light", "lg")}>
            <Phone aria-hidden="true" size={18} />
            {clinic.labels.callDoctor}
          </a>
        </div>
      </div>
    </Section>
  );
}
