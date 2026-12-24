import type { Metadata } from "next";

import { FocusNotice } from "@/components/focus-notice";
import { TopicPage } from "@/components/topic-page";
import { routes, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("focus");

export default function FocusPage() {
  const { notice } = site.focus;

  return (
    <TopicPage
      topic={site.focus}
      name="Focus and concentration in sport"
      path={routes.focus}
    >
      <h2 className="sectionTitle topicThoughts__title">{notice.title}</h2>
      <p className="topicThoughts__hint">{notice.hint}</p>
      <FocusNotice labels={notice.labels} replies={notice.replies} />
    </TopicPage>
  );
}
