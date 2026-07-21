import logo from "../assets/images/logo/logo-transparent.png";
import { SITE } from "../constants/siteConfig";
import { cn } from "../utils/cn";

// The real signboard logo, recreated with a transparent background so it
// drops cleanly onto both the dark navbar/footer and light card surfaces.
export default function Logo({ variant = "dark", className = "" }) {
  const onDark = variant === "dark";

  return (
    <a
      href="#home"
      className={cn("flex items-center gap-3 shrink-0", className)}
      aria-label={`${SITE.name} — home`}
    >
      <span
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl p-1.5 sm:h-14 sm:w-14",
          onDark ? "bg-white/5" : "bg-primary"
        )}
      >
        <img
          src={logo}
          alt={`${SITE.name} logo`}
          className="h-full w-full object-contain"
          width={56}
          height={56}
          loading="eager"
        />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-base font-bold tracking-tight sm:text-lg",
            onDark ? "text-white" : "text-primary"
          )}
        >
          Shree Shyam
        </span>
        <span
          className={cn(
            "block text-[11px] font-medium uppercase tracking-[0.18em] sm:text-xs",
            onDark ? "text-secondary" : "text-secondary"
          )}
        >
        </span>
      </span>
    </a>
  );
}
