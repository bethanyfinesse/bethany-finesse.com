import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "../content";
import { Img } from "../components/ui";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The form works out of the box on Netlify (Netlify Forms, see index.html).
 * Elsewhere, set VITE_FORM_ENDPOINT (Formspree / Web3Forms URL) in a .env file.
 */
async function submit(data: FormData) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (endpoint) {
    const r = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error("send failed");
    return;
  }
  if (import.meta.env.DEV) { await new Promise((r) => setTimeout(r, 700)); return; } // pretend locally
  const body = new URLSearchParams();
  data.forEach((v, k) => body.append(k, String(v)));
  const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
  if (!r.ok) throw new Error("send failed");
}

export function LetsTalk() {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState("");
  const msg = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const pick = () => { const t = sessionStorage.getItem("topic"); if (t) { setTopic(t); sessionStorage.removeItem("topic"); } };
    pick(); addEventListener("hashchange", pick); addEventListener("popstate", pick);
    const id = setInterval(pick, 600);
    return () => { removeEventListener("hashchange", pick); removeEventListener("popstate", pick); clearInterval(id); };
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try { await submit(new FormData(form)); setStatus("sent"); form.reset(); setTopic(""); }
    catch { setStatus("error"); }
  }

  return (
    <section id="lets-talk" className="talk" aria-label="let's talk">
      <div className="talk__phone" aria-hidden><Img src="/images/phone.webp" className="sway" /></div>
      <div className="talk__body">
        <h2 className="glass glass--maroon title talk__title" data-reveal>let's talk.</h2>
        <p className="kicker" data-reveal>a redesign, a project, or just hi ✦</p>
        <form className="talk__form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} data-reveal>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden><label>skip this <input name="bot-field" /></label></p>
          {topic && (
            <p className="small talk__topic">about: <span className="chip chip--pink">{topic}</span>
              <button type="button" className="link" onClick={() => setTopic("")}>change</button></p>
          )}
          <input type="hidden" name="topic" value={topic} />
          <div className="talk__row">
            <label className="sr-only" htmlFor="email">your email</label>
            <input id="email" name="email" type="email" required placeholder="your email" className="field field--pill" autoComplete="email" />
            <span className="talk__send">
              <button className="btn btn--primary" disabled={status === "sending"}>{status === "sending" ? "sending…" : "send it →"}</button>
            </span>
          </div>
          <label className="sr-only" htmlFor="message">message</label>
          <textarea id="message" name="message" ref={msg} required rows={3} className="field"
            placeholder={topic ? `tell me about ${topic}…` : "what do you need? a redesign, a request, or just hi…"} />
          <p className={`small talk__status talk__status--${status}`} role="status">
            {status === "sent" ? "✓ sent — i'll get back to you soon!"
              : status === "error" ? `that didn't send — email me at ${CONTACT.email} instead.`
              : `i'll reply within ${CONTACT.replyTime} — you'll see a ✓ once it sends.`}
          </p>
        </form>
        <p className="small talk__links" data-reveal>
          <b>or:</b>&nbsp; <a className="link" href={`mailto:${CONTACT.email}`}>{CONTACT.email} <span className="arr" aria-hidden>↗</span></a>
          <a className="link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin <span className="arr" aria-hidden>↗</span></a>
          <a className="link" href={CONTACT.instagram} target="_blank" rel="noreferrer">instagram <span className="arr" aria-hidden>↗</span></a>
          <a className="link" href={CONTACT.resume} download>résumé.pdf <span className="arr" aria-hidden>↓</span></a>
        </p>
      </div>
    </section>
  );
}
