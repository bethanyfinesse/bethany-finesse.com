import { useEffect, useRef, useState } from "react";
import { ABOUT_SLIDES, AWARDS, BIO, CONTACT, EXPERIENCE, LEADERSHIP, NOW, SCHOOL } from "../content";
import { Device, Img, Sticker, Squiggle, useInk } from "../components/ui";
import { Link } from "../router";

function Hi() {
  return (
    <div className="hi">
      <h3 className="hi__title glass glass--maroon"><span>i'm</span><span>Bethany</span></h3>
      <p className="body">{BIO}</p>
      <p className="now">{NOW}</p>
      <div className="row">
        <a className="btn btn--primary" href={CONTACT.resume} download>résumé.pdf <span className="arr" aria-hidden>↓</span></a>
        <a className="link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin <span className="arr" aria-hidden>↗</span></a>
        <Link className="link link--pink" to="/#what-i-do">what i do <span className="arr" aria-hidden>→</span></Link>
      </div>
    </div>
  );
}

function Experience({ open, setOpen }: { open: number; setOpen: (i: number) => void }) {
  return (
    <div className="exp">
      {EXPERIENCE.map((e, i) =>
        i === open ? (
          <div key={e.title} className="panel pop">
            <span className="chip chip--pink">{e.dates}</span>
            <h4 className="panel__title">{e.title}</h4>
            <p className="org">{e.org}</p>
            <p className="body">{e.blurb}</p>
            <div className="row panel__tools" aria-label="tools i used">{e.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </div>
        ) : (
          <button key={e.title} className="row-item" onClick={() => setOpen(i)} aria-expanded="false">
            <span><span className="row-item__title">{e.title}</span><span className="org">{e.org} · {e.dates}</span></span>
            <span className="plus" aria-hidden>+</span>
          </button>
        )
      )}
      <p className="small exp__school"><b className="pink">education</b>&nbsp; {SCHOOL}</p>
    </div>
  );
}

/** ID badge: one real photo. The velvet lanyard sweeps in from the left edge of the page, through the ring and clasp, into the slot */
function Badge({ job }: { job: number }) {
  const j = EXPERIENCE[job];
  const words = j.title.split(" ");
  return (
    <div className="badge">
      <Img src="/images/badge.png" alt="" className="badge__img" fallback="frame" />
      <div className="badge__card" key={job}>
        {words.length > 2 && <p className="badge__l1">{words[0]}</p>}
        <p className="badge__l2">{words.length > 2 ? words.slice(1, -1).join(" ") : words[0]}</p>
        <p className="badge__l3">{words.length > 1 ? words[words.length - 1] : ""}<i className="dot" /></p>
        <Img src="/images/about.webp" alt="" className="badge__photo" fallback="frame" />
        <p className="badge__name"><span>bethany finesse</span></p>
        <p className="badge__post">{j.org} · {j.dates}</p>
      </div>
    </div>
  );
}

/* leadership + awards: text lives on the right; the matching pictures sit on the left (see OrgGallery / AwardShowcase) */
function Leadership({ org, setOrg }: { org: number; setOrg: (i: number) => void }) {
  const o = LEADERSHIP[org];
  return (
    <div className="lead">
      {LEADERSHIP.map((l, i) =>
        i === org ? (
          <div key={l.key} className="panel pop">
            <span className="chip chip--pink">0{i + 1} · {l.caption}</span>
            <h4 className="panel__title">{o.org}</h4>
            <p className="org">{o.meta}</p>
            {o.roles.map((r) => (
              <p key={r.role} className="body lead__role"><b>{r.role}</b> <span className="pink small">· {r.dates}</span><br />{r.text}</p>
            ))}
          </div>
        ) : (
          <button key={l.key} className="row-item" onClick={() => setOrg(i)}>
            <span><span className="row-item__title">{l.org}</span><span className="org">{l.meta}</span></span>
            <span className="plus" aria-hidden>+</span>
          </button>
        )
      )}
    </div>
  );
}

function Awards({ open, setOpen }: { open: number; setOpen: (i: number) => void }) {
  return (
    <div className="awards">
      {AWARDS.map((a, i) =>
        i === open ? (
          <div key={a.name} className="panel pop">
            <span className="chip chip--pink">{a.badge}</span>
            <h4 className="panel__title">{a.name}</h4>
            <p className="org">{a.event}</p>
            <p className="body">{a.text}</p>
            <div className="row">{a.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </div>
        ) : (
          <button key={a.name} className="row-item" onClick={() => setOpen(i)}>
            <span><span className="row-item__title">{a.name}</span><span className="org">{a.badge} · {a.event}</span></span>
            <span className="plus" aria-hidden>+</span>
          </button>
        )
      )}
    </div>
  );
}

/** left column, leadership: the org's photos, swapping with the org you pick on the right */
function OrgGallery({ org }: { org: number }) {
  const [photo, setPhoto] = useState(0);
  const o = LEADERSHIP[org];
  useEffect(() => setPhoto(0), [org]);
  return (
    <figure className="org-gallery surface pop" key={o.key}>
      <div className="org-gallery__frame">
        <Img key={`${o.key}${photo}`} src={`/images/leadership/${o.key}-${photo + 1}.jpg`} alt={`${o.org} photo ${photo + 1}`} className="fade-in" fallback="frame" />
      </div>
      <figcaption className="org-gallery__bar">
        <span className="meta">{o.org} · {photo + 1} / 4</span>
        <span className="org-gallery__nav">
          <button className="arrow arrow--sm" onClick={() => setPhoto((photo + 3) % 4)} aria-label="previous photo">←</button>
          <button className="arrow arrow--sm" onClick={() => setPhoto((photo + 1) % 4)} aria-label="next photo">→</button>
        </span>
      </figcaption>
    </figure>
  );
}

/** left column, awards: the winning build on its device */
function AwardShowcase({ open }: { open: number }) {
  const a = AWARDS[open];
  return (
    <div className={`award-show award-show--${a.device} pop`} key={a.slug}>
      <Device kind={a.device} src={`/images/projects/${a.slug}.png`} label={a.name} />
    </div>
  );
}

export function About() {
  const [slide, setSlide] = useState(0);
  const [job, setJob] = useState(0);
  const [org, setOrg] = useState(0);
  const [award, setAward] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const key = ABOUT_SLIDES[slide].key;
  const go = (n: number) => setSlide(Math.max(0, Math.min(ABOUT_SLIDES.length - 1, n)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.top > innerHeight * 0.5 || r.bottom < innerHeight * 0.5) return;
      if ((e.target as HTMLElement)?.closest("input,textarea")) return;
      if (e.key === "ArrowRight") setSlide((s) => Math.min(3, s + 1));
      if (e.key === "ArrowLeft") setSlide((s) => Math.max(0, s - 1));
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useInk(tabs, slide);
  return (
    <section id="about" className="about" ref={ref} aria-label="about">
      <Squiggle word={ABOUT_SLIDES[slide].word} key={key} />
      <div className="about__grid">
        <div className="about__left" data-reveal>
          {key === "experience" && <Badge job={job} />}
          {key === "hi" && (
            <div className="about__photo-sel">
              <Img src="/images/about.webp" alt="Bethany" className="about__photo" fallback="frame" />
            </div>
          )}
          {key === "leadership" && <OrgGallery org={org} />}
          {key === "awards" && <AwardShowcase open={award} />}
          {key === "awards" && <Sticker name="trophy" className="about__trophy" />}
          {key === "hi" && <Sticker name="pressed-flowers" className="about__flower" />}
        </div>

        <div className="about__right" data-reveal>
          <div className="switcher" role="tablist" aria-label="about" ref={tabs}>
            <span className="ink" aria-hidden />
            {ABOUT_SLIDES.map((s, i) => (
              <button key={s.key} role="tab" aria-selected={i === slide} className={`switcher__tab ${i === slide ? "is-on" : ""}`} onClick={() => go(i)}>
                0{i + 1} {s.key}
              </button>
            ))}
            <span className="switcher__spacer" />
            <span className="switcher__count">0{slide + 1}/04</span>
            <button className="switcher__arrow" aria-label="previous" disabled={slide === 0} onClick={() => go(slide - 1)}>←</button>
            <button className="switcher__arrow" aria-label="next" disabled={slide === 3} onClick={() => go(slide + 1)}> <span className="arr" aria-hidden>→</span></button>
          </div>
          <div className="slide" key={key} role="tabpanel">
            {key === "hi" && <Hi />}
            {key === "experience" && <Experience open={job} setOpen={setJob} />}
            {key === "leadership" && <Leadership org={org} setOrg={setOrg} />}
            {key === "awards" && <Awards open={award} setOpen={setAward} />}
          </div>
        </div>
      </div>
    </section>
  );
}
