#!/bin/bash
set -euo pipefail
if [[ ! -f package.json || ! -f src/main.tsx || ! -f src/sections/About.tsx || ! -f src/inkPortfolio.css ]]; then
  echo "Run from your existing bethanyfinesse.com project after unzipping the update." >&2
  exit 1
fi
python3 - <<'PY'
from pathlib import Path
import re,shutil,datetime
p=Path('src/main.tsx')
s=p.read_text()
# Remove only the two lines inserted by the earlier preview integration.
updated=re.sub(r'^\s*import\s+\{\s*PortfolioHome\s*\}\s+from\s+["\']\./pages/portfolio-ink/PortfolioHome["\'];?\s*\n','',s,flags=re.M)
updated=re.sub(r'^\s*if\s*\(p\s*===\s*["\']/["\']\)\s*return\s*<PortfolioHome\s*/>;?\s*\n','\n',updated,flags=re.M)
if 'PortfolioHome' in updated or '<Home />' not in updated:
    raise SystemExit("The previous route differs from the expected project. No route changes made. Send src/main.tsx so the patch can be adjusted.")
if not re.search(r'import\s+["\']\./inkPortfolio\.css["\']',updated):
    match=re.search(r'^function Routes\s*\(',updated,re.M)
    if not match: raise SystemExit("Could not locate Routes. No route changes made.")
    updated=updated[:match.start()]+'import "./inkPortfolio.css";\n\n'+updated[match.start():]
backup=Path('.portfolio-backups')
backup.mkdir(exist_ok=True)
stamp=datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f')
if updated!=s:
    (backup/f'main-{stamp}.tsx').write_text(s)
    p.write_text(updated)
old=Path('src/pages/portfolio-ink')
# Keep obsolete generated preview code out of the TypeScript build, but
# preserve it as a backup rather than deleting it.
if old.is_dir() and (old/'PortfolioHome.tsx').is_file() and (old/'home.html').is_file():
    shutil.move(str(old),str(backup/f'portfolio-ink-{stamp}'))
# Move the native tabs above both columns without changing any offer data,
# slide state, photos, mockups, click handlers, or links.
patches={
 'src/sections/About.tsx':[
  ('<Squiggle word={ABOUT_SLIDES[slide].word} key={key} />',
   '<Squiggle word={ABOUT_SLIDES[slide].word} length={key === "hi" ? 4 : ABOUT_SLIDES[slide].word.length} key={key} />')
 ]
}
for file,changes in patches.items():
    path=Path(file)
    source=path.read_text()
    revised=source
    if (file.endswith("WhatIDo.tsx") and 'aria-label="What I do" ref={tabs} data-reveal' in source) or (file.endswith("About.tsx") and 'length={key === "hi" ? 4' in source):
        continue
    for before,after in changes:
        if revised.count(before)!=1:
            raise SystemExit(f"Could not safely patch {file}. Send the current file so it can be adjusted.")
        revised=revised.replace(before,after,1)
    if revised!=source:
        (backup/f'{path.stem}-{stamp}{path.suffix}').write_text(source)
        path.write_text(revised)

