import Image from "next/image";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { gallery } from "@/data/gallery";

export default function Gallery() {
  return (
    <Section id="gallery" aria-labelledby={gallery.headingId} containerClassName="grid gap-6 lg:gap-12">
      <SectionHeading title={gallery.title} lead={gallery.lead} headingId={gallery.headingId} />

      <ul data-reveal-group="" className="grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-6">
        {gallery.photos.map((photo, index) => (
          <li key={photo.name} data-reveal="" className={index === 0 ? "col-span-2 md:col-span-4" : "md:col-span-2"}>
            <figure className="grid gap-2">
              <div className={`relative grid place-content-center overflow-hidden rounded-card border border-border bg-muted text-center text-body-sm text-muted-foreground ${index === 0 ? "h-50 md:h-70" : index === 1 ? "h-32 md:h-70" : "h-32 md:h-60"}`}>
                {photo.src ? (
                  <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} className="object-cover" />
                ) : (
                  <span>{gallery.photoPending}</span>
                )}
              </div>
              <figcaption className="text-body-sm font-medium">{photo.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
