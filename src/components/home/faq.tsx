import { Plus } from "lucide-react";
import { faqs } from "@/data/site";
export function Faq() {
  return (
    <section className="section faq-section">
      <div>
        <p className="eyebrow">04 / A few answers</p>
        <h2>
          GOOD QUESTIONS.
          <br />
          STRAIGHT ANSWERS.
        </h2>
      </div>
      <div className="faq-list">
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>
              {faq.question}
              <Plus size={18} />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
