import { useState } from "react";
import { OFFERS } from "../content";
import { Selector } from "../components/Selector";
import { Device } from "../components/Device";

/** Drag the knob to compare the old site with the redesign. */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <div className="ba">
      <span className="ba__label">before</span>
      <span className="ba__label ba__label--after">after ✦</span>
      <div className="device device--laptop">
        <div className="device__body">
          <div className="device__screen ba__screen">
            <img src="/images/cafe-luna-before.png" alt="café luna, before" />
            <img src="/images/cafe-luna-after.png" alt="café luna, after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} />
            <span className="ba__line" style={{ left: `${pos}%` }}><span className="ba__knob">‹›</span></span>
            <input aria-label="compare before and after" className="ba__range" type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} />
          </div>
        </div>
        <div className="device__base" />
      </div>
    </div>
  );
}

export function WhatIDo() {
  const [tab, setTab] = useState(0);
  const o = OFFERS[tab];
  return (
    <section id="what-i-do" className="wid" aria-label="what i do">
      <h2 className="glass-title glass-title--maroon wid__title">what i do</h2>
      <div className="wid__grid">
        <div>
          <div className="offer-tabs" role="tablist">
            {OFFERS.map((x, i) => (
              <button key={x.key} role="tab" aria-selected={i === tab} className={`offer-tab ${i === tab ? "is-active" : ""}`} onClick={() => setTab(i)}>
                {x.tab} <span className={`badge-chip ${i === 0 ? "badge-chip--main" : ""}`}>{x.badge}</span>
              </button>
            ))}
          </div>
          <Selector className="block">
            <div className="offer">
              <h3 className="offer__title">{o.title}</h3>
              <p className="body">{o.copy}</p>
              <p className="steps">{o.steps}</p>
              <div className="row">
                <a href="#lets-talk" className={`btn ${tab === 0 ? "btn--primary" : "btn--outline"}`}>{o.cta}</a>
                <a className="link" href="#designs">{o.link}</a>
              </div>
            </div>
          </Selector>
          {tab === 0 && <span className="selector__tag selector__tag--under">my main service</span>}
        </div>
        {tab === 0 ? (
          <BeforeAfter />
        ) : (
          <div className="wid__devices">
            <Device kind="tablet" label="flyer / socials" />
            <Device kind="phone" label="app" />
          </div>
        )}
      </div>
    </section>
  );
}
