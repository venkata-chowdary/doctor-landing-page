import { CalendarCheck, Phone } from "lucide-react";

import HeroDeck from "@/components/hero-deck";
import { clinic } from "@/data/clinic";

export default function Home() {
  return (
    <main>
      <section className="bg-hero-navy pb-16 pt-9 text-white md:pb-24 md:pt-14">
        <div className="page-container">
          <div className="grid justify-items-center gap-6 text-center md:gap-7">
            <p className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-caption font-medium text-blue-200">{clinic.speciality}</p>
            <h1 className="text-display">{clinic.name}</h1>
            <p className="max-w-[54ch] text-body-lg text-slate-on-dark">
              {clinic.title}, {clinic.labels.registrationPrefix} {clinic.registration}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={clinic.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-button font-medium text-primary-foreground hover:bg-primary-hover focus-visible:outline-white"
              >
                <CalendarCheck aria-hidden="true" className="size-5" />
                {clinic.labels.book}
                <span className="sr-only">({clinic.labels.opensInNewTab})</span>
              </a>
              <a
                href={clinic.phone.callHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-button font-medium text-white hover:border-white hover:bg-white/10 focus-visible:outline-white"
              >
                <Phone aria-hidden="true" className="size-5" />
                {clinic.hero.callPrefix} {clinic.phone.display}
              </a>
            </div>
          </div>

          <div className="mt-9 md:mt-14">
            <HeroDeck />
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-y-4 md:mt-10 md:grid-cols-4">
            {clinic.hero.facts.map((fact, index) => (
              <div
                key={fact.title}
                className={`grid content-start gap-0.5 px-3.5 py-0.5 md:px-6 md:py-1 md:first:pl-0 ${
                  index % 2 === 0 ? "border-l-0 pl-0" : "border-l border-navy-line"
                } md:border-l md:border-navy-line md:first:border-l-0`}
              >
                <dt className="text-body-sm font-semibold">{fact.title}</dt>
                <dd className="text-caption text-slate-on-dark">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
