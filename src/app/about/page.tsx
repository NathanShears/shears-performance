import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("about");

const { about } = site;

export default function AboutPage() {
  return (
    <>
      <BreadcrumbStructuredData name="About" path={routes.about} />
      <PageHero {...about.hero} />

      <section className="container section">
        <div className="aboutGrid">
          <div className="aboutGrid__media">
            <Image
              src={about.portrait.src}
              alt={about.portrait.alt}
              width={1200}
              height={1600}
              sizes="(max-width: 900px) 92vw, 440px"
              className="aboutGrid__photo"
            />
          </div>

          <div>
            <div className="prose prose--lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="aboutBlock">
              <h2 className="aboutBlock__title">{about.howIWork.title}</h2>
              <div className="prose">
                {about.howIWork.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="aboutBlock">
              <h2 className="aboutBlock__title">{about.qualifications.title}</h2>
              <ul className="points points--single">
                {about.qualifications.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="aboutGrid__actions">
              <Link href={about.actions.primary.href} className="btn btn--navy">
                {about.actions.primary.label}
              </Link>
              <Link href={about.actions.secondary.href} className="btn btn--outline">
                {about.actions.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
