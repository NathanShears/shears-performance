import { ArrowLink } from "@/components/arrow-link";
import { routes, type Testimonial } from "@/content/site";

/**
 * One real review, set beside a call to action. Uses the review's `excerpt`
 * (a sentence lifted word for word) when it has one, otherwise the whole quote.
 */
export function ReviewQuote({ review }: { review: Testimonial }) {
  return (
    <section className="container reviewInline">
      <figure className="reviewInline__card">
        <blockquote className="display reviewInline__quote">
          &ldquo;{review.excerpt ?? review.quote}&rdquo;
        </blockquote>
        <figcaption className="reviewInline__who">
          <span>
            <strong>{review.name}</strong>, {review.role}
          </span>
          <ArrowLink href={routes.testimonials} label="Read more reviews" />
        </figcaption>
      </figure>
    </section>
  );
}
