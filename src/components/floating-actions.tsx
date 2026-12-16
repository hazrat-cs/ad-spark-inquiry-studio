import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { business } from "@/data/site";

export function FloatingActions() {
  return (
    <nav className="floating-actions" aria-label="Quick actions">
      <Link className="floating-primary" to="/contact">
        Start a project <ArrowUpRight size={16} />
      </Link>
      <a href={`mailto:${business.email}`}>
        <Mail size={17} /> <span>Email us</span>
      </a>
      <Link to="/pricing">
        Pricing <ArrowUpRight size={16} />
      </Link>
      <a className="floating-top" href="#top" aria-label="Back to top">
        <ArrowUp size={18} />
      </a>
    </nav>
  );
}
