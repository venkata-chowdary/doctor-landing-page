import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { visit } from "@/data/visit";

export default function Visit() {
  return (
    <Section surface aria-labelledby={visit.headingId} containerClassName="grid gap-6 lg:gap-12">
      <SectionHeading headingId={visit.headingId} title={visit.title} lead={visit.lead} />

      <ol data-reveal-group="" className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {visit.steps.map((step, index) => (
          <li key={step.title} data-reveal="" className="flex items-center gap-3 rounded-card border border-border bg-background p-4 md:grid md:content-start md:p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-h4 font-medium text-accent-foreground">{index + 1}</span>
            <div className="grid gap-1 md:gap-3">
              <h3 className="text-h4 font-medium tracking-title">{step.title}</h3>
              <p className="text-body-sm text-muted-foreground md:text-body">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
