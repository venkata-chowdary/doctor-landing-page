import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

import { clinic } from "@/data/clinic";

export default function FloatingActions() {
  return (
    <>
      <a
        href={clinic.phone.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${clinic.labels.whatsapp} (${clinic.labels.opensInNewTab})`}
        className="fixed right-4 bottom-24 z-30 inline-flex size-14 items-center justify-center rounded-full bg-success text-white hover:bg-success/90 md:right-6 md:bottom-6"
      >
        <MessageCircle aria-hidden="true" className="size-7" />
      </a>

      <div
        role="group"
        aria-label={clinic.labels.mobileActions}
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-border bg-white p-3 md:hidden"
      >
        <a
          href={clinic.phone.callHref}
          className="inline-flex min-h-tap items-center justify-center gap-2 rounded-full border border-border-strong bg-secondary text-button font-medium text-secondary-foreground hover:bg-accent"
        >
          <Phone aria-hidden="true" className="size-5" />
          {clinic.labels.call}
        </a>
        <a
          href={clinic.bookingHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-tap items-center justify-center gap-2 rounded-full bg-primary text-button font-medium text-primary-foreground hover:bg-primary-hover"
        >
          <CalendarCheck aria-hidden="true" className="size-5" />
          {clinic.labels.bookShort}
          <span className="sr-only">({clinic.labels.opensInNewTab})</span>
        </a>
      </div>
    </>
  );
}
