import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("testimonials");

const { testimonials } = site;

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Reviews" path={routes.testimonials} />
      <PageHero {...testimonials.hero} />

      <section className="container section">
        <div className="reviews">
          {testimonials.items.map((item) => (
            <figure key={item.name} className="review">
              <blockquote className="review__quote">{item.quote}</blockquote>
              <figcaption className="review__who">
                <span className="review__name">{item.name}</span>
                {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container section--flush-top section closing">
        <h2 className="closing__title">{testimonials.closing.title}</h2>
        <p className="closing__body">{testimonials.closing.body}</p>
        <Link
          href={testimonials.closing.action.href}
          className="btn btn--navy"
          target="_blank"
          rel="noopener noreferrer"
        >
          {testimonials.closing.action.label}
        </Link>
      </section>
    </>
  );
}
