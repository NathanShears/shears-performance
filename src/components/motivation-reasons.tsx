"use client";

import { useState } from "react";

type Props = {
  prompt: string;
  items: readonly { label: string; reply: string }[];
};

/**
 * Pick what keeps you going and get a question back to think about. Nothing is
 * scored, saved or sent.
 */
export function MotivationReasons({ prompt, items }: Props) {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <>
      <ul className="topicReasons">
        {items.map((item, index) => (
          <li key={item.label}>
            <button
              type="button"
              aria-pressed={picked === index}
              onClick={() => setPicked(index)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <p
        className="topicReasons__reply"
        data-picked={picked !== null}
        aria-live="polite"
      >
        {picked === null ? prompt : items[picked].reply}
      </p>
    </>
  );
}
