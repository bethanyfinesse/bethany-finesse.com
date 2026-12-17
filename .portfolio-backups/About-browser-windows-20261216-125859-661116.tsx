import { useEffect, useRef, useState } from "react";
import { ABOUT_SLIDES, AWARDS, BIO, CONTACT, EXPERIENCE, LEADERSHIP, NOW, SCHOOL, type GalleryPhoto } from "../content";
import { Img, Sticker, Squiggle, useInk } from "../components/ui";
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

function Badge({ job }: { job: number }) {
  const j = EXPERIENCE[job];
  const words = j.title.split(" ");
  return (
    <div className="badge badge--connected">
      <Img src="/images/ink-home/connected-id.webp" alt="" className="badge__assembly" />
      <div className="badge__card">
        <div className="badge__details" key={job}>
          <div className="badge__role">
            {words.length > 2 && <p className="badge__l1">{words[0]}</p>}
            <p className="badge__l2">{words.length > 2 ? words.slice(1, -1).join(" ") : words[0]}</p>
            {words.length > 1 && <p className="badge__l3">{words[words.length - 1]}</p>}
          </div>
          <Img src="/images/experience-headshot.webp" alt="" className="badge__photo" fallback="frame" />
          <p className="badge__name"><span>bethany finesse</span></p>
          <p className="badge__post">{j.org}<br />{j.dates}</p>
        </div>
      </div>
    </div>
  );
}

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
            {a.text && <p className="body">{a.text}</p>}
            {a.stack && <div className="row">{a.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>}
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

function PhotoGallery({ label, directory, slides, frameRatio }: {
  label: string; directory: "leadership" | "projects"; slides: GalleryPhoto[][]; frameRatio?: string;
}) {
  const photos = slides.flat();
  const [selected, setSelected] = useState(0);
  const count = photos.length;
  const current = photos[Math.min(selected, count - 1)];
  const move = (step: number) => setSelected((index) => (index + step + count) % count);
  if (!current) return null;
  return (
    <figure className={`photo-gallery photo-gallery--viewer ${count > 1 ? "has-thumbnails" : ""}`}
      onKeyDown={(e) => {
        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault(); e.stopPropagation(); move(e.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className="photo-viewer__window">
        <div className="photo-viewer__toolbar">
          <span className="photo-viewer__filename" title={current.file}>{current.file}</span>
          {count > 1 && (
            <span className="photo-gallery__nav" aria-label="Photo navigation">
              <button type="button" className="arrow arrow--sm" onClick={() => move(-1)} aria-label="Previous photo">←</button>
              <button type="button" className="arrow arrow--sm" onClick={() => move(1)} aria-label="Next photo">→</button>
            </span>
          )}
        </div>
        <div className="photo-gallery__frame" style={{ aspectRatio: frameRatio }}>
          <Img key={current.file} src={`/images/${directory}/${current.file}`} alt={current.alt} className="fade-in" fallback="frame" style={{ objectPosition: current.objectPosition }} />
        </div>
      </div>
      {count > 1 && (
        <div className="photo-viewer__thumbs" aria-label="Choose a photo">
          {photos.map((photo, i) => (
            <button type="button" key={`${photo.file}-${i}`} aria-label={`View photo ${i + 1}: ${photo.alt}`}
              aria-pressed={i === selected} className={`photo-viewer__thumb ${i === selected ? "is-selected" : ""}`}
              onClick={() => setSelected(i)}>
              <Img src={`/images/${directory}/${photo.file}`} alt="" fallback="frame" style={{ objectPosition: photo.objectPosition }} />
              <span>{photo.file}</span>
            </button>
          ))}
        </div>
      )}
      <figcaption className="photo-viewer__caption" aria-live="polite">{label}{count > 1 && ` · ${selected + 1} / ${count}`}</figcaption>
    </figure>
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
  const activeOrg = LEADERSHIP[org];
  const activeAward = AWARDS[award];
  const go = (n: number) => setSlide(Math.max(0, Math.min(ABOUT_SLIDES.length - 1, n)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.top > innerHeight * 0.5 || r.bottom < innerHeight * 0.5) return;
      if ((e.target as HTMLElement)?.closest("input,textarea,select,[contenteditable],.photo-gallery")) return;
      if (e.key === "ArrowRight") setSlide((s) => Math.min(3, s + 1));
      if (e.key === "ArrowLeft") setSlide((s) => Math.max(0, s - 1));
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useInk(tabs, slide);
  return (
    <section id="about" className="about" ref={ref} aria-label="about">
      <Squiggle word={ABOUT_SLIDES[slide].word} length={key === "hi" ? 4 : ABOUT_SLIDES[slide].word.length} key={key} />
      <div className="about__grid">
        <div className="switcher about__tabs" role="tablist" aria-label="about" ref={tabs} data-reveal>
          <span className="ink" aria-hidden />
          {ABOUT_SLIDES.map((s, i) => (
            <button key={s.key} role="tab" id={`about-tab-${i}`} aria-controls="about-active-panel" aria-selected={i === slide} className={`switcher__tab ${i === slide ? "is-on" : ""}`} onClick={() => go(i)}>
              0{i + 1} {s.key}
            </button>
          ))}
          <span className="switcher__spacer" />
          <span className="switcher__count">0{slide + 1}/04</span>
          <button className="switcher__arrow" aria-label="previous" disabled={slide === 0} onClick={() => go(slide - 1)}>←</button>
          <button className="switcher__arrow" aria-label="next" disabled={slide === 3} onClick={() => go(slide + 1)}> <span className="arr" aria-hidden>→</span></button>
        </div>
        <div className="about__left" data-reveal>
          {key === "experience" && <Badge job={job} />}
          {key === "hi" && (
            <div className="about__camera">
              <Img src="/images/ink-home/retro-camera.webp" className="about__camera-body" alt="" />
              <div className="about__camera-screen"><Img src="/images/about-photo.webp" alt="Bethany Finesse" className="about__photo" fallback="frame" /></div>
            </div>
          )}
          {key === "leadership" && <PhotoGallery key={activeOrg.key} label={activeOrg.org} directory="leadership" slides={activeOrg.slides} />}
          {key === "awards" && <PhotoGallery key={activeAward.name} label={activeAward.name} directory="projects" slides={activeAward.slides} frameRatio={activeAward.frameRatio} />}
          {key === "hi" && <Sticker name="pressed-flowers" className="about__flower" />}
        </div>

        <div className="about__right" data-reveal>
          <div className={`slide ${key === "hi" ? "" : "about-doc"}`} key={key} role="tabpanel" id="about-active-panel" aria-labelledby={`about-tab-${slide}`}>
            {key !== "hi" && <div className="about-doc__bar"><span>{key}.html</span></div>}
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
