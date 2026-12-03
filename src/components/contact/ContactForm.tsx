"use client";

import { useRef, useState, type FormEvent } from "react";
import type { ContactFormCopy } from "@/data/site";

type ContactFormProps = {
  copy: ContactFormCopy;
  email: string;
  whatsappUrl: string;
};

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Record<keyof FormValues, string>;

const EMPTY_ERRORS: FormErrors = {
  name: "",
  email: "",
  message: "",
};

const WHATSAPP_TEXT_LIMIT = 1600;

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </svg>
  );
}

function buildMessageBody(values: FormValues, copy: ContactFormCopy) {
  const lines = [
    copy.messageIntro,
    "",
    `${copy.nameFieldLabel} ${values.name}`,
    values.email ? `${copy.emailFieldLabel} ${values.email}` : null,
    `${copy.messageFieldLabel} ${values.message}`,
  ];

  return lines.filter((line): line is string => line !== null).join("\n");
}

export default function ContactForm({
  copy,
  email,
  whatsappUrl,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const messageCount = values.message.length;
  const messageLimit = copy.maxMessageLength.toLocaleString("en-US");

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) =>
      current[field] ? { ...current, [field]: "" } : current,
    );
  }

  function validate() {
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();
    const nextErrors: FormErrors = { ...EMPTY_ERRORS };

    if (!trimmedName) {
      nextErrors.name = copy.nameError;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = copy.emailError;
    }

    if (!trimmedMessage) {
      nextErrors.message = copy.messageError;
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return null;
    }

    if (nextErrors.email) {
      emailRef.current?.focus();
      return null;
    }

    if (nextErrors.message) {
      messageRef.current?.focus();
      return null;
    }

    return {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const valuesToSend = validate();

    if (!valuesToSend) {
      return;
    }

    const body = buildMessageBody(valuesToSend, copy);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const intent =
      submitter instanceof HTMLButtonElement ? submitter.value : "whatsapp";

    if (intent === "email") {
      const subject = `${copy.emailSubjectPrefix} ${valuesToSend.name}`;
      const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;
      return;
    }

    const url = new URL(whatsappUrl);
    url.searchParams.set("text", body.slice(0, WHATSAPP_TEXT_LIMIT));
    const link = document.createElement("a");
    link.href = url.toString();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  const controlClassName = (hasError: boolean) =>
    `mt-2 min-h-11 w-full rounded-xl border bg-surface px-3 py-2.5 text-base text-ink transition-colors ${
      hasError ? "border-error" : "border-line"
    }`;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mt-6 rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-bold text-ink"
          >
            {copy.nameLabel}
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={controlClassName(Boolean(errors.name))}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-2 flex items-start gap-2 text-sm font-semibold text-error"
            >
              <ErrorIcon />
              <span>
                <span className="font-extrabold">{copy.errorPrefix}</span>{" "}
                {errors.name}
              </span>
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-bold text-ink"
          >
            {copy.emailLabel}
            <span className="ml-1 font-normal text-muted">
              {copy.emailOptionalLabel}
            </span>
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={controlClassName(Boolean(errors.email))}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-2 flex items-start gap-2 text-sm font-semibold text-error"
            >
              <ErrorIcon />
              <span>
                <span className="font-extrabold">{copy.errorPrefix}</span>{" "}
                {errors.email}
              </span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-bold text-ink"
        >
          {copy.messageLabel}
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          required
          maxLength={copy.maxMessageLength}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={[
            "contact-message-count",
            errors.message ? "contact-message-error" : null,
          ]
            .filter(Boolean)
            .join(" ")}
          className={`${controlClassName(Boolean(errors.message))} min-h-40 resize-y`}
        />
        <p
          id="contact-message-count"
          className="mt-2 text-right text-sm text-muted"
        >
          {messageCount} / {messageLimit} {copy.characterCountLabel}
        </p>
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-2 flex items-start gap-2 text-sm font-semibold text-error"
          >
            <ErrorIcon />
            <span>
              <span className="font-extrabold">{copy.errorPrefix}</span>{" "}
              {errors.message}
            </span>
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="submit"
          name="intent"
          value="whatsapp"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent-strong px-5 py-2.5 text-base font-bold text-on-accent shadow-sm transition-colors hover:bg-accent-hover"
        >
          {copy.whatsappAction}
        </button>
        <button
          type="submit"
          name="intent"
          value="email"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-5 py-2.5 text-base font-bold text-ink transition-colors hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep"
        >
          {copy.emailAction}
        </button>
      </div>

      <p className="mt-5 rounded-xl border border-line bg-canvas p-4 text-sm leading-6 text-muted">
        {copy.note}
      </p>
    </form>
  );
}
