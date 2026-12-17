import { useRef, useState, type PointerEvent } from "react";
import { OFFERS } from "../content";
import { Img, Sticker } from "../components/ui";
import { Link } from "../router";

/** Drag the knob (or use arrow keys) to compare the old site and the redesign. */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = (e: PointerEvent) => {
    if (!box.current || (e.type === "pointermove" && e.buttons !== 1)) return;
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div className="ba" data-reveal>
      <div className="device device--laptop editorial-laptop">
        <img className="device__chrome" src="/images/ink-home/editorial-laptop.webp" alt="" draggable={false} />
          <div className="device__screen ba__screen" ref={box} onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); drag(e); }} onPointerMove={drag}>
            <div className="ba__before">
              <Img src="/images/cafe-luna-before.png" alt="café luna before the redesign" />
              <div className="mock-old" aria-hidden><i /><i /><i /><i /><i /><b>MENU?? → page 3</b></div>
            </div>
            <div className="ba__after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
              <Img src="/images/cafe-luna-after.png" alt="café luna after the redesign" />
              <div className="mock-new" aria-hidden><b>Café<br />Luna</b><small>today's menu · order</small><span>order now →</span></div>
            </div>
            <div className="ba__line" style={{ left: `${pos}%` }}>
              <button className="ba__knob" role="slider" aria-label="compare before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
                onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }}>‹›</button>
            </div>
          </div>
      </div>
    </div>
  );
}

export function WhatIDo() {
  return (
    <section id="what-i-do" className="wid wid--editorial" aria-label="what i do">
      <div className="section-head" data-reveal><h2 className="glass glass--maroon title">what i do</h2></div>
      <div className="service-manifesto" data-reveal><span>you dream it up.</span><strong>i make it.</strong></div>
      <div className="service-spreads collage-services">
        {OFFERS.map((o, tab) => (
          <article className={`service-spread service-spread--${o.key}`} key={o.key} aria-labelledby={`service-${o.key}`}>
            <div className="service-spread__copy" data-reveal>

              <h3 id={`service-${o.key}`} className="offer__title">{o.title}</h3>
              <p className="body">{o.copy}</p>
              <p className="steps">{o.steps.map((s, i) => <span key={s}>{i > 0 && <em>→</em>}{s}</span>)}</p>
              <div className="row">
                <Link to={`/?topic=${encodeURIComponent(o.topic)}#lets-talk`} className="btn btn--primary"
                  onClick={() => sessionStorage.setItem("topic", o.topic)}>{o.cta.replace(/ →$/, "")} <span className="arr" aria-hidden>→</span></Link>
                <Link className="link" to={o.link.href}>{o.link.label}</Link>
              </div>
            </div>
            <div className="service-spread__visual">
              {tab === 0 ? <BeforeAfter /> : (
                <div className="wid__devices pop" data-reveal>
                  <Img src="/images/projects/bridge-editorial/matte-matches.webp" alt="BridgeMind matching interface on a phone" className="service-phone service-phone--back" />
                  <Sticker name="leopard-star" className="service-star" />
                  <Img src="/images/projects/bridge-editorial/matte-welcome.webp" alt="BridgeMind welcome interface on a phone" className="service-phone service-phone--front" />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
