import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { business, studies } from "@/data/site";
export function StudyDetail({ study }: { study: (typeof studies)[number] }) {
  return (
    <section className="section study-detail">
      <Link to="/results" className="text-link">
        <ArrowLeft size={17} /> Back to all work
      </Link>
      <div className="study-breakdown">
        <div>
          <p className="eyebrow">Goal</p>
          <p>{study.goal}</p>
        </div>
        <div>
          <p className="eyebrow">Strategy</p>
          <p>{study.strategy}</p>
        </div>
        <div>
          <p className="eyebrow">Outcome</p>
          <p>{study.outcome}</p>
        </div>
      </div>
      <div className="study-metrics">
        {study.metrics.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <a href={study.image} target="_blank" rel="noreferrer" className="full-report">
        <img
          src={study.image}
          width={1100}
          height={500}
          alt={`Full Google Ads account snapshot: ${study.period}`}
        />
        <span>
          Open original report image <ArrowUpRight size={17} />
        </span>
      </a>
      <div className="study-explanation">
        <div>
          <p className="eyebrow">Reading the report</p>
          <h2>
            THE NUMBERS.
            <br />
            IN CONTEXT.
          </h2>
        </div>
        <div>
          <p>{study.summary}</p>
          <p>{study.note}</p>
          <p>
            This is a selected account snapshot from Hazrat Ali’s portfolio. Client identity and
            campaign-level setup are not disclosed in the source, so we do not assign these results
            to a specific business or claim an unsupported strategy.
          </p>
          <a href={business.portfolio} target="_blank" rel="noreferrer" className="text-link">
            See the source portfolio <ArrowUpRight size={17} />
          </a>
          <p className="fine-print">Historical performance does not guarantee future results.</p>
        </div>
      </div>
    </section>
  );
}
