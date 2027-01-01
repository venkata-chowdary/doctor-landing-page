import { ArrowRight, CalendarCheck } from "lucide-react";

import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";

export default function BookButton({ className = "" }: { className?: string }) {
  return (
    <a href={clinic.bookingHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg", false, className)}>
      <CalendarCheck aria-hidden="true" className="size-4.5" />
      {clinic.labels.book}
      <ArrowRight aria-hidden="true" className="size-4.5 transition-transform duration-200 ease-standard group-hover/button:translate-x-0.75" />
      <span className="sr-only">({clinic.labels.opensInNewTab})</span>
    </a>
  );
}
