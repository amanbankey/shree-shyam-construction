import { ArrowUp } from "lucide-react";
import useScrollPosition from "../hooks/useScrollPosition";
import { cn } from "../utils/cn";

export default function ScrollToTopButton() {
  const { scrolled, progress } = useScrollPosition(480);
  const circumference = 2 * Math.PI * 19;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className={cn(
        "fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/30 transition-all duration-300 sm:bottom-8 sm:right-8",
        scrolled ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
      )}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
        <circle
          cx="22"
          cy="22"
          r="19"
          fill="none"
          stroke="#1DA1F2"
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
