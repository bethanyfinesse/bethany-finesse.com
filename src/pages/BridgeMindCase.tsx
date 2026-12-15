import { useEffect, useState } from "react";
import { Img } from "../components/ui";
import type { WorkProject } from "../content";
import { Link } from "../router";
import "./bridgeMindCase.css";

const screen = (file: string, caption: string) => ({
  src: `/images/projects/bridge-case/${file}.webp`,
  caption,
});

const welcome = screen("welcome", "Welcome");
const matches = screen("matches", "Therapist matches");
const decisions = [
  {
    tone: "blue",
    title: "Ask for what makes a good match",
    explanation: "Onboarding gives language and cultural background the same weight on screen as the reason a student is reaching out. The first screen asks for a preferred language and home country. The next asks what they want help with and how they’d prefer to talk. Breaking the questions into two steps gives each one a clear purpose.",
    screens: [welcome, screen("about", "Language and background"), screen("needs", "Support and visit preferences")],
  },
  {
    tone: "mint",
    title: "Show why a therapist fits before asking students to book",
    explanation: "The results surface what students can use to compare therapists, including relevant background and availability. Students can filter for video, chat, or in-person visits. The profile explains why the therapist matched and puts appointment times in the same view, so students can make a decision without retracing their steps.",
    screens: [matches, screen("booking", "Therapist profile and booking")],
  },
  {
    tone: "lilac",
    title: "Give students more than one way to reach out",
    explanation: "Peer discovery gives students a starting point for a conversation based on shared experiences. In the community, students can read what others are talking about and post about a concern anonymously if they’d rather keep their name private.",
    screens: [screen("students", "Peer discovery"), screen("community", "Community discussions"), screen("write", "Anonymous posting")],
  },
] as const;

