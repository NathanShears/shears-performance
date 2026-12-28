"use client";

import { useState } from "react";

type Thought = { says: string; behind: string };

/**
 * Speech bubbles that turn over to show what might be behind each thought.
 * Nothing is saved or sent.
 */
export function ThoughtBubbles({ items }: { items: readonly Thought[] }) {
  // Missing means never tapped, so nothing animates when the page loads.
  const [turned, setTurned] = useState<Record<string, boolean>>({});

  return (
    <>
      <p className="topicThoughts__hint">
        Tap one to see what might be going on.
      </p>
      <ul className="topicThoughts">
        {items.map(({ says, behind }) => (
          <li key={says} aria-live="polite">
            <button
              type="button"
              data-turned={turned[says]}
              onClick={() =>
                setTurned((now) => ({ ...now, [says]: !now[says] }))
              }
            >
              <span className="topicThoughts__says">{says}</span>
              <span className="topicThoughts__behind">{behind}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
