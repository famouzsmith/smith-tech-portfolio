import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";
import PlatformIcon from "@/components/ui/PlatformIcon";
import Typewriter from "@/components/ui/Typewriter";
import { site } from "@/data/site";
import { createOpenGraph, createTwitter } from "@/lib/seo";

const contactTitle = `${site.contactPage.metaTitle} | ${site.name}`;

export const metadata: Metadata = {
  title: site.contactPage.metaTitle,
  description: site.contactPage.metaDescription,
  openGraph: createOpenGraph({
    title: contactTitle,
    description: site.contactPage.metaDescription,
    path: "/contact",
  }),
  twitter: createTwitter({
    title: contactTitle,
    description: site.contactPage.metaDescription,
  }),
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent-deep sm:text-sm">
            {site.contactPage.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            <Typewriter phrases={site.typewriter.contact} />
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            {site.contactPage.intro}
          </p>
        </div>

        <section
          aria-labelledby="direct-contact-title"
          className="mt-12"
        >
          <h2
            id="direct-contact-title"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {site.contactPage.directTitle}
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {site.contactPage.directContacts.map((channel) => (
              <article
                key={channel.name}
                className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                    <PlatformIcon
                      name={channel.icon}
                      className="h-5 w-5"
                    />
                  </span>
                  <span className="max-w-[72%] break-words rounded-full bg-accent-soft px-3 py-1 text-right text-xs font-semibold leading-5 text-accent-deep">
                    {channel.handle}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {channel.name}
                </h3>
                <p className="mt-1 text-base leading-7 text-muted sm:text-sm">
                  {channel.description}
                </p>

                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={
                    channel.external ? "noopener noreferrer" : undefined
                  }
                  aria-label={`${channel.actionLabel}: ${channel.name}`}
                  className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep"
                >
                  {channel.actionLabel}
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="contact-form-title"
          className="mt-12 max-w-4xl"
        >
          <h2
            id="contact-form-title"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {site.contactPage.formTitle}
          </h2>
          <ContactForm
            copy={site.contactPage.form}
            email={site.email}
            whatsappUrl={site.whatsapp}
          />
        </section>

        <section
          aria-labelledby="contact-closing-title"
          className="mt-12"
        >
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8">
            <h2
              id="contact-closing-title"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {site.contactPage.closingTitle}
            </h2>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center break-all text-base font-semibold text-accent-deep transition-colors hover:text-accent sm:text-lg"
              >
                {site.email}
              </a>
              <a
                href={site.cvUrl}
                download
                className="inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-line bg-surface px-5 py-2.5 text-base font-bold text-ink transition-colors hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep"
              >
                {site.contactPage.cvLabel}
              </a>
            </div>
          </div>
        </section>
      </Container>
    </section>
  );
}
