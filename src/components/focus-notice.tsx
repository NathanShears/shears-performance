"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  labels: { start: string; running: string; noticed: string; again: string };
  replies: { idle: string; running: string; tapped: string; untapped: string };
};

const RUN_MS = 20000;
const NOTICED_MS = 1600;

/**
 * A short exercise in noticing that your mind has wandered and coming back.
 * Nothing is counted, saved or sent.
 */
export function FocusNotice({ labels, replies }: Props) {
  const [stage, setStage] = useState<"idle" | "running" | "done">("idle");
  const [tapped, setTapped] = useState(false);
  const [noticed, setNoticed] = useState(false);
  const runTimer = useRef<number | undefined>(undefined);
  const noticedTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(runTimer.current);
      window.clearTimeout(noticedTimer.current);
    },
    [],
  );

  function press() {
    window.clearTimeout(noticedTimer.current);

    if (stage === "running") {
      setTapped(true);
      setNoticed(true);
      noticedTimer.current = window.setTimeout(
        () => setNoticed(false),
        NOTICED_MS,
      );
      return;
    }

    setTapped(false);
    setNoticed(false);
    setStage("running");
    runTimer.current = window.setTimeout(() => {
      setNoticed(false);
      setStage("done");
    }, RUN_MS);
  }

  const label =
    stage === "idle"
      ? labels.start
      : stage === "done"
        ? labels.again
        : noticed
          ? labels.noticed
          : labels.running;

  const reply =
    stage === "done"
      ? tapped
        ? replies.tapped
        : replies.untapped
      : replies[stage];

  return (
    <div className="topicNotice">
      <button type="button" data-stage={stage} onClick={press}>
        <span>{label}</span>
      </button>
      <p data-stage={stage} aria-live="polite">
        {reply}
      </p>
    </div>
  );
}
