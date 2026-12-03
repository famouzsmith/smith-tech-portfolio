import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";
import { createOpenGraph, createTwitter } from "@/lib/seo";

const notFoundTitle = `Page Not Found | ${site.name}`;
const notFoundDescription = "The page you are looking for does not exist.";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: notFoundDescription,
  openGraph: createOpenGraph({
    title: notFoundTitle,
    description: notFoundDescription,
    path: "/404",
  }),
  twitter: createTwitter({
    title: notFoundTitle,
    description: notFoundDescription,
  }),
};

export default function NotFound() {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent-deep sm:text-sm">
            404
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            The page you are looking for does not exist. Let us help you find
            your way.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent-strong px-6 py-3 text-base font-bold text-on-accent shadow-sm transition-colors hover:bg-accent-hover"
            >
              Back Home
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-6 py-3 text-base font-bold text-ink transition-colors hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep"
            >
              View Projects
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
