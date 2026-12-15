import { useLayoutEffect, type RefObject, useState, type CSSProperties, type ReactNode } from "react";
import type { DeviceKind } from "../content";

/* ── Img: picture with a graceful fallback until you add the file ── */
export function Img({ src, srcSet, sizes, alt = "", className = "", fallback = "hide", style, loading = "lazy" }: {
  src: string; srcSet?: string; sizes?: string; alt?: string; className?: string; style?: CSSProperties;
  loading?: "lazy" | "eager";
  /** "hide" = render nothing (stickers), "frame" = soft placeholder (photos) */
  fallback?: "hide" | "frame";
}) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    if (fallback === "hide") return null;
    return (
      <div className={`img-fallback ${className}`} style={style} role="img" aria-label={alt}>
        {import.meta.env.DEV && <span>add {src.replace("/images/", "")}</span>}
      </div>
    );
  }
  return <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} className={className} style={style} loading={loading} decoding="async" onError={() => setBroken(true)} />;
}

/* ── Sticker: floating cut-out ── */
export function Sticker({ name, className = "", style }: { name: string; className?: string; style?: CSSProperties }) {
  return <Img src={`/images/stickers/${name}.png`} className={`sticker ${className}`} style={style} />;
}

/* ── Selector: the olive design-tool selection ── */
export function Selector({ children, tag, tagPos = "top", className = "", as: Tag = "div" }: {
  children: ReactNode; tag?: string; tagPos?: "top" | "bottom-right"; className?: string; as?: "div" | "span";
}) {
  return (
    <Tag className={`selector ${className}`}>
      {tag && <span className={`selector__tag selector__tag--${tagPos}`}>{tag}</span>}
      {children}
      <i className="h tl" /><i className="h tr" /><i className="h bl" /><i className="h br" />
    </Tag>
  );
}

/* ── Device: chrome frames with a black screen ── */
export function Device({ kind, src, label, className = "", children }: {
  kind: DeviceKind; src?: string; label?: string; className?: string; children?: ReactNode;
}) {
  const file = kind === "phone" ? "iphone" : kind;
  return (
    <figure className={`device device--${kind} ${className}`}>
      <img className="device__chrome" src={`/images/devices/${file}.webp`} alt="" draggable={false} />
      <div className="device__screen">
        {src && <Img src={src} alt={label ?? ""} />}
        {children}
        {kind === "phone" && <span className="device__island" />}
        {kind === "laptop" && <span className="device__notch" />}
      </div>
    </figure>
  );
}

/* ── Squiggle: big title word riding a moving wave ── */
export function Squiggle({ word, tone = "olive", length }: { word: string; tone?: "olive" | "maroon"; length?: number }) {
  length ??= word.length + 6;
  const tail = word.slice(-1);
  const letters = (word + tail.repeat(Math.max(0, length - word.length))).split("");
  return (
    <div className={`squiggle glass glass--${tone}`} role="heading" aria-level={2} aria-label={word}>
      {letters.map((c, i) => (
        <span key={i} aria-hidden style={{ "--i": i } as CSSProperties}>{c}</span>
      ))}
    </div>
  );
}

/* ── Split: letters that rise in one by one ── */
/* hand-set "wonky" tilt for each letter: a fixed pattern so it looks placed on purpose, not random */
const WONK = [
  { r: -5, y: 0.02, s: 1.02 }, { r: 3.5, y: -0.05, s: 0.97 }, { r: -2, y: 0.04, s: 1.04 }, { r: 6, y: -0.02, s: 0.98 },
  { r: -3.5, y: 0.05, s: 1.01 }, { r: 2.5, y: -0.04, s: 1.05 }, { r: -6, y: 0.01, s: 0.97 }, { r: 4, y: 0.04, s: 1.02 },
];

export function Split({ text, delay = 0, step = 45, wonky = false, seed = 0 }: { text: string; delay?: number; step?: number; wonky?: boolean; seed?: number }) {
  return (
    <span className="split" aria-label={text}>
      {text.split("").map((c, i) => {
        const w = WONK[(i + seed) % WONK.length];
        const style: CSSProperties = { animationDelay: `${delay + i * step}ms` };
        if (wonky) Object.assign(style, { rotate: `${w.r}deg`, translate: `0 ${w.y}em`, scale: String(w.s) });
        return <span key={i} aria-hidden style={style}>{c === " " ? "\u00a0" : c}</span>;
      })}
    </span>
  );
}

/* ── Ink: the pink underline that glides to whichever tab is selected ── */
export function useInk(ref: RefObject<HTMLElement | null>, key: unknown) {
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const on = box.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!on) return;
      box.style.setProperty("--ink-x", `${on.offsetLeft}px`);
      box.style.setProperty("--ink-w", `${on.offsetWidth}px`);
      box.style.setProperty("--ink-y", `${on.offsetTop + on.offsetHeight}px`);
    };
    place();
    addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => removeEventListener("resize", place);
  }, [ref, key]);
}
