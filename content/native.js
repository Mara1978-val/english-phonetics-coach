import { p } from './helpers.js';

export const nativeLevels = [
  {
    id: 'l10',
    number: 10,
    tier: 'avanzado',
    title: 'Habla conectada nativa',
    description: 'Asimilación, elisión, T americana, R de enlace y sonidos que cambian en frases reales.'
  },
  {
    id: 'l11',
    number: 11,
    tier: 'avanzado',
    title: 'Prosodia y fluidez',
    description: 'Núcleo, cola de tono, foco, ritmo y técnica de shadowing para sonar más natural.'
  }
];

export const nativeLessons = [
  {
    level: 'l10',
    id: 'l10-assimilation',
    title: 'Asimilación: sonidos que se adaptan',
    short: 'asimilación',
    goal: 'Entender por qué “don’t you” suena como “don-chu” y “did you” como “dijou”.',
    child: 'Cuando dos sonidos se tocan, el segundo a veces cambia para que la boca no tenga que hacer un giro raro. Es como esquinar una curva suavemente.',
    rule: 'En habla rápida, un sonido puede influir en el siguiente. La combinación /t/ + /j/ suele volverse /tʃ/ (don’t you → /ˈdoʊntʃə/), y /d/ + /j/ suele volverse /dʒ/ (did you → /ˈdɪdʒə/). También hay adaptaciones de nasal: “in case” /ɪn keɪs/ → /ɪm keɪs/ en algunos contextos.',
    notes: [
      'La asimilación es normal, no una falta de ortografía.',
      'Empieza pronunciando los dos sonidos separados y luego junta la frase.',
      'Si la frase se vuelve confusa, conserva la consonante original: “would you” puede ser /ˈwʊd jə/ o /ˈwʊdʒə/.'
    ],
    practice: [
      p('don’t you', '/ˈdoʊntʃə/ o /ˈdoʊn tʃə/', 'T + Y pueden fundirse en /tʃ/.'),
      p('did you', '/ˈdɪdʒə/ o /ˈdɪd jə/', 'D + Y pueden fundirse en /dʒ/.'),
      p('would you', '/ˈwʊdʒə/ o /ˈwʊd jə/', 'Forma cortés muy frecuente.'),
      p('next year', '/ˌnekst jɪr/ o /ˌnekʃ jɪr/', 'La T puede prepararse para la J inglesa.'),
      p('this year', '/ˌðɪs ˈjɪr/ o /ˌðɪʃ ˈjɪr/', 'La S puede volverse parecida a /ʃ/.'),
      p('I need you.', '/aɪ ˈniːdʒə/', 'Necesidad + tú: la frase fluye.')
    ]
  },
  {
    level: 'l10',
    id: 'l10-elision-fast',
    title: 'Elisión en habla rápida',
    short: 'elisión rápida',
    goal: 'Reconocer sonidos que desaparecen cuando las palabras se encadenan.',
    child: 'Si dices “vamos” muy rápido, a veces no oyes todas las letras. El inglés hace parecido: el oído ahorra trabajo.',
    rule: 'Algunas consonantes se omiten o se simplifican en grupos difíciles: “last night” /læs(t) naɪt/, “just do it” /dʒʌs du ɪt/, “let me” /ˈlemi/. La omisión ocurre normalmente entre sonidos difíciles, no al principio de una palabra importante.',
    notes: [
      'La T entre consonantes es la que más se esconde.',
      'La forma completa sigue existiendo; cambia la velocidad, no la gramática.',
      'Si practicas a cámara lenta, di la T y luego acelera hasta que se vuelva natural.'
    ],
    practice: [
      p('last night', '/læs(t) naɪt/ o /læst naɪt/', 'La T final puede simplificarse.'),
      p('just do it', '/dʒʌs du ɪt/', 'La T final casi no se oye.'),
      p('let me go', '/ˈlemi ɡoʊ/', '“let me” se une en una pieza.'),
      p('I’m gonna call you', '/aɪm ɡənə ˈkɔːl juː/', 'Informal: going to → gonna.'),
      p('he’s been working', '/hiːz bɪn ˈwɜːrkɪŋ/', '“been” es corta y ligera.')
    ]
  },
  {
    level: 'l10',
    id: 'l10-flap-glottal',
    title: 'T americana y T británica',
    short: 'flap y glotal',
    goal: 'Entender dos formas muy comunes de pronunciar la T en medio de palabra.',
    child: 'A veces la T no suena seca: en Estados Unidos se vuelve suave y vibrante; en Reino Unido a veces se esconde en la garganta.',
    rule: 'En acentos americanos, /t/ entre vocales y sin acento fuerte suele volverse /ɾ/: “water” /ˈwɔːɾər/, “city” /ˈsɪɾi/. En muchos acentos británicos puede aparecer una oclusiva glotal [ʔ] o una T aspirada. Las dos opciones son válidas dentro de su variedad.',
    notes: [
      'No confundas la vibrante americana con la R española.',
      'La glotal corta el aire en la garganta; no la conviertas en una vocal.',
      'Elige un modelo para imitar, pero entiende las dos formas.'
    ],
    practice: [
      p('water', '/ˈwɔːɾər/ (GA) o /ˈwɔːtə/ (UK)', 'Flap o T clara según acento.'),
      p('better', '/ˈbeɾər/ (GA)', 'La T media se vuelve /ɾ/.'),
      p('city', '/ˈsɪɾi/ (GA) o /ˈsɪti/ (UK)', 'T final de raíz entre vocales.'),
      p('bottle', '/ˈbɑːtəl/ o /ˈbɒtl̩/', 'Puede usarse una glotal en muchos acentos.'),
      p('get over', '/ˈɡeɾoʊvər/ (GA)', 'La T se suaviza para unir las palabras.')
    ]
  },
  {
    level: 'l10',
    id: 'l10-linking-intrusive-r',
    title: 'R de enlace e intrusive r',
    short: 'linking R',
    goal: 'Usar la R cuando conecta vocales en acentos no róticos y entender la R intrusiva.',
    child: 'Hay una R que aparece solo para ayudar a unir dos palabras. No está escrita, pero la boca la necesita.',
    rule: 'En acentos no róticos (muchos británicos), la R final se pronuncia cuando la siguiente palabra empieza en vocal: “far away” /fɑːr əˈweɪ/. También aparece R intrusiva después de /ɑː, ɔː, ə/: “law and order” /ˌlɔːr ən ˈɔːrdər/. En acentos róticos la R ya se oye casi siempre.',
    notes: [
      'La R de enlace evita una pausa antinatural entre vocales.',
      'No la añadas si la palabra siguiente empieza en consonante.',
      'Escucha el acento que estés practicando.'
    ],
    practice: [
      p('far away', '/fɑːr əˈweɪ/ o /fɑː.əˈweɪ/', 'Linking R en no rótico.'),
      p('car and bike', '/kɑːr ənd baɪk/ o /kɑː.ənd baɪk/', 'La R une “car” y “and”.'),
      p('law and order', '/ˌlɔːr ən ˈɔːrdər/', 'R intrusiva en muchos británicos.'),
      p('I saw it', '/aɪ ˈsɔːr ɪt/ o /aɪ ˈsɔː.ɪt/', 'La R aparece entre vocales.'),
      p('your answer', '/jɔːr ˈænsər/', 'R de enlace antes de vocal.')
    ]
  },
  {
    level: 'l10',
    id: 'l10-h-l-native',
    title: 'H débil y L oscura',
    short: 'h y l',
    goal: 'Pronunciar la H en pronombres y la L final de forma natural.',
    child: 'A veces la H casi desaparece en palabras ligeras, y la L final se hace más oscura y cerrada.',
    rule: 'La H se omite a veces en formas débiles: “he”, “his”, “her”, “have” en contexto rápido. La L final o presilábica suele ser oscura /ɫ/ y a veces se vuelve silábica: “people” /ˈpiːpəl/, “bottle” /ˈbɑːtəl̩/.',
    notes: [
      'La omisión de H es frecuente en habla informal; no la fuerces si quieres máxima claridad.',
      'La L oscura no es una vocal: la lengua se eleva atrás.',
      'Practica L final después de consonante y después de vocal.'
    ],
    practice: [
      p('he’s here', '/hiːz hɪr/ o /iːz hɪr/', 'La H puede debilitarse.'),
      p('her idea', '/hər aɪ ˈdiːə/ o /ər aɪ ˈdiːə/', 'H débil antes de idea.'),
      p('I have it', '/aɪ hæv ɪt/ o /aɪ æv ɪt/', 'Forma rápida común.'),
      p('people', '/ˈpiːpəl/', 'L final oscura y unida.'),
      p('bottle', '/ˈbɑːtəl̩/ o /ˈbɒtl̩/', 'La L puede ser silábica.')
    ]
  },
  {
    level: 'l10',
    id: 'l10-final-clusters',
    title: 'Grupos finales reales',
    short: 'grupos finales',
    goal: 'Pronunciar los finales densos del inglés sin meter vocales.',
    child: 'Al final de palabra a veces hay dos o tres consonantes seguidas. El niño aprende que no todas necesitan sonar con la misma fuerza.',
    rule: 'Los grupos finales /st, nd, kt, ŋk, nθ/ son frecuentes. En habla natural algunos sonidos se debilitan: “asks” /ˈæsks/, “months” /mʌnθs/, “next” /nekst/. La clave es mantener el orden sin añadir schwa.',
    notes: [
      'No conviertas “asks” en “as-ques”.',
      'La vocal de la sílaba fuerte se mantiene; las consonantes finales se juntan.',
      'Practica con palabras aisladas y luego dentro de frase.'
    ],
    practice: [
      p('asks', '/ˈæsks/', 'S + K + S, sin vocal extra.'),
      p('months', '/mʌnθs/', 'N + TH + S.'),
      p('texts', '/teksts/', 'T + E + K + S + T + S: mantén el orden.'),
      p('friends', '/frendz/', 'D puede suavizarse, pero no desaparece del todo.'),
      p('changed', '/tʃeɪndʒd/', 'La D final se une a /dʒ/.')
    ]
  },

  {
    level: 'l11',
    id: 'l11-nucleus',
    title: 'Núcleo y cola de tono',
    short: 'núcleo',
    goal: 'Colocar el movimiento de tono en la sílaba que lleva el mensaje.',
    child: 'Cada frase tiene un momento en el que la voz “salta”. Los niños lo perciben sin saber nombres.',
    rule: 'La sílaba más prominente recibe el acento nuclear; después viene la cola. El tono puede caer (certeza), subir (continuación/duda) o subir-bajar (énfasis).',
    notes: [
      'Busca la palabra nueva de la frase: ahí suele ir el núcleo.',
      'La cola puede cambiar el efecto aunque el núcleo sea igual.',
      'Practica la misma frase con tono distinto y compara el significado.'
    ],
    practice: [
      p('That’s EXACTly what I meant.', '/ðæts ɪɡˈzæktli wɑːt aɪ ˈment/', 'Núcleo en “exactly”; caída final.'),
      p('Are you READY?', '/ɑːr juː ˈredi/', 'Núcleo y subida final: esperas respuesta.'),
      p('I did it.', '/aɪ ˈdɪd ɪt/', 'Núcleo en “did”; tono descendente.'),
      p('A REALLY good movie.', '/ə ˈrɪli ɡʊd ˈmuːvi/', 'Núcleo enfatiza el adjetivo.'),
      p('You did WHAT?', '/juː dɪd ˈwɑːt/', 'Subida brusca: sorpresa.')
    ]
  },
  {
    level: 'l11',
    id: 'l11-focus-rhythm',
    title: 'Foco y ritmo nativo',
    short: 'foco',
    goal: 'Alternar información vieja y nueva para que la frase suene natural.',
    child: 'En una historia, lo nuevo se destaca y lo conocido pasa por debajo. Así se entiende sin esfuerzo.',
    rule: 'La información nueva recibe acento fuerte; la conocida se reduce. Los clíticos (’s, ’m, ’re, don’t) se unen a su palabra anfitriona. El ritmo es alternancia fuerte-débil, no palabras igualmente fuertes.',
    notes: [
      'Mira la frase anterior: si algo ya se ha dicho, bájale el volumen.',
      'No acentúes artículos ni auxiliares salvo contraste.',
      'Marca el pulso: FUERTE-débil-FUERTE-débil.'
    ],
    practice: [
      p('The NEW one is better.', '/ðə ˈnuː wʌn ɪz ˈbetər/', '“new” es información nueva.'),
      p('I already TOLD you.', '/aɪ ɔːlˈredi ˈtoʊld juː/', '“told” es el foco.'),
      p('It’s not what I MEANT.', '/ɪts nɑːt wɑːt aɪ ˈment/', 'Foco en “meant”.'),
      p('He’s been working all day.', '/hiːz bɪn ˈwɜːrkɪŋ ɔːl ˈdeɪ/', 'Contracción unida al ritmo.'),
      p('Would you mind waiting?', '/wʊd juː maɪnd ˈweɪtɪŋ/', 'Auxiliar débil, verbo fuerte.')
    ]
  },
  {
    level: 'l11',
    id: 'l11-reductions',
    title: 'Reducciones de habla rápida',
    short: 'reducciones',
    goal: 'Combinar contracciones, formas débiles y omisiones en una sola frase.',
    child: 'Cuando alguien habla deprisa, muchas piezas se hacen pequeñas. Tú ya sabes hacerlo: solo hay que escuchar el patrón.',
    rule: 'Las reducciones se acumulan: “I am going to” → “I’m gonna”, “do you want to” → “do you wanna”, “he is” → “he’s”, “because” → “’cause”. Son normales en conversación informal; en situaciones formales puedes abrir la frase.',
    notes: [
      'Aprende la versión corta con su contexto social.',
      'No reduzcas palabras clave que cambian el significado.',
      'Escucha la frase a velocidad normal y luego imita el bloque.'
    ],
    practice: [
      p('I’m gonna be late.', '/aɪm ɡənə biː leɪt/', 'going to → gonna.'),
      p('Do you wanna come?', '/də juː ˈwɑːnə kʌm/', 'want to → wanna.'),
      p('What do you wanna do?', '/ˈwʌt də juː ˈwɑːnə duː/', 'Auxiliar débil + wanna.'),
      p('He’s not gonna like it.', '/hiːz nɑːt ɡənə laɪk ɪt/', 'Contracción + reducción.'),
      p('Because I said so.', '/bɪˈkʌz aɪ sed soʊ/ → /əˈkʌz aɪ sed soʊ/', '“because” puede acortarse.')
    ]
  },
  {
    level: 'l11',
    id: 'l11-shadowing',
    title: 'Shadowing: sigue el ritmo',
    short: 'shadowing',
    goal: 'Repetir con un pequeño retraso para copiar ritmo, acento y entonación a la vez.',
    child: 'Es como cantar con otra persona: entras justo detrás de la voz y la copias sin pensar en las letras.',
    rule: 'El shadowing consiste en hablar mientras escuchas, con 0,5–1 segundo de retraso. Primero copia el ritmo; después, los sonidos difíciles; por último, la entonación.',
    notes: [
      'Elige frases de 4-8 palabras.',
      'Si fallas, no vuelvas al principio: repite solo el trozo.',
      'Graba una versión al principio y otra al final del día.'
    ],
    practice: [
      p('Could you give me a hand?', '/kʊd juː ɡɪv miː ə ˈhænd/', 'Bloques: Could you / give me / a hand.'),
      p('I’m running a little late.', '/aɪm ˈrʌnɪŋ ə ˈlɪtəl leɪt/', '“running” lleva el ritmo.'),
      p('Let me check that for you.', '/let miː tʃek ðæt fər juː/', '“for you” se une suavemente.'),
      p('That’s exactly what I needed.', '/ðæts ɪɡˈzæktli wɑːt aɪ ˈniːdɪd/', 'Núcleo en “exactly”.'),
      p('I’ll get back to you soon.', '/aɪl ɡet ˈbæk tə juː suːn/', '“back to you” es una unidad.')
    ]
  },
  {
    level: 'l11',
    id: 'l11-native-flow',
    title: 'Fluidez con sentido',
    short: 'fluidez',
    goal: 'Leer y hablar sin perder la historia detrás de las reglas.',
    child: 'Cuando un niño cuenta algo, no piensa en fonemas: piensa en lo que quiere decir. Tú ya tienes las reglas; ahora úsalas sin que se noten.',
    rule: 'La fluidez nativa combina cuatro capas: sonidos correctos, reducciones naturales, grupos de idea y tono con intención. Si una capa falla, vuelve a ella sin romper la frase entera.',
    notes: [
      'Graba un párrafo completo y marca solo dos mejoras.',
      'Escucha a un hablante nativo y transcribe el ritmo, no solo palabras.',
      'La claridad siempre tiene prioridad sobre imitar un acento exacto.'
    ],
    practice: [
      p('Sorry, I didn’t catch that.', '/ˈsɑːri aɪ ˈdɪdnt kætʃ ðæt/', 'Reparación natural con contracción.'),
      p('I’m just not sure yet.', '/aɪm dʒʌst nɑːt ʃʊr ˈjet/', '“just” y “not” ligeras.'),
      p('It depends on what you mean.', '/ɪt dɪˈpendz ɑːn wɑːt juː miːn/', 'Bloques y tono descendente.'),
      p('We should probably go now.', '/wiː ʃəd ˈprɑːbəbli ɡoʊ naʊ/', '“should” débil, “probably” fuerte.'),
      p('That’s the thing I was talking about.', '/ðæts ðə ˈθɪŋ aɪ wəz ˈtɔːkɪŋ əˈbaʊt/', 'La frase baja al final.')
    ]
  }
];
