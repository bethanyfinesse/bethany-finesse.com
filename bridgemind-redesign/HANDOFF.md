# BridgeMind redesign: handoff for Claude Code

This folder is the finished "J · Lab mono" redesign as working React Native / Expo Router code. It isn't just a spec. Every screen from the design canvas is already built, typechecked (`tsc --noEmit`) and linted (`expo lint`) against your repo's Expo 54 setup. The redesign was also rendered and compared side by side with the design.

## What's inside

| Path | What it is |
|---|---|
| `app/` | All screens, as Expo Router routes (replaces your current `app/`) |
| `components/bm/ui.tsx` | The UI kit: Screen, Header, Logo, HelpNow, Button, Ghost, Chip, MonoCheck, Row, RuleAction, Avatar, Input, Card |
| `components/bm/TabBar.tsx` | The text-only tab bar (rule + `■ home  counselors  students  community`) |
| `components/bm/Progress.tsx` | Onboarding header ("← back · 1 / 2" + bar) |
| `src/design/tokens.ts` | Colours, fonts, spacing, radii, text styles: the single source of truth |
| `src/design/backgrounds.ts` | Maps each screen to its baked background |
| `src/data/people.ts` | Demo counselors, students, posts and replies, with portraits |
| `assets/bg/` | 11 backgrounds (paper + blurred section colour + grain), at `@3x` and 1x |
| `assets/people/` | 12 AI-generated portraits of fictional people (demo only) |
| `reference/design/` | Screenshots of the design canvas. Photo circles are blank there; the photos are in `assets/people` |
| `reference/built/` | Screenshots of this code running (web build at 390 × 844). Use these as the target |

## How to use it (about 5 minutes)

1. In VS Code, make a branch first: `git checkout -b redesign-j`.
2. Copy this whole `bridgemind-redesign` folder into the root of your repo, next to `package.json`.
3. Open Claude Code and paste the prompt below.

---

### Prompt to paste into Claude Code

```
Read bridgemind-redesign/HANDOFF.md, then integrate the redesign in bridgemind-redesign/ into this app.

Goal: the app must look exactly like the screenshots in bridgemind-redesign/reference/built/ (and the design in reference/design/). Treat the code in bridgemind-redesign/ as the source of truth for layout, spacing, type and colour: do not restyle it, "improve" it, or swap in other components.

Steps:
1. Look at the current app first (app/, components/, src/, any data or services). Note any real logic (storage, API calls, auth, real data) that the redesign's screens must keep. The current tabs Home / Care / Connect / Community map to the redesign's home / counselors / students / community.
2. Move the current app/ folder to app_old/ (do not delete it yet), then copy in bridgemind-redesign/app, bridgemind-redesign/components/bm, bridgemind-redesign/src/design, bridgemind-redesign/src/data/people.ts, bridgemind-redesign/assets/bg and bridgemind-redesign/assets/people. Keep the @/ path alias from tsconfig.json.
3. Install: npx expo install react-native-svg @expo-google-fonts/space-mono @expo-google-fonts/space-grotesk
4. Where a screen in app_old has real logic, wire it into the matching new screen without changing the new screen's look. Otherwise keep the demo data from src/data/people.ts.
5. Leave every TODO(Claude Code) comment in place unless I ask you to build it, and list them for me at the end.
6. Exclude app_old from TypeScript (tsconfig "exclude") so it does not break the build, then run: npx tsc --noEmit and npx expo lint, and fix anything that fails in files you touched.
7. Run npx expo start, and tell me which screens to check on my phone against reference/built/.

Do not change tokens, font sizes, spacing, background images, or the tab bar design. If something can't match exactly, tell me instead of approximating.
```

---

## Design rules (so later changes stay on-system)

- **Type.** Space Mono for everything (400 regular, 700 bold, italic for quotes). Space Grotesk 700 only for the wordmark and people's names. Headlines are mono 30/34 with −1.2 letter spacing.
- **Colour.** Paper `#e6dfd5`, ink `#141414`, secondary text `#4a463f` (7:1). Each section has its own blur colour: blue = home and onboarding, green = counselors and help, yellow = students, lilac = community.
- **Backgrounds** are baked images; there's no blur or noise code. To change one, re-export the image rather than drawing it in code.
- **Controls.**
  - Main action: black pill, 50 tall, mono bold 14.
  - Secondary: outline pill, 1.5px ink border.
  - Selected: filled black, or `[x]` for checklists.
  - Rows: 12px vertical padding with a 1px `rgba(20,20,20,.25)` top line.
- **Every screen** has `help now` (top right) or a back link, and the tab bar on tab screens. Help, Write and onboarding have no tab bar.
- **People** always show a photo (`Avatar`). Community stays anonymous, so it has no photos there, only a region.
- **Tap targets** are at least 40–44px.

## Screen map

| Route | Screen | Background |
|---|---|---|
| `/` | Welcome | low-blue |
| `/onboarding/about` → `/onboarding/focus` | Onboarding 1–2 | top-blue, right-blue |
| `/(tabs)` | Home (check-in + next up) | mid-blue |
| `/counselors` → `/counselors/matches` → `/counselors/[id]` | Counselors, matches, profile + booking | right-green, top-green, right-green |
| `/students` → `/students/[id]` | Students, profile + say hello | mid-yellow, top-yellow |
| `/community` → `/community/[id]` | Feed, post + replies | right-lilac, mid-lilac |
| `/write` (modal) | Write anonymously | top-lilac |
| `/help` (modal) | Help now (988 call/text, campus, 911) | top-green |

## Open TODOs left in the code

- Home: save the check-in (AsyncStorage is installed).
- Onboarding: country picker. Save the answers and use them for matching.
- Counselors: saved list, "how it works", real booking, calendar and reminder.
- Students: send the connection request; report/block.
- Community: save posts and replies; report.
- Help: **replace `[YOUR NUMBER]` with your school's real 24/7 counseling line**, and build the 2-minute breathing screen.

## Notes

- Portraits are AI-generated fictional people for the demo. Replace them with real, consented photos before launch. The full-size originals are in the Figma file "BridgeMind demo portraits" (download links expire after 7 days).
- On the web build, React logs a hydration warning (#418) from safe-area insets during static rendering. It's web-only and harmless on iOS and Android.
- The tab labels changed from Care / Connect to **counselors / students**, because the usability audit found the old labels didn't say what was inside. To keep the old names, edit `LABELS` in `components/bm/TabBar.tsx`.
