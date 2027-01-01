import { PhoneCall } from "lucide-react";
import Image from "next/image";

import BookButton from "@/components/book-button";
import { buttonClasses } from "@/components/button-styles";
import OffsetMedia from "@/components/offset-media";
import { about } from "@/data/about";
import { clinic } from "@/data/clinic";
import { hero } from "@/data/hero";

export default function Hero() {
  return (
    <section aria-labelledby={hero.headingId} className="pt-6 pb-8 md:py-16">
      <div className="page-container grid items-center gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-8 lg:gap-16">
        <div data-hero="text" className="grid justify-items-start gap-3 md:gap-6">
          <h1 id={hero.headingId} className="text-display">
            {clinic.name.replace(" Ch", "\u00a0Ch")}
          </h1>
          <p className="text-body-lg font-medium">{hero.role}</p>
          <p className="max-w-measure text-body-lg text-muted-foreground">{hero.bio}</p>
          <div className="flex w-full flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap md:pt-0">
            <BookButton />
            <a href={clinic.phone.callHref} aria-label={`${hero.callPrefix} ${clinic.phone.display}`} className={buttonClasses("quiet", "lg")}>
              <PhoneCall aria-hidden="true" className="size-4.5" />
              {clinic.phone.localDisplay}
            </a>
          </div>
        </div>

        <div data-hero="portrait">
          <OffsetMedia>
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              width={895}
              height={1120}
              sizes="(min-width: 768px) 392px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="aspect-square w-full rounded-panel object-cover object-[center_25%] md:aspect-[49/59]"
            />
          </OffsetMedia>
        </div>
      </div>

      <ul id="about" aria-label={about.listLabel} data-reveal-group="" className="page-container mt-8 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {about.credentials.map((credential) => (
          <li key={credential.title} data-reveal="" className="grid content-start gap-3 rounded-card border border-border p-4 lg:p-6">
            <span className="grid size-11 place-items-center rounded-md bg-accent text-accent-foreground">
              <credential.icon aria-hidden="true" className="size-5" />
            </span>
            <h2 className="text-h4 font-medium tracking-title">{credential.title}</h2>
            <div className="grid gap-1 text-body-sm text-muted-foreground">
              {credential.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
