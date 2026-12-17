import type { WorkProject } from "../content";
import { Img } from "./ui";
import "./doableFeaturedPreview.css";

export function ProjectMockup({ project, hero = false }: { project: WorkProject; hero?: boolean }) {
  if (project.slug === "doable") {
    const base = "/images/projects/doable-editorial/approved-device-";
    return (
      <div className={`project-mockup doable-featured-preview${hero ? " project-mockup--hero" : ""}`} role="img" aria-label="Doable solution: discovery, welcome and community garden screens">
        <div className="doable-featured-phones" aria-hidden="true">
          <img className="doable-featured-left" src={`${base}discovery.webp`} alt="" />
          <img className="doable-featured-main" src={`${base}welcome.webp`} alt="" />
          <img className="doable-featured-right" src={`${base}garden.webp`} alt="" />
        </div>
      </div>
    );
  }
  if (project.display === "extension") {
    return (
      <div className={`project-mockup${hero ? " project-mockup--hero" : ""}`}>
        <div className="project-mockup__laptop">
          <Img
            src="/images/projects/aimend-studio-cover.webp"
            srcSet="/images/projects/aimend-studio-cover-small.webp 840w, /images/projects/aimend-studio-cover.webp 1536w"
            sizes={hero ? "(max-width: 1240px) 100vw, 1200px" : "(max-width: 620px) 110vw, (max-width: 900px) 55vw, 480px"}
            alt="AiMEND savings dashboard displayed on a laptop"
            fallback="frame"
          />
        </div>
      </div>
    );
  }

  const [primary, left, right = left] = project.screens;

  return (
    <div
      className={`project-mockup project-mockup--${project.slug} project-mockup--mobile${hero ? " project-mockup--hero" : ""}`}
      role="img"
      aria-label={`${project.name} prototype: ${primary.caption}, ${left.caption}, and ${right.caption}`}
    >
      <div className="project-mockup__screen project-mockup__screen--left" aria-hidden="true">
        <Img src={left.src} />
      </div>
      <div className="project-mockup__screen project-mockup__screen--right" aria-hidden="true">
        <Img src={right.src} />
      </div>
      <div className="project-mockup__screen project-mockup__screen--primary" aria-hidden="true">
        <Img src={primary.src} />
      </div>
    </div>
  );
}
