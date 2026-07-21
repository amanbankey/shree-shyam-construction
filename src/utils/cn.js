// Joins class name fragments, skipping falsy values.
// Kept dependency-free on purpose (avoids pulling in clsx/tailwind-merge
// just for this one small need).
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
