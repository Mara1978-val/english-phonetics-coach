import { foundationLevels, foundationLessons } from './content/foundation.js';
import { structureLevels, structureLessons } from './content/structure.js';
import { speakingLevels, speakingLessons } from './content/speaking.js';

export const levels = [
  ...foundationLevels,
  ...structureLevels,
  ...speakingLevels
];

export const lessons = [
  ...foundationLessons,
  ...structureLessons,
  ...speakingLessons
];

export const lessonIds = lessons.map(lesson => lesson.id);
