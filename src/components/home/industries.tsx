import { ShoppingBag, MapPin, Briefcase, TrendingUp, type LucideIcon } from "lucide-react";
import { industries } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  "shopping-bag": ShoppingBag,
  "map-pin": MapPin,
  briefcase: Briefcase,
  "trending-up": TrendingUp,
};

export function Industries() {
  return (
    <section className="section industries-section" id="industries">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Industries we serve</p>
          <h2>
            YOUR BUSINESS
            <br />
            SHAPES THE APPROACH.
          </h2>
        </div>
        <p>
          Same platforms, different playbooks. The channel and tactics change with what you sell and
          who you’re trying to reach.
        </p>
      </div>
      <div className="industries-grid">
        {industries.map((industry) => {
          const Icon = icons[industry.icon] ?? ShoppingBag;
          return (
            <article key={industry.name}>
              <Icon size={26} />
              <div>
                <h3>{industry.name}</h3>
                <p className="ind-focus">{industry.focus}</p>
                <p className="ind-approach">{industry.approach}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
