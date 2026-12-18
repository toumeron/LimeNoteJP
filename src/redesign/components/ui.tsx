import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/redesign/lib/router";

/** Decorative light stays separate from text and pauses outside the viewport. */
export function Atmosphere() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || !("IntersectionObserver" in window)) return;
    let visible = false;
    const update = () => setActive(visible && !media.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <div
      ref={ref}
      className="ambient-field"
      data-active={active}
      aria-hidden="true"
    >
      <i className="ambient-light ambient-light-blue" />
      <i className="ambient-light ambient-light-teal" />
      <i className="ambient-light ambient-light-warm" />
      <div className="ambient-glass" />
      <div className="ambient-grain" />
    </div>
  );
}

export function PageHero({
  en,
  title,
  description,
  crumbs,
  compact = false,
}: {
  en: string;
  title: string;
  description?: string;
  crumbs?: { to?: string; label: string }[];
  compact?: boolean;
}) {
  return (
    <header className={`page-hero${compact ? " is-compact" : ""}`}>
      <div className="wrap">
        <nav className="crumbs" aria-label="パンくず">
          <Link to="/">ホーム</Link>
          {crumbs?.map((c) =>
            c.to ? (
              <Link key={c.label} to={c.to}>
                {c.label}
              </Link>
            ) : null,
          )}
          <span aria-current="page">{title}</span>
        </nav>
        {!compact && <p className="eyebrow">{en}</p>}
        <h1>{title}</h1>
        {description && <p className="hero-lead">{description}</p>}
      </div>
    </header>
  );
}

export function Faq({
  items,
}: {
  items: string[][] | readonly (readonly string[])[];
}) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            <span>{q}</span>
            <i aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function SectionTitle({
  children,
  en,
  as: Tag = "h2",
}: {
  children: ReactNode;
  en?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className="sec-title">
      {en && <span className="eyebrow">{en}</span>}
      <Tag>{children}</Tag>
    </div>
  );
}

export function DefinitionList({ items }: { items: string[][] }) {
  return (
    <dl className="deflist">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
