import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";
export function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / What we do</p>
          <h2>
            THE RIGHT CHANNEL.
            <br />
            THE RIGHT STRATEGY.
          </h2>
        </div>
        <p>
          From the first search to the last scroll.
          <br />
          We help your business get found, get noticed and get chosen.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <Link
            to="/services/$slug"
            params={{ slug: service.slug }}
            className="service-window"
            key={service.slug}
          >
            <img
              src={service.image}
              width={640}
              height={700}
              alt={`${service.name} campaign workspace`}
              loading="lazy"
            />
            <div className="service-shade" />
            <div className="service-window-top">
              <span>{service.number} / PAID MEDIA</span>
              <ArrowUpRight />
            </div>
            <div className="service-window-copy">
              <h3>{service.name}</h3>
              <p>{service.tagline}</p>
              <span className="service-reveal">
                Explore the service <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="service-footnote">
        <span>Every campaign starts with a solid foundation.</span>
        <span>Conversion tracking / Creative testing / Clear reporting</span>
      </div>
    </section>
  );
}
