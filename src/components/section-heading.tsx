import { ReactNode } from "react";

type SectionHeadingProps = {
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "on-dark";
  as?: "h1" | "h2" | "h3";
  headingId?: string;
  className?: string;
  children?: ReactNode;
};

export default function SectionHeading({ title, lead, align = "left", tone = "light", as: Heading = "h2", headingId, className = "", children }: SectionHeadingProps) {
  const onDark = tone === "on-dark";
  const wrapperClasses = ["grid max-w-[640px] gap-3.5", align === "center" ? "mx-auto justify-items-center text-center" : "justify-items-start", className].filter(Boolean).join(" ");

  return (
    <div data-reveal="" className={wrapperClasses}>
      <Heading id={headingId} className={`text-h2 font-medium tracking-heading text-balance ${onDark ? "text-white" : ""}`.trim()}>
        {title}
      </Heading>
      {lead && <p className={`text-body-lg ${onDark ? "text-slate-on-dark" : "text-muted-foreground"}`}>{lead}</p>}
      {children}
    </div>
  );
}
