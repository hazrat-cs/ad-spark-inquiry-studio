import { process } from "@/data/site";
export function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 / How we work</p>
          <h2>
            NO GUESSWORK.
            <br />
            JUST A CLEAR PLAN.
          </h2>
        </div>
        <p>
          We don’t launch and leave.
          <br />
          We build, learn and improve. Together.
        </p>
      </div>
      <div className="process-grid">
        {process.map((step, i) => (
          <article key={step.title}>
            <span className="step-number">0{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
      <div className="business-types">
        <span>Built around your world</span>
        <p>
          E-commerce <span>/</span> Local services <span>/</span> B2B <span>/</span> Growing brands
        </p>
      </div>
    </section>
  );
}
