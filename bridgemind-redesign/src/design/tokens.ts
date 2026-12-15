// BridgeMind "J · Lab mono" design tokens.
// Every number here is taken from the design canvas (390 x 844 frame, 1 CSS px = 1 dp).

export const color = {
  paper: '#e6dfd5', // screen background
  ink: '#141414', // all primary text, lines, filled buttons
  inkSoft: '#4a463f', // secondary text (7:1 on paper)
  line: 'rgba(20,20,20,0.25)', // row dividers
  lineStrong: '#141414', // rules, input and pill outlines
  glass: 'rgba(255,255,255,0.45)', // inputs, cards
  glassSoft: 'rgba(255,255,255,0.35)', // time slots, card fill
  onInk: '#e6dfd5', // text on filled black buttons
  // section accents (the blurred blob behind each screen)
  blue: '#8fbcf2', // home + onboarding
  green: '#9fd6a6', // counselors + help
  yellow: '#f3d77a', // students
  lilac: '#c3a9ef', // community
} as const;

export const font = {
  mono: 'SpaceMono_400Regular',
  monoBold: 'SpaceMono_700Bold',
  monoItalic: 'SpaceMono_400Regular_Italic',
  display: 'SpaceGrotesk_700Bold',
} as const;

export const space = {
  screenX: 22, // left/right padding on every screen
  screenTop: 8, // added below the safe-area inset
  screenBottom: 14,
} as const;

export const radius = {
  pill: 25,
  chip: 22,
  input: 14,
  card: 18,
  slot: 14,
} as const;

// Text styles. letterSpacing is in points (CSS em x font size).
export const type = {
  h1: { fontFamily: font.mono, fontSize: 30, lineHeight: 34, letterSpacing: -1.2, color: color.ink },
  h1Small: { fontFamily: font.mono, fontSize: 26, lineHeight: 30, letterSpacing: -1.04, color: color.ink },
  name: { fontFamily: font.display, fontSize: 36, lineHeight: 36, letterSpacing: -1.08, color: color.ink },
  wordmark: { fontFamily: font.display, fontSize: 16, letterSpacing: -0.32, color: color.ink },
  body: { fontFamily: font.mono, fontSize: 14, lineHeight: 21, color: color.ink },
  small: { fontFamily: font.mono, fontSize: 13, lineHeight: 19, color: color.ink },
  meta: { fontFamily: font.mono, fontSize: 12, lineHeight: 17, color: color.ink },
  metaSoft: { fontFamily: font.mono, fontSize: 12, lineHeight: 17, color: color.inkSoft },
  tiny: { fontFamily: font.mono, fontSize: 11, lineHeight: 16, color: color.inkSoft },
  label: { fontFamily: font.mono, fontSize: 11, letterSpacing: 0.66, textTransform: 'uppercase' as const, color: color.inkSoft },
  rowTitle: { fontFamily: font.monoBold, fontSize: 14, color: color.ink },
  button: { fontFamily: font.monoBold, fontSize: 14, color: color.onInk },
} as const;
