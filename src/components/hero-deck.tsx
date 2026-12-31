"use client";

import { CSSProperties, useState } from "react";

import { ArrowLeft, ArrowRight, Camera, Check } from "lucide-react";
import Image from "next/image";

import { clinic } from "@/data/clinic";

export default function HeroDeck() {
  const [current, setCurrent] = useState(2);
  const photos = clinic.hero.photos;
  const count = photos.length;

  const showPhoto = (index: number) => setCurrent((index + count) % count);

  const tapButton =
    "inline-flex size-tap shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={clinic.hero.photosLabel}>
      <div className="relative h-[clamp(190px,52vw,340px)] md:h-[clamp(280px,40vw,540px)]">
        {photos.map((photo, index) => {
          let offset = index - current;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const distance = Math.abs(offset);
          const isFront = distance === 0;

          return (
            <button
              key={photo.name}
              type="button"
              tabIndex={isFront ? -1 : 0}
              aria-current={isFront}
              aria-label={`${clinic.hero.showPhoto}: ${photo.name}`}
              onClick={() => showPhoto(index)}
              style={{
                "--offset": offset,
                "--scale": 1 - distance * 0.12,
                zIndex: 10 - distance,
                filter: isFront ? "none" : `brightness(${1 - distance * 0.06})`,
              } as CSSProperties}
              className={`absolute left-1/2 top-1/2 aspect-16/10 w-[78%] overflow-hidden rounded-lg bg-linear-to-br from-slate-50 via-blue-100 to-blue-200 shadow-[var(--shadow-deck)] transition-[transform,filter,opacity] duration-600 ease-standard [--step:11%] [transform:translate(-50%,-50%)_translateX(calc(var(--offset)*var(--step)))_scale(var(--scale))] motion-reduce:transition-none md:w-[68%] md:rounded-xl md:[--step:17%] ${
                isFront ? "cursor-default" : "cursor-pointer"
              } ${distance > 1 ? "max-md:pointer-events-none max-md:opacity-0" : ""} focus-visible:outline-white`}
            >
              {photo.src ? (
                <Image src={photo.src} alt={isFront ? photo.alt : ""} fill sizes="(min-width: 768px) 780px, 78vw" className="object-cover" />
              ) : (
                <span className="flex size-full flex-col items-center justify-center gap-2 text-navy-800">
                  <Camera aria-hidden="true" className="size-8 md:size-10" />
                  <span className={`flex flex-col items-center transition-opacity duration-300 motion-reduce:transition-none ${isFront ? "opacity-100" : "opacity-0"}`}>
                    <span className="text-body-sm font-medium">{photo.name}</span>
                    <span className="text-caption text-slate-600">{clinic.hero.photoPending}</span>
                  </span>
                </span>
              )}
            </button>
          );
        })}

        <span className="absolute left-[12%] top-[16%] z-20 hidden items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-caption font-medium text-foreground md:inline-flex">
          <Check aria-hidden="true" className="size-6 rounded-full bg-primary p-1 text-white" strokeWidth={3} />
          {clinic.hero.badges[0]}
        </span>
        <span className="absolute bottom-[14%] right-[12%] z-20 hidden items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-caption font-medium text-foreground md:inline-flex">
          <Check aria-hidden="true" className="size-6 rounded-full bg-primary p-1 text-white" strokeWidth={3} />
          {clinic.hero.badges[1]}
        </span>
      </div>

      <div className="mt-6 flex items-center justify-center">
        <button type="button" aria-label={clinic.hero.previousPhoto} onClick={() => showPhoto(current - 1)} className={tapButton}>
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex">
          {photos.map((photo, index) => (
            <button
              key={photo.name}
              type="button"
              aria-label={`${clinic.hero.showPhoto} ${index + 1}: ${photo.name}`}
              aria-current={index === current}
              onClick={() => showPhoto(index)}
              className="group flex h-tap w-tap items-center justify-center focus-visible:outline-white"
            >
              <span
                className={`h-2 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                  index === current ? "w-6 bg-white" : "w-2 bg-navy-line group-hover:bg-slate-on-dark"
                }`}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label={clinic.hero.nextPhoto} onClick={() => showPhoto(current + 1)} className={tapButton}>
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {photos[current].name}, {current + 1} {clinic.hero.photoOf} {count}
      </p>
    </div>
  );
}
