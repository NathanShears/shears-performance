import type { Metadata } from "next";

import { TopicPage } from "@/components/topic-page";
import { reviews, routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("motivation");

export default function MotivationPage() {
  return (
    <TopicPage
      topic={site.motivation}
      name="Motivation in sport"
      path={routes.motivation}
      review={reviews.tom}
    />
  );
}
