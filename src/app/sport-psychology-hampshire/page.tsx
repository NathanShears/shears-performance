import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { ReviewQuote } from "@/components/review-quote";
import {
  BreadcrumbStructuredData,
  FaqStructuredData,
} from "@/components/structured-data";
import { reviews, routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("local");

const { local } = site;

export default function LocalPage() {
  return (
    <>
      <BreadcrumbStructuredData
        name="Sport psychology in Hampshire"
        path={routes.local}
      />
      <FaqStructuredData items={local.faq.items} path={routes.local} />
      <PageHero {...local.hero}>
        <Link href={local.book.action.href} className="btn btn--accent">
          {local.book.action.label}
        </Link>
      </PageHero>

      <section className="container" style={{ padding: "50px var(--gutter) 20px" }}>
        <h2 className="display sectionTitle" style={{ marginBottom: 28 }}>
          {local.where.title}
        </h2>
        <div className="grid grid--2">
          {local.where.items.map((item) => (
            <article key={item.title} className="serviceCard">
              <h3 className="display serviceCard__title">{item.title}</h3>
              <p className="serviceCard__body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <ReviewQuote review={reviews.tom} />

      <section className="container" style={{ padding: "20px var(--gutter)" }}>
        <div className="grid grid--2">
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{local.who.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{local.who.body}</p>
            <ArrowLink href={local.who.link.href} label={local.who.link.label} />
          </div>
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{local.firstSession.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14, whiteSpace: "pre-line" }}>{local.firstSession.body}</p>
          </div>
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{local.prices.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{local.prices.body}</p>
            <ArrowLink href={local.prices.link.href} label={local.prices.link.label} />
          </div>
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{local.book.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{local.book.body}</p>
            <Link href={local.book.action.href} className="btn btn--navy btn--sm">
              {local.book.action.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="container container--narrow" style={{ padding: "40px var(--gutter)" }}>
        <h2 className="display sectionTitle" style={{ marginBottom: 28 }}>
          {local.faq.title}
        </h2>
        <FaqAccordion items={local.faq.items} />
      </section>
    </>
  );
}
