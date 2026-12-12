/** Chrome device frames with black screens. Put a screenshot in /public/images and pass `src`. */
type Kind = "laptop" | "phone" | "tablet" | "imac";

export function Device({ kind, src, label, className = "" }: { kind: Kind; src?: string; label?: string; className?: string }) {
  return (
    <figure className={`device device--${kind} ${className}`}>
      <div className="device__body">
        <div className="device__screen">{src ? <img src={src} alt={label ?? ""} /> : <span className="device__empty">{label ? `[ ${label} ]` : ""}</span>}</div>
      </div>
      {kind === "laptop" && <div className="device__base" />}
      {kind === "imac" && <div className="device__stand" />}
    </figure>
  );
}
