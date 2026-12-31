import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

import BookArrow from "@/components/book-arrow";
import { clinic } from "@/data/clinic";

export default function FloatingActions() {
  return (
    <>
      <a
        href={clinic.phone.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${clinic.labels.whatsapp} (${clinic.labels.opensInNewTab})`}
        className="fixed right-6 bottom-6 z-30 hidden size-14 items-center justify-center rounded-full bg-success text-white transition-[background-color,transform] duration-200 ease-standard hover:bg-success/90 motion-safe:hover:scale-105 md:inline-flex"
      >
        <MessageCircle aria-hidden="true" className="size-7" />
      </a>

      <div
        role="group"
        aria-label={clinic.labels.mobileActions}
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto_1fr] gap-3 border-t border-border bg-white p-3 md:hidden"
      >
        <a
          href={clinic.phone.callHref}
          className="inline-flex min-h-tap items-center justify-center gap-2 rounded-full border border-border-strong bg-secondary text-button font-medium text-secondary-foreground transition-colors duration-200 ease-standard hover:bg-accent"
        >
          <Phone aria-hidden="true" className="size-5" />
          {clinic.labels.call}
        </a>
        <a
          href={clinic.phone.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${clinic.labels.whatsapp} (${clinic.labels.opensInNewTab})`}
          className="inline-flex size-11 items-center justify-center rounded-full bg-success text-white transition-colors duration-200 ease-standard hover:bg-success/90"
        >
          <MessageCircle aria-hidden="true" className="size-6" />
        </a>
        <a
          href={clinic.bookingHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group/button inline-flex min-h-tap items-center justify-center gap-2 rounded-full bg-primary text-button font-medium text-primary-foreground transition-[background-color,transform] duration-200 ease-standard hover:bg-primary-hover motion-safe:active:scale-[0.98]"
        >
          <CalendarCheck aria-hidden="true" className="size-5" />
          {clinic.labels.bookShort}
          <BookArrow />
          <span className="sr-only">({clinic.labels.opensInNewTab})</span>
        </a>
      </div>
    </>
  );
}
