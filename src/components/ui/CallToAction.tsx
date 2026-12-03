import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";

export default function CallToAction() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl bg-gradient-to-br from-accent-strong to-accent-hover px-6 py-10 text-on-accent shadow-sm sm:px-10 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-on-accent/80">
            {site.contactCta.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {site.contactCta.heading}
          </h2>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-on-accent px-6 py-3 text-base font-bold text-accent-strong shadow-sm transition-colors hover:bg-accent-strong hover:text-on-accent focus-visible:outline-focus"
            >
              {site.contactCta.buttonLabel}
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-on-accent/40 px-6 py-3 text-base font-bold text-on-accent transition-colors hover:bg-on-accent/10 focus-visible:outline-on-accent"
            >
              {site.contactCta.whatsappLabel}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
