// Láminas SVG por palabra, generadas desde el banco de ejemplos (sin duplicados).
// Cada tarjeta indica si la palabra sigue la regla o es una excepción.
import { exampleBank } from './exampleBank.js';

export const wordImages = exampleBank.flatMap((entry, entryIndex) => [
  ...entry.examples.map((item, index) => ({
    id: `w-${entryIndex}-e-${index}`,
    word: item.text,
    ipa: item.ipa,
    rule: entry.rule,
    tier: entry.tier,
    kind: 'regla',
    note: item.note,
    phrase: item.phrase,
    phraseIpa: item.phraseIpa,
    translation: item.translation
  })),
  ...entry.exceptions.map((item, index) => ({
    id: `w-${entryIndex}-x-${index}`,
    word: item.text,
    ipa: item.ipa,
    rule: entry.rule,
    tier: entry.tier,
    kind: 'excepcion',
    note: item.note,
    phrase: item.phrase,
    phraseIpa: item.phraseIpa,
    translation: item.translation
  }))
]);

function escapeXML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[char]);
}

function wrap(text, maxChars, maxLines) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) { lines.push(current); current = word; }
    else current = candidate;
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function lines(linesArray, x, y, size, color, spacing = size + 8, weight = '400') {
  return linesArray.map((line, index) =>
    `<text x="${x}" y="${y + index * spacing}" font-family="Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${escapeXML(line)}</text>`
  ).join('');
}

export function wordImageDataURI(card) {
  const exception = card.kind === 'excepcion';
  const badge = exception ? 'EXCEPCIÓN' : 'SIGUE LA REGLA';
  const color = exception ? '#a64b12' : '#176b45';
  const background = exception ? '#fff5ec' : '#eff8f2';
  const word = wrap(card.word, 26, 2);
  const rule = wrap(card.rule, 38, 1);
  const phrase = wrap(card.phrase, 44, 2);
  const translation = wrap(card.translation, 46, 1);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="320" viewBox="0 0 560 320" role="img" aria-label="${escapeXML(card.word)}">
<style>
.word{font:800 40px Arial,sans-serif;fill:#17324d}
.ipa{font:700 25px Consolas,monospace;fill:#087f78}
.badge{font:700 16px Arial,sans-serif;fill:#ffffff;letter-spacing:1px}
.rule{font:17px Arial,sans-serif;fill:#5c7080}
.phrase{font:18px Arial,sans-serif;fill:#17324d}
.es{font:17px Arial,sans-serif;fill:#5c7080}
</style>
<rect width="560" height="320" rx="22" fill="#f7fafc"/>
<rect x="0" y="0" width="560" height="46" rx="22" fill="${color}"/>
<rect y="26" width="560" height="20" fill="${color}"/>
<text x="22" y="30" class="badge">${badge}</text>
${lines(word, 22, 104, 40, '#17324d', 44, '800')}
${lines([card.ipa], 22, 156, 25, '#087f78', 30, '700')}
${lines(rule, 22, 190, 17, '#5c7080', 22)}
<rect x="16" y="210" width="528" height="66" rx="12" fill="${background}"/>
${lines(phrase, 30, 238, 18, '#17324d', 24)}
${lines(translation, 30, 266, 17, '#5c7080', 20)}
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
