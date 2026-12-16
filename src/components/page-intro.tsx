import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
export function PageIntro({
  eyebrow,
  title,
  description,
  cta = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta?: boolean;
}) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="intro-bottom">
        <p>{description}</p>
        {cta && (
          <Link to="/contact" className="button">
            Request a free review <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </section>
  );
}
