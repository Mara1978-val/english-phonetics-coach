// Vídeos recomendados de YouTube, verificados uno a uno (título y canal reales).
// Cada vídeo enlaza con una lección de la ruta para que la teoría y la práctica vayan juntas.
// id: identificador de YouTube (11 caracteres). lesson: id de lección existente.

export const videos = [
  // ---------- BÁSICO: sonidos, vocales, consonantes y schwa ----------
  {
    id: 'JuFBtVFbtkA',
    title: 'Experto en pronunciación enseña la tabla fonética. Aprende todos los sonidos de la lengua inglesa.',
    channel: 'Marcus Carter',
    tier: 'basico',
    lesson: 'l1-video-ipa-chart',
    note: 'El vídeo que me pediste: recorre la tabla fonética inglesa sonido a sonido. Míralo una vez al principio para hacerte con el mapa y otra vez al terminar el nivel básico.'
  },
  {
    id: 'c97xwLdSsXU',
    title: 'American English Vowels - IPA - Pronunciation - International Phonetic Alphabet',
    channel: "Rachel's English",
    tier: 'basico',
    lesson: 'l1-short-vowels',
    note: 'Las vocales americanas con su símbolo IPA. Úsalo junto a la lección de vocales cortas: escucha, pausa y repite cada pareja.'
  },
  {
    id: '4cU9fqpCqBA',
    title: 'American English Consonants - IPA - Pronunciation - International Phonetic Alphabet',
    channel: "Rachel's English",
    tier: 'basico',
    lesson: 'l1-voiced-voiceless',
    note: 'Todas las consonantes con el alfabeto fonético. Fíjate en la diferencia entre sonido sonoro y sordo: es la base de los errores más comunes.'
  },
  {
    id: '9E6F57s-V7U',
    title: 'American English Vowels | IPA vowel chart FREE DOWNLOAD',
    channel: "Accent's Way English with Hadar",
    tier: 'basico',
    lesson: 'l2-video-vowel-chart',
    note: 'Gráfico de vocales completo, con la schwa explicada a partir del minuto 10. Descarga el cartel IPA que menciona y tenlo al lado.'
  },
  {
    id: 'RJnQaCW2FjE',
    title: 'American English Consonant sounds: Learn to pronounce ANY consonant in English [IPA chart explained]',
    channel: "Accent's Way English with Hadar",
    tier: 'basico',
    lesson: 'l1-video-consonant-places',
    note: 'Consonantes explicadas una a una con la posición de la boca. Ideal para entender por qué una letra no siempre suena igual.'
  },
  {
    id: 'x6Pdp8GBwTM',
    title: "How do I pronounce 'th' sounds? Ask BBC Learning English",
    channel: 'BBC Learning English',
    tier: 'basico',
    lesson: 'l3-video-bbc-th',
    note: 'El sonido /θ/ y /ð/ de la BBC, con la lengua entre los dígitos. Repite los ejemplos con la mano delante de la boca para notar el aire.'
  },
  {
    id: 'kjVp_xr0WR0',
    title: 'The SCHWA Sound! English Pronunciation Lesson',
    channel: 'mmmEnglish',
    tier: 'basico',
    lesson: 'l2-video-schwa-sentences',
    note: 'La schwa /ə/ explicada paso a paso. Es el sonido más frecuente del inglés y la clave del ritmo natural.'
  },
  {
    id: '7_bmCmV-7Eo',
    title: 'Schwa - the BEST vowel sound in English',
    channel: "Accent's Way English with Hadar",
    tier: 'basico',
    lesson: 'l2-schwa',
    note: 'Más práctica de schwa con palabras reales (hospital, victory, congratulate). Juega con el juego del minuto 20: ¿dónde está la schwa?'
  },
  {
    id: 'g3oViL-3G-Y',
    title: 'Vowels! (Part One)┃Learn American English Pronunciation On the Go',
    channel: "Rachel's English",
    tier: 'basico',
    lesson: 'l1-long-vowels',
    note: 'Vocales con ejemplos de deletreo y acento. Buen puente entre la lección de vocales largas y la ortografía.'
  },
  {
    id: 'XEEDQox-SgI',
    title: 'The Schwa Sound: How to Pronounce the Schwa in Words and Sentences (The Complete Guide)',
    channel: 'Pronunciation with Emma',
    tier: 'basico',
    lesson: 'l3-word-stress',
    note: 'Schwa británica con sombra de lectura (shadowing) al final. Relaciona la vocal débil con el acento de palabra.'
  },

  // ---------- MEDIO: enlaces, formas débiles, ritmo y entonación ----------
  {
    id: 'nbnRm_3_QKU',
    title: 'How to Link Words - Speak English Fluently - Pronunciation Lesson',
    channel: 'Oxford Online English',
    tier: 'medio',
    lesson: 'l4-video-three-links',
    note: 'Las tres reglas de enlace con ejemplos lentos y rápidos. Escucha la diferencia entre palabra aislada y frase unida.'
  },
  {
    id: 'cgbKlupt7l8',
    title: 'English Pronunciation - Linking: Vowel to Vowel -- American Accent',
    channel: "Rachel's English",
    tier: 'medio',
    lesson: 'l4-linking-vv',
    note: 'Enlace vocal + vocal: el puente /j/, /w/ o /r/. Practícalo con las frases de la lección de enlace vocal-vocal.'
  },
  {
    id: 'CaPNUS4d_j8',
    title: 'Linking and Reduction in English | American English',
    channel: 'CampusTop Official',
    tier: 'medio',
    lesson: 'l4-elision',
    note: 'Enlace y reducción en cuatro reglas claras: consonante-consonante, consonante-vocal, vocal-vocal y reducciones.'
  },
  {
    id: '6fcdSQEon7E',
    title: 'How to connect English words to sound like a native speaker',
    channel: 'AccurateEnglish',
    tier: 'medio',
    lesson: 'l4-linking-cv',
    note: 'Conectar la consonante final con la vocal inicial de la siguiente palabra. Es el hábito que más rápido hace que suenes natural.'
  },
  {
    id: 'ZfAT7azqfos',
    title: 'What are weak forms? - Connected Speech | English Pronunciation',
    channel: 'Billie English',
    tier: 'medio',
    lesson: 'l5-video-weak-forms',
    note: 'Formas débiles frente a formas fuertes, con test final. Compara con la lección “Formas débiles” de esta web.'
  },
  {
    id: 'O4BP00INsTs',
    title: 'Connected Speech: Vowel reduction, weak forms & the schwa sound',
    channel: 'Billie English',
    tier: 'medio',
    lesson: 'l5-weak-vs-strong',
    note: 'Por qué una vocal cambia cuando la palabra deja de importar. Ideal para entender la diferencia entre forma fuerte y débil según el contexto.'
  },
  {
    id: '1MrftJ1bGlA',
    title: 'The Schwa Sound Pronunciation | American English',
    channel: "Accent's Way English with Hadar",
    tier: 'medio',
    lesson: 'l5-content-function',
    note: 'Schwa y acento de frase: las palabras gramaticales se encogen. Vinculado con palabras fuertes y ligeras.'
  },
  {
    id: '_P7_69FeqnU',
    title: 'Sentence Stress and Intonation in English (The Complete Guide)',
    channel: 'Pronunciation with Emma',
    tier: 'medio',
    lesson: 'l5-contrast-stress',
    note: 'Acento de frase para cambiar el significado. Haz el ejercicio de contraste del minuto 7 en voz alta.'
  },
  {
    id: 'mxKPb6wU1vU',
    title: 'Intonation in English - Sound More Natural! (+FREE PDF)',
    channel: 'Pronunciation with Emma',
    tier: 'medio',
    lesson: 'l6-video-question-tone',
    note: 'Todas las curvas de entonación: preguntas, listas y question tags. Tiene PDF de apuntes gratis.'
  },
  {
    id: 'iy3L1vzCCkc',
    title: 'Pitch and Intonation When Speaking English - Intonation for Statements, Questions & Thought Groups',
    channel: 'English with Kim',
    tier: 'medio',
    lesson: 'l6-yes-no',
    note: 'Los cuatro niveles de tono, caída, subida y tono no final. Encaja con las lecciones de afirmaciones y preguntas sí/no.'
  },
  {
    id: 'P2pgufIvYzA',
    title: 'The Rhythm for English Speaking (How Americans Really Speak)',
    channel: 'AccurateEnglish',
    tier: 'medio',
    lesson: 'l5-content-function',
    note: 'El ritmo americano explicado con el compás de palabras fuertes y débiles. Golpea la mesa con las sílabas tónicas.'
  },

  // ---------- AVANZADO: habla conectada nativa, acentos y shadowing ----------
  {
    id: 'mUupfHhOnHg',
    title: 'Using Flap T to Link Words: American English Pronunciation',
    channel: "Rachel's English",
    tier: 'avanzado',
    lesson: 'l10-flap-glottal',
    note: 'La T americana como /ɾ/ unida a la siguiente palabra: “a lot of”, “put it on”. Relaciona enlace y vibrante americana.'
  },
  {
    id: 'Nbp--6rPq0Q',
    title: 'Connected Speech in English Pronunciation (COMPLETE MASTER CLASS)',
    channel: 'Pronunciation with Emma',
    tier: 'avanzado',
    lesson: 'l10-video-assimilation-j',
    note: 'Clase completa de habla conectada: enlace, intrusive R, asimilación con /j/ y con finales -t/-d/-n. Pasa los capítulos por la hora 0:40.'
  },
  {
    id: 'p1reZ75Dn8c',
    title: 'Elision Pronunciation - How to Understand Fast English Speakers',
    channel: 'Oxford Online English',
    tier: 'avanzado',
    lesson: 'l10-video-elision-h',
    note: 'Elisión real: sílabas y sonidos /t/ /d/ que desaparecen en habla rápida. La parte de frases (10:52) es la más útil.'
  },
  {
    id: 'LQnNjMd_cMg',
    title: 'Master ALL Connected Speech Techniques in 20 Minutes',
    channel: 'English with Greg',
    tier: 'avanzado',
    lesson: 'l10-linking-intrusive-r',
    note: 'Los seis enlaces conectados en 20 minutos: consonante-vocal, consonante-consonante, R de enlace, intrusive R, /j/ y /w/.'
  },
  {
    id: 'Fq1MeF-lMaI',
    title: "Why You Can't Understand Native Speakers | The Complete Guide to Connected Speech",
    channel: 'Easy ENGLISH with James',
    tier: 'avanzado',
    lesson: 'l11-reductions',
    note: 'Mapa completo de la habla conectada en 2 horas, con shadowing al final. Úsalo como repaso general del nivel avanzado.'
  },
  {
    id: 'scAShn9sWwA',
    title: 'EVERYTHING You Need to Master British English Intonation, Stress and Rhythm (FREE PDF)',
    channel: 'Pronunciation with Emma',
    tier: 'avanzado',
    lesson: 'l11-focus-rhythm',
    note: 'Ritmo, acento y entonación británicos con PDF. Buen complemento si te interesa el acento británico.'
  },
  {
    id: 'ucz1R1WnnmQ',
    title: 'Rhythm for English Speaking (How British People Really Speak English)',
    channel: 'English with Lucy',
    tier: 'avanzado',
    lesson: 'l8-british',
    note: 'Ritmo británico: sílabas ténicas y sonidos débiles. Compáralo con el vídeo americano de AccurateEnglish.'
  },
  {
    id: '750NZf-d-Og',
    title: 'Rhythm in English Speaking | How Natives REALLY Speak English (Listen & Repeat With Me!)',
    channel: 'JForrest English',
    tier: 'avanzado',
    lesson: 'l9-mixed-phrases',
    note: 'Práctica de escucha y repetición con ritmo y acento de palabra. Páusalo cada frase y repite antes de seguir.'
  },
  {
    id: 'xzfd55HiyWE',
    title: '300 English Shadowing Sentences | A1-C2 Listen & Repeat Practice',
    channel: 'JForrest English',
    tier: 'avanzado',
    lesson: 'l11-video-shadowing',
    note: '300 frases por niveles para shadowing. Elige el tramo de tu nivel y repite encima de la voz, no después.'
  },
  {
    id: 'QGqVCx-Pl8w',
    title: 'Improve Your English Speaking Fluency | 2 Hours of Shadowing Practice',
    channel: 'JForrest English',
    tier: 'avanzado',
    lesson: 'l9-final-challenge',
    note: 'Sesión larga de shadowing para el reto final: situaciones reales, ritmo y estrés. Grabarte mientras repites multiplica el efecto.'
  }
];
