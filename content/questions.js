// Partículas interrogativas + auxiliar + pronombre: todas las combinaciones gramaticales.
// La pronunciación es aproximada y muestra la forma conectada (débil) de las palabras pequeñas.
import { auxRows } from './auxiliaries.js';

export const questionParticles = [
  { word: 'What', ipa: 'wʌt', use: 'pregunta por una cosa, acción o idea', tail: 'mean' },
  { word: 'Where', ipa: 'wer', use: 'pregunta por un lugar', tail: 'live' },
  { word: 'When', ipa: 'wen', use: 'pregunta por el momento', tail: 'leave' },
  { word: 'Why', ipa: 'waɪ', use: 'pregunta por la razón', tail: 'ask' },
  { word: 'Who', ipa: 'huː', use: 'pregunta por la persona', tail: 'call' },
  { word: 'How', ipa: 'haʊ', use: 'pregunta por la forma o el estado', tail: 'know' },
  { word: 'Which', ipa: 'wɪtʃ', use: 'pregunta para elegir entre opciones', tail: 'choose' },
  { word: 'Whose', ipa: 'huːz', use: 'pregunta por el poseedor', tail: 'think it is' }
];

export const questionCombos = questionParticles.flatMap(particle =>
  auxRows.map(row => ({
    id: `${particle.word.toLowerCase()}-${row.id}`,
    particle: particle.word,
    particleUse: particle.use,
    particleIpa: particle.ipa,
    auxId: row.auxId,
    auxName: row.auxName,
    pronoun: row.pronoun,
    form: row.form,
    chunk: `${particle.word} ${row.form} ${row.pronoun}`,
    ipa: `/${particle.ipa} ${row.auxIpa} ${row.pronounIpa}/`,
    example: `${particle.word} ${row.form} ${row.pronoun} ${particle.tail}?`,
    note: 'La forma débil se pega a la partícula: “what do you” suena como una sola pieza.'
  }))
);
