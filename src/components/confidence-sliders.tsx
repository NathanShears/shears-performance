"use client";

import { useState } from "react";

type Props = {
  labels: { training: string; competition: string; low: string; high: string };
  replies: {
    trainingHigher: string;
    competitionHigher: string;
    steady: string;
    shaky: string;
  };
};

/**
 * Two sliders that show the gap between training and competition. No score is
 * shown, and nothing is saved or sent.
 */
export function ConfidenceSliders({ labels, replies }: Props) {
  const [training, setTraining] = useState(5);
  const [competition, setCompetition] = useState(5);
  // A reply only means something once both have been set.
  const [touched, setTouched] = useState({ training: false, competition: false });

  const gap = training - competition;
  const reply =
    gap >= 2
      ? replies.trainingHigher
      : gap <= -2
        ? replies.competitionHigher
        : training + competition >= 12
          ? replies.steady
          : replies.shaky;

  const sliders = [
    { key: "training", value: training, set: setTraining },
    { key: "competition", value: competition, set: setCompetition },
  ] as const;

  return (
    <>
    <div className="topicSliders">
      {sliders.map(({ key, value, set }) => (
        <div key={key} className={`topicSliders__row topicSliders__row--${key}`}>
          <label htmlFor={`confidence-${key}`}>{labels[key]}</label>
          <input
            id={`confidence-${key}`}
            type="range"
            min={0}
            max={10}
            value={value}
            onChange={(event) => {
              set(Number(event.target.value));
              setTouched((now) => ({ ...now, [key]: true }));
            }}
          />
          <p aria-hidden="true">
            <span>{labels.low}</span>
            <span>{labels.high}</span>
          </p>
        </div>
      ))}
    </div>
      <p className="topicSliders__reply" aria-live="polite">
        {touched.training && touched.competition && reply}
      </p>
    </>
  );
}
