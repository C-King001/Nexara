import { useEffect } from "react";
import type { CSSProperties } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { STYLES } from "@/studio/styles";
import { host, project } from "@/studio/data";
import { CASES, caseFor, caseHref } from "@/studio/cases";
import { StudioNav } from "@/studio/parts";
import { CallBand, Compare, StudioFooter } from "@/studio/sections";

// /studio/work/:slug: one project, before and after, and the thinking in between.
// Content lives in src/studio/cases.ts.

const StudioCasePage = () => {
  const { slug = "" } = useParams();
  const c = caseFor(slug);

  useEffect(() => {
    if (!c) return;
    const prev = document.title;
    document.title = `${project(c.slug).name} case study · Nexara Studio`;
    window.scrollTo({ top: 0 });
    return () => { document.title = prev; };
  }, [c]);

  if (!c) return <Navigate to="/studio#work" replace />;

  const p = project(c.slug);
  const i = CASES.indexOf(c);
  const next = CASES[(i + 1) % CASES.length];

  return (
    <div className="st">
      <style>{STYLES}</style>
      <a className="st-skip" href="#main">Skip to content</a>
      <StudioNav base="/studio" />

      <main id="main">
        <section className="st-cs-hero" style={{ "--bg": p.bg, "--fg": p.fg } as CSSProperties} aria-labelledby="cs-title">
          <div className="st-wrap">
            <Link to="/studio#work" className="st-cs-back st-mono"><ArrowLeft size={15} aria-hidden="true" /> All work</Link>
            <p className="st-mono st-cs-kicker">Case study · {p.name}</p>
            <h1 id="cs-title" className="st-h1 st-cs-title">{c.headline}</h1>
            <p className="st-cs-summary">{c.summary}</p>
            <dl className="st-cs-facts">
              <div><dt className="st-mono">Client</dt><dd>{c.client}</dd></div>
              <div><dt className="st-mono">Sector</dt><dd>{c.industry}</dd></div>
              <div><dt className="st-mono">What we did</dt><dd>{p.services.join(", ")}</dd></div>
              <div><dt className="st-mono">See it</dt><dd><a href={p.url} target="_blank" rel="noreferrer">{host(p.url)} <ArrowUpRight size={14} aria-hidden="true" /></a></dd></div>
            </dl>
          </div>
        </section>

        <section className="st-light st-cs-compare" aria-label="Before and after">
          <div className="st-wrap">
            <Compare before={c.before[0]} after={c.after[0]} label={p.name} />
            <p className="st-cs-note st-mono">{c.beforeNote} Drag the handle to compare.</p>
          </div>
        </section>

        <section className="st-light st-pad st-cs-story" aria-label="The project">
          <div className="st-wrap st-cs-cols">
            <div className="st-cs-block">
              <h2 className="st-mono">The challenge</h2>
              {c.challenge.map((t) => <p key={t}>{t}</p>)}
            </div>
            <div className="st-cs-block">
              <h2 className="st-mono">Our thinking</h2>
              {c.thinking.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <div className="st-wrap">
            <div className="st-cs-built">
              <h2 className="st-mono">What we built</h2>
              <ul className="st-check">{c.built.map((t) => <li key={t}><Check size={18} aria-hidden="true" />{t}</li>)}</ul>
            </div>
            {c.outcome && (
              <div className="st-cs-outcome">
                <h2 className="st-mono">The outcome</h2>
                <ul>{c.outcome.map((o) => <li key={o.text}>{o.figure && <b>{o.figure}</b>}<span>{o.text}</span></li>)}</ul>
              </div>
            )}
          </div>
        </section>

        <section className="st-pad st-cs-gallery" aria-labelledby="cs-gallery">
          <div className="st-wrap">
            <h2 id="cs-gallery" className="st-h2">The new site, <em>section by section.</em></h2>
            <div className="st-cs-shots">
              {c.after.slice(1).map((s) => (
                <figure key={s.src}><img src={s.src} alt={s.alt} loading="lazy" decoding="async" /><figcaption>{s.alt}</figcaption></figure>
              ))}
            </div>
            {c.before.length > 1 && (
              <>
                <h3 className="st-cs-was st-mono">What it replaced</h3>
                <div className="st-cs-shots st-cs-old">
                  {c.before.slice(1).map((s) => (
                    <figure key={s.src}><img src={s.src} alt={s.alt} loading="lazy" decoding="async" /><figcaption>{s.alt}</figcaption></figure>
                  ))}
                </div>
              </>
            )}
            <a className="st-btn st-btn-ghost st-cs-visit" href={p.url} target="_blank" rel="noreferrer">Open the live site <ArrowUpRight size={18} /></a>
          </div>
        </section>

        <section className="st-light st-pad" aria-label="Book a call">
          <div className="st-wrap">
            <CallBand title="Want this kind of thinking on your website?" />
            <Link to={caseHref(next.slug)} className="st-cs-next">
              <span className="st-mono">Next case study</span>
              <b>{project(next.slug).name}: {next.headline}</b>
              <ArrowRight size={22} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <StudioFooter base="/studio" />
    </div>
  );
};

export default StudioCasePage;
