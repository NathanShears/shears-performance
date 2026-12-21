import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactForm, ContactFormWithLink } from "@/components/contact-form";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

const { contact, contactDetails } = site;


export const metadata: Metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Contact" path={routes.contact} />
      <PageHero
        eyebrow={contact.hero.eyebrow}
        title={contact.hero.title}
        intro={contact.hero.intro}
      >
        <a
          href={contactDetails.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--accent"
          style={{ marginTop: 26 }}
        >
          <WhatsAppIcon size={17} color="#0E2755" />
          {contact.hero.whatsappCta}
        </a>
      </PageHero>

      <section className="container contactGrid">
        <div>
          <h2 className="display contactNext__title">{contact.next.title}</h2>
          <ol className="contactNext">
            {contact.next.steps.map((step, i) => (
              <li key={step.lead} className="contactNext__item">
                <span className="display contactNext__num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="contactNext__lead">{step.lead}</h3>
                  <p className="contactNext__body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <h2 className="display contactNext__title contactNext__title--second">
            {contact.details.title}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {contact.details.items.map((item) => (
              <div key={item.label} className="contactRow">
                <span className="contactRow__icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <div className="contactRow__label">{item.label}</div>
                  <div className="contactRow__value">{contactDetails[item.valueKey]}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="contactWhere">
            <Icon name="pin" size={18} />
            <span>{contactDetails.location}</span>
          </p>
        </div>

        <div className="contactFormCard">
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithLink />
          </Suspense>
          <p className="contactFormCard__alt">
            {contact.whatsappLine.before}{" "}
            <a
              href={contactDetails.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.whatsappLine.label}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
