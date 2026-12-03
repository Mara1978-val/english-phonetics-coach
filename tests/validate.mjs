import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { photoCards, photoCategories } from '../content/photoCards.js';
import { levels, lessons, lessonIds, tiers } from '../curriculum.js';
import { phonemeList } from '../phonemes.js';
import { pronunciationRules } from '../pronunciationRules.js';
import { videos } from '../videoResources.js';
import { ruleImages, ruleImageDataURI } from '../content/ruleImages.js';
import { exampleBank } from '../content/exampleBank.js';
import { translateText } from '../content/translations.js';
import { numberInfo, numberRanges } from '../content/numbers.js';
import { auxRows, auxiliariesList, pronouns } from '../content/auxiliaries.js';
import { questionParticles, questionCombos } from '../content/questions.js';
import { wordImages, wordImageDataURI } from '../content/wordImages.js';
import { temariUnits, temariTopics, temariQuestions } from '../content/temariBat1.js';

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

check(levels.length >= 12, `Se esperaban al menos 12 niveles; hay ${levels.length}.`);
check(lessons.length >= 70, `Se esperaban al menos 70 lecciones; hay ${lessons.length}.`);
check(lessons.filter(lesson => lesson.video).length >= 10, 'Faltan lecciones creadas a partir de vídeos.');
check(tiers.length === 3, `Se esperaban 3 niveles de ruta; hay ${tiers.length}.`);

const tierIds = new Set(tiers.map(tier => tier.id));
check(tierIds.has('basico') && tierIds.has('medio') && tierIds.has('avanzado'), 'Faltan los niveles básico, medio o avanzado.');

const levelIds = new Set();
for (const level of levels) {
  const prefix = `Nivel ${level.id}`;
  check(!levelIds.has(level.id), `${prefix}: id duplicado.`);
  levelIds.add(level.id);
  check(typeof level.number === 'number', `${prefix}: falta número.`);
  check(level.title?.trim(), `${prefix}: falta título.`);
  check(tierIds.has(level.tier), `${prefix}: tier inválido "${level.tier}".`);
}

const lessonIdsSet = new Set();
const videoById = new Map(videos.map(video => [video.id, video]));
let practiceCount = 0;
for (const lesson of lessons) {
  const prefix = `Lección ${lesson.id}`;
  check(!lessonIdsSet.has(lesson.id), `${prefix}: id duplicado.`);
  lessonIdsSet.add(lesson.id);
  check(levelIds.has(lesson.level), `${prefix}: el nivel ${lesson.level} no existe.`);
  check(lesson.title?.trim(), `${prefix}: falta título.`);
  check(lesson.short?.trim(), `${prefix}: falta resumen.`);
  check(lesson.goal?.trim(), `${prefix}: falta objetivo.`);
  check(lesson.child?.trim(), `${prefix}: falta explicación infantil.`);
  check(lesson.rule?.trim(), `${prefix}: falta regla.`);
  check(Array.isArray(lesson.notes) && lesson.notes.length > 0, `${prefix}: faltan notas.`);
  check(Array.isArray(lesson.practice) && lesson.practice.length >= 4, `${prefix}: necesita al menos 4 prácticas.`);
  if (lesson.video) {
    check(videoById.has(lesson.video), `${prefix}: el vídeo "${lesson.video}" no existe.`);
    check(videoById.get(lesson.video)?.lesson === lesson.id, `${prefix}: el vídeo "${lesson.video}" no apunta a esta lección.`);
  }
  for (const [index, item] of (lesson.practice || []).entries()) {
    practiceCount += 1;
    check(item.text?.trim(), `${prefix}: práctica ${index + 1} sin texto.`);
    check(item.ipa?.trim(), `${prefix}: práctica ${index + 1} sin IPA.`);
    check(item.note?.trim(), `${prefix}: práctica ${index + 1} sin nota.`);
    check(!/[✗x] incorrecto/i.test(item.ipa), `${prefix}: IPA inválido en práctica ${index + 1}.`);
    check(item.text.trim() !== item.ipa.trim(), `${prefix}: práctica ${index + 1} parece duplicada.`);
  }
}

check(practiceCount >= 380, `Se esperaban al menos 380 prácticas; hay ${practiceCount}.`);
assert.deepEqual(new Set(lessonIds).size, lessonIds.length, 'lessonIds contiene duplicados.');

