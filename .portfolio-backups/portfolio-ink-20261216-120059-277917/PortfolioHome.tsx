import { useLayoutEffect, useRef } from "react";
import { useRoute } from "../../router";
import markup from "./home.html?raw";
import styles from "./home.css?raw";
import galleryData from "./galleries.json";

type Gallery = Record<string, [string, string][]>;
const galleries = galleryData as unknown as Gallery;

export function PortfolioHome() {
  const hostRef = useRef<HTMLDivElement>(null);
  const { go } = useRoute();
  const goRef = useRef(go);
  goRef.current = go;

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    root.innerHTML = '<style>' + styles + '</style>' + markup;
    const events = new AbortController();
    const signal = events.signal;
    const q = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
    const all = <T extends Element = HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector));
    let frame = 0;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = motionPreference.matches;
    const motion = q<HTMLButtonElement>(".motion");
    function applyMotion() {
      host!.classList.toggle("paused", paused);
      motion.setAttribute("aria-pressed", String(paused));
      motion.textContent = paused ? "resume motion ▸" : "pause motion Ⅱ";
    }
    applyMotion();
    motion.addEventListener("click", () => { paused = !paused; applyMotion(); }, { signal });
    motionPreference.addEventListener("change", () => { paused = motionPreference.matches; applyMotion(); }, { signal });

    // Tabs use roving focus; all hidden panels remain keyboard-inaccessible.
    all('[role="tablist"]').forEach(group => {
      const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
      function select(i: number) {
        tabs.forEach((t, j) => {
          t.setAttribute("aria-selected", String(i === j));
          t.tabIndex = i === j ? 0 : -1;
          const panel = root.getElementById(t.getAttribute("aria-controls")!);
          if (panel) panel.hidden = i !== j;
        });
      }
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => select(i), { signal });
        t.addEventListener("keydown", e => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
          e.preventDefault();
          const j = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1
            : (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
          select(j); tabs[j].focus();
        }, { signal });
      });
    });

    all<HTMLElement>("[data-gallery]").forEach(g => {
      const items = galleries[g.dataset.gallery!];
      if (!items?.length) return;
      let i = 0;
      function step(n: number) {
        i = (i + n + items.length) % items.length;
        const im = g.querySelector<HTMLImageElement>(".gallery")!;
        im.src = items[i][0]; im.alt = items[i][1];
        g.querySelector(".gallery-caption")!.textContent = g.dataset.gallery + " · " + (i + 1) + " / " + items.length;
      }
      g.querySelector("[data-prev]")?.addEventListener("click", () => step(-1), { signal });
      g.querySelector("[data-next]")?.addEventListener("click", () => step(1), { signal });
    });

    const compare = q<HTMLInputElement>("[data-compare] input");
    compare.addEventListener("input", () => compare.closest<HTMLElement>("[data-compare]")?.style.setProperty("--split", compare.value + "%"), { signal });

    const track = q<HTMLElement>(".work-grid");
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project"));
    const prev = q<HTMLButtonElement>("[data-work-prev]");
    const next = q<HTMLButtonElement>("[data-work-next]");
    const position = q<HTMLElement>(".work-position");
    let current = 0;
    function updateWork() {
      const bounds = track.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      let distance = Infinity;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - center);
        if (d < distance) { current = i; distance = d; }
      });
      position.textContent = (current + 1) + " / " + cards.length;
      prev.disabled = current === 0; next.disabled = current === cards.length - 1;
    }
    function goWork(i: number) {
      const card = cards[Math.max(0, Math.min(i, cards.length - 1))];
      const r = card.getBoundingClientRect(), t = track.getBoundingClientRect();
      track.scrollTo({ left: track.scrollLeft + r.left - t.left - (t.width - r.width) / 2, behavior: paused ? "auto" : "smooth" });
    }
    prev.addEventListener("click", () => goWork(current - 1), { signal });
    next.addEventListener("click", () => goWork(current + 1), { signal });
    track.addEventListener("scroll", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(updateWork); }, { signal, passive: true });
    track.addEventListener("keydown", e => {
      if (e.target !== track || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
      e.preventDefault(); goWork(current + (e.key === "ArrowRight" ? 1 : -1));
    }, { signal });
    window.addEventListener("resize", updateWork, { signal });
    updateWork();

    const links = all<HTMLAnchorElement>("header nav a");
    function updateNav() {
      const point = innerHeight * .42;
      let active = "";
      all("main > section[id]").forEach(sec => { if (sec.getBoundingClientRect().top <= point) active = sec.id; });
      links.forEach(a => {
        if (a.hash === "#" + active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", updateNav, { signal, passive: true });
    updateNav();
    // Native hash navigation across old and new home links.
    function navigateHash(hash: string, smooth = true) {
      const raw = hash.slice(1);
      const id = raw === "what-i-do" ? "services" : raw === "lets-talk" ? "contact"
        : raw === "projects" || raw === "designs" ? "work" : raw;
      const target = root.getElementById(id || "top");
      if (target) {
        if (id === "top" || !id) window.scrollTo({ top: 0, behavior: paused || !smooth ? "auto" : "smooth" });
        else { const header = q("header"); const top = target.getBoundingClientRect().top + window.scrollY - header.getBoundingClientRect().height - 12;
          window.scrollTo({ top, behavior: paused || !smooth ? "auto" : "smooth" }); }
      }
    }
    root.addEventListener("click", event => {
      const e = event as MouseEvent;
      if (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const href = a.getAttribute("href")!;
      if (href.startsWith("#")) {
        e.preventDefault();
        if (a.dataset.topic) q<HTMLTextAreaElement>("#message").value = "Hi Bethany! I would love to talk about " + a.dataset.topic + ". ";
        history.pushState({}, "", href); navigateHash(href);
      } else if (href.startsWith("/work/")) {
        e.preventDefault(); goRef.current(href);
      }
    }, { signal });
    window.addEventListener("hashchange", () => navigateHash(location.hash), { signal });
    window.addEventListener("popstate", () => { if (location.pathname === "/") navigateHash(location.hash); }, { signal });
    const scrollTimer = window.setTimeout(() => { if (location.hash) navigateHash(location.hash, false); }, 100);

    // Use the site's configured form endpoint when available. Otherwise open
    // an actual email draft, never pretend an inquiry was sent.
    const form = q<HTMLFormElement>("form");
    const status = q<HTMLElement>(".status");
    const submit = q<HTMLButtonElement>(".send");
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const email = q<HTMLInputElement>("#email").value;
      const message = q<HTMLTextAreaElement>("#message").value;
      if (!endpoint) {
        status.textContent = "Opening your email app. Nothing has been sent yet.";
        location.href = "mailto:hello@bethanyfinesse.com?subject=" + encodeURIComponent("Portfolio inquiry") + "&body=" + encodeURIComponent(message + "\n\nFrom: " + email);
        return;
      }
      submit.disabled = true; status.textContent = "sending…";
      try {
        const data = new FormData(form);
        const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" }, signal });
        if (!response.ok) throw new Error("send failed");
        status.textContent = "✓ sent — i'll get back to you soon!";
        form.reset();
      } catch {
        if (!signal.aborted) status.textContent = "Couldn't send. Email hello@bethanyfinesse.com instead.";
      } finally { submit.disabled = false; }
    }, { signal });
    document.title = "Bethany Finesse — designer + developer";
    const color = document.querySelector('meta[name="theme-color"]');
    const oldColor = color?.getAttribute("content");
    color?.setAttribute("content", "#f3bdd7");
    return () => {
      events.abort(); cancelAnimationFrame(frame); clearTimeout(scrollTimer);
      if (oldColor) color?.setAttribute("content", oldColor);
      root.innerHTML = ""; host.classList.remove("paused");
    };
  }, []);

  return <div ref={hostRef} className="portfolio-ink-home" />;
}
