// Pre-rendered backgrounds: paper colour + the section's blurred blob + film grain,
// baked at 1170 x 2532 (3x of the 390 x 844 design frame) so they match the design exactly.
// Name = <blob placement>-<section colour>. Files are named name@3x.jpg so React Native treats them as 390 x 844 points; require the base name.

export const backgrounds = {
  'low-blue': require('../../assets/bg/low-blue.jpg'),
  'top-blue': require('../../assets/bg/top-blue.jpg'),
  'right-blue': require('../../assets/bg/right-blue.jpg'),
  'mid-blue': require('../../assets/bg/mid-blue.jpg'),
  'top-green': require('../../assets/bg/top-green.jpg'),
  'right-green': require('../../assets/bg/right-green.jpg'),
  'mid-yellow': require('../../assets/bg/mid-yellow.jpg'),
  'top-yellow': require('../../assets/bg/top-yellow.jpg'),
  'right-lilac': require('../../assets/bg/right-lilac.jpg'),
  'top-lilac': require('../../assets/bg/top-lilac.jpg'),
  'mid-lilac': require('../../assets/bg/mid-lilac.jpg'),
} as const;

export type BackgroundName = keyof typeof backgrounds;
