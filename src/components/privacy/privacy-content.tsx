import { business } from "@/data/site";
export function PrivacyContent() {
  return (
    <section className="section legal-content">
      <p>Last updated: November 29, 2026</p>
      <h2>What we collect</h2>
      <p>
        When you submit an enquiry, Ads Genius Pro collects your name, email address, business name,
        website, selected services, budget range and message. We only collect the optional
        information you choose to share.
      </p>
      <h2>How we use it</h2>
      <p>
        We use your information to respond to your enquiry, understand your business needs and
        discuss potential services. Submitting an enquiry does not sign you up for marketing emails.
      </p>
      <h2>Storage and access</h2>
      <p>
        Enquiries are stored securely using our website’s database service. Your contact details and
        messages are not published or made available to other visitors. Authorized business
        personnel and our hosting provider may process this information to operate the site and
        respond to you.
      </p>
      <h2>Your choices</h2>
      <p>
        You can request access, correction or deletion of your enquiry by emailing{" "}
        <a href={`mailto:${business.email}`}>{business.email}</a>. We retain enquiry information
        only as needed to handle the enquiry, manage an ongoing business relationship or meet legal
        obligations.
      </p>
      <h2>Cookies and external links</h2>
      <p>
        This website does not use optional advertising or analytics cookies. Links to external
        portfolios and social platforms open websites with their own privacy policies. Their
        policies apply when you visit them.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy questions, contact Ads Genius Pro at{" "}
        <a href={`mailto:${business.email}`}>{business.email}</a>.
      </p>
    </section>
  );
}
