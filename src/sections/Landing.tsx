import { HERO } from "../content";

export function Landing() {
  return (
    <section id="top" className="landing" aria-label="intro">
      <p className="landing__hey">{HERO.hey}</p>
      <h1 className="landing__name glass-title">
        <span>{HERO.name[0]}</span>
        <span>{HERO.name[1]}</span>
      </h1>
      {/* photo cropped at the hips on purpose — swap the file in /public/images */}
      <img className="landing__photo" src="/images/hero.png" alt="Bethany Finesse" />
      <img className="sticker sticker--zebra-star" src="/images/stickers/zebra-star.png" alt="" aria-hidden />
      <img className="sticker sticker--leopard-star" src="/images/stickers/leopard-star.png" alt="" aria-hidden />
      <img className="sticker sticker--button" src="/images/stickers/burgundy-button.png" alt="" aria-hidden />
      <div className="landing__foot">
        <span>{HERO.left}</span>
        <span>{HERO.right}</span>
      </div>
    </section>
  );
}
