import { Phone } from "lucide-react";
import Image from "next/image";

import BookButton from "@/components/book-button";
import { buttonClasses } from "@/components/button-styles";
import OffsetMedia from "@/components/offset-media";
import { clinic } from "@/data/clinic";
import { hero } from "@/data/hero";

export default function Hero() {
  return (
    <section aria-labelledby={hero.headingId} className="pt-6 pb-8 md:py-16">
      <div className="page-container grid items-center gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-8 lg:gap-16">
        <div data-hero="text" className="grid justify-items-start gap-3 md:gap-6">
          <p className="rounded-full bg-accent px-4 py-2 text-caption font-medium text-accent-foreground">{clinic.speciality}</p>
          <h1 id={hero.headingId} className="text-display">
            {clinic.name.replace(" Ch", "\u00a0Ch")}
          </h1>
          <p className="text-body-lg">{hero.care}</p>
          <p className="text-body text-muted-foreground">
            {clinic.title}
            <span className="block">
              {clinic.labels.registrationPrefix} {clinic.registration}
            </span>
          </p>
          <div className="flex w-full flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap md:pt-0">
            <BookButton />
            <a href={clinic.phone.callHref} className={buttonClasses("outline", "lg")}>
              <Phone aria-hidden="true" className="size-5" />
              {hero.callPrefix} {clinic.phone.display}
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
    </section>
  );
}
