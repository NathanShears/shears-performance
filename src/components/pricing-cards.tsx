import Link from "next/link";

import type { Site } from "@/content/site";

/** The three session prices. Every word comes from the copy config. */
export function PricingCards({ pricing }: { pricing: Site["how"]["pricing"] }) {
  const { discovery, single, block } = pricing;
  const tiers = [
    { ...discovery, unit: "", saving: "", refund: "", featured: false },
    { ...single, action: pricing.singleAction, saving: "", refund: "", featured: false },
    { ...block, action: pricing.blockAction, featured: true },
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
            {"phoneUnit" in tier && (
              <small className="tier__phoneUnit">{tier.phoneUnit}</small>
            )}
          </p>
          {tier.saving && <p className="tier__saving">{tier.saving}</p>}
          <p className="tier__body">{tier.body}</p>

          <div className="tier__foot">
            {tier.refund && <p className="tier__note">{tier.refund}</p>}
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
