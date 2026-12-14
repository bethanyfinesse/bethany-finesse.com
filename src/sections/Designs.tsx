import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { DESIGNS } from "../content";
import { Device, Img, Selector, Sticker } from "../components/ui";
import { Link } from "../router";

const N = DESIGNS.length;
const mod = (n: number) => ((n % N) + N) % N;
/** signed distance of slide i from the current position, wrapped so the track loops */
const offsetOf = (i: number, pos: number) => {
  let d = (i - pos) % N;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
};

/**
 * A real drag track, like ohhmydesign's work carousel: grab and throw it (mouse, touch or trackpad swipe),
 * it follows your hand 1:1, keeps a little momentum, then settles on the nearest design.
 */
export function Designs() {
  const [pos, setPos] = useState(1); // fractional while dragging, whole number when settled
  const [dragging, setDragging] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; pos: number; id: number; t: number; v: number; moved: boolean } | null>(null);
  const wheelT = useRef<number>();
  const posRef = useRef(pos);
  posRef.current = pos;

  const sel = mod(Math.round(pos));
  const d = DESIGNS[sel];
  const slot = () => (stage.current?.offsetWidth ?? 1200) * 0.36;
  const step = (n: number) => setPos((p) => Math.round(p) + n);
  const open = (i: number) => setZoom(i);

  // trackpad: two-finger sideways swipe moves the track, then it settles
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      setDragging(true);
      setPos((p) => p + e.deltaX / slot());
      clearTimeout(wheelT.current);
      wheelT.current = window.setTimeout(() => { setDragging(false); setPos((p) => Math.round(p)); }, 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    if (zoom === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
      if (e.key === "ArrowRight") setZoom((z) => mod(z! + 1));
      if (e.key === "ArrowLeft") setZoom((z) => mod(z! - 1));
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [zoom]);

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, pos: posRef.current, id: e.pointerId, t: performance.now(), v: 0, moved: false };
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      const r = stage.current!.getBoundingClientRect();
      setCursor({ x: e.clientX - r.left, y: e.clientY - r.top });
    }
    const g = drag.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    if (!g.moved && Math.abs(dx) > 5) {
      g.moved = true;
      setDragging(true);
      stage.current?.setPointerCapture(g.id);
    }
    if (!g.moved) return;
    const now = performance.now();
    const next = g.pos - dx / slot();
    g.v = (next - posRef.current) / Math.max(1, now - g.t); // slides per ms
    g.t = now;
    setPos(next);
  };
  const up = () => {
    const g = drag.current;
    drag.current = null;
    if (!g) return;
    if (g.moved) {
      const thrown = posRef.current + g.v * 220; // a little momentum
      const target = Math.round(thrown);
      const from = Math.round(g.pos);
      setPos(Math.max(from - 2, Math.min(from + 2, target)));
      setTimeout(() => setDragging(false), 0);
    }
  };

  return (
    <section id="designs" className="designs" aria-label="designs">
      <div className="section-head" data-reveal>
        <h2 className="glass glass--maroon title">Designs</h2>
        <p className="kicker">grab a screen and drag ✦</p>
      </div>

      <div
        className={`carousel ${dragging ? "is-dragging" : ""}`}
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="designs carousel"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "Enter") open(sel);
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={() => setCursor(null)}
      >
        {DESIGNS.map((x, i) => {
          const off = offsetOf(i, pos);
          const a = Math.abs(off);
          const on = i === sel;
          return (
            <button
              key={x.slug}
              className={`carousel__item carousel__item--${x.device} ${on ? "is-on" : ""}`}
              style={{
                "--x": `${off * 36}%`,
                "--s": 1 - Math.min(a, 1.5) * 0.18,
                "--o": a > 1.6 ? 0 : 1 - Math.min(a, 1) * 0.45,
                "--tilt": `${Math.max(-1, Math.min(1, off)) * -4}deg`,
                zIndex: 10 - Math.round(a * 2),
              } as CSSProperties}
              aria-label={on ? `${x.name}: view larger` : `show ${x.name}`}
              aria-current={on}
              tabIndex={on ? 0 : -1}
              onClick={() => {
                if (dragging) return;
                if (on) open(i);
                else setPos((p) => Math.round(p) + offsetOf(i, Math.round(p)));
              }}
            >
              {on && !dragging ? (
                <Selector tag={x.slug}><Device kind={x.device} src={`/images/designs/${x.slug}.png`} label={x.name} /></Selector>
              ) : (
                <Device kind={x.device} src={`/images/designs/${x.slug}.png`} label={x.name} />
              )}
            </button>
          );
        })}
        {cursor && (
          <span className={`drag-cursor ${dragging ? "is-down" : ""}`} style={{ left: cursor.x, top: cursor.y }} aria-hidden>
            ← drag →
          </span>
        )}
        <Sticker name="zebra-star" className="float designs__star" />
      </div>

      <div className="carousel__bar">
        <button className="arrow" onClick={() => step(-1)} aria-label="previous design">←</button>
        <div className="dots" role="tablist" aria-label="choose a design">
          {DESIGNS.map((x, i) => (
            <button key={x.slug} role="tab" aria-selected={i === sel} aria-label={x.name} className={`dot ${i === sel ? "is-on" : ""}`}
              onClick={() => setPos((p) => Math.round(p) + offsetOf(i, Math.round(p)))} />
          ))}
        </div>
        <button className="arrow" onClick={() => step(1)} aria-label="next design">→</button>
      </div>

      <div className="designs__label" key={d.slug} aria-live="polite">
        <span className="designs__name">{d.name}</span>
        <span className="meta">{d.meta}</span>
        <button className="btn btn--dark" onClick={() => setZoom(sel)}>view design <span className="arr" aria-hidden>⤢</span></button>
        {d.caseStudy && <Link to={d.caseStudy} className="link">read the case study <span className="arr" aria-hidden>→</span></Link>}
      </div>

      {zoom !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={DESIGNS[zoom].name} onClick={() => setZoom(null)}>
          <div className="lightbox__inner surface" onClick={(e) => e.stopPropagation()}>
            <Img src={`/images/designs/${DESIGNS[zoom].slug}.png`} alt={DESIGNS[zoom].name} fallback="frame" className="lightbox__img" />
            <div className="row lightbox__bar">
              <b className="designs__name">{DESIGNS[zoom].name}</b><span className="meta">{DESIGNS[zoom].meta}</span>
              <span className="switcher__spacer" />
              <button className="arrow" onClick={() => setZoom(mod(zoom - 1))} aria-label="previous">←</button>
              <button className="arrow" onClick={() => setZoom(mod(zoom + 1))} aria-label="next">→</button>
              {DESIGNS[zoom].caseStudy && <Link to={DESIGNS[zoom].caseStudy!} className="btn btn--primary">read the case study <span className="arr" aria-hidden>→</span></Link>}
              <button className="btn btn--dark" onClick={() => setZoom(null)}>close ✕</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
