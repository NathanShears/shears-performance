import type { Metadata } from "next";

import { TopicPage } from "@/components/topic-page";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("anxiety");

export default function PerformanceAnxietyPage() {
  return (
    <TopicPage
      topic={site.anxiety}
      name="Performance anxiety in sport"
      path={routes.anxiety}
      thoughts={site.anxiety.thoughts}
    />
  );
}
