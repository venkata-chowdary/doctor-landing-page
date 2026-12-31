import Image from "next/image";
import { ImageIcon } from "lucide-react";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { gallery } from "@/data/gallery";

export default function Gallery() {
  return (
    <Section id="gallery" aria-labelledby={gallery.headingId}>
      <SectionHeading align="center" title={gallery.title} lead={gallery.lead} headingId={gallery.headingId} />

      <ul data-reveal-group="" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.photos.map((photo, index) => (
          <li key={photo.name} data-reveal="" className={index === 0 ? "sm:col-span-2" : ""}>
            <figure className="group/photo grid h-full grid-rows-[1fr_auto] gap-3">
              <div className={`relative grid place-content-center justify-items-center gap-2 overflow-hidden rounded-card border border-border bg-surface text-muted-foreground ${index === 0 ? "aspect-[4/3] sm:aspect-[2/1] lg:aspect-auto lg:min-h-0" : "aspect-[4/3]"}`}>
                {photo.src ? (
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 760px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-220 ease-standard motion-safe:group-hover/photo:scale-[1.03]" />
                ) : (
                  <div className="grid justify-items-center gap-2 transition-transform duration-220 ease-standard motion-safe:group-hover/photo:scale-[1.03]">
                    <ImageIcon size={32} aria-hidden="true" />
                    <span className="text-body-sm">{gallery.photoPending}</span>
                  </div>
                )}
              </div>
              <figcaption className="text-body font-medium">{photo.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
