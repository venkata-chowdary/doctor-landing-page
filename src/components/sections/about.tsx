import { User } from "lucide-react";

import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { about } from "@/data/about";

export default function About() {
  return (
    <Section id="about" aria-labelledby={about.headingId}>
      <div className="grid items-start gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
        <div className="grid aspect-[4/5] max-w-sm place-content-center justify-items-center gap-3 rounded-card border border-border bg-surface text-muted-foreground">
          <User size={40} aria-hidden="true" />
          <p className="text-body-sm">{about.photoPending}</p>
        </div>

        <div className="grid gap-6">
          <SectionHeading title={about.title} headingId={about.headingId} />
          <div className="grid max-w-[640px] gap-4 text-body-lg text-muted-foreground">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 rounded-card border border-border bg-background p-5">
                <dt className="text-caption text-muted-foreground">{fact.label}</dt>
                <dd className="text-h4 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {about.cards.map((card) => (
          <article key={card.title} className="grid content-start gap-4 rounded-card border border-border bg-background p-6 hover:border-blue-200 hover:shadow-hover">
            <h3 className="text-h4 font-medium">{card.title}</h3>
            <ul className="grid gap-2 text-body text-muted-foreground">
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
