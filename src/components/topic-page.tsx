import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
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
  /** The newer section styles, being moved across one page at a time. */
  restyled?: boolean;
};

/** The layout shared by the pages about one thing that gets in the way. */
export function TopicPage({ topic, name, path, restyled }: Props) {
  const book = site.topicBook;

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
      </PageHero>

      <section className="container topicFeels">
        <h2 className="sectionTitle">{topic.feels.title}</h2>
        <p className="prose">{topic.feels.body}</p>
        <ul className={restyled ? "topicFeels__list" : "topicFeels__cards"}>
          {topic.feels.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="container topicBlock">
        <div className={restyled ? "panel dark topicWhy" : "panel dark"}>
          {restyled && (
            <div aria-hidden="true">
              <div className="topicWhy__blade" />
              <div className="topicWhy__stripe" />
            </div>
          )}
          <h2 className="sectionTitle sectionTitle--wide">{topic.why.title}</h2>
          <p className="topicBlock__lead">{topic.why.body}</p>
        </div>
      </section>

      {restyled ? (
        <section className="container topicBlock topicBlock--last">
          <div className="topicNext">
            <div>
              <h2 className="sectionTitle">{topic.cta.title}</h2>
              <p className="topicNext__body">{topic.cta.body}</p>
            </div>
            <Link href={book.action.href} className="btn btn--navy">
              {book.action.label}
            </Link>
          </div>
          <p className="topicNext__safety">{topic.cta.safety}</p>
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
