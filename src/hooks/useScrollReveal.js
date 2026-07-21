import { useEffect, useRef } from "react";

// Adds the `is-visible` class (see .reveal in index.css) once an element
// scrolls into view. Lightweight alternative to Framer Motion for spots
// where we just need a one-time fade/slide reveal.
export default function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
