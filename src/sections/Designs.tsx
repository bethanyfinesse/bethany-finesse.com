import { useState } from "react";
import { DESIGNS } from "../content";
import { Selector } from "../components/Selector";
import { Device } from "../components/Device";

export function Designs() {
  const [sel, setSel] = useState(1);
  return (
    <section id="designs" className="designs" aria-label="designs">
      <h2 className="glass-title glass-title--maroon designs__title">Designs</h2>
      <div className="designs__canvas">
        {DESIGNS.map((d, i) => (
          <button key={d.slug} className={`designs__item designs__item--${d.device}`} onClick={() => setSel(i)} aria-pressed={i === sel}>
            {i === sel ? (
              <Selector tag={d.slug}><Device kind={d.device} src={`/images/designs/${d.slug}.png`} label={d.name} /></Selector>
            ) : (
              <Device kind={d.device} src={`/images/designs/${d.slug}.png`} label={d.name} />
            )}
            <span className="designs__caption">{d.name}</span>
          </button>
        ))}
      </div>
      <div className="designs__label">
        <span className="designs__name">{DESIGNS[sel].name}</span>
        <a className="btn btn--dark" href={`/case-study/${DESIGNS[sel].slug}`}>case study ↗</a>
      </div>
    </section>
  );
}
