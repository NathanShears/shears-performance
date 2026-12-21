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
      <PageHero {...who.hero}>
        <div className="heroBand__actions">
          <Link href={who.closing.action.href} className="btn btn--accent">
            {who.closing.action.label}
          </Link>
        </div>
      </PageHero>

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
          </div>
          <ul className="challengeBand__list">
            {who.challenges.items.map((item) =>
              item === who.challenges.anxietyLink.item ? (
                <li key={item} className="display">
                  <Link
                    href={who.challenges.anxietyLink.href}
                    className="challengeBand__link"
                  >
                    {item}
                    <span className="challengeBand__more">
                      {who.challenges.anxietyLink.label}
                    </span>
                  </Link>
                </li>
              ) : (
                <li key={item} className="display">
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="container whoProof">
        <figure className="whoProof__figure">
          <blockquote className="whoProof__quote display">
            {who.proof.quote}
          </blockquote>
          <figcaption className="whoProof__caption">
            <strong>{who.proof.name}</strong>, {who.proof.role}.
          </figcaption>
        </figure>
        <div className="whoProof__action">
          <Link href={who.proof.link.href} className="btn btn--outline btn--arrow">
            {who.proof.link.label}
            <svg
              className="btn__arrow"
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </Link>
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
