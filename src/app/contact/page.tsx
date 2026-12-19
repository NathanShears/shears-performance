import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("contact");

const { contact, contactDetails } = site;

export default function ContactPage() {
  return (
    <>
      <BreadcrumbStructuredData name="Contact" path={routes.contact} />
      <PageHero title={contact.hero.title} intro={contact.hero.intro}>
        <a
          href={contactDetails.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--accent"
        >
          <WhatsAppIcon size={17} color="#0A2049" />
          {contact.hero.whatsappCta}
        </a>
      </PageHero>

      <section className="container section">
        <div className="contactGrid">
          <div>
            <h2 className="sectionTitle" style={{ marginBottom: 22 }}>
              {contact.details.title}
            </h2>
            <div className="contactList">
              {contact.details.items.map((item) => (
                <div key={item.label} className="contactRow">
                  <span className="contactRow__icon">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <div>
                    <div className="contactRow__label">{item.label}</div>
                    <div className="contactRow__value">
                      {contactDetails[item.valueKey]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="formCard">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
