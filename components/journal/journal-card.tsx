"use client";
import type { JournalEntry } from "@/types";
import { cn } from "@/lib/utils";

type Props = {
  entry: JournalEntry | null;
  width: number;
  dim?: boolean;
  dateLabel?: string;
  onViewFull?: () => void;
};

export default function JournalCard({
  entry,
  width,
  dim,
  dateLabel,
  onViewFull,
}: Props) {
  const imageSrc = entry?.imageUrl || "/open-journal.png";
  const title =
    dateLabel || (entry ? new Date(entry.date).toDateString() : "—");
  const desc = entry?.description || "No content for this day.";
  const categories = entry?.categories || [];
  const rating = typeof entry?.rating === "number" ? entry!.rating : 0;

  return (
    <div
      className={cn(
        "shrink-0 overflow-hidden rounded-xl bg-background shadow-xl",
        dim ? "opacity-50 pointer-events-none" : "opacity-100"
      )}
      style={{ width, minWidth: width }}
      aria-hidden={dim}
    >
      <div className="relative">
        <img
          src={imageSrc || "/placeholder.svg"}
          alt={entry?.title || "Journal"}
          className="h-56 w-full object-cover sm:h-64"
          crossOrigin="anonymous"
          draggable={false}
        />
      </div>
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {categories.slice(0, 3).map((c) => (
              <span
                key={c}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-700"
                title={c}
                aria-label={c}
              >
                {c.charAt(0).toUpperCase()}
              </span>
            ))}
          </div>
          <div
            className="text-amber-500"
            aria-label={`Rating ${Math.round(rating)} out of 5`}
          >
            {renderStars(rating)}
          </div>
        </div>
        <h3 className="mb-1 text-base font-semibold text-foreground">
          {title}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {desc}
        </p>
        <button
          type="button"
          onClick={onViewFull}
          className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          View full Post
        </button>
      </div>
    </div>
  );
}

function renderStars(rating: number) {
  const r = Math.max(0, Math.min(5, Math.round(rating)));
  return "★".repeat(r) + "☆".repeat(5 - r);
}
