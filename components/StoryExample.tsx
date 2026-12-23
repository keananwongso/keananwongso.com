"use client";

import { useState } from "react";
import type { Example } from "@/lib/content";

export default function StoryExample({ example }: { example: Example }) {
  const [index, setIndex] = useState(0);
  const choice = example.choices[index];

  return (
    <figure className="story-example">
      <figcaption>
        <span className="label">Sample decision</span>
        <strong>{example.title}</strong>
      </figcaption>
      <div className="example-options" role="group" aria-label={example.title}>
        {example.choices.map(({ label }, i) => (
          <button type="button" key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div key={choice.label} className="example-result">
          <dl>
            {choice.rows.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>{choice.outcome}</p>
        </div>
      </div>
    </figure>
  );
}
