import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/data/site";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link to="/" className="wordmark">
          ADS GENIUS <span className="pro">PRO.</span>
        </Link>
        <p>Good strategy. Better advertising.</p>
        <a href={`mailto:${business.email}`}>
          {business.email} <ArrowUpRight size={15} />
        </a>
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
