import { foundationLevels, foundationLessons } from './content/foundation.js';
import { structureLevels, structureLessons } from './content/structure.js';
import { speakingLevels, speakingLessons } from './content/speaking.js';
import { nativeLevels, nativeLessons } from './content/native.js';
import { videoLabLessons } from './content/videoLab.js';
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

const baseLessons = [
  ...foundationLessons,
  ...structureLessons,
  ...speakingLessons,
  ...nativeLessons
];

// El material de los vídeos se inserta justo después de la última lección de su nivel,
// para que “siguiente” no salte de avanzado a básico.
const lastLessonByLevel = new Map();
for (const lesson of baseLessons) lastLessonByLevel.set(lesson.level, lesson.id);
const lastLessonIds = new Set(lastLessonByLevel.values());

export const lessons = baseLessons.flatMap(lesson => [
  lesson,
  ...(lastLessonIds.has(lesson.id)
    ? videoLabLessons.filter(extra => extra.level === lesson.level)
    : [])
]);

export const lessonIds = lessons.map(lesson => lesson.id);

export function tierOfLevel(levelId) {
  return levels.find(level => level.id === levelId)?.tier || 'basico';
}

export { tiers };
