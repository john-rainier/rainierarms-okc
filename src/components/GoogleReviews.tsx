import { getGoogleReviews } from "@/lib/google-reviews";

function StarIcon({ filled }: { filled: boolean }) {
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

function StarRating({ rating, label }: { rating: number; label: string }) {
  const filledCount = Math.round(rating);

  return (
    <div className="flex items-center gap-1" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} filled={index < filledCount} />
      ))}
    </div>
  );
}

export async function GoogleReviews() {
  const data = await getGoogleReviews();
  const ratingLabel = `${data.rating.toFixed(1)} out of 5 stars`;

  return (
    <section className="border-t border-hairline bg-graphite">
      <div className="container-pad py-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="kicker">Google Reviews</p>
            <h2 className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.4rem)]">
              Rated on the OKC floor
            </h2>
            <div className="mt-6 flex flex-wrap items-end gap-5">
              <p className="font-display text-[clamp(3rem,6vw,4.6rem)] leading-none tracking-tight">
                {data.rating.toFixed(1)}
              </p>
              <div>
                <StarRating rating={data.rating} label={ratingLabel} />
                <p className="mt-2 font-mono text-sm text-steel">
                  {data.reviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>
          <a
            className="btn btn-primary w-fit"
            href={data.googleMapsUri}
            target="_blank"
            rel="noreferrer"
          >
            Read All Reviews on Google
          </a>
        </div>

        {data.reviews.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {data.reviews.map((review) => (
              <blockquote
                key={`${review.authorName}-${review.relativeTime}-${review.text.slice(0, 24)}`}
                className="border border-hairline bg-charcoal p-6"
              >
                <StarRating
                  rating={review.rating}
                  label={`${review.rating} out of 5 stars`}
                />
                <p className="mt-4 text-sm leading-7 text-bone/85">&ldquo;{review.text}&rdquo;</p>
                <footer className="mt-5 border-t border-hairline pt-4">
                  <p className="font-display text-lg leading-tight">{review.authorName}</p>
                  {review.relativeTime ? (
                    <p className="kicker mt-2">{review.relativeTime}</p>
                  ) : null}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
