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

export const metadata: Metadata = pageMetadata("how");

const { how } = site;
const { pricing, services } = how;

export default function HowIHelpPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Services and prices" path={routes.how} />
      {/* The accordion renders every one of these Q&As in the DOM, which is
          what makes the page eligible for the FAQ rich result. */}
      <FaqStructuredData items={how.faq.items} path={routes.how} />
      <PageHero {...how.hero} />

      {/* ------------------------------------------------------ services */}
      <section className="container section">
        <h2 className="sectionTitle" style={{ marginBottom: 28 }}>
          {services.title}
        </h2>
        <ul className="ruled">
          {services.items.map((service) => (
            <li key={service.title} className="ruled__row">
              <h3 className="ruled__title">{service.title}</h3>
              <p className="ruled__body">{service.body}</p>
            </li>
          ))}
          <li className="ruled__row">
            <h3 className="ruled__title">{services.other.title}</h3>
            <div>
              <p className="ruled__body" style={{ marginBottom: 14 }}>
                {services.other.body}
              </p>
              <Link href={services.other.action.href} className="textLink">
                {services.other.action.label}
              </Link>
            </div>
          </li>
        </ul>
      </section>

      {/* ------------------------------------------------------- pricing */}
      <section id="prices" className="container section--flush-top section">
        <h2 className="sectionTitle" style={{ marginBottom: 18 }}>
          {pricing.title}
        </h2>
        <p className="priceLead">{pricing.lead}</p>
        <p className="subtle" style={{ margin: "10px 0 30px" }}>
          {pricing.introNote}
        </p>

        <div className="priceFree">
          <div className="priceFree__name">
            <span>{pricing.discovery.name}</span>
            <span className="priceFree__price">{pricing.discovery.price}</span>
            <span className="priceFree__body">{pricing.discovery.body}</span>
          </div>
          <Link
            href={pricing.discovery.action.href}
            className="btn btn--accent btn--sm"
          >
            {pricing.discovery.action.label}
          </Link>
        </div>

        <div className="priceCards">
          <article className="priceCard">
            <h3 className="priceCard__name">{pricing.single.name}</h3>
            <div className="priceCard__priceRow">
              <span className="priceCard__price">{pricing.single.price}</span>
              <span className="priceCard__unit">{pricing.single.unit}</span>
            </div>
            <p className="priceCard__body">{pricing.single.body}</p>
            <Link href={pricing.singleAction.href} className="btn btn--navy btn--sm">
              {pricing.singleAction.label}
            </Link>
          </article>

          <article className="priceCard priceCard--block dark">
            <h3 className="priceCard__name">{pricing.block.name}</h3>
            <div className="priceCard__priceRow">
              <span className="priceCard__price">{pricing.block.price}</span>
              <span className="priceCard__unit">{pricing.block.unit}</span>
            </div>
            <p className="priceCard__saving">{pricing.block.saving}</p>
            <p className="priceCard__body">{pricing.block.body}</p>
            <p className="priceCard__refund">{pricing.block.refund}</p>
            <Link href={pricing.blockAction.href} className="btn btn--accent btn--sm">
              {pricing.blockAction.label}
            </Link>
          </article>
        </div>

        <ul className="ledger">
          {pricing.others.map((item) => (
            <li key={item.name} className="ledger__row">
              <h3 className="ledger__name">{item.name}</h3>
              <p className="ledger__body">{item.body}</p>
              <span className="ledger__price">{item.price}</span>
            </li>
          ))}
        </ul>

        <p className="prose" style={{ marginTop: 28 }}>
          {pricing.practicalities}
        </p>
      </section>

      {/* ------------------------------------------- first session + terms */}
      <section className="container section--flush-top section">
        <div className="duo">
          <div className="duo__item">
            <h2 className="duo__title">{pricing.firstSession.title}</h2>
            <p className="duo__body">{pricing.firstSession.body}</p>
          </div>
          <div className="duo__item">
            <h2 className="duo__title">{pricing.terms.title}</h2>
            <ul className="terms">
              {pricing.terms.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- faq */}
      <section className="container container--narrow section--flush-top section">
        <h2 className="sectionTitle" style={{ marginBottom: 28 }}>
          {how.faq.title}
        </h2>
        <FaqAccordion items={how.faq.items} />
      </section>
    </>
  );
}
