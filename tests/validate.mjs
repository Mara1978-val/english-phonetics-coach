import assert from 'node:assert/strict';
import { levels, lessons, lessonIds } from '../curriculum.js';
import { phonemeList } from '../phonemes.js';

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

check(levels.length >= 10, `Se esperaban al menos 10 niveles; hay ${levels.length}.`);
check(lessons.length >= 40, `Se esperaban al menos 40 lecciones; hay ${lessons.length}.`);

const levelIds = new Set();
for (const level of levels) {
  check(!levelIds.has(level.id), `Nivel duplicado: ${level.id}`);
  levelIds.add(level.id);
  check(typeof level.number === 'number', `El nivel ${level.id} no tiene número.`);
  check(level.title?.trim(), `El nivel ${level.id} no tiene título.`);
}

const lessonIdsSet = new Set();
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
  for (const [index, item] of (lesson.practice || []).entries()) {
    practiceCount += 1;
    check(item.text?.trim(), `${prefix}: práctica ${index + 1} sin texto.`);
    check(item.ipa?.trim(), `${prefix}: práctica ${index + 1} sin IPA.`);
    check(item.note?.trim(), `${prefix}: práctica ${index + 1} sin nota.`);
    check(!/[✗x] incorrecto/i.test(item.ipa), `${prefix}: IPA inválido en práctica ${index + 1}.`);
    check(item.text.trim() !== item.ipa.trim(), `${prefix}: práctica ${index + 1} parece duplicada.`);
  }
}

check(practiceCount >= 200, `Se esperaban al menos 200 prácticas; hay ${practiceCount}.`);
assert.deepEqual(new Set(lessonIds).size, lessonIds.length, 'lessonIds contiene duplicados.');

const phonemeKeys = new Set(phonemeList.map(item => `${item.symbol}|${item.name}`));
check(phonemeKeys.size === phonemeList.length, 'El mapa de sonidos tiene entradas duplicadas.');
for (const item of phonemeList) {
  check(item.symbol?.startsWith('/'), `Símbolo inválido: ${item.symbol}`);
  check(item.example?.trim(), `Ejemplo vacío: ${item.symbol}`);
  check(item.spanish?.trim(), `Explicación vacía: ${item.symbol}`);
}

if (errors.length) {
  console.error('La validación ha fallado:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validación correcta: ${levels.length} niveles, ${lessons.length} lecciones, ${practiceCount} prácticas, ${phonemeList.length} sonidos.`);