const rulesByTier = new Map(tiers.map(tier => [tier.id, pronunciationRules.filter(rule => rule.tier === tier.id)]));
check(pronunciationRules.length >= 50, `Se esperaban al menos 50 reglas; hay ${pronunciationRules.length}.`);
for (const tier of tiers) {
  check((rulesByTier.get(tier.id) || []).length >= 8, `El nivel ${tier.id} necesita al menos 8 reglas.`);
}
const seenRuleKeys = new Set();
for (const rule of pronunciationRules) {
  const key = `${rule.tier}|${rule.title}`;
  check(!seenRuleKeys.has(key), `Regla duplicada: ${rule.title}`);
  seenRuleKeys.add(key);
  check(tierIds.has(rule.tier), `Tier inválido en regla: ${rule.title}`);
  check(rule.title?.trim(), 'Regla sin título.');
  check(rule.statement?.trim(), `Regla "${rule.title}" sin enunciado.`);
  check(Array.isArray(rule.examples) && rule.examples.length >= 2, `Regla "${rule.title}" necesita al menos 2 ejemplos.`);
  for (const example of rule.examples || []) {
    check(example.text?.trim(), `Ejemplo vacío en regla "${rule.title}".`);
    check(example.ipa?.trim(), `IPA vacío en regla "${rule.title}".`);
  }
}

const phonemeKeys = new Set(phonemeList.map(item => `${item.symbol}|${item.name}`));
check(phonemeKeys.size === phonemeList.length, 'El mapa de sonidos tiene entradas duplicadas.');
for (const item of phonemeList) {
  check(item.symbol?.startsWith('/'), `Símbolo inválido: ${item.symbol}`);
  check(item.example?.trim(), `Ejemplo vacío: ${item.symbol}`);
  check(item.spanish?.trim(), `Explicación vacía: ${item.symbol}`);
  for (const pair of item.pairs || []) {
    const sides = pair.split('—').map(part => part.trim().toLowerCase());
    check(sides[0] !== sides[1], `Par repetido en ${item.symbol}: ${pair}`);
  }
}

check(videos.length >= 20, `Se esperaban al menos 20 vídeos; hay ${videos.length}.`);
const videoIds = new Set();
for (const video of videos) {
  const prefix = `Vídeo ${video.id}`;
  check(/^[A-Za-z0-9_-]{11}$/.test(video.id || ''), `${prefix}: id de YouTube inválido.`);
  check(!videoIds.has(video.id), `${prefix}: id duplicado.`);
  videoIds.add(video.id);
  check(video.title?.trim(), `${prefix}: falta título.`);
  check(video.channel?.trim(), `${prefix}: falta canal.`);
  check(video.note?.trim(), `${prefix}: falta nota en español.`);
  check(tierIds.has(video.tier), `${prefix}: tier inválido "${video.tier}".`);
  check(lessonIdsSet.has(video.lesson), `${prefix}: la lección "${video.lesson}" no existe.`);
  const lesson = lessons.find(item => item.id === video.lesson);
  const level = levels.find(item => item.id === lesson?.level);
  check(level?.tier === video.tier, `${prefix}: el tier del vídeo no coincide con el de su lección.`);
}
const videosByTier = new Map(tiers.map(tier => [tier.id, videos.filter(video => video.tier === tier.id)]));
for (const tier of tiers) {
  check((videosByTier.get(tier.id) || []).length >= 5, `El nivel ${tier.id} necesita al menos 5 vídeos.`);
}

check(ruleImages.length >= 10, `Se esperaban al menos 10 láminas; hay ${ruleImages.length}.`);
for (const rule of ruleImages) {
  check(rule.title?.trim() && rule.statement?.trim() && rule.ipa?.trim(), `Lámina ${rule.id}: faltan campos.`);
  check(Array.isArray(rule.examples) && rule.examples.length >= 3, `Lámina ${rule.id}: necesita al menos 3 ejemplos.`);
  check(ruleImageDataURI(rule).startsWith('data:image/svg+xml'), `Lámina ${rule.id}: SVG inválido.`);
}

check(exampleBank.length >= 40, `Se esperaban al menos 40 normas en el banco; hay ${exampleBank.length}.`);
const bankTexts = new Set();
for (const entry of exampleBank) {
  for (const item of [...entry.examples, ...entry.exceptions]) {
    const key = item.text.toLowerCase();
    check(!bankTexts.has(key), `Ejemplo repetido en el banco: ${item.text}`);
    bankTexts.add(key);
    check(item.ipa?.trim() && item.phrase?.trim(), `Banco: example without IPA or phrase (${item.text}).`);
    check(item.translation?.trim() && item.phraseTranslation?.trim(), `Banco: falta traducción para "${item.text}".`);
  }
}
check(translateText('cat') === 'gato', 'El diccionario de traducciones no funciona.');

for (const n of [0, 9, 10, 19, 20, 99, 100, 257, 999]) {
  const info = numberInfo(n);
  check(info.value === n, `Número ${n}: valor incorrecto.`);
  check(info.words?.trim() && info.ipa?.trim(), `Número ${n}: faltan palabras o IPA.`);
}
check(numberRanges.length === 4, 'Faltan rangos de números.');

