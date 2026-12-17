import { useEffect, useRef, useState } from "react";
import { ABOUT_SLIDES, AWARDS, BIO, CONTACT, EXPERIENCE, LEADERSHIP, NOW, SCHOOL } from "../content";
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

/* BEGIN RESUME RECORD */
type ResumeEntry = { id:string; title:string; dates:string; description?:string; extra?:string; select:()=>void };
function ResumeRecord({title,groups,footer}:{title:string;groups:{name?:string;entries:ResumeEntry[]}[];footer?:string}) {
  const [expanded,setExpanded]=useState<string|null>(null);
  return <div className="resume-record"><h3 className="resume-headline">{title}</h3>
    {groups.map((group,i)=><section className="resume-group" key={i}>
      {group.name && <h4 className="resume-org">{group.name}</h4>}
      {group.entries.map(entry=><div className="resume-entry" key={entry.id}>
        <button type="button" className="resume-trigger" aria-expanded={expanded===entry.id} aria-controls={'resume-'+entry.id} onClick={()=>{setExpanded(expanded===entry.id?null:entry.id);entry.select();}}>
          <span className="resume-role">{entry.title}</span><span className="resume-caret" aria-hidden="true"/>
          <span className="resume-date">{entry.dates}</span>
        </button>
        <div id={'resume-'+entry.id} hidden={expanded!==entry.id} className="resume-description">{entry.description && <p>{entry.description}</p>}{entry.extra && <p className="resume-extra">{entry.extra}</p>}</div>
      </div>)}
    </section>)}
    {footer && <section className="resume-group resume-education"><h4 className="resume-org">Education</h4><p>{footer}</p></section>}
  </div>;
}
/* END RESUME RECORD */
function Experience({ open: _open, setOpen }: { open: number; setOpen: (i: number) => void }) {
  const groups=Array.from(new Set(EXPERIENCE.map(e=>e.org))).map(name=>({name,entries:EXPERIENCE.flatMap((e,i)=>e.org===name?[{id:'job-'+i,title:e.title,dates:e.dates,description:e.blurb,extra:e.tools.join(' · '),select:()=>setOpen(i)}]:[])}));
  return <section className="exp experience-editorial" aria-label="Work history"><ResumeRecord title="Engineering meets design." groups={groups} footer={SCHOOL}/></section>;
}

