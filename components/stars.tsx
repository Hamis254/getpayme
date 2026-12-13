import { formatRating } from "@/lib/format";

/** Visual stars with the rating announced as plain text for screen readers. */
export function Stars({ value, size = "text-lg" }: { value: number; size?: string }) {
  const rounded = Math.round(value);
  return (
    <span className={`inline-flex items-center gap-2 ${size}`}>
      <span aria-hidden="true" className="tracking-wider text-star">
        {"★".repeat(rounded)}
        <span className="text-line">{"★".repeat(5 - rounded)}</span>
      </span>
      <span className="sr-only">{formatRating(value)} out of 5</span>
    </span>
  );
}
