import type { Metadata } from "next";

import { routes, site } from "@/content/site";

type PageKey = keyof typeof site.seo;

const ROUTE_FOR: Record<PageKey, string> = {
  home: routes.home,
  who: routes.who,
  how: routes.how,
  about: routes.about,
  testimonials: routes.testimonials,
  contact: routes.contact,
  local: routes.local,
  anxiety: routes.anxiety,
  confidence: routes.confidence,
  motivation: routes.motivation,
  focus: routes.focus,
  privacy: routes.privacy,
};

/**
 * Builds a page's metadata from `site.seo`. A page that sets its own
 * `openGraph` replaces the parent's wholesale (images included), which is why
 * the share image is repeated here rather than inherited from the layout.
 */
export function pageMetadata(key: PageKey): Metadata {
  const { title, description } = site.seo[key];
  const path = ROUTE_FOR[key];

  return {
    // `absolute` because the titles already end with the brand name.
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: key === "about" ? "profile" : "website",
      siteName: site.meta.name,
      locale: site.meta.locale,
      url: path,
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${site.meta.name}: sport and performance psychology`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
