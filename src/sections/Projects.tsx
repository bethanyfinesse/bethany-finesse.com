import { PROJECTS } from "../content";
import { Img, Sticker } from "../components/ui";
import { Link } from "../router";

/** compact: a glimpse of each build; the full story lives in its case study */
function Project({ p }: { p: (typeof PROJECTS)[number] }) {
  const main = p.caseStudy || p.demo || p.repo;
  return (
    <article className="pcard" data-reveal>
      <div className="browser browser--sm" aria-hidden>
        <div className="browser__bar"><i /><i /><i /><span className="browser__url">{p.slug}.app</span></div>
        <div className="browser__screen"><Img src={`/images/projects/${p.slug}-1.png`} alt="" /></div>
      </div>
      <div className="pcard__info">
        <p className="pcard__kind">{p.kind} · {p.tags[0]}</p>
        <h3 className="pcard__name">{p.name}<span className="caret" aria-hidden /></h3>
        <p className="body">{p.text}</p>
        <div className="row pcard__tags">{p.tags.slice(1).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="row pcard__actions">
          {p.caseStudy && <Link to={p.caseStudy} className="btn btn--primary">case study <span className="arr" aria-hidden>→</span></Link>}
          {p.demo && <a className="btn btn--primary" href={p.demo} target="_blank" rel="noreferrer">live demo <span className="arr" aria-hidden>↗</span></a>}
          {p.repo && <a className="link" href={p.repo} target="_blank" rel="noreferrer">github <span className="arr" aria-hidden>↗</span></a>}
        </div>
      </div>
      {main && p.caseStudy && <Link to={p.caseStudy} className="pcard__hit" aria-hidden tabIndex={-1} />}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="projects" aria-label="projects">
      <div className="section-head" data-reveal>
        <h2 className="glass glass--maroon title">Projects</h2>
        <p className="kicker">things i've built and shipped. open one for the full story ✦</p>
      </div>
      <div className="pcards">
        {PROJECTS.map((p) => <Project key={p.slug} p={p} />)}
      </div>
      <Sticker name="ivory-hibiscus" className="float projects__flower" />
    </section>
  );
}
