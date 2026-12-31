import { User } from "lucide-react";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { about } from "@/data/about";

export default function About() {
  return (
    <Section id="about" aria-labelledby={about.headingId}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="relative max-w-md pb-10 pl-10 lg:max-w-none">
          <div className="grid aspect-[4/5] place-content-center justify-items-center gap-3 rounded-panel border border-border bg-surface text-muted-foreground">
            <User size={48} aria-hidden="true" />
            <p className="text-body-sm">{about.doctorPhotoPending}</p>
          </div>
          <div className="absolute bottom-0 left-0 grid aspect-[4/3] w-[42%] place-content-center justify-items-center gap-2 rounded-card border-4 border-white bg-muted p-2 text-center text-muted-foreground">
            <p className="text-caption">{about.clinicPhotoPending}</p>
          </div>
          <span className="absolute top-6 right-2 rounded-full bg-white px-4 py-2 text-body-sm font-semibold shadow-pill">{about.badge}</span>
        </div>

        <div className="grid gap-6">
          <SectionHeading title={about.title} headingId={about.headingId} />
          <div className="grid max-w-[640px] gap-4 text-body-lg text-muted-foreground">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul data-reveal-group="" className="border-t border-border">
            {about.checklist.map((entry) => (
              <li key={entry.title} data-reveal="" className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 border-b border-border py-4">
                <span className="grid size-11 place-items-center rounded-md bg-accent text-accent-foreground">
                  <entry.icon size={22} aria-hidden="true" />
                </span>
                <div className="grid gap-0.5">
                  <h3 className="text-h4 font-medium tracking-title">{entry.title}</h3>
                  {entry.items.map((item) => (
                    <p key={item} className="text-body text-muted-foreground">
                      {item}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
