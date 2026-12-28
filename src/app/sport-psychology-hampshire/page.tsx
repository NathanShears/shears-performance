import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { PageHero } from "@/components/page-hero";
import { PricingCards } from "@/components/pricing-cards";
import { ReviewQuote } from "@/components/review-quote";
import { BreadcrumbStructuredData } from "@/components/structured-data";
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
      <PageHero {...local.hero}>
        <div className="heroBand__actions">
          <Link href={local.book.action.href} className="btn btn--accent">
            {local.book.action.label}
          </Link>
        </div>
      </PageHero>

      <section className="container" style={{ padding: "50px var(--gutter) 20px" }}>
        <h2 className="display sectionTitle" style={{ marginBottom: 28 }}>
          {local.where.title}
        </h2>
        <ul className="whoTiles whoTiles--pair">
          {local.where.items.map((item) => (
            <li key={item.title} className="whoTiles__item">
              <h3 className="whoTiles__title display">{item.title}</h3>
              <p className="whoTiles__body">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ReviewQuote review={reviews.tom} />

      <section className="container howFirst">
        <div className="grid grid--2" style={{ alignItems: "stretch" }}>
          <div className="panel hantsWho">
            <h2 className="display hantsWho__title">{local.who.title}</h2>
            <p className="hantsWho__body">{local.who.body}</p>
            <Link href={local.who.link.href} className="btn btn--accent btn--sm">
              {local.who.link.label}
            </Link>
          </div>
          <div className="teaserCard">
            <h2 className="display teaserCard__title">{local.firstSession.title}</h2>
            <p className="teaserCard__body" style={{ marginBottom: 0, whiteSpace: "pre-line" }}>
              {local.firstSession.body}
            </p>
          </div>
        </div>
      </section>

      <section className="container howPrices">
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h2 className="display sectionTitle">{local.prices.title}</h2>
        </div>
        <PricingCards pricing={site.how.pricing} />
        <p className="prose" style={{ textAlign: "center", margin: "22px auto 8px" }}>
          {local.prices.teams}
        </p>
        <p style={{ textAlign: "center" }}>
          <ArrowLink href={local.prices.link.href} label={local.prices.link.label} />
        </p>
      </section>

      <section className="container topicBlock">
        <div className="topicNext">
          <h2 className="sectionTitle">{local.book.title}</h2>
          <p className="topicNext__body">{local.book.body}</p>
          <Link href={local.book.action.href} className="btn btn--navy">
            {local.book.action.label}
          </Link>
          <p className="topicNext__note">{site.topicBook.note}</p>
        </div>
      </section>
    </>
  );
}
