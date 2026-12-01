// Banco de ejemplos: una norma -> ejemplos con IPA, frase en contexto, glosa al hover y excepciones.
// Los ejemplos repetidos se eliminan antes de mostrarlos.
import { pronunciationRules } from '../pronunciationRules.js';
import { translateText } from './translations.js';

const carriers = {
  'cat': ['The cat is black.', '/ðə kæt ɪz blæk/'],
  'bed': ['I sleep in bed.', '/aɪ sliːp ɪn bed/'],
  'sit': ['Please sit down.', '/pliːz sɪt daʊn/'],
  'cup': ['A cup of tea.', '/ə kʌp əv tiː/'],
  'book': ['Read the book.', '/riːd ðə bʊk/'],
  'see': ['I see the sea.', '/aɪ siː ðə siː/'],
  'food': ['The food is good.', '/ðə fuːd ɪz ɡʊd/'],
  'name': ['What is your name?', '/wʌt ɪz jər neɪm/'],
  'go': ['Let us go home.', '/let əs ɡoʊ hoʊm/'],
  'day': ['Have a nice day.', '/hæv ə naɪs deɪ/'],
  'boy': ['The boy is happy.', '/ðə bɔɪ ɪz ˈhæpi/'],
  'man': ['The man is tall.', '/ðə mæn ɪz tɔːl/'],
  'woman': ['The woman is here.', '/ðə ˈwʊmən ɪz hɪr/'],
  'ship': ['The ship is big.', '/ðə ʃɪp ɪz bɪɡ/'],
  'she': ['She is my sister.', '/ʃi ɪz maɪ ˈsɪstər/'],
  'thin': ['He is thin.', '/hi ɪz θɪn/'],
  'this': ['This is my book.', '/ðɪs ɪz maɪ bʊk/'],
  'red': ['The car is red.', '/ðə kɑːr ɪz red/'],
  'blue': ['The sky is blue.', '/ðə skaɪ ɪz bluː/'],
  'dog': ['The dog can run.', '/ðə dɔːɡ kən rʌn/'],
  'water': ['I drink water.', '/aɪ drɪŋk ˈwɔːtər/'],
  'work': ['I work every day.', '/aɪ wɜːrk ˈevri deɪ/'],
  'word': ['That is one word.', '/ðæt ɪz wʌn wɜːrd/'],
  'what': ['What do you mean?', '/wʌ də jə miːn/'],
  'where': ['Where do you live?', '/wer də jə lɪv/'],
  'when': ['When do you leave?', '/wen də jə liːv/'],
  'why': ['Why do you ask?', '/waɪ də jə æsk/'],
  'how': ['How do you know?', '/haʊ də jə noʊ/'],
  'who': ['Who do you call?', '/huː də jə kɔːl/'],
  'which': ['Which do you choose?', '/wɪtʃ də jə tʃuːz/'],
  'can': ['I can swim.', '/aɪ kən swɪm/'],
  'cannot': ['I cannot go.', '/aɪ ˈkænɑːt ɡoʊ/'],
  'don’t': ['Do not go.', '/doʊn(t) ɡoʊ/'],
  'does': ['Does he like it?', '/dəz hi laɪk ɪt/'],
  'did': ['Did you see it?', '/dɪd jə siː ɪt/'],
  'have': ['I have a car.', '/aɪ hæv ə kɑːr/'],
  'has': ['She has a car.', '/ʃi hæz ə kɑːr/'],
  'had': ['We had a plan.', '/wi hæd ə plæn/'],
  'will': ['I will call you.', '/aɪ l kɔːl jə/'],
  'would': ['Would you like tea?', '/wʊdʒə laɪk tiː/'],
  'should': ['You should rest.', '/jə ʃəd rest/'],
  'the': ['The sun is bright.', '/ðə sʌn ɪz braɪt/'],
  'a': ['A book on the table.', '/ə bʊk ɑːn ðə ˈteɪbəl/'],
  'an': ['An apple a day.', '/ən ˈæpəl ə deɪ/'],
  'for': ['This is for you.', '/ðɪs ɪz fər juː/'],
  'about': ['Tell me about it.', '/tel mi əˈbaʊt ɪt/'],
  'turn off': ['Turn off the light.', '/tɜːrn ɔːf ðə laɪt/'],
  'come in': ['Come in, please.', '/kʌm ɪn pliːz/'],
  'last night': ['I saw her last night.', '/aɪ sɔː hər læst naɪt/'],
  'give him': ['Give him the book.', '/ɡɪv ɪm ðə bʊk/'],
  'let me': ['Let me help you.', '/lemi help jə/'],
  'gonna': ['I am gonna call.', '/aɪm ɡənə kɔːl/']
};

