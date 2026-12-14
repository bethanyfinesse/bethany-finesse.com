import { useEffect } from "react";

/** Adds .is-in to every [data-reveal] element when it scrolls into view. */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    els.forEach((e) => {
      if (e.hasAttribute("data-stagger")) Array.from(e.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
      io.observe(e);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Which section id is currently in the middle of the screen. */
import { useState } from "react";
export function useActiveSection(ids: string[], enabled = true) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    if (!enabled) { setActive(""); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const t = setTimeout(() => ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); }), 50);
    return () => { clearTimeout(t); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  return active;
}
