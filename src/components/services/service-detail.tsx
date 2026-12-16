import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/site";
export function ServiceDetail({ service }: { service: (typeof services)[number] }) {
  return (
    <section className="section service-detail">
      <div className="detail-visual">
        <img
          src={service.image}
          alt={`${service.name} campaign planning workspace`}
          width={640}
          height={600}
        />
        <span>
          {service.number} / {service.name}
        </span>
      </div>
      <div className="detail-body">
        <p className="eyebrow">What’s included</p>
        <h2>
          THE DETAILS
          <br />
          MAKE THE DIFFERENCE.
        </h2>
        <ul className="included-list">
          {service.items.map((item) => (
            <li key={item}>
              <Check size={18} />
              {item}
            </li>
          ))}
        </ul>
        <h3>Built around your business</h3>
        <p>{service.approach}</p>
        <h3>A good fit for</h3>
        <p>{service.fit}</p>
        <Link to="/contact" className="button">
          Discuss {service.name} <ArrowUpRight size={17} />
        </Link>
        <p className="fine-print">
          Scope and management fees are agreed after reviewing your goals. Platform advertising
          spend is separate.
        </p>
      </div>
    </section>
  );
}