// Excepciones destacadas de cada norma. Se añaden a los ejemplos normales.
const exceptions = {
  'E muda': [
    { text: 'have', ipa: '/hæv/', note: 'Termina en e pero la vocal ya es corta.' },
    { text: 'love', ipa: '/lʌv/', note: 'La e final no alarga la vocal anterior.' }
  ],
  'Vocales cortas y largas': [
    { text: 'said', ipa: '/sed/', note: 'ai escrito suena /ɛ/, no /eɪ/.' },
    { text: 'great', ipa: '/ɡreɪt/', note: 'ea suena /eɪ/, aunque parece corta.' }
  ],
  'Sonido ≠ letra': [
    { text: 'colonel', ipa: '/ˈkɜːrnəl/', note: 'La escritura no permite deducir el sonido.' },
    { text: 'debt', ipa: '/det/', note: 'La b es muda.' }
  ],
  'No inventes vocales': [
    { text: 'strengths', ipa: '/streŋθs/', note: 'Grupo final de cinco consonantes sin vocales añadidas.' }
  ],
  'Digrafos consonánticos': [
    { text: 'phone', ipa: '/foʊn/', note: 'ph suena /f/, no /p/.' }
  ],
  'Schwa: la vocal que se esconde': [
    { text: 'record', ipa: '/ˈrekərd/ (sustantivo) — /rɪˈkɔːrd/ (verbo)', note: 'El acento mueve la schwa.' }
  ],
  'Acento de sílaba': [
    { text: 'photograph', ipa: '/ˈfoʊtəɡræf/', note: 'Las sílabas débiles se reducen.' }
  ],
  'a / an por sonido': [
    { text: 'an hour', ipa: '/ən ˈaʊər/', note: 'La h es muda: se dice “an hour”.' }
  ],
  'the tiene dos formas': [
    { text: 'the apple', ipa: '/ði ˈæpəl/', note: 'Ante vocal, “the” suena /ði/.' }
  ],
  'Plurales: /s/, /z/ o /ɪz/': [
    { text: 'houses', ipa: '/ˈhaʊzəz/', note: 'Terminación -s que añade sílaba.' }
  ],
  'Enlace consonante + vocal': [
    { text: 'fire insurance', ipa: '/ˈfaɪr ɪnˈʃʊrəns/', note: 'Aquí aparece una R de enlace.' }
  ],
  'Formas débiles': [
    { text: 'I CAN go', ipa: '/aɪ kæn ɡoʊ/', note: 'Si es el foco, la forma es fuerte.' }
  ],
  'TH: dos sonidos nuevos': [
    { text: 'clothes', ipa: '/kloʊðz/', note: 'También se oye /kloʊz/ en habla rápida.' }
  ],
  'Tono: sube o baja': [
    { text: 'You are coming.', ipa: '/jər ˈkʌmɪŋ/', note: 'Con tono ascendente suena a duda.' }
  ],
  'Elisión en grupos difíciles': [
    { text: 'next day', ipa: '/neks(t) deɪ/', note: 'La T se elide entre consonantes.' }
  ],
  'Flap T americana': [
    { text: 'button', ipa: '/ˈbʌt̬ən/', note: 'La T entre vocales se vuelve vibrante.' }
  ],
  'Oclusiva glotal': [
    { text: 'water', ipa: '/ˈwɔːʔər/ (algunos acentos británicos)', note: 'La T puede volverse oclusiva glotal.' }
  ],
  'R de enlace e intrusiva': [
    { text: 'idea of it', ipa: '/aɪˈdiːər əv ɪt/', note: 'Aparece una R que no está en la escritura.' }
  ],
  'Un símbolo IPA, un sonido': [
    { text: 'nation', ipa: '/ˈneɪʃən/', note: 'ti se lee /ʃ/, igual que sh.' }
  ]
};

function enrich(item, used) {
  const text = String(item.text || '').trim();
  const key = text.replace(/[.!?…]/g, '').toLowerCase();
  if (used.has(key)) return null;
  used.add(key);
  const carrier = carriers[key];
  const phrase = carrier ? carrier[0] : text;
  const phraseIpa = carrier ? carrier[1] : item.ipa;
  return {
    text,
    ipa: item.ipa,
    note: item.note || '',
    translation: translateText(text),
    phrase,
    phraseIpa,
    phraseTranslation: translateText(phrase)
  };
}

function buildBank() {
  const used = new Set();
  return pronunciationRules.map(rule => {
    const examples = rule.examples.map(item => enrich(item, used)).filter(Boolean);
    const extra = (exceptions[rule.title] || []).map(item => enrich({ ...item, note: `Excepción: ${item.note}` }, used)).filter(Boolean);
    return {
      tier: rule.tier,
      rule: rule.title,
      statement: rule.statement,
      examples,
      exceptions: extra
    };
  }).filter(entry => entry.examples.length || entry.exceptions.length);
}

export const exampleBank = buildBank();
