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
        <div className="reviewInvite__card">
          <div>
            <h2 className="display reviewInvite__title">{testimonials.leaveReview.title}</h2>
            <p className="reviewInvite__text">{testimonials.leaveReview.body}</p>
          </div>
          <Link
            href={testimonials.leaveReview.action.href}
            className="btn btn--outline btn--sm btn--grow"
            target="_blank"
            rel="noopener noreferrer"
          >
            {testimonials.leaveReview.action.label}
          </Link>
        </div>
      </section>
    </>
  );
}
