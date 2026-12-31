import { ComponentProps } from "react";

type SectionProps = ComponentProps<"section"> & {
  surface?: boolean;
  flushTop?: boolean;
  band?: boolean;
  containerClassName?: string;
};

export default function Section({ surface = false, flushTop = false, band = false, containerClassName = "", className = "", children, ...props }: SectionProps) {
  const spacing = band ? "py-band-mobile md:py-band" : "py-section-mobile md:py-section-tablet lg:py-section";
  const sectionClasses = [spacing, surface ? "bg-surface" : "", flushTop ? "pt-0 md:pt-0 lg:pt-0" : "", className].filter(Boolean).join(" ");

  return (
    <section className={sectionClasses} {...props}>
      <div className={`page-container ${containerClassName}`.trim()}>{children}</div>
    </section>
  );
}
