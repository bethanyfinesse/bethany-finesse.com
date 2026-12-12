import { PROJECTS } from "../content";
import { Selector } from "../components/Selector";
import { Device } from "../components/Device";

export function Projects() {
  return (
    <section id="projects" className="projects" aria-label="projects">
      <h2 className="glass-title glass-title--pink projects__title"><span>my</span><span>Projects</span></h2>
      <p className="body projects__intro">every build as i shipped it: the problem, how i coded it, and where it lives now.</p>
      {PROJECTS.map((p, i) => (
        <article key={p.name} className={`project ${i % 2 ? "project--flip" : ""}`}>
          <Selector tag={p.name.toLowerCase().replace(/\s+/g, "-")}><Device kind="laptop" label={p.name.toLowerCase()} /></Selector>
          <div className="project__info">
            <p className="small muted">{p.n} / {p.kind}</p>
            <h3 className="project__name">{p.name}<span className="caret" aria-hidden /></h3>
            <div className="row">{p.tags.map((t) => <span key={t} className="chip chip--glass">{t}</span>)}</div>
            <p className="body">{p.text}</p>
            <div className="thumbs">{[0, 1, 2, 3].map((n) => <span key={n} />)}</div>
            <div className="row">
              <a className="btn btn--primary" href="#">live demo ↗</a>
              <a className="link" href="#">github ↗</a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
