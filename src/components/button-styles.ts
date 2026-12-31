export const buttonVariants = {
  primary: "border-transparent bg-primary text-primary-foreground hovered:bg-primary-hover",
  secondary: "border-border bg-secondary text-secondary-foreground hovered:bg-accent",
  outline: "border-primary bg-transparent text-primary hovered:bg-accent",
  quiet: "border-border-strong bg-background text-foreground hovered:bg-accent",
  white: "border-transparent bg-background text-foreground hovered:bg-accent",
  "ghost-light": "border-white/45 bg-transparent text-white hovered:border-white hovered:bg-white/10",
  glass: "border-white/20 bg-white/10 text-white hovered:border-white/45 hovered:bg-white/15",
  navy: "border-transparent bg-navy-950 text-white hovered:bg-navy-800",
};

export const buttonSizes = {
  default: "touch-target h-10 px-5 text-button md:h-12 md:px-6",
  lg: "touch-target h-11 px-5 text-button font-semibold md:h-13 md:px-6 md:text-body",
  sm: "touch-target h-9 px-4 text-body-sm md:h-10 md:px-4.5",
  compact: "touch-target h-10 px-3 text-button md:h-11",
};

export const buttonIconSizes = {
  default: 17,
  lg: 18,
  sm: 16,
  compact: 17,
};

export const buttonBase =
  "group/button inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-button border font-medium no-underline transition-[background-color,border-color,color,transform] duration-200 ease-standard motion-safe:pressed:scale-[0.98] focused:outline-2 focused:outline-offset-3 focused:outline-focus aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50";

export function buttonClasses(variant: keyof typeof buttonVariants = "primary", size: keyof typeof buttonSizes = "default", iconOnly = false, className = "") {
  const sizeClasses = iconOnly ? "touch-target size-10 p-0 md:size-11" : buttonSizes[size];
  return [buttonBase, buttonVariants[variant], sizeClasses, className].filter(Boolean).join(" ");
}
