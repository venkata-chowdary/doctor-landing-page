import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";

import BookButton from "@/components/book-button";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";

export const metadata = {
  title: `${services.title} | ${clinic.name}`,
  description: services.lead,
};

export default function Conditions() {
  return (
    <main className="pt-6 pb-16 lg:pt-12 lg:pb-28">
      <div className="page-container grid gap-6 lg:gap-12">
        <div className="grid max-w-measure justify-items-start gap-3">
          <Link href="/#services" className="inline-flex min-h-tap items-center gap-2 text-body-sm font-semibold text-link no-underline">
            <ArrowLeft aria-hidden="true" className="size-5" />
            {services.backLabel}
          </Link>
          <h1 className="text-h1">{services.title}</h1>
          <p className="text-body-lg text-muted-foreground">{services.lead}</p>
        </div>

        <div className="grid gap-2 md:hidden">
          {services.items.map((condition, index) => (
            <details key={condition.title} open={index === 0} className="group rounded-card border border-border">
              <summary className="flex min-h-tap cursor-pointer list-none items-center gap-3 rounded-card px-4 py-3 [&::-webkit-details-marker]:hidden">
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                  <condition.icon aria-hidden="true" className="size-5" />
                </span>
                <h2 className="flex-1 text-body leading-snug font-medium">{condition.title}</h2>
                <Plus aria-hidden="true" className="size-5 shrink-0 text-link transition-transform duration-220 ease-standard group-open:rotate-45" />
              </summary>
              <p className="px-4 pb-4 text-body-sm text-muted-foreground">{condition.text}</p>
            </details>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-6 max-md:hidden lg:grid-cols-3">
          {services.items.map((condition) => (
            <li key={condition.title} className="grid content-start gap-3 rounded-card border border-border p-6">
              <span className="grid size-11 place-items-center rounded-md bg-accent text-accent-foreground">
                <condition.icon aria-hidden="true" className="size-5" />
              </span>
              <h2 className="text-h4 font-medium tracking-title">{condition.title}</h2>
              <p className="text-body text-muted-foreground">{condition.text}</p>
            </li>
          ))}
        </ul>

        <BookButton className="md:justify-self-start" />
      </div>
    </main>
  );
}
