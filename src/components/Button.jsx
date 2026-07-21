import { useRef } from "react";
import { cn } from "../utils/cn";

const VARIANTS = {
  primary:
    "bg-accent text-primary hover:bg-white hover:text-primary shadow-lg shadow-accent/20",
  outline:
    "border border-white/40 text-white hover:bg-white hover:text-primary",
  solid:
    "bg-primary text-white hover:bg-primary-light shadow-lg shadow-primary/20",
  ghost: "text-primary hover:bg-primary/5",
};

// A single Button used everywhere so hover, ripple and focus behaviour is
// identical across the whole site. `as="a"` renders an anchor instead.
export default function Button({
  children,
  variant = "primary",
  as = "button",
  className = "",
  icon: Icon,
  iconPosition = "right",
  ...props
}) {
  const btnRef = useRef(null);
  const Tag = as;

  function handleRipple(event) {
    const node = btnRef.current;
    if (!node) return;

    const circle = document.createElement("span");
    const diameter = Math.max(node.clientWidth, node.clientHeight);
    const rect = node.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - diameter / 2}px`;
    circle.style.top = `${event.clientY - rect.top - diameter / 2}px`;
    circle.className =
      "pointer-events-none absolute rounded-full bg-white/40 scale-0 animate-[ripple_0.6s_ease-out]";

    node.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  }

  return (
    <Tag
      ref={btnRef}
      onMouseDown={handleRipple}
      className={cn(
        "btn-ripple group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
        VARIANTS[variant],
        className
      )}
      {...props}
    >
      {Icon && iconPosition === "left" && (
        <Icon className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === "right" && (
        <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </Tag>
  );
}
