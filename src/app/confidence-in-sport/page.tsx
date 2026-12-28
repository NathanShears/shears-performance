import type { Metadata } from "next";

import { ConfidenceSliders } from "@/components/confidence-sliders";
import { TopicPage } from "@/components/topic-page";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("confidence");

export default function ConfidencePage() {
  const { sliders } = site.confidence;

  return (
    <TopicPage
      topic={site.confidence}
      name="Confidence in sport"
      path={routes.confidence}
    >
      <h2 className="sectionTitle topicThoughts__title">{sliders.title}</h2>
      <p className="topicThoughts__hint">{sliders.hint}</p>
      <ConfidenceSliders labels={sliders.labels} replies={sliders.replies} />
    </TopicPage>
  );
}
