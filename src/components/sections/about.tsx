import { Plus } from "lucide-react";
import Image from "next/image";

import OffsetMedia from "@/components/offset-media";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { about } from "@/data/about";

export default function About() {
  return (
    <Section id="about" aria-labelledby={about.headingId} containerClassName="grid gap-6 lg:gap-12">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="grid gap-4">
          <SectionHeading title={about.title} headingId={about.headingId} />
          {about.bio.map((paragraph) => (
            <p key={paragraph} className="max-w-measure text-body-lg text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
        <OffsetMedia>
          <div className="relative h-60 overflow-hidden rounded-panel bg-muted md:h-80">
            <Image src={about.clinicPhoto.src} alt={about.clinicPhoto.alt} fill sizes="(min-width: 768px) 392px, 100vw" className="object-cover" />
          </div>
        </OffsetMedia>
      </div>

      <ul data-reveal-group="" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {about.credentials.map((credential) => (
          <li key={credential.title} data-reveal="" className="grid content-start gap-3 rounded-card border border-border p-4 lg:p-6">
            <span className="grid size-11 place-items-center rounded-md bg-accent text-accent-foreground">
              <credential.icon aria-hidden="true" className="size-5" />
            </span>
            <h3 className="text-h4 font-medium tracking-title">{credential.title}</h3>
            <div className="grid gap-1 text-body-sm text-muted-foreground">
              {(credential.items.length > 4 ? credential.items.slice(0, 2) : credential.items).map((item) => (
                <p key={item}>{item}</p>
              ))}
              {credential.items.length > 4 && (
                <details className="group">
                  <summary className="flex min-h-tap cursor-pointer list-none items-center gap-2 font-semibold text-link [&::-webkit-details-marker]:hidden">
                    <Plus aria-hidden="true" className="size-5 transition-transform duration-220 ease-standard group-open:rotate-45" />
                    <span className="group-open:hidden">
                      {about.viewLabel} {credential.items.length - 2} {about.moreLabel}
                    </span>
                    <span className="hidden group-open:inline">{about.lessLabel}</span>
                  </summary>
                  <div className="grid gap-1">
                    {credential.items.slice(2).map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
