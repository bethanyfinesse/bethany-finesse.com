import { useState } from "react";
import { counselors, opportunities } from "../projectDemoData";
import { findPromptIssue, trimPrompt, waterEstimate } from "../projectPrompt";
import "./projectDemo.css";

const formats = ["all", "video", "chat", "in person"];
const timeOptions = [
  { minutes: 15, label: "15 min" }, { minutes: 30, label: "30 min" },
  { minutes: 60, label: "1 hour" }, { minutes: 240, label: "Half day" },
];
const example = "Make a study plan for my biology, calculus, and history exams. I can study three hours a day for two weeks. Make a study plan for my biology, calculus, and history exams. Make it basically really detailed if you can please.";

function BridgeMindDemo() {
  const [format, setFormat] = useState("all");
  const matches = format === "all" ? counselors : counselors.filter((person) => person.formats.includes(format));

  return (
    <div className="project-demo project-demo--bridge">
      <p className="project-demo__brand">bridge<br />mind</p>
      <h3>Find a counselor who fits</h3>
      <div className="project-demo__options" role="group" aria-label="Visit format">
        {formats.map((value) => <button key={value} type="button" aria-pressed={format === value} onClick={() => setFormat(value)}>{value}</button>)}
      </div>
      <p className="project-demo__status" role="status">{matches.length} {matches.length === 1 ? "match" : "matches"}</p>
      <div className="project-demo__results">
        {matches.map((person) => (
          <details key={person.id}>
            <summary className="project-demo__person">
              <img src={person.photo} alt="" width="42" height="42" loading="lazy" />
              <span><strong>{person.name}</strong><small>{person.why}</small></span>
            </summary>
            <ul>{person.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
            <p className="project-demo__detail">Next sample availability · {person.next}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function DoableDemo() {
  const [minutes, setMinutes] = useState(30);
  const [mode, setMode] = useState<"solo" | "crew">("solo");
  // With every skill and cause left open, Doable ranks by time with a bonus for “Just time”.
  const score = (item: (typeof opportunities)[number]) =>
    -Math.abs(item.durationMinutes - minutes) + (item.skill === "Just time" ? 5 : 0);
  const matches = opportunities.filter((item) => mode === "solo" || item.crewFriendly)
    .sort((a, b) => score(b) - score(a) || a.durationMinutes - b.durationMinutes).slice(0, 3);
  const selectedTime = timeOptions.find((option) => option.minutes === minutes)?.label;

  return (
    <div className="project-demo project-demo--doable">
      <p className="project-demo__brand">DOABLE</p>
      <h3>How much time do you have?</h3>
      <div className="project-demo__options" role="group" aria-label="Volunteer time">
        {timeOptions.map((option) => <button key={option.minutes} type="button" aria-pressed={minutes === option.minutes} onClick={() => setMinutes(option.minutes)}>{option.label}</button>)}
      </div>
      <div className="project-demo__options" role="group" aria-label="Volunteer mode">
        <button type="button" aria-pressed={mode === "solo"} onClick={() => setMode("solo")}>Just me</button>
        <button type="button" aria-pressed={mode === "crew"} onClick={() => setMode("crew")}>With my crew</button>
      </div>
      <p className="project-demo__status" role="status">Top matches for {selectedTime} · {mode === "solo" ? "solo" : "crew"}</p>
      <div className="project-demo__results">
        {matches.map((match) => (
          <details key={match.id}>
            <summary><span><strong>{match.title}</strong><small>{match.organization} · {match.durationMinutes} min · {match.cause}</small></span></summary>
            <p className="project-demo__detail">{match.description}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function AimendDemo() {
  const [prompt, setPrompt] = useState(example);
  const [original, setOriginal] = useState(example);
  const issue = findPromptIssue(prompt);
  const trimmed = issue ? trimPrompt(prompt, issue) : prompt;
  const saved = Math.max(0, waterEstimate(original) - waterEstimate(prompt));

  return (
    <div className="project-demo project-demo--aimend">
      <p className="project-demo__brand">▲ AiMEND</p>
      <h3>Trim a prompt before sending</h3>
      <label className="project-demo__label" htmlFor="aimend-demo-prompt">Sample prompt</label>
      <textarea id="aimend-demo-prompt" value={prompt} rows={5} maxLength={600} onChange={(event) => {
        setPrompt(event.target.value);
        setOriginal(event.target.value);
      }} />
      <div className="project-demo__estimate" role="status">
        <span><strong>≈ {waterEstimate(prompt).toFixed(2)} tsp</strong><small>Current estimate</small></span>
        <span><strong>{saved.toFixed(2)} tsp</strong><small>Estimated reduction</small></span>
      </div>
      <div className="project-demo__suggestion">
        {issue
          ? <p><strong>{issue.kind}</strong> · “{issue.content}”</p>
          : <p>{prompt.trim() ? "No further suggestions." : "Enter a prompt to check for filler or repetition."}</p>}
        <div className="project-demo__options">
          {issue && <button type="button" onClick={() => setPrompt(trimmed)}>Apply trim</button>}
          <button type="button" onClick={() => { setPrompt(example); setOriginal(example); }}>Reset example</button>
        </div>
      </div>
      <p className="project-demo__footnote">Illustrative estimate from the hackathon model. The prompt stays in this browser.</p>
    </div>
  );
}

export const projectDemos: Partial<Record<string, () => JSX.Element>> = {
  bridgemind: BridgeMindDemo,
  doable: DoableDemo,
  aimend: AimendDemo,
};
