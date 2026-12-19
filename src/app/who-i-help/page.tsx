import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("who");

const { who } = site;

export default function WhoIHelpPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Who I help" path={routes.who} />
      <PageHero {...who.hero} />

      <section className="container section">
        <ul className="ruled">
          {who.cards.map((card) => (
            <li key={card.title} className="ruled__row">
              <h2 className="ruled__title">{card.title}</h2>
              <p className="ruled__body">{card.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section--flush-top section">
        <div className="panel dark">
          <h2 className="sectionTitle sectionTitle--wide" style={{ marginBottom: 10 }}>
            {who.challenges.title}
          </h2>
          <p style={{ marginBottom: 28 }}>{who.challenges.note}</p>
          <ul className="points">
            {who.challenges.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: 28 }}>
            <Link href={who.challenges.anxietyLink.href} className="textLink">
              {who.challenges.anxietyLink.label}
            </Link>
          </p>
        </div>
      </section>

      <section className="container section--flush-top section closing">
        <h2 className="closing__title">{who.closing.title}</h2>
        <p className="closing__body">{who.closing.body}</p>
        <Link href={who.closing.action.href} className="btn btn--navy">
          {who.closing.action.label}
        </Link>
      </section>
    </>
  );
}
