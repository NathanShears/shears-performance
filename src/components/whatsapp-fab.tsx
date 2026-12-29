"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { routes, site } from "@/content/site";
import { ArrowRightIcon, WhatsAppIcon } from "./icons";

/* Kept outside the component so the peek plays once per page load, even
   though the button unmounts on the contact page. Nothing is stored. */
let hasPeeked = false;

/** Phones and tablets: WhatsApp sits in the top bar, clear of the badge.
    CSS shows either this or the floating button, never both. */
export function WhatsAppHeaderButton() {
  const pathname = usePathname();
  const [peek] = useState(() => !hasPeeked);
  if (pathname.startsWith(routes.contact)) return null;

  return (
    <div className="headerWa">
      <a
        href={site.contactDetails.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="headerWa__button"
        aria-label={site.whatsappFab.ariaLabel}
      >
        <WhatsAppIcon />
      </a>
      {peek && (
        <a
          href={site.contactDetails.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fab__label headerWa__peek"
          aria-hidden="true"
          tabIndex={-1}
          onAnimationEnd={() => {
            hasPeeked = true;
          }}
        >
          {site.whatsappFab.label}
          <ArrowRightIcon />
        </a>
      )}
    </div>
  );
}

/** Hidden on the contact page, which already leads with a WhatsApp CTA. */
export function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname.startsWith(routes.contact)) return null;

  return (
    <div className="fab">
      {/* Mouse-only extra: the round button below is the accessible link. */}
      <a
        href={site.contactDetails.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fab__pop"
        aria-hidden="true"
        tabIndex={-1}
      >
        <span className="fab__card">
          <strong>{site.whatsappFab.popTitle}</strong>
          <span>{site.whatsappFab.popBody}</span>
          <span className="fab__cardAction">
            {site.whatsappFab.popAction}
            <ArrowRightIcon />
          </span>
        </span>
      </a>
      <a
        href={site.contactDetails.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fab__label"
        aria-hidden="true"
        tabIndex={-1}
      >
        {site.whatsappFab.label}
        <ArrowRightIcon />
      </a>
      <a
        href={site.contactDetails.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fab__button"
        aria-label={site.whatsappFab.ariaLabel}
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
