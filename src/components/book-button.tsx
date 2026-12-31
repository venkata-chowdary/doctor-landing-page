import { CalendarCheck } from "lucide-react";

import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";

export default function BookButton({ className = "" }: { className?: string }) {
  return (
    <a href={clinic.bookingHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg", false, className)}>
      <CalendarCheck aria-hidden="true" className="size-5" />
      {clinic.labels.book}
      <span className="sr-only">({clinic.labels.opensInNewTab})</span>
    </a>
  );
}
