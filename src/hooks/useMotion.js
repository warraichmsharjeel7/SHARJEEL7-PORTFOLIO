import { useEffect, useRef, useState } from "react";

/** True when the visitor asked the OS for less motion. */
export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Reveals an element the first time it scrolls into view.
 * Returns { ref, visible }.
 */
export function useReveal(options) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      prefersReducedMotion()
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px", ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

/** Types, holds, deletes and cycles through a list of words. */
export function useTypewriter(words, { typeMs = 70, deleteMs = 34, holdMs = 1500 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reduce = prefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    } else {
      timer = setTimeout(
        () => {
          setText((current) =>
            deleting ? word.slice(0, current.length - 1) : word.slice(0, current.length + 1)
          );
        },
        deleting ? deleteMs : typeMs
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typeMs, deleteMs, holdMs, reduce]);

  return reduce ? words[0] : text;
}
