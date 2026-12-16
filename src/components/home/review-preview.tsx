import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { audit } from "@/data/pricing";

export function ReviewPreview() {
  return (
    <section className="section review-section" id="free-review">
      <div className="review-copy">
        <p className="eyebrow">Start here / {audit.name}</p>
        <h2>
          A CLEAR VIEW.
          <br />
          <span>BEFORE YOU SPEND MORE.</span>
        </h2>
        <p>{audit.description}</p>
        <div className="review-price">
          <strong>{audit.price}</strong>
          <span>{audit.priceNote}</span>
        </div>
        <Link to="/contact" className="button">
          Request your review <ArrowUpRight size={17} />
        </Link>
      </div>
      <ol className="review-steps">
        {audit.items.map((item, index) => (
          <li key={item}>
            <span className="step-number">0{index + 1}</span>
            <p>{item}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
