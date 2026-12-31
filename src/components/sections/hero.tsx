import { CalendarCheck, Phone } from "lucide-react";
import Image from "next/image";

import BookArrow from "@/components/book-arrow";
import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";
import { hero } from "@/data/hero";

export default function Hero() {
  return (
    <section aria-labelledby={hero.headingId} className="bg-linear-to-b from-white to-blue-50 py-12 text-foreground md:py-16">
      <div className="page-container grid gap-8 md:gap-12">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
          <div data-hero="text" className="grid justify-items-start gap-6">
            <p className="rounded-full bg-blue-50 px-4 py-2 text-caption font-medium text-accent-foreground">{clinic.speciality}</p>
            <h1 id={hero.headingId} className="text-display">
              {clinic.name.replace(" Ch", "\u00a0Ch")}
            </h1>
            <p className="text-body-lg text-muted-foreground">
              {clinic.title}
              <span className="block">
                {clinic.labels.registrationPrefix} {clinic.registration}
              </span>
            </p>
            <div className="flex w-full flex-col gap-3 md:flex-row md:flex-wrap">
              <a href={clinic.bookingHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg")}>
                <CalendarCheck aria-hidden="true" className="size-5" />
                {clinic.labels.book}
                <BookArrow />
                <span className="sr-only">({clinic.labels.opensInNewTab})</span>
              </a>
              <a href={clinic.phone.callHref} className={buttonClasses("outline", "lg")}>
                <Phone aria-hidden="true" className="size-5" />
                {hero.callPrefix} {clinic.phone.display}
              </a>
            </div>
          </div>

          <div data-hero="portrait" className="grid justify-items-center rounded-panel bg-blue-100 p-8 md:order-first">
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              width={392}
              height={391}
              sizes="(min-width: 768px) 400px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="aspect-square w-full max-w-100 rounded-panel object-cover"
            />
          </div>
        </div>

        <dl data-hero="text" className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {hero.facts.map((fact) => (
            <div key={fact.title} className="grid content-start border-l border-blue-200 px-4">
              <dt className="text-body-sm font-semibold">{fact.title}</dt>
              <dd className="text-body-sm text-muted-foreground">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
