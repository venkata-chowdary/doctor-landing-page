import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { clinic } from "@/data/clinic";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pt-section-mobile pb-28 text-white md:pt-band md:pb-24">
      <div className="page-container">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
          <div>
            <p className="text-h3 font-medium tracking-heading">{clinic.name}</p>
            <p className="mt-2 text-body text-slate-on-dark">{clinic.title}</p>
            <p className="mt-1 text-body-sm text-slate-on-dark">
              {clinic.labels.registrationPrefix}: {clinic.registration}
            </p>
          </div>

          <nav aria-label={clinic.labels.footerNav}>
            <ul className="flex flex-col">
              {[...clinic.nav, clinic.privacy].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-tap items-center text-body text-slate-on-dark transition-colors duration-200 ease-standard hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-col gap-2 text-body text-slate-on-dark">
            <li>
              <a href={clinic.phone.callHref} className="inline-flex min-h-tap items-center gap-3 transition-colors duration-200 ease-standard hover:text-white">
                <Phone aria-hidden="true" className="size-5 shrink-0" />
                <span className="sr-only">{clinic.labels.phone}: </span>
                {clinic.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${clinic.email}`} className="inline-flex min-h-tap items-center gap-3 break-all transition-colors duration-200 ease-standard hover:text-white">
                <Mail aria-hidden="true" className="size-5 shrink-0" />
                <span className="sr-only">{clinic.labels.email}: </span>
                {clinic.email}
              </a>
            </li>
            <li className="flex gap-3 py-2">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <span>
                <span className="sr-only">{clinic.labels.address}: </span>
                {clinic.address}
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-navy-line pt-6 text-body-sm text-slate-on-dark">
          <p>{clinic.disclaimer}</p>
          <p>
            © {year} {clinic.name}. {clinic.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
