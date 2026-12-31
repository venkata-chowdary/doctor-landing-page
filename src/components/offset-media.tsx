import { ReactNode } from "react";

export default function OffsetMedia({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-104 pt-offset-mobile pr-offset-mobile md:pt-offset md:pr-offset">
      <div aria-hidden="true" className="absolute top-0 right-0 bottom-offset-mobile left-offset-mobile rounded-panel bg-primary md:bottom-offset md:left-offset" />
      <div className="relative">{children}</div>
    </div>
  );
}
