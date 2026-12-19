import type { Metadata } from "next";

import { MarkedText } from "@/components/marked-text";
import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("privacy");

const { privacy } = site;

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Privacy policy" path={routes.privacy} />
      <PageHero title={privacy.hero.title} intro={privacy.hero.intro} />

      <section className="container container--narrow section">
        <div className="policy">
          <p className="subtle">
            <MarkedText text={privacy.updated} />
          </p>
          {privacy.sections.map((section) => (
            <div key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>
                  <MarkedText text={paragraph} />
                </p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>
                      <MarkedText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
