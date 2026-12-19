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
      <section className="container" style={{ padding: "20px var(--gutter)" }}>
        <div className="grid grid--2">
          {services.items.map((service, index) => (
            <article key={service.title} className="serviceCard">
              <div className="serviceCard__head">
                <span className="display serviceCard__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="display serviceCard__title">{service.title}</h2>
              </div>
              <p className="serviceCard__body">{service.body}</p>
            </article>
          ))}
          <article className="serviceCard serviceCard--dark">
            <div className="serviceCard__head">
              <span className="display serviceCard__number">04</span>
              <h2 className="display serviceCard__title">{services.other.title}</h2>
            </div>
            <p className="serviceCard__body">{services.other.body}</p>
            <Link
              href={services.other.action.href}
              className="btn btn--accent btn--sm"
              style={{ alignSelf: "flex-start", marginTop: 18 }}
            >
              {services.other.action.label}
            </Link>
          </article>
        </div>
      </section>

      {/* ------------------------------------------------------- pricing */}
      <section
        id="prices"
        className="container"
        style={{ padding: "70px var(--gutter) 20px" }}
      >
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 className="display sectionTitle sectionTitle--lg">{pricing.title}</h2>
          <p className="closing__body" style={{ margin: "14px auto 6px" }}>
            {pricing.lead}
          </p>
          <p className="planCard__note" style={{ margin: 0 }}>
            {pricing.introNote}
          </p>
        </div>

        <div className="grid grid--3" style={{ alignItems: "stretch" }}>
          <article className="planCard">
            <div className="planCard__name">{pricing.discovery.name}</div>
            <div className="planCard__priceRow">
              <span className="display planCard__price">{pricing.discovery.price}</span>
            </div>
            <p className="planCard__body">{pricing.discovery.body}</p>
            <Link
              href={pricing.discovery.action.href}
              className="btn btn--outline btn--block btn--sm"
              style={{ marginTop: "auto" }}
            >
              {pricing.discovery.action.label}
            </Link>
          </article>

          <article className="planCard">
            <div className="planCard__name">{pricing.single.name}</div>
            <div className="planCard__priceRow">
              <span className="display planCard__price">{pricing.single.price}</span>
              <span className="planCard__unit" style={{ color: "var(--muted)" }}>
                {pricing.single.unit}
              </span>
            </div>
            <p className="planCard__body">{pricing.single.body}</p>
            <Link
              href={pricing.singleAction.href}
              className="btn btn--outline btn--block btn--sm"
              style={{ marginTop: "auto" }}
            >
              {pricing.singleAction.label}
            </Link>
          </article>

          <article className="planCard planCard--featured">
            <div className="planCard__name">{pricing.block.name}</div>
            <div className="planCard__priceRow">
              <span className="display planCard__price">{pricing.block.price}</span>
              <span className="planCard__unit">{pricing.block.unit}</span>
            </div>
            <p className="planCard__saving">{pricing.block.saving}</p>
            <p className="planCard__body">{pricing.block.body}</p>
            <p className="planCard__note" style={{ color: "var(--on-navy-muted)" }}>
              {pricing.block.refund}
            </p>
            <Link
              href={pricing.blockAction.href}
              className="btn btn--accent btn--block btn--sm"
              style={{ marginTop: "auto" }}
            >
              {pricing.blockAction.label}
            </Link>
          </article>
        </div>

        <div className="grid grid--2" style={{ marginTop: 18 }}>
          {pricing.others.map((item) => (
            <article key={item.name} className="planCard planCard--row">
              <div>
                <div className="planCard__name" style={{ marginBottom: 8 }}>
                  {item.name}
                </div>
                <p className="planCard__body" style={{ margin: 0 }}>
                  {item.body}
                </p>
              </div>
              <span className="display planCard__priceSmall">{item.price}</span>
            </article>
          ))}
        </div>

        <p className="closing__body" style={{ margin: "28px auto 0", textAlign: "center" }}>
          {pricing.practicalities}
        </p>
      </section>

      {/* ------------------------------------------- first session + terms */}
      <section className="container" style={{ padding: "50px var(--gutter) 20px" }}>
        <div className="grid grid--2" style={{ alignItems: "stretch" }}>
          <div className="teaserCard">
            <h2 className="display teaserCard__title">{pricing.firstSession.title}</h2>
            <p className="teaserCard__body" style={{ marginBottom: 0 }}>
              {pricing.firstSession.body}
            </p>
          </div>
          <div className="panel" style={{ padding: "40px 36px" }}>
            <h2 className="display panel__title" style={{ fontSize: 26, marginBottom: 14 }}>
              {pricing.terms.title}
            </h2>
            <div>
              {pricing.terms.items.map((item) => (
                <div key={item} className="ruledItem">
                  <span aria-hidden="true" className="ruledItem__marker" />
                  <span className="ruledItem__label" style={{ fontSize: 15 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- faq */}
      <section
        className="container container--narrow"
        style={{ padding: "70px var(--gutter) 40px" }}
      >
        <div style={{ textAlign: "center", marginBottom: 38 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>
            {how.faq.eyebrow}
          </div>
          <h2 className="display sectionTitle">{how.faq.title}</h2>
        </div>
        <FaqAccordion items={how.faq.items} />
      </section>
    </>
  );
}
