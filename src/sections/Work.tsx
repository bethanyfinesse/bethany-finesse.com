import { WORK, type WorkProject } from "../content";
import { Sticker } from "../components/ui";
import { ProjectMockup } from "../components/ProjectMockup";
import { Link } from "../router";

function ProjectCard({ project }: { project: WorkProject }) {
  const { slug, name, kind, tagline } = project;
  return (
    <article className={`pcard pcard--${slug}`} data-reveal>
      <Link to={`/work/${slug}`} className="pcard__link" aria-label={`${name} case study`}>
        <ProjectMockup project={project} />
        <div className="pcard__info">
          <div>
            <h3 className="pcard__name">{name}</h3>
            <p className="pcard__tagline">{tagline}</p>
          </div>
          <div className="pcard__meta">
            <span className="chip">{kind}</span>
            <span className="pcard__case-link">case study <span className="arr" aria-hidden>→</span></span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="projects" aria-labelledby="work-title">
      <div className="section-head" data-reveal>
        <h2 id="work-title" className="glass glass--maroon title">Featured Work</h2>
      </div>
      <div className="pcards">
        {WORK.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
      <Sticker name="ivory-hibiscus" className="float projects__flower" />
    </section>
  );
}
