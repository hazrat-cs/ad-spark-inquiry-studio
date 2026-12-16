import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { audit, plans } from "@/data/pricing";

export function PricingPlans() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pricing / Clear scope. Confirmed fees.</p>
          <h2>CHOOSE YOUR NEXT STAGE.</h2>
        </div>
        <p>
          Google Ads first, or a coordinated multi-channel plan. Every fee is confirmed in your
          proposal after a free review — no surprises.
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

      <div className="plan-grid">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={plan.googleHighlight ? "plan-card plan-google" : "plan-card"}
          >
            <div className="plan-channels">
              {plan.channels.map((channel) => (
                <span key={channel}>{channel}</span>
              ))}
            </div>
            <h3>{plan.name}</h3>
            <p className="plan-focus">{plan.focus}</p>
            <div className="plan-price">
              <strong>{plan.price}</strong>
              <span>{plan.priceNote}</span>
            </div>
            <ul className="plan-items">
              {plan.items.map((item) => (
                <li key={item}>
                  <Check size={15} /> {item}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="button">
              Discuss {plan.name} <ArrowUpRight size={16} />
            </Link>
          </article>
        ))}
      </div>

      <p className="fine-print">
        Ad spend and third-party costs are separate from the management fee. There are no
        revenue-share fees. Final deliverables and terms are confirmed before work begins — the site
        does not take payments online.
      </p>
    </section>
  );
}
