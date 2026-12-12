import { useState, type FormEvent } from "react";
import { CONTACT } from "../content";

type Status = "idle" | "sending" | "sent" | "error";

export function LetsTalk() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      // TODO: wire to a form service (Formspree, Resend, Netlify Forms…). Put its URL in VITE_FORM_ENDPOINT.
      const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
      if (endpoint) {
        const res = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="lets-talk" className="talk" aria-label="let's talk">
      <img className="talk__phone" src="/images/phone.png" alt="" aria-hidden />
      <div className="talk__body">
        <h2 className="glass-title glass-title--maroon talk__title"><span>let's</span><span>talk.</span></h2>
        <p className="pink small"><b>pick up the line ✦</b></p>
        <form className="talk__form" onSubmit={onSubmit}>
          <div className="talk__row">
            <label className="sr-only" htmlFor="email">your email</label>
            <input id="email" name="email" type="email" required placeholder="your email" className="field field--pill" />
            <button className="btn btn--primary" disabled={status === "sending"}>{status === "sending" ? "sending…" : "send it →"}</button>
          </div>
          <label className="sr-only" htmlFor="message">message</label>
          <textarea id="message" name="message" required placeholder="what do you need? a redesign, a request, or just hi…" className="field" rows={3} />
          <p className="small muted" role="status">
            {status === "sent" ? "✓ sent — talk soon!" : status === "error" ? "that didn't send — try emailing me instead." : `i'll reply within ${CONTACT.replyTime} — you'll see a ✓ once it sends.`}
          </p>
        </form>
        <p className="small"><b>or:</b>&nbsp; <a className="link" href={`mailto:${CONTACT.email}`}>{CONTACT.email} ↗</a> &nbsp;<a className="link" href={CONTACT.linkedin}>linkedin ↗</a> &nbsp;<a className="link" href={CONTACT.resume} download>résumé.pdf ↓</a></p>
        <p className="small muted footer">© 2026 bethany finesse · <a href="#top">back to top ↑</a></p>
      </div>
    </section>
  );
}
