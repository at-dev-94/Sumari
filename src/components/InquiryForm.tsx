"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { budgetOptions, eventTypes, serviceOptions } from "@/lib/content";
import { site } from "@/lib/site";

type Errors = Partial<Record<string, string>>;

const fieldClass =
  "mt-2 w-full border-b border-charcoal/20 bg-transparent py-3 text-base text-charcoal outline-none transition-colors focus:border-forest";

function localToday() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("full-name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const eventType = String(data.get("event-type") ?? "");
  const eventDate = String(data.get("event-date") ?? "");
  const location = String(data.get("event-location") ?? "").trim();
  const guests = String(data.get("guest-count") ?? "").trim();
  const budget = String(data.get("budget") ?? "");
  const services = data.getAll("services").map(String);
  const details = String(data.get("details") ?? "").trim();

  if (name.length < 2) errors["full-name"] = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7) errors.phone = "Enter a phone number we can call.";
  if (!eventType) errors["event-type"] = "Choose an event type.";
  if (!eventDate) errors["event-date"] = "Choose an event date.";
  else if (eventDate < localToday()) {
    errors["event-date"] = "Choose a date that has not already passed.";
  }
  if (location.length < 2) errors["event-location"] = "Enter the event location.";
  const guestCount = Number(guests);
  if (!guests || !Number.isFinite(guestCount) || guestCount < 1) {
    errors["guest-count"] = "Enter the estimated guest count.";
  }
  if (!budget) errors.budget = "Choose an estimated budget.";
  if (services.length === 0) errors.services = "Select at least one service.";
  if (details.length > 0 && details.length < 8) {
    errors.details = "Add a little more detail, or leave this blank.";
  }
  return errors;
}

function mailtoHref(data: FormData) {
  const lines = [
    `Name: ${data.get("full-name") ?? ""}`,
    `Company: ${data.get("company") ?? ""}`,
    `Email: ${data.get("email") ?? ""}`,
    `Phone: ${data.get("phone") ?? ""}`,
    `Event type: ${data.get("event-type") ?? ""}`,
    `Event date: ${data.get("event-date") ?? ""}`,
    `Location: ${data.get("event-location") ?? ""}`,
    `Guest count: ${data.get("guest-count") ?? ""}`,
    `Budget: ${data.get("budget") ?? ""}`,
    `Services: ${data.getAll("services").join(", ")}`,
    "",
    String(data.get("details") ?? ""),
  ];
  const subject = encodeURIComponent("Event inquiry for Mary Grag Events");
  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}

export function InquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "email">("idle");
  const [mailHref, setMailHref] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("bot-field") ?? "").trim()) {
      setStatus("sent");
      return;
    }
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setStatus("sending");
    const body = new URLSearchParams();
    data.forEach((value, key) => {
      body.append(key, String(value));
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error("Form endpoint unavailable");
      setStatus("sent");
      form.reset();
    } catch {
      setMailHref(mailtoHref(data));
      setStatus("email");
    }
  }

  if (status === "sent") {
    return (
      <div className="border-t border-forest pt-8" role="status">
        <h2 className="font-serif text-4xl text-forest">Inquiry received.</h2>
        <p className="mt-4 max-w-md leading-relaxed text-ink">
          Thank you. Your event inquiry has been sent. We will reply by email
          to continue the conversation.
        </p>
      </div>
    );
  }

  return (
    <form name="event-inquiry" method="POST" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="form-name" value="event-inquiry" />
      <input type="hidden" name="subject" value="New event inquiry for Mary Grag Events" />
      <p className="hidden" aria-hidden="true">
        <label>
          Do not fill this out
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {status === "email" ? (
        <div className="mb-8 border border-beige bg-beige/50 p-5" role="status">
          <p className="leading-relaxed text-ink">
            The form desk is not connected in this preview. Email the inquiry
            directly and it will reach {site.email}.
          </p>
          <a
            href={mailHref}
            className="mt-4 inline-flex bg-forest px-5 py-3 text-[0.68rem] uppercase tracking-[0.16em] text-ivory"
          >
            Email this inquiry
          </a>
        </div>
      ) : null}

      {Object.keys(errors).length > 0 ? (
        <p className="mb-6 text-sm text-[#8C3A32]" role="alert">
          Please correct the highlighted fields before sending.
        </p>
      ) : null}

      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Full name" id="full-name" error={errors["full-name"]}>
          <input id="full-name" name="full-name" autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Company name" id="company" optional error={errors.company}>
          <input id="company" name="company" autoComplete="organization" className={fieldClass} />
        </Field>
        <Field label="Email address" id="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} />
        </Field>
        <Field label="Phone number" id="phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
        <Field label="Event type" id="event-type" error={errors["event-type"]}>
          <select id="event-type" name="event-type" defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select an event type
            </option>
            {eventTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </Field>
        <Field label="Event date" id="event-date" error={errors["event-date"]}>
          <input id="event-date" name="event-date" type="date" className={fieldClass} />
        </Field>
        <Field label="Event location" id="event-location" error={errors["event-location"]}>
          <input id="event-location" name="event-location" className={fieldClass} />
        </Field>
        <Field label="Estimated guest count" id="guest-count" error={errors["guest-count"]}>
          <input
            id="guest-count"
            name="guest-count"
            type="number"
            min={1}
            inputMode="numeric"
            className={fieldClass}
          />
        </Field>
        <Field label="Estimated budget" id="budget" error={errors.budget} className="sm:col-span-2">
          <select id="budget" name="budget" defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select a budget range
            </option>
            {budgetOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-8" id="services">
        <legend className="text-[0.68rem] uppercase tracking-[0.18em] text-ink">
          Required services
        </legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {serviceOptions.map((option) => (
            <label key={option} className="flex items-start gap-3 text-sm leading-snug text-charcoal">
              <input type="checkbox" name="services" value={option} className="mt-1" />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.services ? (
          <p id="services-error" className="mt-3 text-sm text-[#8C3A32]">
            {errors.services}
          </p>
        ) : null}
      </fieldset>

      <Field label="Additional event details" id="details" optional error={errors.details} className="mt-8">
        <textarea id="details" name="details" rows={5} className={`${fieldClass} resize-y`} />
      </Field>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-10 bg-forest px-7 py-4 text-[0.72rem] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-forest disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Send inquiry"}
      </button>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink">
        By sending this form you agree to the use of these details to respond
        to your inquiry. Read the <a className="underline decoration-gold underline-offset-4" href="/privacy">privacy policy</a>.
      </p>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className ?? ""}`} htmlFor={id}>
      <span className="text-[0.68rem] uppercase tracking-[0.18em] text-ink">
        {label}
        {optional ? <span className="tracking-normal"> · optional</span> : null}
      </span>
      {children}
      {error ? (
        <span id={`${id}-error`} className="mt-2 block text-sm text-[#8C3A32]">
          {error}
        </span>
      ) : null}
    </label>
  );
}
