import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useDisclosure } from "@/hooks/use-disclosure";
export function SiteHeader() {
  const menu = useDisclosure({ lockScroll: true });
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Ads Genius Pro home">
        <span className="brand-mark">
          a<span>g</span>
        </span>
        <span>
          ADS GENIUS<span className="pro">PRO.</span>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link to="/services" activeProps={{ className: "active" }}>
          Services
        </Link>
        <Link to="/pricing" activeProps={{ className: "active" }}>
          Pricing
        </Link>
        <Link to="/results" activeProps={{ className: "active" }}>
          Our work
        </Link>
        <Link to="/about" activeProps={{ className: "active" }}>
          About us
        </Link>
        <Link to="/contact" activeProps={{ className: "active" }}>
          Contact
        </Link>
      </nav>
      <Link to="/contact" className="button header-cta">
        Free review <ArrowUpRight size={16} />
      </Link>
      <button
        className="menu-toggle"
        {...menu.triggerProps}
        aria-label={menu.isOpen ? "Close menu" : "Open menu"}
      >
        {menu.isOpen ? <X /> : <Menu />}
      </button>
      {menu.isOpen && (
        <nav className="mobile-nav" {...menu.panelProps} aria-label="Mobile navigation">
          <Link to="/" onClick={menu.close}>
            Home
          </Link>
          <Link to="/services" onClick={menu.close}>
            Services
          </Link>
          <Link to="/pricing" onClick={menu.close}>
            Pricing
          </Link>
          <Link to="/results" onClick={menu.close}>
            Our work
          </Link>
          <Link to="/about" onClick={menu.close}>
            About us
          </Link>
          <Link to="/contact" onClick={menu.close}>
            Let’s talk ↗
          </Link>
        </nav>
      )}
    </header>
  );
}
