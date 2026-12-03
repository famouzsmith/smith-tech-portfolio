import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import Typewriter from "@/components/ui/Typewriter";
import WhatIDoIcon from "@/components/ui/WhatIDoIcon";
import { site } from "@/data/site";
import { createOpenGraph, createTwitter } from "@/lib/seo";

const aboutTitle = `${site.about.metaTitle} | ${site.name}`;

export const metadata: Metadata = {
  title: site.about.metaTitle,
  description: site.about.metaDescription,
  openGraph: createOpenGraph({
    title: aboutTitle,
    description: site.about.metaDescription,
    path: "/about",
  }),
  twitter: createTwitter({
    title: aboutTitle,
    description: site.about.metaDescription,
  }),
};

export default function AboutPage() {
  return (
    <>
      <section className="py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent-deep sm:text-sm">
                {site.about.eyebrow}
              </p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                <Typewriter phrases={site.typewriter.about} />
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                {site.about.intro}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={site.cvUrl}
                  download
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent-strong px-6 py-3 text-base font-bold text-on-accent shadow-sm transition-colors hover:bg-accent-hover sm:text-base"
                >
                  {site.about.cvLabel}
                </a>
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-6 py-3 text-base font-bold text-ink transition-colors hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep sm:text-base"
                >
                  {site.about.servicesLabel}
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm lg:max-w-none">
              <div className="rounded-[2rem] border border-line bg-image-frame p-3 shadow-sm">
                <div className="overflow-hidden rounded-[1.5rem] bg-accent-soft">
                  <Image
                    src={site.profileImage}
                    alt={site.profileImageAlt}
                    width={864}
                    height={1080}
                    preload
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 20rem"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {site.about.whatIDoTitle}
          </h2>
          <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.about.whatIDo.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm"
              >
                <WhatIDoIcon icon={item.icon} />
                <h3 className="mt-4 text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-6 text-muted sm:text-sm">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {site.about.experienceTitle}
          </h2>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-[9px]"
            />
            <ol className="space-y-6">
              {site.experience.map((item) => (
                <li
                  key={`${item.role}-${item.company}`}
                  className="relative pl-8 sm:pl-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-canvas bg-accent-strong sm:left-0.5"
                  />
                  <article className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-ink">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-base font-semibold text-accent-deep sm:text-sm">
                          {item.company}
                        </p>
                        {item.location ? (
                          <p className="mt-1 text-base text-muted sm:text-sm">
                            {item.location}
                          </p>
                        ) : null}
                      </div>
                      {item.period ? (
                        <span className="max-w-full break-words rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-accent-deep">
                          {item.period}
                        </span>
                      ) : null}
                    </div>
                    {item.description ? (
                      <p className="mt-4 leading-7 text-muted">
                        {item.description}
                      </p>
                    ) : null}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                {site.about.educationTitle}
              </h2>
              <ul className="mt-5 space-y-4">
                {site.about.education.map((item) => (
                  <li
                    key={`${item.degree}-${item.year}`}
                    className="rounded-xl bg-canvas p-4"
                  >
                    <p className="font-bold text-ink">{item.degree}</p>
                    <p className="mt-1 text-base font-semibold text-accent-deep sm:text-sm">
                      {item.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                {site.about.leadershipTitle}
              </h2>
              <ul className="mt-5 space-y-4">
                {site.about.leadership.map((item) => (
                  <li
                    key={`${item.role}-${item.organization}`}
                    className="rounded-xl bg-canvas p-4"
                  >
                    <p className="font-bold text-ink">{item.role}</p>
                    <p className="mt-1 text-base text-muted sm:text-sm">
                      {item.organization}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {site.about.highlightsTitle}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {site.about.highlights.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-6 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="text-xs font-bold uppercase tracking-[0.18em] text-accent-deep"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-lg font-bold leading-7 text-ink">
                  {item.title}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
