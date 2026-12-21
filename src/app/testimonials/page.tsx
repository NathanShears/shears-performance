import Link from "next/link";
import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

const { testimonials } = site;


export const metadata: Metadata = pageMetadata("testimonials");

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbStructuredData
        name="Reviews"
        path={routes.testimonials}
      />
      <PageHero {...testimonials.hero} titleClassName="heroBand__title--narrow" />

      <section className="container reviewWall">
        {testimonials.items.map((item, i) => (
          <figure
            key={item.name}
            className={`reviewCard reviewCard--${["navy", "amber", "sand", "navy"][i]}${i === 0 ? " reviewCard--lead" : ""}`}
          >
            {item.pull && (
              <p className="display reviewCard__pull">{item.pull}</p>
            )}
            <blockquote className="reviewCard__quote">{item.quote}</blockquote>
            <figcaption className="reviewCard__foot">
              <span className="display reviewCard__avatar" aria-hidden="true">
                {item.name.charAt(0)}
              </span>
              <span>
                <span className="reviewCard__name">{item.name}</span>
                <span className="reviewCard__role">{item.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="container reviewClosing">
        <h2 className="display closing__title">{testimonials.closing.title}</h2>
        <Link href={testimonials.closing.bookAction.href} className="btn btn--navy">
          {testimonials.closing.bookAction.label}
        </Link>
      </section>

      <section className="container reviewInvite">
        <p className="reviewInvite__text">
          <strong>{testimonials.leaveReview.title}</strong> {testimonials.leaveReview.body}{" "}
          <Link
            href={testimonials.leaveReview.action.href}
            className="reviewInvite__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {testimonials.leaveReview.action.label}
          </Link>
        </p>
      </section>
    </>
  );
}
