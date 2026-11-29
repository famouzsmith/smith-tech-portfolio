"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const INITIAL_DELAY = 400;

type TypewriterProps = {
  phrases: string[];
  loop?: boolean;
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
  accessibleText?: string;
};

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return null;
}

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);

  return () => document.removeEventListener("visibilitychange", onChange);
}

function getVisibilitySnapshot() {
  return document.visibilityState === "visible";
}

function getVisibilityServerSnapshot() {
  return true;
}

export default function Typewriter({
  phrases,
  loop = false,
  typeSpeed = 95,
  deleteSpeed = 50,
  pause = 2000,
  accessibleText,
}: TypewriterProps) {
  const prefersReducedMotion = useSyncExternalStore<boolean | null>(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const isPageVisible = useSyncExternalStore(
    subscribeToVisibility,
    getVisibilitySnapshot,
    getVisibilityServerSnapshot,
  );
  const [animatedText, setAnimatedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const hasStartedRef = useRef(false);

  const stablePhrase = phrases[0] ?? "";
  const activePhrase = phrases[phraseIndex] ?? "";
  const displayed = prefersReducedMotion ? stablePhrase : animatedText;
  const longestPhrase = useMemo(
    () =>
      phrases.reduce(
        (longest, phrase) =>
          phrase.length > longest.length ? phrase : longest,
        "",
      ),
    [phrases],
  );
  const fullText = accessibleText ?? phrases.join(", ");

  useEffect(() => {
    if (
      prefersReducedMotion !== false ||
      !isPageVisible ||
      activePhrase.length === 0
    ) {
      return;
    }

    let delay: number;

    if (!isDeleting && animatedText === activePhrase) {
      if (!loop) {
        return;
      }

      delay = pause;
    } else if (isDeleting && animatedText === "") {
      delay = 0;
    } else if (!isDeleting && animatedText === "" && !hasStartedRef.current) {
      delay = INITIAL_DELAY;
    } else {
      delay = isDeleting ? deleteSpeed : typeSpeed;
    }

    const timer = window.setTimeout(
      () => {
        if (!isDeleting && animatedText === activePhrase) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && animatedText === "") {
          setAnimatedText("");
          setIsDeleting(false);
          setPhraseIndex((index) => (index + 1) % phrases.length);
          return;
        }

        if (!isDeleting) {
          hasStartedRef.current = true;
        }

        setAnimatedText((current) =>
          isDeleting
            ? activePhrase.slice(0, current.length - 1)
            : activePhrase.slice(0, current.length + 1),
        );
      },
      delay,
    );

    return () => window.clearTimeout(timer);
  }, [
    activePhrase,
    animatedText,
    deleteSpeed,
    isDeleting,
    isPageVisible,
    loop,
    pause,
    phrases.length,
    prefersReducedMotion,
    typeSpeed,
  ]);

  return (
    <span className="relative block">
      <span aria-hidden="true" className="invisible block break-words">
        {longestPhrase || stablePhrase}
      </span>
      <span aria-hidden="true" className="absolute inset-0 block break-words">
        {displayed}
        {prefersReducedMotion === false ? (
          <span aria-hidden="true" className="typewriter-cursor">
            |
          </span>
        ) : null}
      </span>
      <span className="sr-only">{fullText}</span>
    </span>
  );
}
