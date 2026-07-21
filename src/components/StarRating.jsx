import { Star } from "lucide-react";
import { cn } from "../utils/cn";

export default function StarRating({ rating = 5, className = "" }) {
  return (
    <div className={cn("flex items-center gap-1", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "h-4 w-4",
            index < Math.round(rating)
              ? "fill-accent text-accent"
              : "fill-transparent text-ink/20"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
