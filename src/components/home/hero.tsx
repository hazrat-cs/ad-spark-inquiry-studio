import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { business, studies } from "@/data/site";
export function Hero() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-backdrop"
          src={business.hero}
          width={1344}
          height={768}
          alt="Dramatically lit charcoal architectural studio"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="signal-dot" /> Independent digital marketing agency
            </p>
            <h1>
              SMART ADS.
              <br />
              REAL GROWTH.
              <br />
              <span>YOUR NEXT MOVE.</span>
            </h1>
            <p className="hero-description">
              Google, Meta and TikTok campaigns that connect your business with the right people.
              Strategy, creative and measurement. All working together.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/contact">
                Request a free review <ArrowUpRight size={18} />
              </Link>
              <Link className="text-link" to="/results">
                See our work <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-platforms">
              <span>
                G <small>Google Ads</small>
              </span>
              <span>
                ∞ <small>Meta Ads</small>
              </span>
              <span>
                ♪ <small>TikTok Ads</small>
              </span>
            </div>
          </div>
          <div className="report-stage">
            <div className="report-label">
              <span>THE WORK BEHIND THE NUMBERS</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="report-stack">
              <div className="report-sheet sheet-back">
                <img
                  src={studies[2].image}
                  width={1100}
                  height={500}
                  alt="Google Ads summer account report"
                />
              </div>
              <div className="report-sheet sheet-middle">
                <img
                  src={studies[0].image}
                  width={1100}
                  height={500}
                  alt="Google Ads five-month account report"
                />
              </div>
              <Link
                to="/results/$slug"
                params={{ slug: "autumn-performance" }}
                className="report-sheet sheet-front"
              >
                <div className="report-toolbar">
                  <span className="report-g">G</span>
                  <span>Google Ads · Performance snapshot</span>
                  <ArrowUpRight size={15} />
                </div>
                <img
                  src={studies[1].image}
                  width={1100}
                  height={500}
                  alt="Google Ads report for October 7 to November 5, 2026"
                />
                <div className="report-caption">
                  <span>
                    <b>1,625.60%</b> Reported actual ROAS
                  </span>
                  <ArrowUpRight size={18} />
                </div>
              </Link>
            </div>
            <div className="report-note">Real account snapshots. Not forecasts or guarantees.</div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>BUILT FOR YOUR BUSINESS. NOT JUST YOUR AD ACCOUNT.</span>
          <a href="#services" aria-label="Explore our services">
            <ArrowDown size={17} /> Scroll to explore
          </a>
        </div>
      </section>
      <nav className="explore-rail" aria-label="Explore services">
        <span className="eyebrow">
          Three platforms.
          <br />
          One growth partner.
        </span>
        <Link to="/services/$slug" params={{ slug: "google-ads" }}>
          Google Ads <ArrowUpRight />
        </Link>
        <Link to="/services/$slug" params={{ slug: "meta-ads" }}>
          Meta Ads <ArrowUpRight />
        </Link>
        <Link to="/services/$slug" params={{ slug: "tiktok-ads" }}>
          TikTok Ads <ArrowUpRight />
        </Link>
      </nav>
    </>
  );
}
