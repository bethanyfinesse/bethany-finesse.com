import { useEffect, useState } from "react";
import { SECTIONS } from "../content";
import { Selector } from "./Selector";

/** Pinned nav. The selector follows whichever section is on screen. */
export function Nav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = [...SECTIONS.map((s) => s.id), "lets-talk"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="nav__logo" aria-label="Bethany Finesse — back to top">BF</a>
      <nav className="nav__links" aria-label="sections">
        {SECTIONS.map((s) =>
          active === s.id ? (
            <Selector key={s.id}><a href={`#${s.id}`} aria-current="true" className="nav__link is-active">{s.label}</a></Selector>
          ) : (
            <a key={s.id} href={`#${s.id}`} className="nav__link">{s.label}</a>
          )
        )}
      </nav>
      <a href="#lets-talk" className={`btn btn--primary nav__cta ${active === "lets-talk" ? "is-active" : ""}`}>let's talk →</a>
    </header>
  );
}
