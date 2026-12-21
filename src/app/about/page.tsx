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

        <div className="aboutGrid__quals">
          <h2 className="display aboutGrid__howTitle">{about.qualifications.title}</h2>
          <ul className="qualList">
            {about.qualifications.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="aboutGrid__note">{about.qualifications.note}</p>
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

          <div className="aboutGrid__how">
            <h2 className="display aboutGrid__howTitle">{about.howIWork.title}</h2>
            <ul className="howRows">
              {about.howIWork.points.map((point) => (
                <li key={point.lead} className="howRows__item">
                  <h3 className="howRows__lead display">{point.lead}</h3>
                  <p className="howRows__body">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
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
