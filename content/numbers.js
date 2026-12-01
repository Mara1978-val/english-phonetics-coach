// Lectura de números de 0 a 999 con transcripción IPA aproximada (inglés general americano).

const ones = [
  ['zero', '/ˈzɪroʊ/'], ['one', '/wʌn/'], ['two', '/tuː/'], ['three', '/θriː/'], ['four', '/fɔːr/'],
  ['five', '/faɪv/'], ['six', '/sɪks/'], ['seven', '/ˈsevən/'], ['eight', '/eɪt/'], ['nine', '/naɪn/'],
  ['ten', '/ten/'], ['eleven', '/ɪˈlevən/'], ['twelve', '/twelv/'], ['thirteen', '/ˌθɜːrˈtiːn/'],
  ['fourteen', '/ˌfɔːrˈtiːn/'], ['fifteen', '/ˌfɪfˈtiːn/'], ['sixteen', '/ˌsɪksˈtiːn/'],
  ['seventeen', '/ˌsevənˈtiːn/'], ['eighteen', '/ˌeɪˈtiːn/'], ['nineteen', '/ˌnaɪnˈtiːn/']
];

const tens = [
  ['', ''], ['', ''], ['twenty', '/ˈtwenti/'], ['thirty', '/ˈθɜːrti/'], ['forty', '/ˈfɔːrti/'],
  ['fifty', '/ˈfɪfti/'], ['sixty', '/ˈsɪksti/'], ['seventy', '/ˈsevənti/'], ['eighty', '/ˈeɪti/'], ['ninety', '/ˈnaɪnti/']
];

const dictionary = new Map([...ones, ...tens.filter(item => item[0])]);
dictionary.set('hundred', '/ˈhʌndrəd/');
dictionary.set('and', '/ənd/');

export const numberRanges = [
  { id: 'digits', title: '0–9', min: 0, max: 9 },
  { id: 'teens', title: '10–19', min: 10, max: 19 },
  { id: 'tens', title: '20–99', min: 20, max: 99 },
  { id: 'hundreds', title: '100–999', min: 100, max: 999 }
];

function wordsFor(n) {
  if (n < 20) return ones[n][0];
  if (n < 100) {
    const ten = Math.floor(n / 10);
    const unit = n % 10;
    return unit ? `${tens[ten][0]}-${ones[unit][0]}` : tens[ten][0];
  }
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  return rest ? `${ones[hundreds][0]} hundred ${wordsFor(rest)}` : `${ones[hundreds][0]} hundred`;
}

function ipaFor(n) {
  if (n < 20) return ones[n][1];
  if (n < 100) {
    const ten = Math.floor(n / 10);
    const unit = n % 10;
    return unit ? `${tens[ten][1]}${ones[unit][1]}` : tens[ten][1];
  }
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const head = `${ones[hundreds][1]} ${dictionary.get('hundred')}`;
  return rest ? `${head} ${ipaFor(rest)}` : head;
}

export function numberInfo(n) {
  const value = Math.max(0, Math.min(999, Math.round(Number(n) || 0)));
  return {
    value,
    words: wordsFor(value),
    ipa: ipaFor(value),
    ukNote: value >= 100 && value % 100 !== 0 ? 'En británico se añade “and”: “one hundred and twenty-three”.' : ''
  };
}

export function randomNumber(rangeId = 'tens') {
  const range = numberRanges.find(item => item.id === rangeId) || numberRanges[2];
  return range.min + Math.floor(Math.random() * (range.max - range.min + 1));
}

export const numberWordDictionary = dictionary;