check(auxiliariesList.length >= 14, `Se esperaban al menos 14 auxiliares; hay ${auxiliariesList.length}.`);
check(pronouns.length === 7, 'Faltan pronombres personales.');
check(auxRows.length >= 90, `Se esperaban al menos 90 combinaciones de auxiliar; hay ${auxRows.length}.`);
assert.deepEqual(new Set(auxRows.map(row => row.id)).size, auxRows.length, 'auxRows contiene ids duplicados.');
for (const row of auxRows) {
  check(row.form?.trim() && row.auxIpa?.trim() && row.use?.trim(), `Auxiliar ${row.id}: faltan campos.`);
  check(row.statement?.includes(row.form) && row.question?.includes(row.pronoun), `Auxiliar ${row.id}: ejemplos incoherentes.`);
}

check(questionParticles.length === 8, 'Faltan partículas interrogativas.');
check(questionCombos.length >= 500, `Se esperaban al menos 500 combinaciones de pregunta; hay ${questionCombos.length}.`);
assert.deepEqual(new Set(questionCombos.map(row => row.id)).size, questionCombos.length, 'questionCombos contiene ids duplicados.');
for (const row of questionCombos) {
  check(row.chunk?.includes(row.form) && row.chunk?.includes(row.pronoun), `Pregunta ${row.id}: combinación incoherente.`);
  check(row.ipa?.startsWith('/'), `Pregunta ${row.id}: IPA inválido.`);
}

check(temariUnits.length === 6, `El Temari BAT 1 debe tener 6 unidades; hay ${temariUnits.length}.`);
check(temariTopics.length >= 20, `Se esperaban al menos 20 puntos del Temari; hay ${temariTopics.length}.`);
check(temariQuestions.length >= 50, `Se esperaban al menos 50 ejercicios del Temari; hay ${temariQuestions.length}.`);
assert.deepEqual(new Set(temariTopics.map(topic => topic.id)).size, temariTopics.length, 'temariTopics tiene ids duplicados.');
assert.deepEqual(new Set(temariQuestions.map(question => question.id)).size, temariQuestions.length, 'temariQuestions tiene ids duplicados.');
for (const topic of temariTopics) {
  check(topic.explanation?.trim(), `Tema ${topic.id}: falta explicación.`);
  check(Array.isArray(topic.examples) && topic.examples.length >= 3, `Tema ${topic.id}: faltan ejemplos.`);
}
for (const question of temariQuestions) {
  check(Array.isArray(question.options) && question.options.length === 4, `Ejercicio ${question.id}: necesita 4 opciones.`);
  check(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, `Ejercicio ${question.id}: respuesta inválida.`);
  check(question.explanation?.trim(), `Ejercicio ${question.id}: falta explicación.`);
}

check(photoCards.length >= 200, `Se esperaban al menos 200 fotos; hay ${photoCards.length}.`);
check(photoCards.filter(card => card.excepcion).length >= 15, 'Faltan fotos con excepciones documentadas.');
const photoIds = new Set();
for (const card of photoCards) {
  check(!photoIds.has(card.id), `Foto ${card.id}: id duplicado.`);
  photoIds.add(card.id);
  check(card.file?.endsWith('.webp'), `Foto ${card.id}: archivo inválido.`);
  check(existsSync(new URL(`../images/phonics/${card.file}`, import.meta.url)), `Foto ${card.id}: falta el archivo.`);
  check(photoCategories.some(category => category.id === card.categoria), `Foto ${card.id}: categoría inválida.`);
  check(card.regla?.trim(), `Foto ${card.id}: falta la explicación.`);
  check(Array.isArray(card.palabras), `Foto ${card.id}: faltan palabras.`);
}
check(photoIds.size === new Set(photoCards.map(card => card.file)).size, 'Fotos duplicadas por archivo.');

check(wordImages.length >= 100, `Se esperaban al menos 100 láminas de palabras; hay ${wordImages.length}.`);
check(wordImages.filter(card => card.kind === 'excepcion').length >= 10, 'Faltan láminas de excepciones.');
assert.deepEqual(new Set(wordImages.map(card => card.id)).size, wordImages.length, 'wordImages contiene ids duplicados.');
assert.deepEqual(new Set(wordImages.map(card => card.word.toLowerCase())).size, wordImages.length, 'wordImages contiene palabras duplicadas.');
for (const card of wordImages) {
  check(card.ipa?.trim() && card.rule?.trim() && card.phrase?.trim() && card.translation?.trim(), `Lámina ${card.id}: faltan campos.`);
  check(wordImageDataURI(card).startsWith('data:image/svg+xml'), `Lámina ${card.id}: SVG inválido.`);
}

if (errors.length) {
  console.error('La validación ha fallado:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validación correcta: ${levels.length} niveles, ${lessons.length} lecciones, ${practiceCount} prácticas, ${phonemeList.length} sonidos, ${pronunciationRules.length} reglas, ${videos.length} vídeos, ${ruleImages.length} láminas de reglas, ${wordImages.length} láminas de palabras, ${photoCards.length} fotos recoloradas, ${temariTopics.length} puntos del Temari, ${temariQuestions.length} ejercicios, ${auxRows.length} combinaciones de auxiliar, ${questionCombos.length} preguntas.`);
