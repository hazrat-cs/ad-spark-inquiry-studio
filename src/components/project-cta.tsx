import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
export function ProjectCta() {
  return (
    <section className="project-cta">
      <p className="eyebrow">Your next chapter starts here</p>
      <div>
        <h2>
          REQUEST A FREE
          <br />
          ACCOUNT REVIEW.
        </h2>
        <Link to="/contact" className="cta-round" aria-label="Request a free account review">
          <ArrowUpRight />
        </Link>
      </div>
      <p>
        Send us your current ad account or tell us where you’re starting from. We’ll review it and
        come back with honest, practical next steps.
      </p>
    </section>
  );
}
