import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { business, services } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="wordmark" aria-label="Ads Genius Pro home">
            <span className="brand-mark">
              a<span>g</span>
            </span>
            <span>
              ADS GENIUS<span className="pro">PRO.</span>
            </span>
          </Link>
          <p>Good strategy. Better advertising.</p>
          <Link to="/contact" className="text-link">
            Request a free review <ArrowUpRight size={16} />
          </Link>
        </div>
        <nav aria-label="Services">
          <p className="eyebrow">Services</p>
          {services.map((service) => (
            <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }}>
              {service.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Company">
          <p className="eyebrow">Company</p>
          <Link to="/pricing">Pricing</Link>
          <Link to="/results">Our work</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="footer-contact">
          <p className="eyebrow">Get in touch</p>
          <a href={`mailto:${business.email}`}>
            {business.email} <ArrowUpRight size={14} />
          </a>
          <a href={`tel:${business.phone}`}>
            {business.phone} <ArrowUpRight size={14} />
          </a>
          <span>{business.location}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Ads Genius Pro</span>
        <span>{business.location} · Working worldwide</span>
        <div>
          <Link to="/privacy">Privacy policy</Link>
          <a href={business.portfolio} target="_blank" rel="noreferrer">
            Original portfolio ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
