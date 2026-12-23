import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { ReviewQuote } from "@/components/review-quote";
import {
  BreadcrumbStructuredData,
  FaqStructuredData,
} from "@/components/structured-data";
import { site } from "@/content/site";

type Props = {
  topic:
    | typeof site.anxiety
    | typeof site.confidence
    | typeof site.motivation
    | typeof site.focus;
  /** Breadcrumb name. */
  name: string;
  path: string;
  review: Parameters<typeof ReviewQuote>[0]["review"];
};

/** The layout shared by the pages about one thing that gets in the way. */
export function TopicPage({ topic, name, path, review }: Props) {
  return (
    <>
      <BreadcrumbStructuredData
        name={name}
        path={path}
      />
      <FaqStructuredData items={topic.faq.items} path={path} />
      <PageHero {...topic.hero}>
        <Link href={topic.book.action.href} className="btn btn--accent">
          {topic.book.action.label}
        </Link>
      </PageHero>

      <section className="container" style={{ padding: "50px var(--gutter) 20px" }}>
        <div className="grid grid--2">
          <div>
            <h2 className="sectionTitle" style={{ marginBottom: 16 }}>
              {topic.feels.title}
            </h2>
            <p className="prose" style={{ marginBottom: 14 }}>
              {topic.feels.body}
            </p>
            <ul className="points points--single">
              {topic.feels.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="sectionTitle" style={{ marginBottom: 16 }}>
              {topic.why.title}
            </h2>
            <p className="prose prose--lg">{topic.why.body}</p>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "20px var(--gutter)" }}>
        <div className="panel dark">
          <h2 className="sectionTitle sectionTitle--wide" style={{ marginBottom: 12 }}>
            {topic.help.title}
          </h2>
          <p style={{ marginBottom: 24 }}>{topic.help.body}</p>
          <ul className="points">
            {topic.help.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: 24 }}>{topic.help.note}</p>
        </div>
      </section>

      <ReviewQuote review={review} />

      <section className="container" style={{ padding: "20px var(--gutter)" }}>
        <div className="grid grid--2">
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{topic.other.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{topic.other.body}</p>
          </div>
          <div className="panel" style={{ padding: "34px 32px" }}>
            <h2 className="display panel__title" style={{ fontSize: 24, marginBottom: 12 }}>{topic.book.title}</h2>
            <p className="serviceCard__body" style={{ marginBottom: 14 }}>{topic.book.body}</p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
              <Link href={topic.book.action.href} className="btn btn--navy btn--sm">
                {topic.book.action.label}
              </Link>
              <ArrowLink
                href={topic.book.secondary.href}
                label={topic.book.secondary.label}
              />
            </p>
          </div>
        </div>
      </section>

      <section className="container container--narrow" style={{ padding: "40px var(--gutter)" }}>
        <h2 className="display sectionTitle" style={{ marginBottom: 28 }}>
          {topic.faq.title}
        </h2>
        <FaqAccordion items={topic.faq.items} />
      </section>
    </>
  );
}
