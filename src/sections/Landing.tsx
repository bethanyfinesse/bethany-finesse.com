import { CONTACT, HERO } from "../content";
import { Split, Sticker } from "../components/ui";
import { Link } from "../router";

/** First five seconds: who (name), what (role + one-line pitch), and where to go next (two clear actions). */
export function Landing() {
  return (
    <section id="top" className="landing" aria-label="intro">
      <div className="landing__stage">
        <div className="landing__lockup">
          <p className="landing__hey"><Split text={HERO.hey} delay={150} step={40} /></p>
          <h1 className="landing__name glass glass--lettering" aria-label={`${HERO.first} ${HERO.last}`}>
            <span aria-hidden><Split text={HERO.first} delay={350} step={70} wonky /></span>
            <span aria-hidden><Split text={HERO.last} delay={750} step={70} wonky seed={3} /></span>
          </h1>
          <div className="landing__intro">
            <p className="landing__role">{HERO.role}</p>
            <p className="landing__pitch">{HERO.pitch}</p>
            <div className="landing__ctas">
              <Link to="/#designs" className="btn btn--primary">see my work <span className="arr" aria-hidden>↓</span></Link>
              <a href={CONTACT.resume} download className="btn btn--outline">résumé <span className="arr" aria-hidden>↓</span></a>
            </div>
          </div>
        </div>
        <a href="#about" className="landing__scroll" aria-label="scroll to about"><span /></a>
        <Sticker name="zebra-star" className="float landing__zebra" />
        <Sticker name="leopard-star" className="float float--slow landing__leopard" />
      </div>
    </section>
  );
}