# The two existing offerings are now visible directly, rather than behind tabs.
# Keep the existing BeforeAfter implementation, existing project media and content data.
path=Path('src/sections/WhatIDo.tsx')
source=path.read_text()
if 'className="wid wid--editorial"' not in source:
    marker='export function WhatIDo() {'
    if source.count(marker)!=1 or 'function BeforeAfter()' not in source or 'const o = OFFERS[tab]' not in source:
        raise SystemExit("WhatIDo differs from the expected native source; no service change made.")
    before=source.split(marker,1)[0]
    before=before.replace('Device, Img, useInk','Device, Img')
    revised=before+'export function WhatIDo() {\n  return (\n    <section id="what-i-do" className="wid wid--editorial" aria-label="what i do">\n      <div className="section-head" data-reveal><h2 className="glass glass--maroon title">what i do</h2></div>\n      <div className="service-spreads">\n        {OFFERS.map((o, tab) => (\n          <article className={`service-spread service-spread--${o.key}`} key={o.key} aria-labelledby={`service-${o.key}`}>\n            <div className="service-spread__copy" data-reveal>\n              <span className="service-spread__index" aria-hidden="true">{o.num} / {tab === 0 ? "★ main" : "also"}</span>\n              <h3 id={`service-${o.key}`} className="offer__title">{o.title}</h3>\n              <p className="body">{o.copy}</p>\n              <p className="steps">{o.steps.map((s, i) => <span key={s}>{i > 0 && <em>→</em>}{s}</span>)}</p>\n              <div className="row">\n                <Link to={`/?topic=${encodeURIComponent(o.topic)}#lets-talk`} className="btn btn--primary"\n                  onClick={() => sessionStorage.setItem("topic", o.topic)}>{o.cta.replace(/ →$/, "")} <span className="arr" aria-hidden>→</span></Link>\n                <Link className="link" to={o.link.href}>{o.link.label}</Link>\n              </div>\n            </div>\n            <div className="service-spread__visual">\n              {tab === 0 ? <BeforeAfter /> : (\n                <div className="wid__devices pop" data-reveal>\n                  <Device kind="tablet" src="/images/designs/bloom-studio.png" label="flyer / socials" />\n                  <Device kind="phone" src="/images/projects/bridgemind.png" label="app" />\n                </div>\n              )}\n            </div>\n          </article>\n        ))}\n      </div>\n    </section>\n  );\n}\n'
    (backup/f'WhatIDo-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# The original portrait remains a real image, now composed into a camera prop.
path=Path('src/sections/About.tsx')
source=path.read_text()
if 'className="about__camera"' not in source:
    pattern=r'<div className="about__photo-sel">\s*(<Img\b[^\n]*className="about__photo"[^\n]*/>)\s*</div>'
    found=list(re.finditer(pattern,source))
    if len(found)!=1:
        raise SystemExit("The About photo markup differs from the expected source; no photo changes made.")
    photo=found[0].group(1)
    photo=re.sub(r'alt="[^"]*"', 'alt="Bethany Finesse"',photo,count=1)
    replacement=('<div className="about__camera">\n'
       '              <Img src="/images/ink-home/retro-camera.webp" className="about__camera-body" alt="" />\n'
       '              <div className="about__camera-screen">'+photo+'</div>\n'
       '            </div>')
    revised=source[:found[0].start()]+replacement+source[found[0].end():]
    (backup/f'About-camera-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# Give the native gallery photo and its panel the correct keyboard semantics:
# navigation arrows on a gallery must not also navigate the whole About section.
path=Path('src/sections/About.tsx')
source=path.read_text()
revised=source
old='if ((e.target as HTMLElement)?.closest("input,textarea")) return;'
new='if ((e.target as HTMLElement)?.closest("input,textarea,select,[contenteditable],.photo-gallery__nav")) return;'
if old in revised:
    revised=revised.replace(old,new,1)
# Current tab state is already supplied by the native component; expose linkage
# without modifying the original labels, content or click behaviors.
old='role="tab" aria-selected={i === slide} className='
new='role="tab" id={`about-tab-${i}`} aria-controls="about-active-panel" aria-selected={i === slide} className='
if old in revised:
    revised=revised.replace(old,new,1)
old='<div className="slide" key={key} role="tabpanel">'
new='<div className="slide" key={key} role="tabpanel" id="about-active-panel" aria-labelledby={`about-tab-${slide}`}>'
if old in revised:
    revised=revised.replace(old,new,1)
if revised!=source:
    (backup/f'About-audit-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# Remove the decorative service numbers from the native markup; do not merely
# hide a label if this update is installed on an older version.
path=Path('src/sections/WhatIDo.tsx')
source=path.read_text()
revised=re.sub(r'^\s*<span className="service-spread__index"[^\n]*</span>\s*\n', '\n', source, flags=re.M)
if revised!=source:
    (backup/f'WhatIDo-labels-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# The strap and white card are now one physical cutout. The original photo and
# dynamic role content remain in exactly the same React Badge component.
path=Path('src/sections/About.tsx')
source=path.read_text()
revised=source
old='<div className="badge">\n      <Img src="/images/experience-lanyard.webp" alt="" className="badge__lanyard" />'
new='<div className="badge badge--connected">\n      <Img src="/images/ink-home/connected-id.webp" alt="" className="badge__assembly" />'
if old in revised:
    revised=revised.replace(old,new,1)
elif 'className="badge badge--connected"' not in revised:
    raise SystemExit("The Badge markup differs from the expected source; no badge changes made.")
if revised!=source:
    (backup/f'About-connected-id-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# Native photo viewer: use every existing gallery photo as a real thumbnail.
path=Path('src/sections/About.tsx')
source=path.read_text()
revised=source
if 'photo-viewer__window' not in source:
    start=source.find('function PhotoGallery(')
    end=source.find('export function About()',start)
    if start<0 or end<0:
        raise SystemExit("Unexpected About gallery markup; no gallery edit made.")
    revised=source[:start]+'function PhotoGallery({ label, directory, slides, frameRatio }: {\n  label: string; directory: "leadership" | "projects"; slides: GalleryPhoto[][]; frameRatio?: string;\n}) {\n  const photos = slides.flat();\n  const [selected, setSelected] = useState(0);\n  const count = photos.length;\n  const current = photos[Math.min(selected, count - 1)];\n  const move = (step: number) => setSelected((index) => (index + step + count) % count);\n  if (!current) return null;\n  return (\n    <figure className={`photo-gallery photo-gallery--viewer ${count > 1 ? "has-thumbnails" : ""}`}\n      onKeyDown={(e) => {\n        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;\n        e.preventDefault(); e.stopPropagation(); move(e.key === "ArrowLeft" ? -1 : 1);\n      }}>\n      <div className="photo-viewer__window">\n        <div className="photo-viewer__toolbar">\n          <span className="photo-viewer__filename" title={current.file}>{current.file}</span>\n          {count > 1 && (\n            <span className="photo-gallery__nav" aria-label="Photo navigation">\n              <button type="button" className="arrow arrow--sm" onClick={() => move(-1)} aria-label="Previous photo">←</button>\n              <button type="button" className="arrow arrow--sm" onClick={() => move(1)} aria-label="Next photo">→</button>\n            </span>\n          )}\n        </div>\n        <div className="photo-gallery__frame" style={{ aspectRatio: frameRatio }}>\n          <Img key={current.file} src={`/images/${directory}/${current.file}`} alt={current.alt} className="fade-in" fallback="frame" style={{ objectPosition: current.objectPosition }} />\n        </div>\n      </div>\n      {count > 1 && (\n        <div className="photo-viewer__thumbs" aria-label="Choose a photo">\n          {photos.map((photo, i) => (\n            <button type="button" key={`${photo.file}-${i}`} aria-label={`View photo ${i + 1}: ${photo.alt}`}\n              aria-pressed={i === selected} className={`photo-viewer__thumb ${i === selected ? "is-selected" : ""}`}\n              onClick={() => setSelected(i)}>\n              <Img src={`/images/${directory}/${photo.file}`} alt="" fallback="frame" style={{ objectPosition: photo.objectPosition }} />\n              <span>{photo.file}</span>\n            </button>\n          ))}\n        </div>\n      )}\n      <figcaption className="photo-viewer__caption" aria-live="polite">{label}{count > 1 && ` · ${selected + 1} / ${count}`}</figcaption>\n    </figure>\n  );\n}\n\n'+source[end:]
revised=revised.replace('input,textarea,select,[contenteditable],.photo-gallery__nav','input,textarea,select,[contenteditable],.photo-gallery')
if revised!=source:
    (backup/f'About-photo-viewer-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# A single native document surface for Experience / Leadership / Awards.
# The actual entries, text, and state remain in their existing components.
path=Path('src/sections/About.tsx')
source=path.read_text()
revised=source
old='<div className="slide" key={key} role="tabpanel" id="about-active-panel" aria-labelledby={`about-tab-${slide}`}>'
new=('<div className={`slide ${key === "hi" ? "" : "about-doc"}`} key={key} role="tabpanel" id="about-active-panel" aria-labelledby={`about-tab-${slide}`}>\n'
     '            {key !== "hi" && <div className="about-doc__bar"><span>{key}.html</span></div>}')
if 'about-doc__bar' not in revised:
    if old not in revised:
        raise SystemExit("The About panel differs from the expected source; no document layout change made.")
    revised=revised.replace(old,new,1)
if revised!=source:
    (backup/f'About-personal-archive-{stamp}.tsx').write_text(source)
    path.write_text(revised)

# Compose a working, neutral retro-browser window around the real photo.
path=Path('src/sections/About.tsx')
source=path.read_text()
revised=source
if 'archive-window__tabs' not in source:
    start=source.find('function PhotoGallery(')
    end=source.find('export function About()',start)
    if start<0 or end<0:
        raise SystemExit("Unexpected PhotoGallery markup; no viewer changes made.")
    revised=source[:start]+'function PhotoGallery({ label, directory, slides, frameRatio }: {\n  label: string; directory: "leadership" | "projects"; slides: GalleryPhoto[][]; frameRatio?: string;\n}) {\n  const photos = slides.flat();\n  const [selected, setSelected] = useState(0);\n  const count = photos.length;\n  const current = photos[Math.min(selected, count - 1)];\n  const move = (step: number) => setSelected((index) => Math.max(0, Math.min(count - 1, index + step)));\n  if (!current) return null;\n  const path = `/images/${directory}/${current.file}`;\n  const landscape = frameRatio === "4 / 3" || ["herscript-3.webp", "herscript-4.webp", "nsbe-hackathon-team.webp"].includes(current.file);\n  return (\n    <figure className={`photo-gallery photo-gallery--viewer ${count > 1 ? "has-thumbnails" : ""}`}\n      onKeyDown={(e) => {\n        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;\n        e.preventDefault(); e.stopPropagation(); move(e.key === "ArrowLeft" ? -1 : 1);\n      }}>\n      <div className="photo-viewer__window archive-window">\n        <div className="archive-window__tabs">\n          <span className="archive-window__tab"><span className="archive-window__file-icon" aria-hidden="true" />{current.file}</span>\n        </div>\n        <div className="photo-viewer__toolbar archive-window__toolbar">\n          {count > 1 && (\n            <span className="photo-gallery__nav" aria-label="Photo navigation">\n              <button type="button" className="archive-control" onClick={() => move(-1)} disabled={selected === 0} aria-label="Previous photo">←</button>\n              <button type="button" className="archive-control" onClick={() => move(1)} disabled={selected === count - 1} aria-label="Next photo">→</button>\n            </span>\n          )}\n          <span className="archive-window__address" title={current.file}><span className="archive-window__image-icon" aria-hidden="true" />{current.file}</span>\n          <a className="archive-control" href={path} target="_blank" rel="noreferrer" aria-label="Open original photo">↗</a>\n        </div>\n        <div className={`photo-gallery__frame ${landscape ? "photo-gallery__frame--wide" : ""}`}>\n          <Img key={current.file} src={path} alt={current.alt} className="fade-in" fallback="frame" style={{ objectPosition: current.objectPosition }} />\n        </div>\n      </div>\n      {count > 1 && (\n        <div className="photo-viewer__thumbs" aria-label="Choose a photo">\n          {photos.map((photo, i) => (\n            <button type="button" key={`${photo.file}-${i}`} aria-label={`View photo ${i + 1}: ${photo.alt}`}\n              aria-pressed={i === selected} className={`photo-viewer__thumb ${i === selected ? "is-selected" : ""}`}\n              onClick={() => setSelected(i)}>\n              <Img src={`/images/${directory}/${photo.file}`} alt="" fallback="frame" style={{ objectPosition: photo.objectPosition }} />\n              <span>{photo.file}</span>\n            </button>\n          ))}\n        </div>\n      )}\n      <figcaption className="photo-viewer__caption" aria-live="polite">{label}{count > 1 && ` · ${selected + 1} / ${count}`}</figcaption>\n    </figure>\n  );\n}\n\n'+source[end:]
# The document toolbar navigates the real experience, leadership or award records.
old='  const activeAward = AWARDS[award];'
new=old+"""
  const archiveEntries = key === "experience" ? EXPERIENCE.map((item) => item.title)
    : key === "leadership" ? LEADERSHIP.map((item) => item.org)
    : AWARDS.map((item) => item.name);
  const archiveIndex = key === "experience" ? job : key === "leadership" ? org : award;
  const archiveSelect = key === "experience" ? setJob : key === "leadership" ? setOrg : setAward;"""
if 'const archiveEntries =' not in revised:
    if old not in revised: raise SystemExit("Archive state differs; no toolbar changes made.")
    revised=revised.replace(old,new,1)
old='{key !== "hi" && <div className="about-doc__bar"><span>{key}.html</span></div>}'
new="""{key !== "hi" && (
              <div className="about-doc__bar archive-window__chrome">
                <div className="archive-window__tabs">
                  <span className="archive-window__tab"><span className="archive-window__file-icon" aria-hidden="true" />{key}.html</span>
                </div>
                <div className="archive-window__toolbar">
                  <button type="button" className="archive-control" onClick={() => archiveSelect(archiveIndex - 1)} disabled={archiveIndex === 0} aria-label={`Previous ${key} entry`}>←</button>
                  <button type="button" className="archive-control" onClick={() => archiveSelect(archiveIndex + 1)} disabled={archiveIndex === archiveEntries.length - 1} aria-label={`Next ${key} entry`}>→</button>
                  <select className="archive-window__address archive-window__select" value={archiveIndex} onChange={(e) => archiveSelect(Number(e.target.value))} aria-label={`Choose ${key} entry`}>
                    {archiveEntries.map((entry, i) => <option key={entry} value={i}>{entry}</option>)}
                  </select>
                </div>
              </div>
            )}"""
if 'archive-window__select' not in revised:
    if old not in revised: raise SystemExit("Document toolbar differs; no toolbar changes made.")
    revised=revised.replace(old,new,1)
if revised!=source:
    (backup/f'About-browser-windows-{stamp}.tsx').write_text(source)
    path.write_text(revised)
print('Original homepage route restored; native ink styles imported.')
print('Photos, offer data, project previews, case-study pages and other route files unchanged.')
PY
echo "Run npm run dev and inspect the homepage, tabs and case studies."
