import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

const { about } = site;

export const metadata: Metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <BreadcrumbStructuredData name="About" path={routes.about} />
      <PageHero {...about.hero} />

      <section className="container aboutGrid">
        <div className="aboutGrid__media">
          <Image
            src={about.portrait.src}
            alt={about.portrait.alt}
            width={1200}
            height={1160}
            className="aboutGrid__portrait"
          />
        </div>

        <div className="aboutGrid__text">
          <div className="aboutGrid__prose">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? "aboutGrid__lead display" : undefined}
                style={{ margin: 0 }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="statementBand">
        <div className="container">
          <p className="statementBand__text display">{about.statement}</p>
          {about.statementMore && (
            <p className="statementBand__more">{about.statementMore}</p>
          )}
        </div>
      </section>

      <section className="container aboutHow">
        <h2 className="display aboutHow__title">{about.howIWork.title}</h2>
        <ul className="howTiles">
          {about.howIWork.points.map((point) => (
            <li key={point.lead} className="howTiles__item">
              <h3 className="howTiles__lead display">{point.lead}</h3>
              <p className="howTiles__body">{point.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container aboutQuals">
        <h2 className="display aboutHow__title">{about.qualifications.title}</h2>
        <ul className="qualRow">
          {about.qualifications.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="aboutGrid__note">{about.qualifications.note}</p>
      </section>

      <section className="container" style={{ padding: "56px var(--gutter) 40px", textAlign: "center" }}>
        <h2 className="display closing__title">{about.closing.title}</h2>
        <p className="closing__body">{about.closing.body}</p>
        <Link href={about.closing.action.href} className="btn btn--navy">
          {about.closing.action.label}
        </Link>
      </section>
    </>
  );
}
