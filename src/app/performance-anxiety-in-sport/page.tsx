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

export const metadata: Metadata = pageMetadata("anxiety");

const { anxiety } = site;

export default function PerformanceAnxietyPage() {
  return (
    <>
      <BreadcrumbStructuredData
        name="Performance anxiety in sport"
        path={routes.anxiety}
      />
      <FaqStructuredData items={anxiety.faq.items} path={routes.anxiety} />
      <PageHero {...anxiety.hero}>
        <Link href={anxiety.book.action.href} className="btn btn--accent">
          {anxiety.book.action.label}
        </Link>
      </PageHero>

      <section className="container" style={{ padding: "50px var(--gutter) 20px" }}>
        <div className="grid grid--2">
          <div>
            <h2 className="sectionTitle" style={{ marginBottom: 16 }}>
              {anxiety.feels.title}
            </h2>
            <p className="prose" style={{ marginBottom: 14 }}>
              {anxiety.feels.body}
            </p>
            <ul className="points points--single">
              {anxiety.feels.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="sectionTitle" style={{ marginBottom: 16 }}>
              {anxiety.why.title}
            </h2>
            <p className="prose prose--lg">{anxiety.why.body}</p>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "20px var(--gutter)" }}>
        <div className="panel dark">
          <h2 className="sectionTitle sectionTitle--wide" style={{ marginBottom: 12 }}>
            {anxiety.help.title}
          </h2>
          <p style={{ marginBottom: 24 }}>{anxiety.help.body}</p>
          <ul className="points">
            {anxiety.help.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: 24 }}>{anxiety.help.note}</p>
        </div>
      </section>

      <ReviewQuote review={reviews.shaun} />

      <section className="container" style={{ padding: "20px var(--gutter)" }}>
        <div className="grid grid--2">
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{anxiety.other.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{anxiety.other.body}</p>
          </div>
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{anxiety.book.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{anxiety.book.body}</p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
              <Link href={anxiety.book.action.href} className="btn btn--navy btn--sm">
                {anxiety.book.action.label}
              </Link>
              <ArrowLink
                href={anxiety.book.secondary.href}
                label={anxiety.book.secondary.label}
              />
            </p>
          </div>
        </div>
      </section>

      <section className="container container--narrow" style={{ padding: "40px var(--gutter)" }}>
        <h2 className="display sectionTitle" style={{ marginBottom: 28 }}>
          {anxiety.faq.title}
        </h2>
        <FaqAccordion items={anxiety.faq.items} />
      </section>
    </>
  );
}
