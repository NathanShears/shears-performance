import { Fragment } from "react";

/**
 * Renders text with any [square bracketed] run highlighted. Used on the
 * privacy policy so items still waiting to be confirmed are impossible to miss
 * before the page goes live.
 */
export function MarkedText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("[") ? (
          <mark key={index} className="todo">
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
