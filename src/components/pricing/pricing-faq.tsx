import { pricingFaqs } from "@/data/pricing";
import { Plus } from "lucide-react";

export function PricingFaq() {
  return (
    <section className="section pricing-faq-section">
      <div className="faq-section">
        <div>
          <p className="eyebrow">The details</p>
          <h2>PRICING, EXPLAINED.</h2>
        </div>
        <div className="faq-list">
          {pricingFaqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question} <Plus size={16} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
