import type { Metadata } from "next";

import { TopicPage } from "@/components/topic-page";
import { reviews, routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("focus");

export default function FocusPage() {
  return (
    <TopicPage
      topic={site.focus}
      name="Focus and concentration in sport"
      path={routes.focus}
      review={reviews.ben}
    />
  );
}
