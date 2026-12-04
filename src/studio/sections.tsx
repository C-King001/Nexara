import { useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BOOK_CALL, EMAIL, INSTAGRAM, LINKEDIN, PROJECTS, SERVICES, TESTIMONIALS, project } from "./data";
import { CASES, caseHref } from "./cases";
import type { CaseShot, CaseStudy } from "./cases";

// Shared studio sections: used on /studio and on the case study pages.

/** Drag (or arrow-key) between the old site and the new one. Same 16:10 frame for both. */
export const Compare = ({ before, after, label }: { before: CaseShot; after: CaseShot; label: string }) => {
  const [pos, setPos] = useState(50);
  return (
    <figure className="st-compare" style={{ "--pos": `${pos}%` } as CSSProperties}>
      <img src={after.src} alt={`After: ${after.alt}`} decoding="async" />
      <div className="st-compare-before">
        <img src={before.src} alt={`Before: ${before.alt}`} decoding="async" />
      </div>
      <span className="st-compare-tag st-mono" data-side="before" aria-hidden="true">Before</span>
      <span className="st-compare-tag st-mono" data-side="after" aria-hidden="true">After</span>
      <span className="st-compare-line" aria-hidden="true"><i /></span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${label}: slide to compare the old site with the new one`} aria-valuetext={`${pos}% showing the old site`} />
    </figure>
  );
};

export const CaseCard = ({ c, n }: { c: CaseStudy; n: number }) => {
  const p = project(c.slug);
  return (
    <Link to={caseHref(c.slug)} className="st-case" style={{ "--bg": p.bg, "--fg": p.fg } as CSSProperties}>
      <div className="st-case-shots" aria-hidden="true">
        <img src={c.before[0].src} alt="" loading="lazy" decoding="async" />
        <img src={c.after[0].src} alt="" loading="lazy" decoding="async" />
        <span className="st-mono" data-side="before">Before</span>
        <span className="st-mono" data-side="after">After</span>
      </div>
      <div className="st-case-meta">
        <span className="st-mono">Case study 0{n} · {p.name}</span>
        <h3>{c.headline}</h3>
        <span className="st-case-go">Read the case study <ArrowRight size={17} aria-hidden="true" /></span>
      </div>
    </Link>
  );
};

export const CaseStudies = () => (
  <div className="st-cases">
    {CASES.map((c, i) => <CaseCard key={c.slug} c={c} n={i + 1} />)}
  </div>
);

export const Founder = () => (
  <div className="st-founder">
    <figure className="st-founder-photo">
      <img src="/images/faithful-2026.jpg" alt="Faithful Nyama, founder of Nexara" loading="lazy" decoding="async" width={1000} height={1000} />
    </figure>
    <div className="st-founder-copy">
      <p className="st-founder-quote">“I'm Faithful, founder of Nexara. A website should do more than look good. It should help people understand a business, see its value and feel confident taking the next step. That's the thinking behind every project we take on.”</p>
      <p className="st-dim">You'll speak to me on the first call. Bring your current site, or just the idea, and we'll work out what it needs to do.</p>
      <div className="st-founder-links">
        <Link className="st-btn" to={BOOK_CALL}>Book a call with Faithful <ArrowRight size={18} /></Link>
        <a className="st-link" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
      </div>
    </div>
  </div>
);

export const Testimonials = () => (
  <div className="st-quotes">
    <div className="st-quotes-head">
      <h3>What clients say about working with us</h3>
      <p className="st-dim">These are from automation and social media projects, word for word. Website clients' words will join them here.</p>
    </div>
    <ul>
      {TESTIMONIALS.map((t) => (
        <li key={t.name} className="st-quote">
          <span className="st-mono st-quote-work">{t.work}</span>
          <blockquote>“{t.quote}”</blockquote>
          <div className="st-quote-who">
            {t.img ? <img src={t.img} alt="" loading="lazy" decoding="async" /> : <span aria-hidden="true">{t.name[0]}</span>}
            <p><b>{t.name}</b><small>{t.role}</small></p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

/** "Let's talk" band: the call itself is the offer. */
export const CallBand = ({ title, children }: { title: string; children?: string }) => (
  <div className="st-callband">
    <div>
      <h3>{title}</h3>
      <p>{children ?? "Bring your current website, if you have one, and tell us what you want it to do. We'll talk through what's working, what could be better, and whether we're the right fit."}</p>
    </div>
    <div className="st-callband-cta">
      <Link className="st-btn" to={BOOK_CALL}>Book a 30-minute call <ArrowRight size={18} /></Link>
      <small className="st-mono">No obligation to go ahead</small>
    </div>
  </div>
);

export const StudioFooter = ({ base = "" }: { base?: string }) => (
  <footer className="st-foot">
    <div className="st-wrap">
      <div className="st-foot-top">
        <h2>Your next customer is looking. <em>Give them a reason to choose you.</em></h2>
        <div className="st-foot-cta">
          <Link className="st-btn" to={BOOK_CALL}>Book a call <ArrowRight size={18} /></Link>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <div className="st-foot-cols">
        <div>
          <h3>Websites</h3>
          <ul>{SERVICES.map((s) => <li key={s.id}><a href={`${base}#websites`}>{s.title}</a></li>)}</ul>
        </div>
        <div>
          <h3>Add-ons</h3>
          <ul>
            <li><a href={`${base}#creative`}>Motion &amp; video</a></li>
            <li><a href={`${base}#creative`}>Popups &amp; lead capture</a></li>
            <li><a href={`${base}#creative`}>Email marketing</a></li>
            <li><a href={`${base}#addons`}>SEO · AEO · GEO</a></li>
            <li><a href={`${base}#pricing`}>Launch &amp; integrations</a></li>
          </ul>
        </div>
        <div>
          <h3>Case studies</h3>
          <ul>
            {CASES.map((c) => <li key={c.slug}><Link to={caseHref(c.slug)}>{project(c.slug).name}</Link></li>)}
            {PROJECTS.filter((p) => !CASES.some((c) => c.slug === p.slug)).slice(0, 3).map((p) => <li key={p.slug}><a href={p.url} target="_blank" rel="noreferrer">{p.name} <ArrowUpRight size={13} aria-hidden="true" /></a></li>)}
          </ul>
        </div>
        <div>
          <h3>Studio</h3>
          <ul>
            <li><a href={`${base}#pricing`}>Pricing</a></li>
            <li><a href={`${base}#faq`}>FAQs</a></li>
            <li><Link to={BOOK_CALL}>Book a call</Link></li>
            <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a></li>
            <li><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} aria-hidden="true" /></a></li>
            <li><Link to="/">Nexara automation</Link></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="st-wrap" aria-hidden="true"><div className="st-wordmark">Nexara<i /></div></div>
    <div className="st-legal">
      <div className="st-wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", width: "100%" }}>
        <span>© {new Date().getFullYear()} Nexara Creative Studio</span>
        <span>Website design &amp; development</span>
      </div>
    </div>
  </footer>
);
