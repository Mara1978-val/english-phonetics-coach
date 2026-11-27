import { foundationLevels, foundationLessons } from './content/foundation.js';
import { structureLevels, structureLessons } from './content/structure.js';
import { speakingLevels, speakingLessons } from './content/speaking.js';
import { nativeLevels, nativeLessons } from './content/native.js';
import { tiers } from './pronunciationRules.js';

const defaultTierByLevel = {
  l0: 'basico',
  l1: 'basico',
  l2: 'basico',
  l3: 'basico',
  l4: 'medio',
  l5: 'medio',
  l6: 'medio',
  l7: 'avanzado',
  l8: 'avanzado',
  l9: 'avanzado'
};

export const levels = [
  ...foundationLevels,
  ...structureLevels,
  ...speakingLevels,
  ...nativeLevels
].map(level => ({
  ...level,
  tier: level.tier || defaultTierByLevel[level.id] || 'basico'
}));

export const lessons = [
  ...foundationLessons,
  ...structureLessons,
  ...speakingLessons,
  ...nativeLessons
];

export const lessonIds = lessons.map(lesson => lesson.id);

export function tierOfLevel(levelId) {
  return levels.find(level => level.id === levelId)?.tier || 'basico';
}

export { tiers };
