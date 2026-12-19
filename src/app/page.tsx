import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { FaqAccordion } from '@/components/faq-accordion';
import { FaqStructuredData } from '@/components/structured-data';
import { routes, site } from '@/content/site';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = pageMetadata('home');

const { home } = site;

export default function HomePage() {
  const { hero, whoPreview, howPreview, aboutPreview, local, faq, cta } = home;

  return (
    <>
      <FaqStructuredData items={faq.items} path={routes.home} />

      {/* ---------------------------------------------------------- hero */}
      <section className="hero dark">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title">{hero.title}</h1>
            <p className="hero__lead">{hero.lead}</p>
            <p className="hero__intro">{hero.intro}</p>

            <div className="hero__actions">
              <Link href={hero.primaryCta.href} className="btn btn--accent">
                {hero.primaryCta.label}
              </Link>
              <Link href={hero.secondaryCta.href} className="btn btn--ghostLight">
                {hero.secondaryCta.label}
              </Link>
            </div>

            <div className="hero__quotes">
              <p className="hero__quotesLabel">{hero.quotesLabel}</p>
              <div className="hero__quoteList">
                {hero.quotes.map((quote) => (
                  <figure key={quote.name} className="miniQuote">
                    <blockquote className="miniQuote__text">
                      &ldquo;{quote.text}&rdquo;
                    </blockquote>
                    <figcaption className="miniQuote__who">
                      {quote.name}, {quote.role}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <Link
                href={hero.quotesLink.href}
                className="textLink hero__quotesLink"
              >
                {hero.quotesLink.label}
              </Link>
            </div>
          </div>

          <figure className="hero__visual">
            <div aria-hidden="true" className="hero__band" />
            <div className="hero__photoWrap">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                width={1200}
                height={1600}
                sizes="(max-width: 900px) 92vw, 440px"
                className="hero__photo"
                priority
              />
            </div>
            <figcaption className="hero__caption">{hero.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* -------------------------------------------------- who I help */}
      <section className="container section">
        <div className="sectionHead">
          <h2 className="sectionTitle sectionTitle--wide">{whoPreview.title}</h2>
          <Link href={whoPreview.link.href} className="textLink">
            {whoPreview.link.label}
          </Link>
        </div>

        <ul className="ruled">
          {whoPreview.cards.map((card) => (
            <li key={card.title} className="ruled__row">
              <h3 className="ruled__title">{card.title}</h3>
              <p className="ruled__body">{card.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* -------------------------------------------------- how I help */}
      <section className="container section--flush-top section">
        <div className="panel dark">
          <div className="panel__grid">
            <div>
              <h2 className="sectionTitle panel__title">{howPreview.title}</h2>
              <ul className="ruled">
                {howPreview.items.map((item) => (
                  <li key={item.title} className="ruled__row">
                    <h3 className="ruled__title">{item.title}</h3>
                    <p className="ruled__body">{item.body}</p>
                  </li>
                ))}
              </ul>
              <Link
                href={howPreview.cta.href}
                className="btn btn--accent panel__cta"
              >
                {howPreview.cta.label}
              </Link>
            </div>

            <Image
              src={howPreview.image.src}
              alt={howPreview.image.alt}
              width={900}
              height={1000}
              sizes="(max-width: 900px) 92vw, 420px"
              className="panel__photo"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------ about + local teaser */}
      <section className="container section--flush-top section">
        <div className="duo">
          <div className="duo__item">
            <h2 className="duo__title">{aboutPreview.title}</h2>
            <p className="duo__body">{aboutPreview.body}</p>
            <Link href={aboutPreview.link.href} className="textLink">
              {aboutPreview.link.label}
            </Link>
          </div>
          <div className="duo__item">
            <h2 className="duo__title">{local.title}</h2>
            <p className="duo__body">{local.body}</p>
            <Link href={local.link.href} className="textLink">
              {local.link.label}
            </Link>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- faq */}
      <section className="container container--narrow section--flush-top section">
        <h2 className="sectionTitle" style={{ marginBottom: 28 }}>
          {faq.title}
        </h2>
        <FaqAccordion items={faq.items} />
        <p style={{ marginTop: 22 }}>
          <Link href={faq.link.href} className="textLink">
            {faq.link.label}
          </Link>
        </p>
      </section>

      {/* ----------------------------------------------------------- cta */}
      <section className="container section--flush-top section">
        <div className="ctaBand">
          <div className="ctaBand__copy">
            <h2 className="ctaBand__title">{cta.title}</h2>
            <p className="ctaBand__body">{cta.body}</p>
          </div>
          <div className="ctaBand__action">
            <Link href={cta.action.href} className="btn btn--accent">
              {cta.action.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