function ScreenGroup({ screens, tone }: {
  screens: readonly ReturnType<typeof screen>[];
  tone?: (typeof decisions)[number]["tone"];
}) {
  return (
    <div className={`bridge-case__screens bridge-case__screens--${screens.length}`} data-tone={tone}>
      {screens.map(({ src, caption }) => (
        <figure key={src}>
          <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size BridgeMind screen: ${caption}`}>
            <Img src={src} alt={`BridgeMind · ${caption}`} />
          </a>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const toolsUsed = ["Photoshop", "React Native", "Expo", "VS Code"];
const studyUrl = "https://pmc.ncbi.nlm.nih.gov/articles/PMC12496057/#T1";

const chapters = [
  { id: "bridge-case-study", label: "The app" },
  { id: "bridge-problem", label: "The problem" },
  { id: "featured-walkthrough-title", label: "Design decisions" },
  { id: "bridge-design", label: "Design system" },
  { id: "bridge-engineering", label: "Engineering" },
  { id: "bridge-result", label: "The result" },
] as const;

export function BridgeMindCase({ project }: { project: WorkProject }) {
  useEffect(() => { document.title = "BridgeMind — case study · Bethany Finesse"; }, []);
  const [activeChapter, setActiveChapter] = useState<string>(chapters[0].id);

  useEffect(() => {
    const sections = chapters.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;

    function updateActiveChapter() {
      frame = 0;
      const readingLine = Math.max(130, window.innerHeight * .28);
      let active = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        active = section;
      }
      setActiveChapter(active?.id ?? chapters[0].id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveChapter);
    }

    updateActiveChapter();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const palette = [
    ...project.design.colors,
    { name: "Peer yellow", hex: "#F3D77A" },
    { name: "Community lavender", hex: "#C3A9EF" },
  ];
  return (
    <article className="featured-case bridge-case" aria-labelledby="bridge-title">
      <header className="bridge-case__opening">
        <Link className="link bridge-case__back" to="/#work">← Featured Work</Link>
        <div className="bridge-case__intro">
          <p className="featured-case__eyebrow">Mobile app design and development · First place at UNT NSBE Hackathon</p>
          <h1 className="bridge-case__title" id="bridge-title">
            <span className="bridge-case__name">BridgeMind</span> helps international students <em>find a therapist who gets them.</em>
          </h1>
          <p className="bridge-case__summary">Find care in your language, book a time that works, and connect with students who share your experience.</p>
          <ul className="bridge-case__tools" aria-label="Tools used">
            {toolsUsed.map((tool) => <li key={tool} className="chip">{tool}</li>)}
          </ul>
          <a className="link bridge-case__read" href="#bridge-case-study">Read the case study <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <div className="bridge-case__story">
        <aside className="bridge-case__rail">
          <p className="bridge-case__rail-title">BridgeMind</p>
          <nav aria-label="BridgeMind case study sections">
            <ul>
              {chapters.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} aria-current={activeChapter === id ? "location" : undefined}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="bridge-case__article">
          <section className="featured-case__section" id="bridge-case-study">
            <h2>The app</h2>
            <p className="bridge-case__lede">BridgeMind brings therapist matching, booking, and peer support together for international students.</p>
            <p className="body">Students share their language, background, and what they want support with. BridgeMind shows therapists who fit, explains the match in each profile, and lets students choose a time. They can also connect with peers or talk through concerns anonymously in the community.</p>
            <ScreenGroup screens={[welcome, matches]} />
          </section>

          <section className="featured-case__section" id="bridge-problem">
            <h2>The problem</h2>
            <p className="body">The UNT NSBE Hackathon asked teams to improve accessibility, safety, or sustainability in an underserved community and address a real challenge in a country they cared about. We focused on international students who face language barriers and have trouble finding therapists who understand their cultural background.</p>
            <dl className="bridge-case__stats">
              <div><dt>33.7%</dt><dd>Screened positive for clinically significant anxiety</dd></div>
              <div><dt>32.6%</dt><dd>Screened positive for clinically significant depression</dd></div>
              <div><dt>8.5%</dt><dd>Were receiving counseling or therapy when surveyed</dd></div>
            </dl>
            <p className="small">Weighted estimates from 44,560 international students at U.S. colleges and universities surveyed between 2015 and 2024. <a className="link" href={studyUrl}>Healthy Minds Study analysis ↗</a></p>
            <p className="body">We designed BridgeMind to make language and cultural fit visible before students book. Peer connections and anonymous discussions offer a lower-pressure place to start.</p>
          </section>
          <section className="featured-case__section" id="featured-walkthrough-title">
            <h2>Design decisions</h2>
            {decisions.map(({ title, explanation, screens, tone }) => (
              <div className="bridge-case__decision" key={title}>
                <h3>{title}</h3>
                <p className="body">{explanation}</p>
                <ScreenGroup screens={screens} tone={tone} />
              </div>
            ))}
          </section>
          <section className="featured-case__section" id="bridge-design">
            <h2>Design system</h2>
            <p className="body">A warm paper base ties the app together. Blue marks onboarding, mint marks counselor discovery, yellow marks peers, and lavender marks community. Space Grotesk gives the wordmark its shape, and Space Mono keeps labels consistent across the flow.</p>
            <div className="featured-case__design">
              <div className="featured-case__specimen surface">
                <h3>Color palette</h3>
                <ul className="featured-case__swatches bridge-case__swatches">
                  {palette.map(({ name, hex }) => <li key={hex}><span className="featured-case__swatch" style={{ backgroundColor: hex }} aria-hidden /><strong>{name}</strong><code>{hex}</code></li>)}
                </ul>
              </div>
              <div className="featured-case__specimen surface">
                <h3>Typography</h3>
                {project.design.typography.map(({ name, use, family, sample }) => (
                  <div key={name} className="featured-case__type">
                    <span style={{ fontFamily: family }}>{sample}</span>
                    <p><strong>{name}</strong> · {use}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="featured-case__section" id="bridge-engineering">
            <h2>Engineering</h2>
            <ol className="bridge-case__build">
              <li><strong>Capture preferences</strong><p>Onboarding collects a preferred language, background, and areas of concern.</p></li>
              <li><strong>Rank counselor profiles</strong><p>BridgeMind compares those preferences with each counselor’s profile and shows the closest matches first.</p></li>
              <li><strong>Filter and explore</strong><p>Students can narrow results by visit format and open a profile to see sample availability.</p></li>
            </ol>
            <p className="body">BridgeMind is built with React Native and Expo. The screens shown use fictional profiles and sample appointment times.</p>
          </section>
          <section className="featured-case__section" id="bridge-result">
            <h2>The result</h2>
            <p className="body">Our team won first place at the annual UNT NSBE Hackathon.</p>
            <div className="bridge-case__links">
              <a className="link" href="https://github.com/bethanyfinesse/bridgemindapp" target="_blank" rel="noreferrer">View the code ↗</a>
              <a className="link" href="https://lnkd.in/exPkPeqj" target="_blank" rel="noreferrer">View the hackathon presentation ↗</a>
            </div>
          </section>
        </div>
      </div>
      <footer className="featured-case__next"><Link className="link" to="/#work">← Featured Work</Link><Link className="link" to="/work/aimend">Next · AiMEND →</Link></footer>
    </article>
  );
}
