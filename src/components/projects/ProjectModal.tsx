"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/site";
import { categoryLabels } from "@/data/site";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const imageClassName =
    project?.imageFit === "cover"
      ? "object-cover object-top"
      : "object-contain p-2";
  const actionClassName =
    "inline-flex min-h-11 min-w-0 items-center justify-center rounded-full border px-3 py-2 text-xs font-bold leading-tight transition-colors sm:px-4 sm:text-sm sm:flex-1";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !project) {
      return;
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.documentElement.dataset.modalOpen = "true";
    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      delete document.documentElement.dataset.modalOpen;
      previouslyFocusedRef.current?.focus();
    };
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="m-auto max-h-[92dvh] w-[min(92vw,72rem)] overflow-y-auto rounded-3xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-overlay"
    >
      {project ? (
        <div className="p-4 pb-safe-modal sm:p-6">
          <div className="sticky top-0 z-10 -mx-4 flex items-start justify-between gap-4 bg-surface px-4 pb-3 pt-4 sm:-mx-6 sm:px-6 sm:pt-6">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent-deep">
                {categoryLabels[project.category]}
              </p>
              <h2
                id="project-modal-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h2>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:bg-canvas"
            >
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="mt-5 flex justify-center rounded-2xl border border-line bg-image-frame p-2 shadow-sm sm:p-4">
            <div className="relative h-[min(55dvh,30rem)] min-h-[12rem] w-full">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 80vw, 92vw"
                className={imageClassName}
              />
            </div>
          </div>

          <p className="mt-5 leading-7 text-muted">{project.description}</p>

          {project.tech.length > 0 ? (
            <ul
              aria-label={`Technologies used in ${project.title}`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="max-w-full break-words rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-deep"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}

          {project.liveUrl || project.githubUrl ? (
            <div
              role="group"
              aria-label={`Project links for ${project.title}`}
              className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
            >
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${project.title} in a new tab`}
                  className={`${actionClassName} border-transparent bg-accent-strong text-on-accent shadow-sm hover:bg-accent-hover ${
                    project.liveUrl && project.githubUrl ? "" : "col-span-2"
                  }`}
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
                  className={`${actionClassName} border-line bg-surface text-ink hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep ${
                    project.liveUrl && project.githubUrl ? "" : "col-span-2"
                  }`}
                >
                  GitHub
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
