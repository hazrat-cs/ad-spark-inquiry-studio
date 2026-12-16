import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { business, studies } from "@/data/site";
export function WorkGallery() {
  return (
    <section className="section work-gallery">
      <div className="work-context">
        <p>Google Ads / Selected account snapshots</p>
        <a className="text-link" href={business.portfolio} target="_blank" rel="noreferrer">
          View Hazrat’s original portfolio <ArrowUpRight size={16} />
        </a>
      </div>
      {studies.map((study, i) => (
        <article className="work-card" key={study.slug}>
          <div className="work-card-head">
            <span className="eyebrow">
              0{i + 1} / {study.period}
            </span>
            <span>GOOGLE ADS</span>
          </div>
          <Link to="/results/$slug" params={{ slug: study.slug }} className="work-preview">
            <img
              src={study.image}
              alt={study.title + " account report"}
              width={1100}
              height={500}
              loading="lazy"
            />
          </Link>
          <div className="work-card-bottom">
            <div>
              <h2>{study.title}</h2>
              <p>{study.summary}</p>
              <Link className="text-link" to="/results/$slug" params={{ slug: study.slug }}>
                Explore the snapshot <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="result-metrics">
              {study.metrics.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
      <p className="fine-print">
        All figures are historical and platform-reported. These are selected snapshots, not audited
        financial statements. Results vary by business, offer, market and reporting settings. Meta
        and TikTok services are available; the verified work shown here is from Google Ads.
      </p>
    </section>
  );
}
