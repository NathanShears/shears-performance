import type { Metadata } from "next";

import { TopicPage } from "@/components/topic-page";
import { reviews, routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("confidence");

export default function ConfidencePage() {
  return (
    <TopicPage
      topic={site.confidence}
      name="Confidence in sport"
      path={routes.confidence}
      review={reviews.francis}
    />
  );
}
