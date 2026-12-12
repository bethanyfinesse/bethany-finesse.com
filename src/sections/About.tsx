import { useEffect, useState } from "react";
import { ABOUT_SLIDES, AWARDS, BIO, CONTACT, EXPERIENCE, LEADERSHIP, NOW, SCHOOL, TOOLS } from "../content";
import { Selector } from "../components/Selector";
import { Device } from "../components/Device";

const WORDS: Record<(typeof ABOUT_SLIDES)[number], string> = { hi: "hi", experience: "Experience", leadership: "Leadership", awards: "Awards" };

/** Squiggly title: the word, last letter stretched, riding a sine wave. */
function Squiggle({ word }: { word: string }) {
  const letters = (word + word.slice(-1).repeat(40)).split("");
  return (
    <div className="squiggle glass-title glass-title--olive" aria-label={word} role="heading" aria-level={2}>
      {letters.map((c, i) => (
        <span key={i} aria-hidden style={{ transform: `translateY(${Math.sin(i / 3.2) * 14}px)` }}>{c}</span>
      ))}
    </div>
  );
}

export function About() {
  const [slide, setSlide] = useState(0);
  const [openJob, setOpenJob] = useState(0);
  const [org, setOrg] = useState(0);
  const [award, setAward] = useState(0);
  const key = ABOUT_SLIDES[slide];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const sec = document.getElementById("about")?.getBoundingClientRect();
      if (!sec || sec.top > window.innerHeight / 2 || sec.bottom < window.innerHeight / 2) return;
      if (e.key === "ArrowRight") setSlide((s) => Math.min(3, s + 1));
      if (e.key === "ArrowLeft") setSlide((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const job = EXPERIENCE[openJob];

  return (
    <section id="about" className="about" aria-label="about">
      <Squiggle word={WORDS[key]} />
      <div className="about__grid">
        {/* LEFT: photo (hi/leadership/awards) or badge (experience) */}
        <div className="about__left">
          {key === "experience" ? (
            <div className="badge">
              <img className="badge__lanyard" src="/images/badge-lanyard.png" alt="" aria-hidden />
              <div className="badge__card">
                <p className="badge__l1">{job.title.split(" ")[0]}</p>
                <p className="badge__l2">{job.title.split(" ").slice(1, -1).join(" ") || job.title}</p>
                <p className="badge__l3">{job.title.split(" ").slice(-1)}<i className="dot" /></p>
                <img className="badge__photo" src="/images/about.png" alt="" />
                <p className="badge__name">bethany finesse</p>
                <p className="badge__post">{job.org} · {job.dates}</p>
              </div>
            </div>
          ) : (
            <Selector tag="meeeeee"><img className="about__photo" src="/images/about.png" alt="Bethany" /></Selector>
          )}
        </div>

        {/* RIGHT */}
        <div className="about__right">
          <div className="switcher" role="tablist" aria-label="about slides">
            {ABOUT_SLIDES.map((s, i) => (
              <button key={s} role="tab" aria-selected={i === slide} className={`switcher__tab ${i === slide ? "is-active" : ""}`} onClick={() => setSlide(i)}>
                0{i + 1} {s}
              </button>
            ))}
            <span className="switcher__spacer" />
            <span className="switcher__count">0{slide + 1}/04</span>
            <button className="switcher__arrow" aria-label="previous" disabled={slide === 0} onClick={() => setSlide(slide - 1)}>←</button>
            <button className="switcher__arrow" aria-label="next" disabled={slide === 3} onClick={() => setSlide(slide + 1)}>→</button>
          </div>

          {key === "hi" && (
            <div className="slide">
              <h3 className="hi__title glass-title glass-title--maroon"><span>i'm</span><span>Bethany</span></h3>
              <p className="body">{BIO}</p>
              <p className="now">{NOW}</p>
              <div className="row">
                <a className="btn btn--primary" href={CONTACT.resume} download>résumé.pdf ↓</a>
                <a className="link" href={CONTACT.linkedin}>linkedin ↗</a>
                <a className="link link--pink" href="#what-i-do">what i do →</a>
              </div>
            </div>
          )}

          {key === "experience" && (
            <div className="slide">
              {EXPERIENCE.map((e, i) =>
                i === openJob ? (
                  <Selector key={e.title} tag={`${e.org} · ${i === 0 ? "now" : e.dates}`} className="block">
                    <div className="panel">
                      <span className="chip chip--pink">{e.dates}</span>
                      <h4 className="panel__title">{e.title}</h4>
                      <p className="org">{e.org}</p>
                      <p className="body">{e.blurb}</p>
                    </div>
                  </Selector>
                ) : (
                  <button key={e.title} className="row-item" onClick={() => setOpenJob(i)}>
                    <span><span className="row-item__title">{e.title}</span><span className="org">{e.org} · {e.dates}</span></span>
                    <span className="plus">+</span>
                  </button>
                )
              )}
              <p className="small"><b className="pink">school</b> {SCHOOL}</p>
              <p className="small"><b className="pink">skills + tools</b> <span className="muted">hover a logo to see where i used it</span></p>
              <ul className="tools">
                {TOOLS.map((t) => <li key={t} title={t} className="tool">{t.slice(0, 2)}</li>)}
              </ul>
            </div>
          )}

          {key === "leadership" && (
            <div className="slide">
              <div className="leadership is-showing">
                <div className="gallery">
                  <div className="gallery__stack" />
                  <div className="gallery__stack gallery__stack--2" />
                  <div className="gallery__main">[ photo ]</div>
                  <div className="gallery__thumbs">{[0, 1, 2, 3].map((n) => <span key={n} className={n === 0 ? "is-on" : ""} />)}</div>
                  <p className="pink small">01 {LEADERSHIP[org].caption} · 1 / 12</p>
                </div>
                <div>
                  <h4 className="lead__org">{LEADERSHIP[org].org}</h4>
                  <p className="org">{LEADERSHIP[org].meta}</p>
                  <div className="row">{LEADERSHIP[org].chips.map((c) => <span key={c} className="chip chip--glass">{c}</span>)}</div>
                  {LEADERSHIP[org].roles.map((r) => (
                    <p key={r.role} className="body"><b>{r.role}</b> <span className="pink small">{r.dates}</span><br />{r.text}</p>
                  ))}
                  <a className="btn btn--primary" href="#">see all photos ↗</a>
                </div>
                <span className="leadership__tag">{LEADERSHIP[org].org.toLowerCase()} · showing</span>
              </div>
              {LEADERSHIP.map((l, i) => i !== org && (
                <button key={l.org} className="row-item" onClick={() => setOrg(i)}>
                  <span><span className="row-item__title">0{i + 1} {l.org}</span><span className="org">{l.meta}</span></span>
                  <span className="plus">+</span>
                </button>
              ))}
            </div>
          )}

          {key === "awards" && (
            <div className="slide">
              {AWARDS.map((a, i) =>
                i === award ? (
                  <Selector key={a.name} tag={`${a.name.toLowerCase()} · ${a.badge}`} className="block">
                    <div className="panel panel--split">
                      <div>
                        <span className="chip chip--pink">{a.badge}</span>
                        <h4 className="panel__title">{a.name}</h4>
                        <p className="org">{a.event}</p>
                        <p className="body">{a.text}</p>
                        <div className="row">{a.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                        <a className="link" href="#">see it ↗</a>
                      </div>
                      <Device kind={a.device} label={a.name.toLowerCase()} className="panel__device" />
                    </div>
                  </Selector>
                ) : (
                  <button key={a.name} className="row-item" onClick={() => setAward(i)}>
                    <span><span className="row-item__title">{a.name}</span><span className="org">{a.badge} · {a.event}</span></span>
                    <span className="plus">+</span>
                  </button>
                )
              )}
              <img className="trophy" src="/images/stickers/trophy.png" alt="" aria-hidden />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
