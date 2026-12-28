import type { ReactNode } from "react";

import type { SplitHeading } from "@/content/site";
import { Heading } from "./heading";

/**
 * The navy banner with the drifting orange blade, shared by every interior
 * page. Content comes from `site.<page>.hero` in the copy config.
 */
export function PageHero({
  title,
  intro,
  note,
  titleClassName,
  children,
}: {
  eyebrow?: string;
  title: SplitHeading;
  intro?: string;
  note?: string;
  titleClassName?: string;
  children?: ReactNode;
}) {
  return (
    <section className="heroBand">
      <div aria-hidden="true" className="heroBand__art">
        <div className="heroBand__blade" />
        <div className="heroBand__stripe" />
        <div className="heroBand__wash" />
      </div>
      <div className="container heroBand__inner">
        <Heading value={title} className={`display heroBand__title${titleClassName ? ` ${titleClassName}` : ""}`} />
        {intro && <p className="heroBand__intro">{intro}</p>}
        {note && <p className="heroBand__note">{note}</p>}
        {children}
      </div>
    </section>
  );
}
