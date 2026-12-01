// Tarjetas visuales de reglas creadas para esta web (SVG generado en el navegador).
// El botón de escucha pronuncia solo los ejemplos en inglés; nunca lee el IPA en voz alta.

export const ruleImages = [
  {
    id: 'img-short-vowels',
    title: 'Vocales cortas',
    category: 'Vocales',
    statement: 'Una vocal sola y cerrada suele sonar corta. La boca está relajada y el sonido no se alarga.',
    ipa: '/ɪ/ · /ɛ/ · /æ/ · /ʌ/ · /ʊ/',
    examples: ['sit', 'bed', 'cat', 'cup', 'book'],
    note: 'No alargues la vocal aunque la letra sea larga.'
  },
  {
    id: 'img-long-vowels',
    title: 'Vocales largas',
    category: 'Vocales',
    statement: 'Dos vocales juntas o una vocal antes de E muda suelen dar un sonido largo y tenso.',
    ipa: '/iː/ · /ɑː/ · /uː/ · /ɔː/',
    examples: ['see', 'name', 'food', 'hot', 'thought'],
    note: 'En inglés americano “hot” suele ser /hɑːt/.'
  },
  {
    id: 'img-silent-e',
    title: 'La E muda',
    category: 'Ortografía',
    statement: 'Una E final sin sonido hace que la vocal anterior diga su nombre: “kit” → “kite”.',
    ipa: 'kɪt → kaɪt',
    examples: ['kit — kite', 'hat — hate', 'bit — bite'],
    note: 'La E no se pronuncia, pero cambia la vocal anterior.'
  },
  {
    id: 'img-vowel-teams',
    title: 'Equipos de vocales',
    category: 'Ortografía',
    statement: 'Cuando dos vocales viajan juntas, normalmente se oye la primera y la segunda ayuda a alargarla.',
    ipa: 'ai /eɪ/ · ee /iː/ · oa /oʊ/',
    examples: ['rain', 'see', 'boat', 'day'],
    note: 'No son dos sílabas: es un solo sonido que se mueve.'
  },
  {
    id: 'img-consonant-digraphs',
    title: 'Dígrafos consonánticos',
    category: 'Consonantes',
    statement: 'Dos letras pueden formar un sonido nuevo: sh, ch, th, ph, wh.',
    ipa: '/ʃ/ · /tʃ/ · /θ/ · /ð/ · /f/ · /w/',
    examples: ['ship', 'chair', 'think', 'this', 'phone'],
    note: 'TH tiene dos sonidos: sordo y sonoro.'
  },
  {
    id: 'img-blends',
    title: 'Grupos consonánticos',
    category: 'Consonantes',
    statement: 'En un grupo como “str”, cada consonante se oye, pero muy junta y sin vocal añadida.',
    ipa: '/str/ · /bl/ · /nd/ · /st/',
    examples: ['street', 'black', 'hand', 'stop'],
    note: 'No digas “es-trit”: empieza con /s/ directo.'
  },
  {
    id: 'img-schwa',
    title: 'La schwa',
    category: 'Vocales',
    statement: 'La vocal débil /ə/ aparece en las sílabas sin acento. Es corta, relajada y casi invisible.',
    ipa: '/ə/',
    examples: ['about', 'pencil', 'a cup of tea'],
    note: 'Es el sonido más frecuente del inglés.'
  },
  {
    id: 'img-r-controlled',
    title: 'Vocales con R',
    category: 'Vocales',
    statement: 'Una vocal seguida de R cambia de color. En inglés americano la R se oye incluso dentro de la vocal.',
    ipa: '/ɝ/ · /ɚ/ · /ɑːr/',
    examples: ['bird', 'water', 'car', 'for'],
    note: 'En británico la R final normalmente no se pronuncia.'
  },
  {
    id: 'img-diphthongs',
    title: 'Diptongos',
    category: 'Vocales',
    statement: 'Un diptongo empieza en una vocal y termina en otra sin cortar el aire.',
    ipa: '/aɪ/ · /oʊ/ · /eɪ/ · /aʊ/ · /ɔɪ/',
    examples: ['my', 'go', 'day', 'now', 'boy'],
    note: 'La boca se mueve dentro de una sola sílaba.'
  },
  {
    id: 'img-linking',
    title: 'Enlace de palabras',
    category: 'Habla conectada',
    statement: 'La consonante final se pega a la vocal inicial de la siguiente palabra, como si fueran una sola.',
    ipa: 'turn off → tɜːr nɔːf',
    examples: ['turn off', 'come in', 'a lot of'],
    note: 'Escucha la diferencia entre “turn… off” y “tur-noff”.'
  },
  {
    id: 'img-weak-forms',
    title: 'Formas débiles',
    category: 'Habla conectada',
    statement: 'Las palabras pequeñas pierden fuerza cuando no son el foco de la frase.',
    ipa: 'can /kən/ · for /fər/ · you /jə/',
    examples: ['I can go', 'for you', 'what do you want'],
    note: 'La forma fuerte se usa al final o para contrastar.'
  },
  {
    id: 'img-word-stress',
    title: 'Acento de palabra',
    category: 'Ritmo',
    statement: 'Cada palabra larga tiene una sílaba fuerte. Marcarla bien hace que el oyente te entienda antes.',
    ipa: 'ˈPHOTO · phoTOgraph · photoGRAPHic',
    examples: ['PHOTO', 'photoGRAPHic', 'banana'],
    note: 'Las vocales débiles se reducen; la fuerte se alarga.'
  }
];

function escapeXML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[char]);
}

function wrapText(text, maxChars, maxLines) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else current = candidate;
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function tspans(lines, x, y, lineHeight, cls = '') {
  return lines.map((line, index) =>
    `<text x="${x}" y="${y + index * lineHeight}" class="${cls}">${escapeXML(line)}</text>`
  ).join('');
}

export function ruleImageDataURI(rule) {
  const title = wrapText(rule.title, 34, 2);
  const statement = wrapText(rule.statement, 58, 5);
  const examples = wrapText(rule.examples.join('   •   '), 72, 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="520" viewBox="0 0 760 520" role="img" aria-label="${escapeXML(rule.title)}">
<style>
.h1{font:700 36px Arial,sans-serif;fill:#ffffff}
.cat{font:700 16px Arial,sans-serif;fill:#bcd7ef;letter-spacing:2px}
.body{font:21px Arial,sans-serif;fill:#17324d}
.ipa{font:700 24px Consolas,monospace;fill:#087f78}
.ex{font:700 20px Arial,sans-serif;fill:#176b45}
.note{font:17px Arial,sans-serif;fill:#5c7080}
</style>
<rect width="760" height="520" rx="24" fill="#f7fafc"/>
<rect width="760" height="110" rx="24" fill="#17324d"/>
<rect y="86" width="760" height="24" fill="#17324d"/>
${tspans(title, 36, 54, 37, 'h1')}
<text x="36" y="96" class="cat">${escapeXML(rule.category.toUpperCase())}</text>
${tspans(statement, 36, 162, 30, 'body')}
<rect x="30" y="330" width="700" height="64" rx="14" fill="#e6f4f1"/>
<text x="50" y="371" class="ipa">${escapeXML(rule.ipa)}</text>
${tspans(examples, 36, 432, 30, 'ex')}
${tspans(wrapText(rule.note, 80, 2), 36, 494, 22, 'note')}
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
