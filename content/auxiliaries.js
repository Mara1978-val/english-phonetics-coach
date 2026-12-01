// Auxiliares con cada pronombre personal: forma, pronunciación débil, uso y ejemplos.
// Genera todas las combinaciones gramaticales posibles de auxiliar + pronombre.

export const pronouns = [
  { word: 'I', es: 'yo', ipa: 'aɪ' },
  { word: 'you', es: 'tú / ustedes', ipa: 'jə' },
  { word: 'he', es: 'él', ipa: 'hi' },
  { word: 'she', es: 'ella', ipa: 'ʃi' },
  { word: 'it', es: 'ello / neutro', ipa: 'ɪt' },
  { word: 'we', es: 'nosotros', ipa: 'wi' },
  { word: 'they', es: 'ellos', ipa: 'ðe' }
];

const auxiliaries = [
  {
    id: 'be-present', name: 'am / is / are', family: 'ser / estar',
    use: 'Presente de ser y estar: identidad, estado, edad, profesión.',
    forms: { I: 'am', you: 'are', he: 'is', she: 'is', it: 'is', we: 'are', they: 'are' },
    ipas: { am: 'əm', are: 'ər', is: 'ɪz' },
    tail: 'ready', tailIpa: 'ˈredi'
  },
  {
    id: 'be-past', name: 'was / were', family: 'ser / estar',
    use: 'Pasado de ser y estar: estado o situación anterior.',
    forms: { I: 'was', you: 'were', he: 'was', she: 'was', it: 'was', we: 'were', they: 'were' },
    ipas: { was: 'wəz', were: 'wər' },
    tail: 'tired', tailIpa: 'ˈtaɪərd'
  },
  {
    id: 'have-present', name: 'have / has', family: 'tener / perfecto',
    use: 'Tener, posesión y tiempos perfectos (have finished).',
    forms: { I: 'have', you: 'have', he: 'has', she: 'has', it: 'has', we: 'have', they: 'have' },
    ipas: { have: 'həv', has: 'həz' },
    tail: 'finished', tailIpa: 'ˈfɪnɪʃt'
  },
  {
    id: 'have-past', name: 'had', family: 'tener / pluscuamperfecto',
    use: 'Tener en pasado y pluscuamperfecto (had finished).',
    forms: { I: 'had', you: 'had', he: 'had', she: 'had', it: 'had', we: 'had', they: 'had' },
    ipas: { had: 'həd' },
    tail: 'finished', tailIpa: 'ˈfɪnɪʃt'
  },
  {
    id: 'do-present', name: 'do / does', family: 'hacer / auxiliar',
    use: 'Formar preguntas y negaciones en presente; también significa “hacer”.',
    forms: { I: 'do', you: 'do', he: 'does', she: 'does', it: 'does', we: 'do', they: 'do' },
    ipas: { do: 'də', does: 'dəz' },
    tail: 'like it', tailIpa: 'laɪk ɪt'
  },
  {
    id: 'do-past', name: 'did', family: 'auxiliar de pasado',
    use: 'Preguntas y negaciones en pasado; el verbo principal vuelve a la forma base.',
    forms: { I: 'did', you: 'did', he: 'did', she: 'did', it: 'did', we: 'did', they: 'did' },
    ipas: { did: 'dəd' },
    tail: 'go', tailIpa: 'ɡoʊ'
  },
  {
    id: 'can', name: 'can', family: 'modal',
    use: 'Habilidad, capacidad o permiso en presente.',
    forms: { I: 'can', you: 'can', he: 'can', she: 'can', it: 'can', we: 'can', they: 'can' },
    ipas: { can: 'kən' },
    tail: 'swim', tailIpa: 'swɪm'
  },
  {
    id: 'could', name: 'could', family: 'modal',
    use: 'Pasado de can, posibilidad o petición cortés.',
    forms: { I: 'could', you: 'could', he: 'could', she: 'could', it: 'could', we: 'could', they: 'could' },
    ipas: { could: 'kəd' },
    tail: 'swim', tailIpa: 'swɪm'
  },
  {
    id: 'will', name: 'will', family: 'modal',
    use: 'Futuro, decisión instantánea o promesa.',
    forms: { I: 'will', you: 'will', he: 'will', she: 'will', it: 'will', we: 'will', they: 'will' },
    ipas: { will: 'əl' },
    tail: 'help', tailIpa: 'help'
  },
  {
    id: 'would', name: 'would', family: 'modal',
    use: 'Condicional, hábito pasado o petición cortés.',
    forms: { I: 'would', you: 'would', he: 'would', she: 'would', it: 'would', we: 'would', they: 'would' },
    ipas: { would: 'əd' },
    tail: 'help', tailIpa: 'help'
  },
  {
    id: 'shall', name: 'shall', family: 'modal',
    use: 'Futuro formal con I y we; también sugerencia (shall we?).',
    forms: { I: 'shall', we: 'shall' },
    ipas: { shall: 'ʃəl' },
    tail: 'begin', tailIpa: 'bɪˈɡɪn'
  },
  {
    id: 'should', name: 'should', family: 'modal',
    use: 'Consejo, recomendación u obligación suave.',
    forms: { I: 'should', you: 'should', he: 'should', she: 'should', it: 'should', we: 'should', they: 'should' },
    ipas: { should: 'ʃəd' },
    tail: 'rest', tailIpa: 'rest'
  },
  {
    id: 'may', name: 'may', family: 'modal',
    use: 'Permiso formal o posibilidad.',
    forms: { I: 'may', you: 'may', he: 'may', she: 'may', it: 'may', we: 'may', they: 'may' },
    ipas: { may: 'meɪ' },
    tail: 'leave', tailIpa: 'liːv'
  },
  {
    id: 'might', name: 'might', family: 'modal',
    use: 'Posibilidad más débil que may; también pasado de may.',
    forms: { I: 'might', you: 'might', he: 'might', she: 'might', it: 'might', we: 'might', they: 'might' },
    ipas: { might: 'maɪt' },
    tail: 'rain', tailIpa: 'reɪn'
  },
  {
    id: 'must', name: 'must', family: 'modal',
    use: 'Obligación fuerte o deducción lógica.',
    forms: { I: 'must', you: 'must', he: 'must', she: 'must', it: 'must', we: 'must', they: 'must' },
    ipas: { must: 'məst' },
    tail: 'go', tailIpa: 'ɡoʊ'
  }
];

export const auxiliariesList = auxiliaries;

export const auxRows = auxiliaries.flatMap(aux =>
  pronouns.filter(pronoun => aux.forms[pronoun.word]).map(pronoun => {
    const form = aux.forms[pronoun.word];
    const auxIpa = aux.ipas[form];
    return {
      id: `${aux.id}-${pronoun.word.toLowerCase()}`,
      auxId: aux.id,
      auxName: aux.name,
      family: aux.family,
      use: aux.use,
      pronoun: pronoun.word,
      pronounEs: pronoun.es,
      pronounIpa: pronoun.ipa,
      form,
      auxIpa,
      chunkIpa: `/${pronoun.ipa} ${auxIpa}/`,
      questionIpa: `/${auxIpa} ${pronoun.ipa}/`,
      statement: `${pronoun.word} ${form} ${aux.tail}.`,
      statementIpa: `/${pronoun.ipa} ${auxIpa} ${aux.tailIpa}/`,
      question: `${form} ${pronoun.word} ${aux.tail}?`,
      questionIpa: `/${auxIpa} ${pronoun.ipa} ${aux.tailIpa}/`
    };
  })
);
