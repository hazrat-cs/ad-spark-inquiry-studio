import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function MissingPage({
  title,
  backTo,
  backLabel,
}: {
  title: string;
  backTo: "/" | "/services" | "/results";
  backLabel: string;
}) {
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">404 / Page not found</p>
        <h1>{title}</h1>
        <div className="intro-bottom">
          <p>The page you’re looking for doesn’t exist or has been moved.</p>
          <Link to={backTo} className="button">
            {backLabel} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export function PageError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">Something went wrong</p>
        <h1>THIS PAGE DIDN’T LOAD.</h1>
        <div className="intro-bottom">
          <p>Please try again in a moment.</p>
          <button
            className="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Try again <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
    </main>
  );
}
