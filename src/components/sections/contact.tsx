import { Mail, MessageCircle, Phone, TriangleAlert } from "lucide-react";

import ContactForm from "@/components/contact-form";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";
import { clinic } from "@/data/clinic";
import { contactContent } from "@/data/contact";

export default function Contact() {
  const contactLinks = [
    { label: clinic.labels.phone, value: clinic.phone.display, href: clinic.phone.callHref, icon: Phone },
    { label: "WhatsApp", value: clinic.phone.display, href: clinic.phone.whatsappHref, icon: MessageCircle },
    { label: contactContent.emailLabel, value: clinic.email, href: `mailto:${clinic.email}`, icon: Mail },
  ];

  return (
    <Section id="contact" aria-labelledby="contact-heading" surface containerClassName="grid gap-12 lg:grid-cols-2 lg:items-start max-md:gap-8">
      <div className="grid content-start gap-6">
        <SectionHeading headingId="contact-heading" title={contactContent.title} lead={contactContent.lead} />
        <ul className="grid gap-3">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="grid min-h-tap grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-card border border-border bg-background p-4 no-underline hovered:shadow-hover"
              >
                <span className="grid size-10 place-items-center rounded-sm bg-accent text-accent-foreground">
                  <link.icon aria-hidden="true" size={20} />
                </span>
                <span className="grid min-w-0">
                  <span className="text-caption text-muted-foreground">{link.label}</span>
                  <span className="text-body font-medium break-words">{link.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-card border border-warning-border bg-warning-surface p-4 text-body-sm text-foreground">
          <TriangleAlert aria-hidden="true" size={20} className="text-warning" />
          {contactContent.emergency}
        </p>
      </div>
      <ContactForm />
    </Section>
  );
}
