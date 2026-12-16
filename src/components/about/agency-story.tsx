import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Target, ChartNoAxesCombined, MessagesSquare } from "lucide-react";
import { business } from "@/data/site";
export function AgencyStory() {
  return (
    <section className="section agency-story">
      <div className="story-statement">
        <span className="eyebrow">Strategy before spend.</span>
        <h2>
          YOUR BUSINESS
          <br />
          ISN’T A TEMPLATE.
          <br />
          <span>
            YOUR ADS SHOULDN’T
            <br />
            BE EITHER.
          </span>
        </h2>
      </div>
      <div className="story-copy">
        <p className="lead">
          Ads Genius Pro brings paid media, creative thinking and measurement together for
          businesses ready to grow.
        </p>
        <p>
          Our approach starts with understanding what you sell, who you want to reach and what a
          valuable conversion looks like. The platform comes second. Your business comes first.
        </p>
        <p>
          Our Google Ads work is led by Hazrat Ali, a specialist in Search, Shopping and Performance
          Max for e-commerce, B2B and service businesses. You can explore his account snapshots in
          our work section or visit his original portfolio.
        </p>
        <a href={business.portfolio} target="_blank" rel="noreferrer" className="text-link">
          Meet the work behind the agency <ArrowUpRight size={17} />
        </a>
        <div className="values">
          <article>
            <Target />
            <div>
              <h3>Business-first thinking</h3>
              <p>Real goals, clear priorities and a plan that fits your business.</p>
            </div>
          </article>
          <article>
            <ChartNoAxesCombined />
            <div>
              <h3>Measurement that matters</h3>
              <p>Reliable conversion signals, not just impressive-looking traffic.</p>
            </div>
          </article>
          <article>
            <MessagesSquare />
            <div>
              <h3>A genuine working partnership</h3>
              <p>Clear communication and practical next steps, without the jargon.</p>
            </div>
          </article>
        </div>
        <Link to="/contact" className="button">
          Let’s work together <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
