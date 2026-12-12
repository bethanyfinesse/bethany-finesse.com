import { Nav } from "./components/Nav";
import { Landing } from "./sections/Landing";
import { About } from "./sections/About";
import { WhatIDo } from "./sections/WhatIDo";
import { Designs } from "./sections/Designs";
import { Projects } from "./sections/Projects";
import { LetsTalk } from "./sections/LetsTalk";

/** One long scroll on one continuous velvet background. */
export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Landing />
        <About />
        <WhatIDo />
        <Designs />
        <Projects />
        <LetsTalk />
      </main>
    </div>
  );
}
