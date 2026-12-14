import { useRef, useState, type PointerEvent } from "react";
import { OFFERS } from "../content";
import { Device, Img, useInk } from "../components/ui";
import { Link } from "../router";

/** Drag the knob (or use arrow keys) to compare the old site and the redesign. */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const [hint, setHint] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const drag = (e: PointerEvent) => {
    if (!box.current || (e.type === "pointermove" && e.buttons !== 1)) return;
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
    setHint(false);
  };
  return (
    <div className="ba" data-reveal>
      <span className="label label--dark">before</span>
      <span className="label label--pink">after ✦</span>
      <div className="device device--laptop">
        <img className="device__chrome" src="/images/devices/laptop.webp" alt="" draggable={false} />
          <div className="device__screen ba__screen" ref={box} onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); drag(e); }} onPointerMove={drag}>
            <div className="ba__before">
              <Img src="/images/cafe-luna-before.png" alt="café luna before the redesign" />
              <div className="mock-old" aria-hidden><i /><i /><i /><i /><i /><b>MENU?? → page 3</b></div>
            </div>
            <div className="ba__after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
              <Img src="/images/cafe-luna-after.png" alt="café luna after the redesign" />
              <div className="mock-new" aria-hidden><b>Café<br />Luna</b><small>today's menu · order</small><span>order now →</span></div>
            </div>
            <div className={`ba__line ${hint ? "is-hint" : ""}`} style={{ left: `${pos}%` }}>
              <button className="ba__knob" role="slider" aria-label="compare before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
                onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }}>‹›</button>
            </div>
            {hint && <span className="drag-pill" style={{ left: `${pos}%` }}>drag</span>}
          </div>
      </div>
    </div>
  );
}

export function WhatIDo() {
  const [tab, setTab] = useState(0);
  const o = OFFERS[tab];
  const tabs = useRef<HTMLDivElement>(null);
  useInk(tabs, tab);
  return (
    <section id="what-i-do" className="wid" aria-label="what i do">
      <div className="section-head" data-reveal><h2 className="glass glass--maroon title">what i do</h2></div>
      <div className="wid__grid">
        <div data-reveal>
          <div className="offer-tabs" role="tablist" ref={tabs}>
            <span className="ink" aria-hidden />
            {OFFERS.map((x, i) => (
              <button key={x.key} role="tab" aria-selected={i === tab} className={`offer-tab ${i === tab ? "is-on" : ""}`} onClick={() => setTab(i)}>
                {x.num} {x.tab} <span className={`mini ${i === 0 ? "mini--main" : ""}`}>{x.badge}</span>
              </button>
            ))}
          </div>
          <div className="offer-wrap">
            <div className="block pop" key={o.key}>
              <div className="offer">
                <h3 className="offer__title">{o.title}</h3>
                <p className="body">{o.copy}</p>
                <p className="steps">{o.steps.map((s, i) => <span key={s}>{i > 0 && <em>→</em>}{s}</span>)}</p>
                <div className="row">
                  <Link to={`/?topic=${encodeURIComponent(o.topic)}#lets-talk`} className={`btn ${tab === 0 ? "btn--primary" : "btn--outline"}`}
                    onClick={() => sessionStorage.setItem("topic", o.topic)}>{o.cta.replace(/ →$/, "")} <span className="arr" aria-hidden>→</span></Link>
                  <Link className="link" to={o.link.href}>{o.link.label}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {tab === 0 ? <BeforeAfter /> : (
          <div className="wid__devices pop">
            <Device kind="tablet" src="/images/designs/bloom-studio.png" label="flyer / socials" />
            <Device kind="phone" src="/images/projects/bridgemind.png" label="app" />
          </div>
        )}
      </div>
    </section>
  );
}
