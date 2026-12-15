// The AiMEND prototype's EcoPrompt and Water Wallet rules for the portfolio demo.
const fillers = ["if you can please", "and stuff", "just like", "basically", "you know", "kind of", "sort of"];
const stopWords = new Set("i a an the and or to of in on for my me is are be can you it this that with up so do please note".split(" "));
const words = (text: string) => new Set(text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((word) => word && !stopWords.has(word)));

export function findPromptIssue(text: string) {
  const sentences = Array.from(text.matchAll(/[^.!?]+[.!?]*/g), (match) => {
    const content = match[0].trim();
    const start = (match.index ?? 0) + match[0].length - match[0].trimStart().length;
    return { start, end: start + content.length, content, words: words(content) };
  });

  const repeat = sentences.find((sentence, index) => sentence.words.size >= 3 && sentences.slice(0, index).some((earlier) => {
    if (!earlier.words.size) return false;
    const overlap = [...sentence.words].filter((word) => earlier.words.has(word)).length;
    return overlap / Math.min(sentence.words.size, earlier.words.size) >= 0.6;
  }));
  const filler = [...text.matchAll(new RegExp(`\\b(?:${fillers.join("|")})\\b`, "gi"))]
    .filter((match) => !repeat || (match.index ?? 0) < repeat.start)[0];

  if (filler) {
    const start = filler.index ?? 0;
    return { start, end: start + filler[0].length, content: filler[0], kind: "Filler phrase" };
  }
  return repeat ? { ...repeat, kind: "Repeated sentence" } : undefined;
}

export function waterEstimate(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return Math.round(words * 1.3) * 0.01 * 1.4;
}

export function trimPrompt(text: string, issue: { start: number; end: number }) {
  return (text.slice(0, issue.start) + text.slice(issue.end))
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,!?])/g, "$1")
    .replace(/\.\s*\./g, ".")
    .trim();
}
