import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { studies } from "@/data/site";
export function Results() {
  return (
    <section className="section results-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / Selected work</p>
          <h2>
            LESS TALK.
            <br />
            MORE EVIDENCE.
          </h2>
        </div>
        <Link to="/results" className="text-link">
          Explore all work <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="results-list">
        {studies.map((study, i) => (
          <Link
            to="/results/$slug"
            params={{ slug: study.slug }}
            className="result-row"
            key={study.slug}
          >
            <div className="result-image">
              <img
                src={study.image}
                width={1100}
                height={500}
                alt={study.title + " — Google Ads account snapshot"}
                loading="lazy"
              />
            </div>
            <div className="result-copy">
              <p className="eyebrow">
                0{i + 1} / Google Ads · {study.period}
              </p>
              <h3>{study.title}</h3>
              <div className="result-metrics">
                {study.metrics.slice(0, 2).map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <span className="text-link">
                View account snapshot <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <p className="fine-print">
        Selected results from Hazrat Ali’s portfolio. Historical, platform-reported performance;
        individual results vary.
      </p>
    </section>
  );
}
