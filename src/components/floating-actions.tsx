import { MessageCircle } from "lucide-react";

import { clinic } from "@/data/clinic";

export default function FloatingActions() {
  return (
    <a
      href={clinic.phone.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${clinic.labels.whatsapp} (${clinic.labels.opensInNewTab})`}
      className="fixed right-6 bottom-6 z-30 hidden size-14 items-center justify-center rounded-full bg-success text-white transition-[background-color,transform] duration-200 ease-standard hover:bg-success/90 motion-safe:hover:scale-105 md:inline-flex"
    >
      <MessageCircle aria-hidden="true" className="size-5" />
    </a>
  );
}
