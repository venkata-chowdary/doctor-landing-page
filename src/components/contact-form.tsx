"use client";

import { ChangeEvent, FocusEvent, FormEvent, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";

import { buttonClasses } from "@/components/button-styles";
import { clinic } from "@/data/clinic";
import { contactContent } from "@/data/contact";

const mobilePattern = /^[6-9]\d{9}$/;

export default function ContactForm() {
  const form = contactContent.form;
  const [values, setValues] = useState({ name: "", mobile: "", message: "" });
  const [errors, setErrors] = useState({ name: "", mobile: "", message: "" });
  const nameRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function validateField(field: string, value: string) {
    if (field === "name") {
      return value.trim() ? "" : form.nameError;
    }
    if (field === "mobile") {
      const digits = value.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
      return mobilePattern.test(digits) ? "" : form.mobileError;
    }
    return value.trim() ? "" : form.messageError;
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = event.target.name as "name" | "mobile" | "message";
    const value = event.target.value;
    setValues({ ...values, [name]: value });
    if (errors[name] && !validateField(name, value)) {
      setErrors({ ...errors, [name]: "" });
    }
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = event.target.name as "name" | "mobile" | "message";
    const value = event.target.value;
    setErrors({ ...errors, [name]: validateField(name, value) });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = {
      name: validateField("name", values.name),
      mobile: validateField("mobile", values.mobile),
      message: validateField("message", values.message),
    };
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.mobile) {
      mobileRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const text = [
      form.greeting,
      `${form.nameLine}: ${values.name.trim()}`,
      `${form.mobileLine}: ${values.mobile.trim()}`,
      `${form.messageLine}: ${values.message.trim()}`,
    ].join("\n");
    window.open(`${clinic.phone.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const inputClasses = "w-full rounded-input border border-input bg-background px-4 text-body text-foreground aria-invalid:border-error";
  const errorClasses = "text-body-sm text-error";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 rounded-card border border-border bg-background p-5 md:p-8">
      <div className="grid gap-2">
        <h3 className="text-h4 font-medium tracking-title">{form.heading}</h3>
        <p className="text-body-sm text-muted-foreground">{form.note}</p>
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-name" className="text-body-sm font-medium">
          {form.nameLabel}
        </label>
        <input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`h-12 ${inputClasses}`}
        />
        {errors.name && (
          <p id="contact-name-error" className={errorClasses}>
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-mobile" className="text-body-sm font-medium">
          {form.mobileLabel}
        </label>
        <input
          ref={mobileRef}
          id="contact-mobile"
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={values.mobile}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.mobile ? "true" : undefined}
          aria-describedby={errors.mobile ? "contact-mobile-hint contact-mobile-error" : "contact-mobile-hint"}
          className={`h-12 ${inputClasses}`}
        />
        <p id="contact-mobile-hint" className="text-body-sm text-muted-foreground">
          {form.mobileHint}
        </p>
        {errors.mobile && (
          <p id="contact-mobile-error" className={errorClasses}>
            {errors.mobile}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-message" className="text-body-sm font-medium">
          {form.messageLabel}
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`h-28 py-3 ${inputClasses}`}
        />
        {errors.message && (
          <p id="contact-message-error" className={errorClasses}>
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className={buttonClasses("primary", "default", false, "md:justify-self-start")}>
        <MessageCircle aria-hidden="true" className="size-4.25" />
        {form.submit}
      </button>
    </form>
  );
}
