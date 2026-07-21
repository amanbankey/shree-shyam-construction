import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { cn } from "../utils/cn";

// Every section opens with a "drawing number" eyebrow instead of a generic
// numbered badge — a nod to how architectural drawings are actually indexed
// (DWG.01, DWG.02...), which ties the recurring structural device back to
// the business itself rather than decorating for its own sake.
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={cn(isCenter ? "text-center mx-auto" : "text-left", "max-w-2xl", className)}
    >
      {eyebrow && (
        <span
          className={cn(
            "dim-line inline-block px-4 font-mono-label text-xs font-semibold uppercase tracking-[0.25em]",
            light ? "text-secondary" : "text-secondary"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-white/70" : "text-ink/70"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
