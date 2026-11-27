import { p } from './helpers.js';

export const speakingLevels = [
  {
    id: 'l6',
    number: 6,
    title: 'Entonación',
    description: 'La melodía que cambia el significado: subir, bajar, mantener.'
  },
  {
    id: 'l7',
    number: 7,
    title: 'Gramática que se oye',
    description: 'Artículos, plurales, terceras personas y preguntas en voz natural.'
  },
  {
    id: 'l8',
    number: 8,
    title: 'Acentos y variedades',
    description: 'Inglés americano, británico y opciones neutras para comunicar con claridad.'
  },
  {
    id: 'l9',
    number: 9,
    title: 'Repaso y reto',
    description: 'Mezclar todo: palabras, frases, ritmo y corrección en pasajes reales.'
  }
];

export const speakingLessons = [
  {
    level: 'l6',
    id: 'l6-statements',
    title: 'Afirmaciones: la voz baja',
    short: 'baja al final',
    goal: 'Cerrar una afirmación con una caída clara de tono.',
    child: 'Al terminar una historia, la voz baja. Los niños entienden “ya está” por el tono, no por la letra.',
    rule: 'Las afirmaciones suelen terminar con un descenso de tono. La caída marca certeza o final; no hace falta gritar la última palabra.',
    notes: [
      'Marca la palabra fuerte y luego deja caer la voz.',
      'No subas el final aunque estés pensando en la siguiente palabra.',
      'Practica con frases de 4-6 palabras.'
    ],
    practice: [
      p('I’m learning English.', '/aɪm ˈlɜːrnɪŋ ˈɪŋɡlɪʃ/', 'Baja en “English”.'),
      p('The class starts at nine.', '/ðə klæs stɑːrts ət naɪn/', 'Cierre firme en “nine”.'),
      p('That sounds good.', '/ðæt ˈsaʊndz ɡʊd/', 'Tono descendente en “good”.'),
      p('I live in the city.', '/aɪ ˈlɪv ðə ˈsɪti/', 'La última sílaba baja un poco.'),
      p('We finished the project.', '/wiː ˈfɪnɪʃt ðə ˈprɑːdʒekt/', 'Cae en “project”.')
    ]
  },
  {
    level: 'l6',
    id: 'l6-yes-no',
    title: 'Preguntas sí/no: la voz sube',
    short: 'sube al final',
    goal: 'Subir el tono al final de preguntas de sí/no.',
    child: 'Si preguntas, la voz espera respuesta y sube. “¿Vienes?” suena distinto de “Vienes.”',
    rule: 'Las preguntas de sí/no suelen subir en la última palabra o sílaba. El tono invita a responder.',
    notes: [
      'Sube solo al final; no subas toda la frase.',
      'Si subes demasiado, puede sonar como sorpresa o duda exagerada.',
      'Compara una afirmación con la misma pregunta.'
    ],
    practice: [
      p('Do you speak English?', '/duː juː spiːk ˈɪŋɡlɪʃ/', 'Sube en “English”.'),
      p('Are you coming?', '/ˈɑːr juː ˈkʌmɪŋ/ o /ər juː ˈkʌmɪŋ/', 'Sube en la sílaba fuerte final.'),
      p('Is this your seat?', '/ɪz ðɪs jɔːr ˈsiːt/', 'Pregunta corta y clara.'),
      p('Can you help me?', '/kən juː ˈhelp miː/', 'Sube en “me”.'),
      p('Do you want more?', '/duː juː wɑːnt ˈmɔːr/', 'La R final no corta la subida.')
    ]
  },
  {
    level: 'l6',
    id: 'l6-wh-questions',
    title: 'Preguntas de información',
    short: 'preguntas WH',
    goal: 'Usar una caída natural en preguntas que empiezan con what, where, when, why.',
    child: 'Las preguntas con “qué/dónde” no suelen pedir sí o no: van directas y con voz firme.',
    rule: 'Las preguntas WH suelen bajar al final, aunque la palabra interrogativa fuerte recibe mucho énfasis. La excepción es pedir confirmación o mostrar sorpresa.',
    notes: [
      'Acentúa la palabra nueva que pides: “Where do you LIVE?”',
      'Si subes al final, sonará como una pregunta de confirmación.',
      'Practica primero lento, luego con ritmo normal.'
    ],
    practice: [
      p('What do you do?', '/ˈwʌt də juː duː/', 'Baja en “do”; suaviza el auxiliar.'),
      p('Where do you live?', '/wer də juː lɪv/', 'Baja en “live”.'),
      p('When does the train leave?', '/wen dəz ðə treɪn liːv/', 'Baja en “leave”.'),
      p('Why are you late?', '/waɪ ɑːr juː leɪt/ o /waɪ ər juː leɪt/', 'Baja en “late”.'),
      p('How much does it cost?', '/haʊ mʌtʃ dəz ɪt kɑːst/', 'Acentúa “much” y “cost”.')
    ]
  },
  {
    level: 'l6',
    id: 'l6-lists-tags',
    title: 'Listas y preguntas de confirmación',
    short: 'listas y tags',
    goal: 'Mantener el tono en listas y usar preguntas de cola con intención.',
    child: 'En una lista, la voz queda arriba para decir “sigue”; al final baja. Es como saltar: se sube y se aterriza.',
    rule: 'En listas, los elementos suben o se mantienen y el último baja. Las tag questions (isn’t it?, don’t you?) pueden subir para pedir confirmación o bajar para mostrar seguridad.',
    notes: [
      'La lista entera tiene un solo impulso; no reinces cada elemento.',
      'Sube la tag si realmente esperas respuesta.',
      'Baja la tag si solo buscas apoyo o comentas.'
    ],
    practice: [
      p('I need bread, milk, and eggs.', '/aɪ niːd bred mɪlk ənd ˈeɡz/', 'Sube en bread y milk; baja en eggs.'),
      p('Monday, Tuesday, and Wednesday.', '/ˈmʌndeɪ ˈtuːzdeɪ ənd ˈwenzdeɪ/', 'Tres golpes; el último cierra.'),
      p('It’s cold, isn’t it?', '/ɪts koʊld ˈɪznɪt/', 'Sube al final si esperas que asienta.'),
      p('You’re coming too, aren’t you?', '/jʊr ˈkʌmɪŋ tuː ˈɑːrnt ju/', 'La tag pide confirmación.'),
      p('Yes, of course.', '/jes əv ˈkɔːrs/', 'Firma clara, tono descendente.')
    ]
  },

  {
    level: 'l7',
    id: 'l7-a-an',
    title: 'a / an: se escucha, no se ve',
    short: 'a/an',
    goal: 'Elegir a o an según el sonido, no según la letra.',
    child: 'Un niño aprende “an apple” porque suena continuo. No mira si empieza con a: oye el sonido.',
    rule: 'Usa an antes de vocal SONORA: an hour (aunque empieza con h), an apple, an idea. Usa a antes de consonante: a university (empieza con /juː/), a European.',
    notes: [
      'La regla es por sonido, no por letra: “hour” tiene h muda.',
      '“university” empieza con /j/, por eso es “a”.',
      'Si dudas, di la palabra en voz alta y escucha el primer sonido.'
    ],
    practice: [
      p('an hour', '/ən aʊər/', 'H muda: empieza con vocal.'),
      p('an apple', '/ən ˈæpəl/', 'Empieza con vocal sonora: an.'),
      p('a university', '/ə ˌjuːnɪˈvɜːrsəti/', 'Empieza con /j/.'),
      p('an idea', '/aɪ ˈdiːə/', 'Empieza con vocal.'),
      p('a European', '/ə ˌjʊrəˈpiːən/', 'La J inglesa /j/ hace que sea “a”.'),
      p('an honest person', '/ən ˈɑːnəst ˈpɜːrsən/', 'La H de honest es muda.')
    ]
  },
  {
    level: 'l7',
    id: 'l7-the',
    title: 'the: dos formas',
    short: 'the',
    goal: 'Pronunciar el artículo más usado según lo que viene después.',
    child: '“the” es una palabra pequeña que casi siempre suena “duh”. A veces, delante de vocal, se alarga.',
    rule: 'Antes de consonante: /ðə/. Antes de vocal, normalmente /ði/. Para enfatizar o señalar, se usa /ðiː/. La forma débil es la más frecuente.',
    notes: [
      '“the end” usa /ði/ para facilitar el enlace.',
      'No es /di/ ni /də/; la lengua empieza con /ð/.',
      'La forma fuerte sirve para corregir o contrastar.'
    ],
    practice: [
      p('the car', '/ðə kɑːr/', 'Antes de consonante.'),
      p('the end', '/ði end/', 'Antes de vocal: /ði/.'),
      p('the only one', '/ði ˈoʊnli wʌn/', 'Enlace cómodo con vocal.'),
      p('I want the ONE.', '/aɪ wɑːnt ði ˈwʌn/', 'Forma fuerte para enfatizar.'),
      p('the same thing', '/ðə ˈseɪm θɪŋ/', 'Antes de consonante suave.')
    ]
  },
  {
    level: 'l7',
    id: 'l7-plurals',
    title: 'Plurales y -s final',
    short: 'plurales',
    goal: 'Pronunciar -s como /s/, /z/ o /ɪz/ según el sonido anterior.',
    child: 'La letra s final no siempre suena igual. El niño aprende “cats” y “dogs” como dos ritmos distintos.',
    rule: 'Después de sonidos sordos: /s/ (cats). Después de sonidos sonoros: /z/ (dogs). Después de sibilantes: /ɪz/ (buses, watches). La misma regla aplica a -es y a la tercera persona.',
    notes: [
      'No añadas una vocal larga: no es “ca-ses” salvo en -es de sibilantes.',
      'Comprueba si la vocal anterior vibra.',
      'La tercera persona del singular sigue la misma lógica: works /s/, goes /z/.'
    ],
    practice: [
      p('cats', '/kæts/', 'T sorda → /s/.'),
      p('dogs', '/dɔːɡz/', 'G sonora → /z/.'),
      p('buses', '/ˈbʌsɪz/', 'Sibilante → /ɪz/.'),
      p('watches', '/ˈwɑːtʃɪz/', 'CH → /ɪz/.'),
      p('he works', '/hiː ˈwɜːrks/', 'Tercera persona: /ks/.'),
      p('she goes', '/ʃiː ˈɡoʊz/', 'G final sonora → /z/.')
    ]
  },
  {
    level: 'l7',
    id: 'l7-questions',
    title: 'Preguntas naturales',
    short: 'preguntas',
    goal: 'Unir auxiliares, palabras de información y ritmo en preguntas reales.',
    child: 'Primero aprende la pregunta entera: “Where do you live?” No la construyas palabra a palabra mientras hablas.',
    rule: 'Las preguntas se organizan con auxiliares y palabras de información. El auxiliar suele ir débil y el contenido fuerte. El tono final depende del tipo de pregunta.',
    notes: [
      'No repitas el verbo principal al final: “Where do you live?”, no “Where do you live you?”.',
      'Si la pregunta es larga, piensa en bloques: Where do / you live?',
      'El énfasis va a la información nueva.'
    ],
    practice: [
      p('Where do you live?', '/wer də juː lɪv/', 'Auxiliar débil, “live” fuerte.'),
      p('How are you today?', '/haʊ ɑːr juː təˈdeɪ/', '“today” cierra con caída.'),
      p('What time does it start?', '/ˈwʌt taɪm dəz ɪt stɑːrt/', 'Pregunta de información.'),
      p('Would you like some coffee?', '/wʊd juː laɪk səm ˈkɔːfi/', 'Pregunta cortés: sube un poco al final.'),
      p('Can I ask you something?', '/kən aɪ ˈæsk juː ˈsʌmθɪŋ/', '“Can” va débil.')
    ]
  },
  {
    level: 'l7',
    id: 'l7-chunks',
    title: 'Bloques que se usan mucho',
    short: 'bloques',
    goal: 'Aprender unidades útiles que aparecen sin pausas en conversación.',
    child: 'Los niños memorizan “thank you” o “let’s go” como bloques. Tú puedes hacer lo mismo con expresiones de verdad.',
    rule: 'Las expresiones fijas se aprenden enteras: “by the way”, “take care”, “in fact”. Se pronuncian con su propio ritmo, no palabra por palabra.',
    notes: [
      'Guarda la expresión con su melodía, no solo su traducción.',
      'Úsala en una frase propia para que se fije.',
      'Escucha el bloque completo antes de corregir sonidos sueltos.'
    ],
    practice: [
      p('by the way', '/baɪ ðə ˈweɪ/', 'Bloque muy frecuente; “way” es fuerte.'),
      p('take care', '/ˈteɪk ˈker/', 'Una sola unidad al despedirse.'),
      p('in fact', '/ɪn ˈfækt/', '“fact” lleva el énfasis.'),
      p('on the other hand', '/ɑːn ði ˈʌðər ˈhænd/', 'Úsalo para contrastar.'),
      p('as soon as possible', '/əz ˈsuːn əz ˈpɑːsəbl/', 'Ritmo fluido, tres bloques.')
    ]
  },

  {
    level: 'l8',
    id: 'l8-american',
    title: 'Inglés americano: R y vibrante',
    short: 'americano',
    goal: 'Reconocer la r final, la vocal R y la vibrante /ɾ/ del inglés americano.',
    child: 'El americano mantiene la R y a veces convierte una T en un sonido suave. Primero lo oyes; después decides si lo imitas.',
    rule: 'En muchos acentos americanos la R se pronuncia siempre (rhotic), la vocal antes de R se colorea y /t/ entre vocales puede volverse /ɾ/: “water” /ˈwɔːɾər/, “city” /ˈsɪɾi/.',
    notes: [
      'No es la R vibrante castellana; es una aproximación suave.',
      'La vibrante aparece en habla relajada, no en todos los contextos.',
      'Puedes entender el acento sin copiarlo al principio.'
    ],
    practice: [
      p('water', '/ˈwɔːɾər/ o /ˈwɑːɾər/', 'La T media suena /ɾ/.'),
      p('better', '/ˈbeɾər/', 'No es “beder”.'),
      p('city', '/ˈsɪɾi/', 'La T final de raíz se vuelve /ɾ/.'),
      p('there', '/ðer/', 'R audible al final.'),
      p('floor', '/flɔːr/', 'R vocal, no vibrante fuerte.'),
      p('car', '/kɑːr/', 'La R acompaña a la vocal.')
    ]
  },
  {
    level: 'l8',
    id: 'l8-british',
    title: 'Inglés británico: sin R final',
    short: 'británico',
    goal: 'Entender la r no roticidad y algunas vocales típicas del británico.',
    child: 'En algunas zonas la R final desaparece y la vocal cambia. Es otro camino, no un error.',
    rule: 'En muchos acentos británicos no se pronuncia la R después de vocal: car /kɑː/, floor /flɔː/. A veces aparece una R de enlace: far away /fɑːr əˈweɪ/.',
    notes: [
      'La vocal se mantiene larga; no por perder la R pierde sonido.',
      '“hot” suele ser /hɒt/ en británico y /hɑːt/ en muchos americanos.',
      'No hay una sola “pronunciación británica”: hay variedades.'
    ],
    practice: [
      p('car', '/kɑː/', 'R final no pronunciada.'),
      p('floor', '/flɔː/', 'Vocal larga y cerrada.'),
      p('hot', '/hɒt/', 'O abierta corta en muchos británicos.'),
      p('dance', '/dɑːns/', 'En muchos británicos, /ɑː/.'),
      p('far away', '/fɑːr əˈweɪ/', 'Se usa R de enlace para unir.')
    ]
  },
  {
    level: 'l8',
    id: 'l8-vowels-across',
    title: 'Misma palabra, distinto acento',
    short: 'comparar acentos',
    goal: 'Entender que una palabra puede tener varias pronunciaciones correctas.',
    child: 'El niño oye que su amigo dice una palabra distinta y aun así entiende. Tú también puedes reconocer variaciones sin perderte.',
    rule: 'Los acentos cambian vocales y R, pero mantienen contraste y significado. Elige un modelo para practicar, pero aprende a reconocer variantes comunes.',
    notes: [
      'GA y UK no son “mejor” ni “peor”: son modelos distintos.',
      'Si aprendes un modelo, sé coherente dentro de una frase.',
      'Escucha variantes para no depender de una sola voz.'
    ],
    practice: [
      p('dance', '/dæns/ (GA) o /dɑːns/ (UK)', 'Vocal distinta, misma palabra.'),
      p('banana', '/bəˈnænə/ (GA) o /bəˈnɑːnə/ (UK)', 'La vocal central cambia.'),
      p('tomato', '/təˈmeɪtoʊ/ (GA) o /təˈmɑːtəʊ/ (UK)', 'El acento y la vocal cambian.'),
      p('schedule', '/ˈskedʒuːl/ (GA) o /ˈʃedʒuːl/ (UK)', 'Consonante inicial distinta.'),
      p('either', '/ˈaɪðər/ o /ˈiːðər/', 'Ambas formas son aceptadas.')
    ]
  },
  {
    level: 'l8',
    id: 'l8-clear-speech',
    title: 'Hablar claro sin acente perfecto',
    short: 'claridad',
    goal: 'Priorizar legibilidad: ritmo, contraste y palabras fuertes.',
    child: 'Lo primero es que te entiendan. Un niño aprende a repetir con claridad antes de preocuparse por parecer nativo.',
    rule: 'La claridad depende más del ritmo, los grupos de idea y el contraste que de copiar cada vocal. Una pronunciación clara evita pausas dentro de palabras y marca lo importante.',
    notes: [
      'No intentes sonar como un actor; intenta ser fácil de seguir.',
      'Si algo es difícil, cambia el ritmo, no el significado.',
      'Graba, escucha y mejora una cosa cada vez.'
    ],
    practice: [
      p('Could you repeat that, please?', '/kʊd juː rɪˈpiːt ðæt pliːz/', 'Bloques: Could you / repeat / that / please.'),
      p('I mean the second option.', '/aɪ miːn ðə ˈsekənd ˈɑːpʃən/', 'Contrasta “second”.'),
      p('Let me explain it slowly.', '/let miː ɪkˈspleɪn ɪt ˈsloʊli/', '“slowly” se mantiene fuerte.'),
      p('That’s not exactly what I meant.', '/ðæts nɑːt ɪɡˈzæktli wɑːt aɪ ˈment/', 'Acentúa “exactly” y “meant”.'),
      p('Sorry, could you say it again?', '/ˈsɑːri kʊd juː seɪ ɪt əˈɡen/', 'Reparación educada y clara.')
    ]
  },

  {
    level: 'l9',
    id: 'l9-mixed-words',
    title: 'Reto de palabras mezcladas',
    short: 'mezcla',
    goal: 'Alternar entre vocales, consonantes y grupos sin perder precisión.',
    child: 'Ahora mezclamos juegos: el niño cambia de canción sin confundirse. Tú harás lo mismo con palabras de niveles anteriores.',
    rule: 'La fluidez es precisión que se vuelve automática. Practica parejas de palabras de zonas distintas y cambia el orden.',
    notes: [
      'Si una palabra falla, vuelve a su nivel y repite el sonido.',
      'No pases de 80% de acierto a la siguiente palabra sin revisar.',
      'Cambia la velocidad: muy lenta, normal y rápida.'
    ],
    practice: [
      p('sit / seat / set', '/sɪt/ /siːt/ /set/', 'Tres vocales distintas.'),
      p('cat / cut / cart', '/kæt/ /kʌt/ /kɑːrt/', 'Compara abierta, relajada y con R.'),
      p('thin / tin / fin', '/θɪn/ /tɪn/ /fɪn/', 'Th, T y F.'),
      p('ship / chip / cheap', '/ʃɪp/ /tʃɪp/ /tʃiːp/', 'Sh, ch y vocal larga.'),
      p('stop / strip / scrip', '/stɑːp/ /strɪp/ /skrɪp/', 'Grupos de consonantes.'),
      p('about / above / banana', '/əˈbaʊt/ /əˈbʌv/ /bəˈnænə/', 'Schwa en distintas posiciones.')
    ]
  },
  {
    level: 'l9',
    id: 'l9-mixed-phrases',
    title: 'Reto de frases',
    short: 'frases',
    goal: 'Combinar enlaces, formas débiles, contraste y entonación.',
    child: 'La frase entera es el juego final: no pienses en una sola letra, piensa en la historia que cuenta.',
    rule: 'Una frase natural combina: palabra fuerte, palabra débil, enlace y caída o subida final. Evalúalo por bloques, no por una vocal aislada.',
    notes: [
      'Escucha primero sin leer; después compara con la transcripción.',
      'Graba y marca el lugar exacto donde cambias el ritmo.',
      'Si la frase es difícil, parte en dos y vuelve a unirla.'
    ],
    practice: [
      p('I’d like a cup of coffee, please.', '/aɪd laɪk ə ˈkʌp əv ˈkɔːfi pliːz/', '“of” débil, “coffee” fuerte.'),
      p('Where did you say you were going?', '/wer də juː seɪ juː wər ˈɡoʊɪŋ/', 'Auxiliares suaves; caída final.'),
      p('Could we meet after the meeting?', '/kʊd wiː miːt ˈæftər ðə ˈmiːtɪŋ/', 'Bloques claros.'),
      p('That’s exactly what I meant.', '/ðæts ɪɡˈzæktli wɑːt aɪ ˈment/', 'Contraste en “exactly”.'),
      p('Would you mind opening the window?', '/wʊd juː maɪnd ˈoʊpənɪŋ ðə ˈwɪndoʊ/', 'Cortesía con ritmo fluido.'),
      p('It depends on the weather.', '/ɪt dɪˈpendz ɑːn ðə ˈweðər/', '“weather” /ð/, no /t/.')
    ]
  },
  {
    level: 'l9',
    id: 'l9-passage',
    title: 'Párrafo con ritmo',
    short: 'párrafo',
    goal: 'Leer un texto corto respiando por ideas y marcando lo importante.',
    child: 'Un niño cuenta una historia entera y se detiene cuando cambia la idea. Tú también puedes leer sin perder el hilo.',
    rule: 'Al leer un párrafo: 1) subraya palabras fuertes, 2) marca pausas en signos y enlaces de sentido, 3) decide la melodía de cada frase.',
    notes: [
      'No leas palabra por palabra; lee pensando en imágenes.',
      'La puntuación es una pista de ritmo.',
      'Repite el párrafo tres veces: lento, normal, expresivo.'
    ],
    practice: [
      p('On Monday morning, I start work at nine.', '/ɑːn ˈmʌndeɪ ˈmɔːrnɪŋ aɪ stɑːrt wɜːrk ət naɪn/', 'Pausa después de “morning”.'),
      p('First, I check my email. Then, I call my team.', '/fɜːrst aɪ tʃek maɪ ˈiːmeɪl ðen aɪ kɔːl miː tiːm/', 'Cada frase baja al final.'),
      p('After lunch, I finish the report.', '/ˈæftər lʌntʃ aɪ ˈfɪnɪʃ ðə rɪˈpɔːrt/', '“finish” y “report” destacan.'),
      p('It takes about two hours.', '/ɪt teɪks əˈbaʊt tuː ˈaʊərz/', '“two hours” es una unidad.'),
      p('Then, I go home and rest.', '/ðen aɪ ɡoʊ hoʊm ənd ˈrest/', 'Pausa breve antes de “and rest”.')
    ]
  },
  {
    level: 'l9',
    id: 'l9-final-challenge',
    title: 'Reto final: habla y corrige',
    short: 'reto final',
    goal: 'Practicar de principio a fin y aplicar autocorrección de verdad.',
    child: 'Al final, lo que importa es que puedas decir la frase y que otra persona te entienda. El acento perfecto llega con el tiempo.',
    rule: 'La práctica efectiva tiene cuatro pasos: escuchar, imitar, medir y repetir. Corrige solo dos cosas por intento para no agobiarte.',
    notes: [
      'Si el reconocedor falla, no significa que pronuncies mal: puede ser ruido, velocidad o vocabulario.',
      'Usa tu grabación para comparar el tono y el ritmo.',
      'Repite el reto al día siguiente para fijar el aprendizaje.'
    ],
    practice: [
      p('Hello, my name is … and I’m learning English.', '/həˈloʊ maɪ neɪm ɪz ænd aɪm ˈlɜːrnɪŋ ˈɪŋɡlɪʃ/', 'Presentación clara: pausa antes de “and”.'),
      p('I’d like to order a coffee, please.', '/aɪd laɪk tə ˈɔːrdər ə ˈkɔːfi pliːz/', '“to” débil; “coffee” fuerte.'),
      p('Could you speak a little more slowly?', '/kʊd juː spiːk ə ˈlɪtəl moʊr ˈsloʊli/', '“more slowly” contrasta.'),
      p('Sorry, I didn’t quite understand.', '/ˈsɑːri aɪ ˈdɪdnt kwaɪt ˌʌndərˈstænd/', 'Reparación natural.'),
      p('Thank you for your time and help.', '/ˈθæŋk juː fər jɔːr taɪm ənd help/', 'Cierre cortés y fluido.'),
      p('I’ll keep practicing a little every day.', '/aɪl kiːp ˈpræktɪsɪŋ ə ˈlɪtəl ˈevri deɪ/', '“practicing” es el mensaje central.')
    ]
  }
];
