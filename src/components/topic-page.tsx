import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowLink } from "@/components/arrow-link";
import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { ThoughtBubbles } from "@/components/thought-bubbles";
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
  /**
   * Thoughts shown as speech bubbles. Passing them turns on the newer page
   * styles, which are being moved across one page at a time.
   */
  thoughts?: {
    title: string;
    items: readonly { says: string; behind: string }[];
  };
  /** A page's own middle section. Also turns on the newer styles. */
  children?: ReactNode;
};

/** The layout shared by the pages about one thing that gets in the way. */
export function TopicPage({
  topic,
  name,
  path,
  thoughts,
  children,
}: Props) {
  const book = site.topicBook;
  const restyled = Boolean(thoughts || children);

  return (
    <>
      <BreadcrumbStructuredData
        name={name}
        path={path}
      />
      <PageHero {...topic.hero} titleClassName="heroBand__title--stack">
        <div className="heroBand__actions">
          <Link href={book.action.href} className="btn btn--accent">
            {book.action.label}
          </Link>
        </div>
        {restyled && (
          <figure className="topicHero__card">
            <Image
              src={site.about.portrait.src}
              alt={site.about.portrait.alt}
              width={360}
              height={348}
              sizes="(max-width: 900px) 56px, 200px"
              priority
            />
            <figcaption>
              <strong>Nathan Shears</strong>
              <span>{site.meta.jobTitle}</span>
            </figcaption>
          </figure>
        )}
      </PageHero>

      {children ? (
        <section className="container topicFeels">{children}</section>
      ) : thoughts ? (
        <section className="container topicFeels">
          <h2 className="sectionTitle topicThoughts__title">{thoughts.title}</h2>
          <ThoughtBubbles items={thoughts.items} />
        </section>
      ) : (
        <section className="container topicFeels">
          <h2 className="sectionTitle">{topic.feels.title}</h2>
          <p className="prose">{topic.feels.body}</p>
          <ul className="topicFeels__cards">
            {topic.feels.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="container topicBlock">
        <div className={restyled ? "panel dark topicWhy" : "panel dark"}>
          <h2 className="sectionTitle sectionTitle--wide">{topic.why.title}</h2>
          <p className="topicBlock__lead">{topic.why.body}</p>
        </div>
      </section>

      {restyled ? (
        <section className="container topicBlock topicBlock--last">
          <div className="topicNext">
            <h2 className="sectionTitle">{topic.cta.title}</h2>
            <p className="topicNext__body">{topic.cta.body}</p>
            <Link href={book.action.href} className="btn btn--navy">
              {book.action.label}
            </Link>
            <p className="topicNext__note">{book.note}</p>
            <p className="topicNext__safety">{topic.cta.safety}</p>
          </div>
        </section>
      ) : (
      <section className="container topicBlock topicBlock--last">
        <div className="topicCta">
          <h2 className="sectionTitle sectionTitle--wide">{topic.cta.title}</h2>
          <p className="topicCta__body">{topic.cta.body}</p>
          <p className="topicCta__actions">
            <Link href={book.action.href} className="btn btn--navy">
              {book.action.label}
            </Link>
            <ArrowLink href={book.secondary.href} label={book.secondary.label} />
          </p>
          <p className="topicCta__safety">{topic.cta.safety}</p>
        </div>
      </section>
      )}
    </>
  );
}
