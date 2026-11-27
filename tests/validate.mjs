import assert from 'node:assert/strict';
import { levels, lessons, lessonIds, tiers } from '../curriculum.js';
import { phonemeList } from '../phonemes.js';
import { pronunciationRules } from '../pronunciationRules.js';
import { videos } from '../videoResources.js';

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

if (errors.length) {
  console.error('La validación ha fallado:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validación correcta: ${levels.length} niveles, ${lessons.length} lecciones, ${practiceCount} prácticas, ${phonemeList.length} sonidos, ${pronunciationRules.length} reglas, ${videos.length} vídeos.`);
