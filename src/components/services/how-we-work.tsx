const steps = [
  { title: "Audit", text: "Goals, offer, website and account history reviewed first." },
  { title: "Measure", text: "Tracking verified or fixed before spending more." },
  { title: "Launch", text: "Campaigns built around your margins and targets." },
  { title: "Optimize", text: "Ongoing testing and plain-language reporting." },
];

export function HowWeWork() {
  return (
    <section className="section process-section" id="how-we-work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">How we work</p>
          <h2>HOW WE&rsquo;LL WORK TOGETHER.</h2>
        </div>
        <p>
          Four steps. No guesswork.
          <br />A clear path from audit to ongoing optimization.
        </p>
      </div>
      <div className="process-grid">
        {steps.map((step, i) => (
          <article key={step.title}>
            <span className={`step-number${i === 2 ? " step-number-gradient" : ""}`}>0{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
      <div className="business-types">
        <span>Every step, in plain language</span>
        <p>
          Audit <span>/</span> Measure <span>/</span> Launch <span>/</span> Optimize
        </p>
      </div>
    </section>
  );
}
