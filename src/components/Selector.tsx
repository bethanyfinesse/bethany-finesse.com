import type { ReactNode } from "react";

/** The olive design-tool selector: hugs whatever it wraps, optional tag above. */
export function Selector({ children, tag, className = "" }: { children: ReactNode; tag?: string; className?: string }) {
  return (
    <span className={`selector ${className}`}>
      {tag && <span className="selector__tag">{tag}</span>}
      {children}
      <i className="h tl" /><i className="h tr" /><i className="h bl" /><i className="h br" />
    </span>
  );
}
