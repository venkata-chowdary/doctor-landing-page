import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import BookButton from "@/components/book-button";
import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";
import { notFoundContent } from "@/data/not-found";

export const metadata = {
  title: `${notFoundContent.title} | ${clinic.name}`,
};

export default function NotFound() {
  return (
    <main className="py-section-mobile md:py-section-tablet lg:py-section">
      <div className="page-container grid justify-items-center gap-3 text-center">
        <h1 className="text-h1">{notFoundContent.title}</h1>
        <p className="max-w-measure text-body-lg text-muted-foreground">{notFoundContent.lead}</p>
        <div className="flex w-full flex-col justify-center gap-3 pt-3 sm:flex-row">
          <Link href="/" className={buttonClasses("outline", "lg")}>
            <ArrowLeft aria-hidden="true" className="size-5" />
            {notFoundContent.homeLabel}
          </Link>
          <BookButton />
        </div>
      </div>
    </main>
  );
}
