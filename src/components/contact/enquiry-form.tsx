import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { business } from "@/data/site";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, enquirySchema } from "@/lib/enquiry-schema";

type FieldErrors = Partial<
  Record<"name" | "email" | "company" | "website" | "service" | "budget" | "message", string>
>;

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
};

export function EnquiryForm() {
  const submit = useServerFn(submitEnquiry);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      setIsSuccess(result.ok);
      setIsError(!result.ok);
    },
    onError: () => setIsError(true),
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const data = new FormData(event.currentTarget);
    const parsed = enquirySchema.safeParse({
      name: text(data, "name"),
      email: text(data, "email"),
      company: text(data, "company"),
      website: text(data, "website"),
      service: text(data, "service"),
      budget: text(data, "budget"),
      message: text(data, "message"),
    });
    setIsError(false);
    if (!parsed.success) {
      const errors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !(field in errors)) {
          errors[field as keyof FieldErrors] = issue.message;
        }
      }
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    mutation.mutate({ data: { ...parsed.data, trap: text(data, "company_url") } });
  };

  const reset = () => {
    setIsSuccess(false);
    setIsError(false);
    setFieldErrors({});
  };

  return (
    <section className="section contact-section">
      <aside>
        <p className="eyebrow">Let’s get to know your business</p>
        <h2>
          GOOD GROWTH
          <br />
          STARTS WITH
          <br />A CONVERSATION.
        </h2>
        <p>
          Tell us about your goals and the challenges you’re facing. We’ll review your enquiry and
          get back to you to discuss the next steps.
        </p>
        <dl>
          <dt>Email us</dt>
          <dd>
            <a href={`mailto:${business.email}`}>{business.email} ↗</a>
          </dd>
          <dt>Call us</dt>
          <dd>
            <a href={`tel:${business.phone}`}>{business.phone} ↗</a>
          </dd>
          <dt>Based in</dt>
          <dd>
            {business.location}
            <br />
            <span>Working with businesses worldwide.</span>
          </dd>
        </dl>
        <div className="next-steps">
          <p className="eyebrow">What happens next</p>
          <ol>
            <li>
              <span>01</span>
              <div>
                <h3>You send your enquiry</h3>
                <p>
                  Share your goals, your current channels and anything you’d like us to look at.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>We review your account or goals</h3>
                <p>
                  We look at your account, or your goals if you’re starting fresh, and check how
                  conversions are measured.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>You get practical next steps</h3>
                <p>
                  Written findings with prioritized recommendations and a practical 30-day action
                  plan.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </aside>
      <div className="contact-form-panel">
        {isSuccess ? (
          <div className="form-success" role="status">
            <CheckCircle2 size={40} />
            <p className="eyebrow">Enquiry received</p>
            <h2>
              YOUR NEXT MOVE
              <br />
              IS UNDERWAY.
            </h2>
            <p>
              Thanks for telling us about your business. Your enquiry has been saved securely. We’ll
              contact you at the email address you provided.
            </p>
            <button className="button" onClick={reset}>
              Send another enquiry <ArrowUpRight size={17} />
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate={false}>
            <h3>Request your free account review.</h3>
            <input
              name="company_url"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
            />
            <div className="form-grid">
              <label>
                Your name *
                <input
                  name="name"
                  placeholder="Your full name"
                  autoComplete="name"
                  maxLength={150}
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                />
                {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
              </label>
              <label>
                Email address *
                <input
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  maxLength={255}
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                />
                {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
              </label>
              <label>
                Business name
                <input
                  name="company"
                  placeholder="Your business"
                  autoComplete="organization"
                  maxLength={200}
                />
              </label>
              <label>
                Website
                <input name="website" placeholder="https://yourwebsite.com" maxLength={500} />
              </label>
              <label>
                What do you need? *
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                {fieldErrors.service && <span className="field-error">{fieldErrors.service}</span>}
              </label>
              <label>
                Monthly ad budget
                <select name="budget" defaultValue="Not sure yet">
                  {BUDGET_OPTIONS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="full-field">
                Tell us about your goals *
                <textarea
                  name="message"
                  placeholder="What would you like your advertising to achieve?"
                  rows={5}
                  minLength={10}
                  maxLength={5000}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                />
                {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
              </label>
            </div>
            <label className="consent-label">
              <input type="checkbox" required />
              <span>
                I agree to be contacted about my enquiry and have read the{" "}
                <Link to="/privacy">privacy policy</Link>.
              </span>
            </label>
            {isError && (
              <p className="field-error" role="alert">
                We couldn’t send your enquiry. Please try again or email us directly.
              </p>
            )}
            <button className="button" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Sending your request…" : "Request my free review"}
              <ArrowUpRight size={17} />
            </button>
            <p className="fine-print">
              No pressure. No one-size-fits-all pitch. Just a conversation.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
