"use client";

import Image from "next/image";
import type { Project } from "@/data/site";
import { categoryLabels } from "@/data/site";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const visibleTech = project.tech.slice(0, 4);
  const hiddenTechCount = Math.max(project.tech.length - visibleTech.length, 0);
  const imageClassName =
    project.imageFit === "cover"
      ? "object-cover object-top"
      : "object-contain p-2";
  const actionClassName =
    "inline-flex min-h-11 min-w-0 items-center justify-center rounded-full border px-3 py-2 text-xs font-bold leading-tight transition-colors sm:px-4 sm:text-sm";
  const secondaryActionClassName = `${actionClassName} border-line bg-surface text-ink hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep sm:flex-1`;

  return (
    <article
      aria-labelledby={`project-${project.slug}-title`}
      className="rounded-2xl border border-line bg-surface p-3 shadow-sm transition-colors hover:border-accent-strong hover:bg-canvas sm:p-4"
    >
      <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl border border-line bg-image-frame shadow-sm">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 24rem, 17rem"
          className={imageClassName}
        />
      </span>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            id={`project-${project.slug}-title`}
            className="text-lg font-bold tracking-tight text-ink"
          >
            {project.title}
          </h3>
          <p className="mt-1 break-words text-base leading-6 text-muted sm:text-sm">
            {project.summary}
          </p>
        </div>
        <span className="max-w-full shrink-0 break-words rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-deep">
          {categoryLabels[project.category]}
        </span>
      </div>

      {project.tech.length > 0 ? (
        <ul
          aria-label={`Technologies used in ${project.title}`}
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {visibleTech.map((tech) => (
            <li
              key={tech}
              className="max-w-full break-words rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-deep"
            >
              {tech}
            </li>
          ))}
          {hiddenTechCount > 0 ? (
            <li
              aria-label={`${hiddenTechCount} more technologies`}
              className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted"
            >
              +{hiddenTechCount}
            </li>
          ) : null}
        </ul>
      ) : null}

      <div
        role="group"
        aria-label={`Actions for ${project.title}`}
        className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
          aria-label={`View details for ${project.title}`}
          className={`${actionClassName} col-span-2 border-transparent bg-accent-strong text-on-accent shadow-sm hover:bg-accent-hover sm:flex-1`}
        >
          View details
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open live demo for ${project.title} in a new tab`}
            className={secondaryActionClassName}
          >
            Live Demo
          </a>
        ) : null}

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub in a new tab`}
            className={secondaryActionClassName}
          >
            GitHub
          </a>
        ) : null}
      </div>
    </article>
  );
}
