import { Link, getRouteApi } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { AD_SPEND_NOTE, audit, formatUsd, planQuote, plans, terms } from "@/data/pricing";

const route = getRouteApi("/pricing");

export function PricingPlans() {
  const { term: termId = "monthly" } = route.useSearch();
  const term = terms.find((item) => item.id === termId) ?? terms[0];
  if (!term) return null;
  const isMonthly = term.months === 1;

  return (
    <section className="section pricing-section" id="pricing">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pricing / Clear scope. Fixed fees.</p>
          <h2>CHOOSE YOUR NEXT STAGE.</h2>
        </div>
        <p>
          One, two or all three channels. Pay monthly, or choose a 3-month or 6-month term for a
          lower total.
        </p>
      </div>

      <article className="audit-card">
        <div>
          <p className="eyebrow">Starting point</p>
          <h3>{audit.name}</h3>
          <p className="audit-description">{audit.description}</p>
        </div>
        <ul className="audit-items">
          {audit.items.map((item) => (
            <li key={item}>
              <Check size={15} /> {item}
            </li>
          ))}
        </ul>
        <div className="audit-cta">
          <div>
            <strong>{audit.price}</strong>
            <span>{audit.priceNote}</span>
          </div>
          <Link to="/contact" className="button">
            Request your review <ArrowUpRight size={16} />
          </Link>
        </div>
      </article>

      <nav className="term-toggle" aria-label="Billing term">
        {terms.map((item) => (
          <Link
            key={item.id}
            to="/pricing"
            search={item.months === 1 ? {} : { term: item.id }}
            replace
            resetScroll={false}
            activeProps={{ className: "" }}
            className={item.id === term.id ? "current" : undefined}
            aria-current={item.id === term.id ? "true" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      {terms
        .filter((item) => item.months > 1)
        .map((item) => (
          <p className="term-summary" key={item.id}>
            {item.months}-month options:{" "}
            {plans
              .map((plan) => {
                const quote = planQuote(plan, item);
                return `${plan.name} ${formatUsd(quote.price)} (save ${formatUsd(quote.save)})`;
              })
              .join(" · ")}
          </p>
        ))}

      <div className="plan-grid">
        {plans.map((plan) => {
          const quote = planQuote(plan, term);
          return (
            <article key={plan.name} className="plan-card">
              <div className="plan-channels">
                {plan.channels.map((channel) => (
                  <span key={channel}>{channel}</span>
                ))}
              </div>
              <h3>{plan.name}</h3>
              <div className="plan-price">
                <div className="plan-price-line">
                  <strong>{formatUsd(quote.price)}</strong>
                  <span>/ {term.unit}</span>
                </div>
                {!isMonthly && (
                  <span className="plan-saving">
                    <span>
                      Was <s>{formatUsd(quote.was)}</s>
                    </span>
                    <b>Save {formatUsd(quote.save)}</b>
                    <span>{formatUsd(quote.perMonth)} per month equivalent</span>
                  </span>
                )}
              </div>
              <p className="plan-focus">
                {plan.focus} {term.descriptionSuffix}
              </p>
              <ul className="plan-items">
                {plan.items.map((item) => (
                  <li key={item}>
                    <Check size={15} /> {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="button">
                {isMonthly ? `${term.cta} ${plan.name}` : term.cta} <ArrowUpRight size={16} />
              </Link>
              <p className="plan-note">
                {term.note} {AD_SPEND_NOTE}
              </p>
            </article>
          );
        })}
      </div>

      <p className="fine-print">
        Ad spend and third-party costs are separate from the management fee. There are no
        revenue-share fees. Final deliverables and terms are confirmed before work begins — the site
        does not take payments online.
      </p>
    </section>
  );
}
