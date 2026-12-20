import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { FaqAccordion } from '@/components/faq-accordion';
import { Heading } from '@/components/heading';
import { Marquee } from '@/components/marquee';
import { FaqStructuredData } from '@/components/structured-data';
import { routes, site } from '@/content/site';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = pageMetadata('home');

const { home } = site;

export default function HomePage() {
  const {
    hero,
    whoPreview,
    howPreview,
    aboutPreview,
    localPreview,
    faq,
    cta,
  } = home;

  return (
    <>
      <FaqStructuredData items={home.faq.items} path={routes.home} />

      {/* ---------------------------------------------------------- hero */}
      <section className="heroBand">
        <div aria-hidden="true" className="heroBand__art">
          <div className="homeHero__blade" />
          <div className="homeHero__stripe" />
          <div className="homeHero__wash" />
        </div>

        <div className="container homeHero__grid">
          <div className="homeHero__copy">
            <Heading value={hero.title} className="display homeHero__title" />

            <p className="homeHero__lead">{hero.lead}</p>

            <p className="homeHero__intro">{hero.intro}</p>

            <div className="homeHero__actions">
              <Link href={hero.primaryCta.href} className="btn btn--accent">
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="btn btn--ghostLight"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>

            <div className="homeHero__quotes">
              <p className="homeHero__quotesLabel">{hero.quotesLabel}</p>
              <div className="homeHero__quoteList">
                {hero.quotes.map((quote) => (
                  <figure key={quote.name} className="homeHero__quote">
                    <blockquote className="homeHero__quoteText">
                      &ldquo;{quote.text}&rdquo;
                    </blockquote>
                    <figcaption className="homeHero__quoteWho">
                      {quote.name}, {quote.role}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <Link
                href={hero.quotesLink.href}
                className="btn btn--ghostAccent btn--sm homeHero__quotesLink"
              >
                {hero.quotesLink.label}
              </Link>
            </div>
          </div>

          <div className="homeHero__media">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              width={1200}
              height={1160}
              className="homeHero__portrait"
              priority
            />
          </div>
        </div>

        <Marquee words={home.marquee} />
      </section>

      {/* -------------------------------------------------- who I help */}
      <section
        className="container"
        style={{ padding: '90px var(--gutter) 20px' }}
      >
        <div className="sectionHead">
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              {whoPreview.eyebrow}
            </div>
            <h2 className="display sectionHead__title">{whoPreview.title}</h2>
          </div>
          <Link href={whoPreview.link.href} className="arrowLink">
            {whoPreview.link.label}
          </Link>
        </div>

        <ul className="whoList">
          {whoPreview.cards.map((card) => (
            <li key={card.title}>
              <h3 className="display">{card.title}</h3>
              <p>{card.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* -------------------------------------------------- how I help */}
      <section className="howSplit">
        {howPreview.image && (
          <div className="howSplit__photo">
            <Image
              src={howPreview.image.src}
              alt={howPreview.image.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        )}
        <div className="howSplit__copy">
          <h2 className="display howSplit__title">{howPreview.eyebrow}</h2>
          <p className="howSplit__lede">{howPreview.title}</p>
          <ul className="howSplit__list">
            {howPreview.items.map((item) => (
              <li key={item.title}>
                <h3 className="display">{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <Link href={howPreview.cta.href} className="btn btn--accent">
            {howPreview.cta.label}
          </Link>
        </div>
      </section>

      {/* ------------------------------------ about + testimonial teaser */}
      <section
        className="container grid grid--2"
        style={{ padding: '70px var(--gutter) 40px', gap: 24 }}
      >
        <div className="teaserCard">
          <div className="eyebrow" style={{ marginBottom: 16 }}>
            {aboutPreview.eyebrow}
          </div>
          <h2 className="display teaserCard__title">{aboutPreview.title}</h2>
          <p className="teaserCard__body">{aboutPreview.body}</p>
          <Link
            href={aboutPreview.link.href}
            className="arrowLink"
            style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
          >
            {aboutPreview.link.label}
          </Link>
        </div>

        <div className="quoteCard">
          <div className="eyebrow eyebrow--onNavy" style={{ marginBottom: 16 }}>
            {localPreview.eyebrow}
          </div>
          <h2 className="display teaserCard__title" style={{ color: 'var(--cream)' }}>
            {localPreview.title}
          </h2>
          <p className="quoteCard__quote" style={{ fontSize: 17, marginBottom: 24 }}>
            {localPreview.body}
          </p>
          <div className="quoteCard__foot">
            <Link
              href={localPreview.link.href}
              className="btn btn--ghostAccent btn--sm"
            >
              {localPreview.link.label}
            </Link>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- faq */}
      <section
        className="container container--narrow"
        style={{ padding: '70px var(--gutter) 10px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: 38 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>
            {faq.eyebrow}
          </div>
          <h2 className="display sectionTitle">{faq.title}</h2>
        </div>

        <FaqAccordion items={faq.items} />

        <div
          style={{ display: 'flex', justifyContent: 'center', marginTop: 26 }}
        >
          <Link
            href={faq.link.href}
            className="arrowLink arrowLink--accentHover"
          >
            {faq.link.label}
          </Link>
        </div>
      </section>

      {/* ----------------------------------------------------------- cta */}
      <section
        className="container"
        style={{ padding: '30px var(--gutter) 76px' }}
      >
        <div className="ctaBand">
          <div aria-hidden="true" className="ctaBand__blade" />
          <div aria-hidden="true" className="ctaBand__stripe" />
          <div className="ctaBand__copy">
            <Heading
              value={cta.title}
              as="h2"
              className="display ctaBand__title"
            />
            <p className="ctaBand__body">{cta.body}</p>
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Link href={cta.action.href} className="btn btn--accent">
              {cta.action.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
