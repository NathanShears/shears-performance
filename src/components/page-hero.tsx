import type { ReactNode } from "react";

/**
 * The navy banner shared by every interior page. The two amber bands on the
 * right are drawn in CSS (`.pageHero::before/::after`) and echo the logo.
 */
export function PageHero({
  title,
  intro,
  note,
  children,
}: {
  title: string;
  intro: string;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pageHero dark">
      <div className="container pageHero__inner">
        <h1 className="pageHero__title">{title}</h1>
        <p className="pageHero__intro">{intro}</p>
        {note && <p className="pageHero__note">{note}</p>}
        {children && <div className="pageHero__extra">{children}</div>}
      </div>
    </section>
  );
}
