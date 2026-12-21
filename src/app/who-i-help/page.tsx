import Link from "next/link";
import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

const { who } = site;


export const metadata: Metadata = pageMetadata("who");

export default function WhoIHelpPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Who I help" path={routes.who} />
      <PageHero {...who.hero} />

      <section className="container whoTilesWrap">
        <ul className="whoTiles">
          {who.cards.map((card) => (
            <li key={card.title} className="whoTiles__item">
              <h2 className="whoTiles__title display">{card.title}</h2>
              <p className="whoTiles__body">{card.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="challengeBand">
        <div className="container challengeBand__inner">
          <div className="challengeBand__intro">
            <h2 className="display challengeBand__title">
              The things that get in the way
            </h2>
            <p className="challengeBand__lede">
              Examples of what we could work on together.
            </p>
            <Link href={who.challenges.anxietyLink.href} className="btn btn--accent btn--sm">
              {who.challenges.anxietyLink.label.replace(" \u2192", "")}
            </Link>
          </div>
          <ul className="challengeBand__list">
            {who.challenges.items.map((item) => (
              <li key={item} className="display">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container" style={{ padding: "56px var(--gutter) 40px", textAlign: "center" }}>
        <h2 className="display closing__title">{who.closing.title}</h2>
        <p className="closing__body">{who.closing.body}</p>
        <Link href={who.closing.action.href} className="btn btn--navy">
          {who.closing.action.label}
        </Link>
      </section>
    </>
  );
}
