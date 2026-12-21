import Link from "next/link";
import type { CSSProperties } from "react";

/**
 * A standalone text link (not in a button). The underline draws in and the
 * arrow slides on hover. Any trailing arrow in the label is dropped, because
 * the arrow is drawn here.
 */
export function ArrowLink({
  href,
  label,
  className = "",
  style,
}: {
  href: string;
  label: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Link href={href} className={`arrowLink ${className}`.trim()} style={style}>
      <span className="arrowLink__text">{label.replace(/\s*\u2192\s*$/, "")}</span>
      <svg
        className="arrowLink__icon"
        viewBox="0 0 20 20"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
    </Link>
  );
}
