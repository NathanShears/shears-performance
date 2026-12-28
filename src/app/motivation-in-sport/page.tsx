import type { Metadata } from "next";

import { MotivationReasons } from "@/components/motivation-reasons";
import { TopicPage } from "@/components/topic-page";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("motivation");

export default function MotivationPage() {
  const { reasons } = site.motivation;

  return (
    <TopicPage
      topic={site.motivation}
      name="Motivation in sport"
      path={routes.motivation}
    >
      <h2 className="sectionTitle topicThoughts__title">{reasons.title}</h2>
      <p className="topicThoughts__hint">{reasons.hint}</p>
      <MotivationReasons prompt={reasons.prompt} items={reasons.items} />
    </TopicPage>
  );
}
