import Link from "next/link";

import type { Site } from "@/content/site";

/** The three session prices. Every word comes from the copy config. */
export function PricingCards({ pricing }: { pricing: Site["how"]["pricing"] }) {
  const { discovery, single, block } = pricing;
  const tiers = [
    { ...discovery, unit: "", notes: [] as string[], featured: false },
    { ...single, action: pricing.singleAction, notes: [] as string[], featured: false },
    { ...block, action: pricing.blockAction, notes: [block.saving, block.refund], featured: true },
  ];

  return (
    <div className="tiers">
      {tiers.map((tier) => (
        <article
          key={tier.name}
          className={tier.featured ? "tier tier--featured" : "tier"}
        >
          <h3 className="tier__name">{tier.name}</h3>
          <p className="tier__price">
            <span className="display">{tier.price}</span>
            {tier.unit && <small>{tier.unit}</small>}
          </p>
          <p className="tier__body">{tier.body}</p>

          <ul className="tier__list">
            {tier.features.map((feature) => (
              <li key={feature}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m8 12.5 2.8 2.8L16 9.8" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>

          <div className="tier__foot">
            {tier.notes.map((note) => (
              <p key={note} className="tier__note">
                {note}
              </p>
            ))}
            <Link
              href={tier.action.href}
              className={`btn btn--block btn--sm ${tier.featured ? "btn--accent" : "btn--outline"}`}
            >
              {tier.action.label}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
