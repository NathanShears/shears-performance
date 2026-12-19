import type { Metadata } from "next";
import Link from "next/link";

import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import {
  BreadcrumbStructuredData,
  FaqStructuredData,
} from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("local");

const { local } = site;

export default function LocalPage() {
  return (
    <>
      <BreadcrumbStructuredData
        name="Sport psychology in Andover and Portsmouth"
        path={routes.local}
      />
      <FaqStructuredData items={local.faq.items} path={routes.local} />
      <PageHero {...local.hero}>
        <Link href={local.book.action.href} className="btn btn--accent">
          {local.book.action.label}
        </Link>
      </PageHero>

      <section className="container section">
        <h2 className="sectionTitle" style={{ marginBottom: 28 }}>
          {local.where.title}
        </h2>
        <ul className="ruled">
          {local.where.items.map((item) => (
            <li key={item.title} className="ruled__row">
              <h3 className="ruled__title">{item.title}</h3>
              <p className="ruled__body">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section--flush-top section">
        <div className="duo">
          <div className="duo__item">
            <h2 className="duo__title">{local.who.title}</h2>
            <p className="duo__body">{local.who.body}</p>
            <Link href={local.who.link.href} className="textLink">
              {local.who.link.label}
            </Link>
          </div>
          <div className="duo__item">
            <h2 className="duo__title">{local.firstSession.title}</h2>
            <p className="duo__body">{local.firstSession.body}</p>
          </div>
          <div className="duo__item">
            <h2 className="duo__title">{local.prices.title}</h2>
            <p className="duo__body">{local.prices.body}</p>
            <Link href={local.prices.link.href} className="textLink">
              {local.prices.link.label}
            </Link>
          </div>
          <div className="duo__item">
            <h2 className="duo__title">{local.book.title}</h2>
            <p className="duo__body">{local.book.body}</p>
            <Link href={local.book.action.href} className="btn btn--navy btn--sm">
              {local.book.action.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="container container--narrow section--flush-top section">
        <h2 className="sectionTitle" style={{ marginBottom: 28 }}>
          {local.faq.title}
        </h2>
        <FaqAccordion items={local.faq.items} />
      </section>
    </>
  );
}
