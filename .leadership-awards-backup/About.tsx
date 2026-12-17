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
  const photos = o.slides.flat();
  const [photo, setPhoto] = useState(0);
  const start = useRef<number | null>(null);
  const move = (n: number) => setPhoto(i => (i + n + photos.length) % photos.length);
  const visible = [photo, (photo + 1) % photos.length];
  const select = (i: number) => { setOrg(i); setPhoto(0); };
  return (
    <div className="lead-dossier">
      <figure className="lead-dossier__gallery" aria-label={o.org + " photo album sleeve"}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault(); e.stopPropagation(); move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <figcaption className="lead-dossier__gallery-caption">{o.caption}</figcaption>
        <div className="lead-dossier__proof" tabIndex={0} role="group" aria-label="Two leadership photographs in a photo sleeve. Swipe or use arrow keys to browse."
          onPointerDown={e => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerUp={e => {
            if (start.current !== null) {
              const d = e.clientX - start.current;
              if (Math.abs(d) > 25) move(d < 0 ? 1 : -1);
            }
            start.current = null;
          }}
          onPointerCancel={() => { start.current = null; }}>
          <img className="lead-dossier__sleeve" src="/images/ink-home/lead-photo-sleeve.png" alt="" aria-hidden="true" draggable={false} />
          {visible.map((index, i) => {
            const item = photos[index];
            const wide = org === 0 && (item.file === "herscript-3.webp" || item.file === "herscript-4.webp");
            return (
              <div className={`lead-dossier__proof-photo slot-${i}${wide ? " is-wide" : ""}`} key={i}>
                <img src={`/images/leadership/${item.file}`} alt={item.alt} style={{ objectPosition: item.objectPosition }} draggable={false} />
              </div>
            );
          })}
        </div>
        <div className="lead-dossier__photo-nav">
          <span aria-live="polite">{String(visible[0] + 1).padStart(2, "0")}–{String(visible[1] + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
          <div><button type="button" onClick={() => move(-1)} aria-label="Previous photographs">‹</button><button type="button" onClick={() => move(1)} aria-label="Next photographs">›</button></div>
        </div>
      </figure>
      <article className="lead-dossier__paper" id="lead-dossier-record" aria-label={o.org + " leadership record"}>
        <div className="lead-dossier__copy">
          <header className="lead-dossier__identity">
            <div className="lead-dossier__identity-head">
              <h3>{o.org}</h3>
              <nav className="lead-dossier__orgs" aria-label="Other leadership organizations">
                {LEADERSHIP.map((l, i) => i !== org && (
                  <button key={l.key} type="button" aria-label={`View ${l.org} leadership`} aria-controls="lead-dossier-record" onClick={() => select(i)}>
                    {l.org}<span aria-hidden="true">+</span>
                  </button>
                ))}
              </nav>
            </div>
            <p>{o.meta}</p>
            <p className="lead-dossier__chips">{o.chips.filter(chip => !o.meta.toLowerCase().includes(chip.toLowerCase())).join(" · ")}</p>
          </header>
          <div className="lead-dossier__record" aria-label="Leadership roles" role="group">
            {o.roles.map(r => (
              <div key={r.role} className="lead-dossier__role">
                <div className="lead-dossier__role-head">
                  <h4>{r.role}</h4><span>{r.dates}</span>
                </div>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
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

function PhotoGallery({ label, directory, slides }: {
  label: string; directory: "leadership" | "projects"; slides: GalleryPhoto[][]; frameRatio?: string;
}) {
  const photos = slides.flat();
  const [selected, setSelected] = useState(0);
  const count = photos.length;
  const current = photos[Math.min(selected, count - 1)];
  const move = (step: number) => setSelected((index) => Math.max(0, Math.min(count - 1, index + step)));
  if (!current) return null;
  const path = `/images/${directory}/${current.file}`;
  return (
    <figure className={`photo-gallery photo-gallery--viewer ${count > 1 ? "has-thumbnails" : ""}`}
      onKeyDown={(e) => {
        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault(); e.stopPropagation(); move(e.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className="photo-viewer__window archive-window">
        <div className={`supplied-photo-frame supplied-photo-frame--${directory}`}>
          <img className="supplied-photo-frame__chrome" src={directory === "leadership" ? "/images/ink-home/photo-211737.webp" : "/images/ink-home/photo-211724.webp"} alt="" />
          <a className="supplied-photo-frame__image" href={path} target="_blank" rel="noreferrer" aria-label="Open original photo">
            <Img key={current.file} src={path} alt={current.alt} fallback="frame" style={{ objectPosition: current.objectPosition }} />
          </a>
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
  const activeAward = AWARDS[award];
  const archiveEntries = key === "experience" ? EXPERIENCE.map((item) => item.title)
    : key === "leadership" ? LEADERSHIP.map((item) => item.org)
    : AWARDS.map((item) => item.name);
  const archiveIndex = key === "experience" ? job : key === "leadership" ? org : award;
  const archiveSelect = key === "experience" ? setJob : key === "leadership" ? setOrg : setAward;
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
      <div className={`about__grid collage--${key}`}>
        <div className="switcher about__tabs" role="tablist" aria-label="about" ref={tabs} data-reveal>
          <span className="ink" aria-hidden />
          {ABOUT_SLIDES.map((s, i) => (
            <button key={s.key} role="tab" id={`about-tab-${i}`} aria-controls="about-active-panel" aria-selected={i === slide} className={`switcher__tab ${i === slide ? "is-on" : ""}`} onClick={() => go(i)}>
              {s.key}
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

          {key === "awards" && <PhotoGallery key={activeAward.name} label={activeAward.name} directory="projects" slides={activeAward.slides} frameRatio={activeAward.frameRatio} />}
          {key === "hi" && <Sticker name="pressed-flowers" className="about__flower" />}
        </div>

        <div className="about__right" data-reveal>
          <div className={`slide ${key === "hi" ? "" : "about-doc"}`} key={key} role="tabpanel" id="about-active-panel" aria-labelledby={`about-tab-${slide}`}>
            {key !== "hi" && key !== "leadership" && (
              <div className="collage-index">
                <label htmlFor="collage-entry">{key === "experience" ? "work history" : key === "leadership" ? "organizations" : "achievement index"}</label>
                <select id="collage-entry" value={archiveIndex} onChange={(e) => archiveSelect(Number(e.target.value))}>
                  {archiveEntries.map((entry, i) => <option key={entry} value={i}>{entry}</option>)}
                </select>
              </div>
            )}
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
