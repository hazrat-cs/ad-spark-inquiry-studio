import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";

export function OtherServices({ currentSlug }: { currentSlug: string }) {
  const others = services.filter((service) => service.slug !== currentSlug);
  return (
    <section className="section other-services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Keep exploring</p>
          <h2>
            ONE CHANNEL.
            <br />
            OR A CONNECTED PLAN.
          </h2>
        </div>
        <p>Start with the channel that fits your goals. Add another when your business is ready.</p>
      </div>
      <div className="other-services-list">
        {others.map((service) => (
          <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }}>
            <span className="eyebrow">{service.number} / Paid media</span>
            <h3>{service.name}</h3>
            <p>{service.tagline}</p>
            <ArrowUpRight />
          </Link>
        ))}
      </div>
    </section>
  );
}