function Badge({ job }: { job: number }) {
  const j = EXPERIENCE[job];
  const words = j.title.split(" ");
  return (
    <div className="badge badge--connected experience-badge">
      <img src="/images/ink-home/connected-id.webp" alt="" className="badge__assembly" loading="eager" draggable={false} />
      <div className="badge__card">
        <div className="badge__details">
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


/* BEGIN LIVE LEAD PRINT */
function IntegratedLeadershipPrint({file,org,caption,index,depth,alt}: {file:string;org:string;caption:string;index:number;depth:number;alt:string}) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    let active=true;
    const load=(src:string)=>new Promise<HTMLImageElement|null>(resolve=>{
      const im=new Image();
      im.onload=()=>resolve(im);
      im.onerror=()=>resolve(null);
      im.src=src;
    });
    Promise.all([
      load('/images/ink-home/lead-hi-paper.webp'),
      load('/images/leadership/'+file)
    ]).then(([stock,photo])=>{
      const ctx=ref.current?.getContext('2d');
      if(!active||!ctx)return;
      ctx.fillStyle='#faf7f5';
      ctx.fillRect(0,0,1082,656);
      if(stock)ctx.drawImage(stock,0,0,1082,656);
      if(photo){
        const crop:Record<string,[number,number]>={
          'herscript-2.webp':[.5,.1],
          'herscript-3.webp':[.5,.68],
          'herscript-4.webp':[.92,.65],
          'nsbe-1.webp':[.5,.2],
          'nsbe-2.webp':[.5,.38],
          'nsbe-3.webp':[.5,.15]
        };
        const [px,py]=crop[file]??[.5,.5],w=593,h=594;
        const scale=Math.max(w/photo.naturalWidth,h/photo.naturalHeight);
        const sw=w/scale,sh=h/scale;
        ctx.imageSmoothingQuality='high';
        ctx.drawImage(photo,(photo.naturalWidth-sw)*px,(photo.naturalHeight-sh)*py,sw,sh,471,36,w,h);
      }
      ctx.fillStyle='#69203f';
      ctx.textBaseline='top';
      ctx.save();
      ctx.translate(64,27);
      ctx.rotate(Math.PI/2);
      ctx.font='36px Arial, sans-serif';
      ctx.fillText(org,0,0);
      ctx.restore();
      ctx.font='72px Arial, sans-serif';
      ctx.fillText(String(index+1).padStart(2,'0'),24,244);
      ctx.font='23px Arial, sans-serif';
      ctx.fillText(caption,28,601);
    });
    return()=>{active=false;};
  },[file,org,caption,index]);
  return <canvas ref={ref} width={1082} height={656}
    className={`integrated-lead-print depth-${depth}`}
    role={depth===0?'img':undefined}
    aria-label={depth===0?alt:undefined}
    aria-hidden={depth!==0?true:undefined}/>;
}
/* END LIVE LEAD PRINT */
function Leadership({ org, setOrg }: { org: number; setOrg: (i: number) => void }) {
  const o = LEADERSHIP[org];
  const photos = o.slides.flat();
  const [photo, setPhoto] = useState(0);
  const start = useRef<number | null>(null);
  const move = (n: number) => setPhoto(i => (i + n + photos.length) % photos.length);
  const select = (i: number) => { setOrg(i); setPhoto(0); };
  return (
    <div className="lead-dossier">
      <figure className="lead-dossier__gallery" aria-label={o.org + " instant photographs"}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault(); e.stopPropagation(); move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="lead-dossier__prints" tabIndex={0} role="group" aria-label="Stack of instant prints. Swipe or use the left and right arrow keys."
          onPointerDown={e => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerUp={e => {
            if (start.current !== null) {
              const d = e.clientX - start.current;
              if (Math.abs(d) > 25) move(d < 0 ? 1 : -1);
            }
            start.current = null;
          }}
          onPointerCancel={() => { start.current = null; }}>

          {[2, 1, 0].map(depth => {
            const index=(photo+depth)%photos.length,item=photos[index];
            return <IntegratedLeadershipPrint key={depth}
              file={item.file}
              org={o.org}
              caption={o.caption}
              index={index}
              depth={depth}
              alt={item.alt}/>;
          })}
        </div>
        <div className="lead-dossier__photo-nav">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photograph">‹</button>
          <span aria-live="polite">{String(photo + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next photograph">›</button>
        </div>
      </figure>
      <article className="lead-dossier__paper" id="lead-dossier-record" aria-label="Leadership record"><ResumeRecord title="Creating community." groups={LEADERSHIP.map((l,i)=>({name:l.org,entries:l.roles.map((r,j)=>({id:`lead-${i}-${j}`,title:r.role,dates:r.dates,description:r.text,select:()=>{if(i!==org)select(i);}}))}))}/></article>
    </div>
  );
}


function Awards({ open, setOpen }: { open: number; setOpen: (i: number) => void }) {
  const a = AWARDS[open];
  const [photo, setPhoto] = useState(0);
  const select = (i: number) => { setOpen(i); setPhoto(0); };
  const activePhotos = a.slides.flat();
  const movePhoto = (n: number) => setPhoto(i => (i + n + activePhotos.length) % activePhotos.length);
  return (
    <div className="award-reel">
      <figure className="award-reel__gallery" aria-label="Award photographs">
        <div className="award-reel__film film-0">
          <img className="award-reel__stock" src="/images/ink-home/awards-film-frame-1.png" alt="" draggable={false} />
          <div className="award-reel__frame">
            <img src={`/images/projects/${activePhotos[photo % activePhotos.length].file}`} alt={activePhotos[photo % activePhotos.length].alt} draggable={false}
              style={{ objectPosition: activePhotos[photo % activePhotos.length].objectPosition }} />
          </div>
        </div>
        {(
          <div className="award-reel__photo-nav" aria-label={a.name + " photographs"}>
            <button type="button" disabled={activePhotos.length < 2} onClick={() => movePhoto(-1)} aria-label="Previous award photograph">‹</button>
            <span aria-live="polite">{photo + 1} / {activePhotos.length}</span>
            <button type="button" disabled={activePhotos.length < 2} onClick={() => movePhoto(1)} aria-label="Next award photograph">›</button>
          </div>
        )}
      </figure>
      <article className="award-reel__copy" aria-label="Awards"><ResumeRecord title="Making things happen." groups={[{entries:AWARDS.map((a,i)=>({id:'award-'+i,title:a.name,dates:[a.badge,a.event].filter(Boolean).join(' · '),description:a.text,extra:a.stack?.join(' · '),select:()=>{if(i!==open)select(i);}}))}]}/></article>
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
      if ((e.target as HTMLElement)?.closest("input,textarea,select,[contenteditable],.about__tabs,.photo-gallery,.lead-dossier__gallery,.award-reel__gallery")) return;
      if (e.key === "ArrowRight") setSlide((s) => Math.min(3, s + 1));
      if (e.key === "ArrowLeft") setSlide((s) => Math.max(0, s - 1));
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useInk(tabs, slide);
  return (
    <section id="about" className="about about--title-nav" ref={ref} aria-label="about">
      <div className="about-title-row">
        <Squiggle word={ABOUT_SLIDES[slide].word} length={key === "hi" ? 4 : ABOUT_SLIDES[slide].word.length} key={key} />
        <div className="switcher about__tabs" role="tablist" aria-label="About chapters" ref={tabs}
          onKeyDown={(e) => {
            const count = ABOUT_SLIDES.length;
            const next = e.key === "ArrowRight" ? (slide + 1) % count
              : e.key === "ArrowLeft" ? (slide + count - 1) % count
              : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : -1;
            if (next < 0) return;
            e.preventDefault();
            e.stopPropagation();
            go(next);
            tabs.current?.querySelector<HTMLButtonElement>("#about-tab-" + next)?.focus();
          }}>
          {ABOUT_SLIDES.map((s, i) => (
            <button key={s.key} type="button" role="tab" id={`about-tab-${i}`} aria-controls="about-active-panel"
              aria-selected={i === slide} tabIndex={i === slide ? 0 : -1}
              className={`switcher__tab ${i === slide ? "is-on" : ""}`} onClick={() => go(i)}>
              {s.key}
            </button>
          ))}
        </div>
      </div>
      <div className={`about__grid collage--${key}`}>
        <div className="about__left" data-reveal>
          {key === "experience" && <Badge job={job} />}
          {key === "hi" && (
            <div className="about__camera">
              <Img src="/images/ink-home/retro-camera.webp" className="about__camera-body" alt="" />
              <div className="about__camera-screen"><Img src="/images/about-photo.webp" alt="Bethany Finesse" className="about__photo" fallback="frame" /></div>
            </div>
          )}

          {key === "hi" && <Sticker name="pressed-flowers" className="about__flower" />}
        </div>

        <div className="about__right" data-reveal>
          <div className={`slide ${key === "hi" ? "" : "about-doc"}`} key={key} role="tabpanel" id="about-active-panel" aria-labelledby={`about-tab-${slide}`}>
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
