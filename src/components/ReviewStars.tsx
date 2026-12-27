export function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-4 w-4 ${filled ? "text-crimson" : "text-steel/40"}`}
      fill="currentColor"
    >
      <path d="M10 1.6 12.4 7l5.9.5-4.5 3.8 1.4 5.7L10 14.6 4.8 17l1.4-5.7L1.7 7.5 7.6 7 10 1.6Z" />
    </svg>
  );
}

export function StarRating({ rating, label }: { rating: number; label: string }) {
  const filledCount = Math.round(rating);

  return (
    <div className="flex items-center gap-1" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} filled={index < filledCount} />
      ))}
    </div>
  );
}
