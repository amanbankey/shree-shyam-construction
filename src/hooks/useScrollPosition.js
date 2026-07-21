import { useEffect, useState } from "react";

// Returns whether the page has scrolled past `threshold` px, and the
// overall scroll progress (0-1) for a page-wide progress bar.
export default function useScrollPosition(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;

      setScrolled(scrollTop > threshold);

      const maxScroll = scrollHeight - clientHeight;
      setProgress(maxScroll > 0 ? scrollTop / maxScroll : 0);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return { scrolled, progress };
}
