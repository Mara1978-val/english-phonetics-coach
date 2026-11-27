import { p } from './helpers.js';

export const foundationLevels = [
  {
    id: 'l0',
    number: 0,
    title: 'Escucha como un niño pequeño',
    description: 'Antes de leer reglas: oír, imitar y sentir las sílabas.'
  },
  {
    id: 'l1',
    number: 1,
    title: 'Primeros sonidos',
    description: 'Vocales cortas, vocales largas, consonantes sonoras y sordas.'
  },
  {
    id: 'l2',
    number: 2,
    title: 'Vocales que confunden',
    description: 'Pares vocales, schwa, diptongos y vocales con R.'
  }
];

export const foundationLessons = [
  {
    level: 'l0',
    id: 'l0-sound-not-letter',
    title: 'Sonido, no letra',
    short: 'sonido vs. letra',
    goal: 'Aprender a oír el sonido real de una palabra antes de fijarte en cómo se escribe.',
    child: 'Un niño pequeño no dice “c-a-t”; oye algo como “cat” y lo copia. Primero escucha y repite; después mira la escritura y compara.',
    rule: 'El inglés tiene 26 letras, pero muchos más sonidos. Una letra puede representar sonidos distintos: en “cat” la c es /k/, en “city” es /s/. No confíes solo en la ortografía.',
    notes: [
      'Pon una palabra sin mirarla, escúchala dos veces y repite sin deletrear.',
      'Repite cada palabra tres veces: normal, muy suave y con mucha energía.',
      'Si la palabra no sale, cámbiala por otra que suene parecida y vuelve a intentarlo.'
    ],
    practice: [
      p('cat', '/kæt/', 'La c suena como /k/. La vocal es más abierta que la “a” española.'),
      p('dog', '/dɔːɡ/', 'Una sola vocal fuerte; la g final vibra.'),
      p('water', '/ˈwɔːtər/', 'Acento en la primera sílaba; la segunda es débil.'),
      p('more', '/mɔːr/', 'No digas “mo-re”. Una sola sílaba con R final.'),
      p('ball', '/bɔːl/', 'La ll no existe en inglés: usa una sola L.'),
      p('no', '/noʊ/', 'La vocal se desliza un poco: /noʊ/.')
    ]
  },
  {
    level: 'l0',
    id: 'l0-syllables',
    title: 'Sílabas: palmadas',
    short: 'sílabas',
    goal: 'Dividir palabras en trozos y detectar qué sílaba suena más fuerte.',
    child: 'Un niño palmea al ritmo: A-PPLE, BA-NA-NA. Tú puedes hacer lo mismo con las manos para que el cuerpo aprenda el ritmo.',
    rule: 'Una sílaba tiene una vocal: apple = 2 sílabas, banana = 3. La sílaba acentuada se oye más alta, larga o fuerte. En muchas palabras de 3 sílabas con patrón (-ANA) el acento va en la segunda.',
    notes: [
      'Palmada o golpe de muslo en la sílaba fuerte: BO-nana, wa-TER.',
      'No añadas vocales al final: “water” no es “gua-ter”, es /ˈwɔːtər/.',
      'Cuando tengas duda, separa la palabra y busca la vocal de cada trozo.'
    ],
    practice: [
      p('apple', '/ˈæpəl/', 'Dos sílabas: la primera es fuerte.'),
      p('banana', '/bəˈnænə/', 'Tres sílabas; la fuerte es la segunda.'),
      p('water', '/ˈwɔːtər/', 'Dos sílabas; “er” final es muy suave.'),
      p('mother', '/ˈmʌðər/', 'La “th” es /ð/, no /t/ ni /s/.'),
      p('computer', '/kəmˈpjuːtər/', 'Cuatro sílabas; el acento va en la tercera.'),
      p('yellow', '/ˈjeloʊ/', 'Dos sílabas; empieza con /j/ como “yo”.')
    ]
  },
  {
    level: 'l0',
    id: 'l0-first-phrases',
    title: 'Primeras frases',
    short: 'frases',
    goal: 'Aprender unidades completas que se usan mucho, sin separarlas letra por letra.',
    child: 'Los niños aprenden “mamá”, “agua”, “más” como un solo bloque. Tú harás lo mismo con frases cortas: las escuchas, las repites y las usas enteras.',
    rule: 'Las palabras se agrupan en unidades de sentido. En “More milk, please” hay dos grupos: “More milk” y “please”. Las frases se aprenden primero como bloques, no como listas.',
    notes: [
      'Escucha la frase completa y repite el ritmo, aunque no sepas todas las letras.',
      'Marca con la mano la sílaba fuerte de cada palabra.',
      'Cambia solo una palabra para crear otra frase: More milk → More water.'
    ],
    practice: [
      p('Hello!', '/həˈloʊ/', 'Dos sílabas; la segunda es fuerte.'),
      p('More milk, please.', '/mɔːr mɪlk pliːz/', '“Milk” y “please” se juntan sin pausa.'),
      p('I want water.', '/aɪ wɑːnt ˈwɔːtər/', '“Want” es una sola sílaba fuerte.'),
      p('Thank you.', '/ˈθæŋk juː/', 'La “th” es /ð/ o /θ/? Aquí es /θ/ + /ŋk/.'),
      p('Let’s go.', '/ˈlets ɡoʊ/', 'La contracción “let’s” se dice como una sola pieza.'),
      p('It is a cat.', '/ɪt ɪz ə kæt/', '“is” se suaviza; “a” es una schwa.')
    ]
  },
  {
    level: 'l0',
    id: 'l0-imitate',
    title: 'Imita el movimiento',
    short: 'imitación',
    goal: 'Usar la boca, el ritmo y la fuerza de la voz para imitar, no solo repetir palabras.',
    child: 'Un niño copia cómo mueve la boca alguien que le quiere, no una explicación de anatomía. Primero imita; la explicación llega después.',
    rule: 'La pronunciación depende de tres cosas: posición de la boca, ritmo y fuerza. Una palabra puede tener sonidos correctos y aun así sonar rara si el acento está mal.',
    notes: [
      'Imita la frase con la misma velocidad que el modelo, incluso si es lenta.',
      'Vigila la mandíbula: muchas vocales inglesas no son tan cerradas como las españolas.',
      'Grábate y compara el ritmo, no solo una letra suelta.'
    ],
    practice: [
      p('Big dog.', '/ˈbɪɡ dɑːɡ/', 'Dos golpes fuertes: BIG y DOG.'),
      p('A little cat.', '/ə ˈlɪtəl kæt/', 'La palabra “little” tiene dos sílabas.'),
      p('Come here, please.', '/ˈkʌm hɪr pliːz/', '“Come” y “here” son fuertes; “please” cierra la frase.'),
      p('I like it.', '/aɪ laɪk ɪt/', '“like” es la palabra más importante aquí.'),
      p('Open the door.', '/ˈoʊpən ðə dɔːr/', 'La “th” de “the” es /ð/; el resto va suave.'),
      p('Good morning!', '/ˈɡʊd ˈmɔːrnɪŋ/', '“Good” es /ɡʊd/, no /ɡuːd/.')
    ]
  },

  {
    level: 'l1',
    id: 'l1-short-vowels',
    title: 'Vocales cortas',
    short: 'vocales cortas',
    goal: 'Diferenciar las cinco vocales cortas más frecuentes.',
    child: 'Primero aprende cinco colores de sonido: cat, bed, sit, hot, cut. No intentes explicar la letra; siente cómo cambia la boca.',
    rule: 'Las vocales cortas no se alargan con una “e” añadida. En muchos acentos /æ/ es más abierta que /a/ española, y /ʌ/ es más relajada que la /a/ castellana.',
    notes: [
      '/æ/ abre bastante la boca: “cat” no es “ket”.',
      '/ʌ/ no es una U española larga: es corta y relajada.',
      'Si alargas una vocal corta, la palabra puede confundirse con otra.'
    ],
    practice: [
      p('cat', '/kæt/', 'Abre la boca y no la cierres demasiado pronto.'),
      p('bed', '/bed/', 'Como la E de “mesa”, pero clara y corta.'),
      p('sit', '/sɪt/', 'I corta y relajada; no es “siit”.'),
      p('hot', '/hɑːt/', 'En muchos acentos americanos es una A abierta larga.'),
      p('cup', '/kʌp/', 'Una sola sílaba; no digas “cu-pu”.'),
      p('bus', '/bʌs/', 'Una sola sílaba; no digas “bu-es”.')
    ]
  },
  {
    level: 'l1',
    id: 'l1-long-vowels',
    title: 'Vocales largas y abiertas',
    short: 'vocales largas',
    goal: 'Sostener las vocales largas sin convertirlas en dos sílabas.',
    child: 'Un niño aprende “see” con los ojos y la boca abierta: oye que dura más. Tú harás lo mismo: mantén el sonido y cuenta hasta uno en tu cabeza.',
    rule: 'Las vocales largas duran más y suelen escribirse con combinaciones: ee, ea, oo, ou, o, a_e. El alargamiento es de sonido, no de sílaba.',
    notes: [
      'No digas “se-e”; es una sola sílaba con una vocal continua.',
      'Las vocales largas pueden tener deslizamientos: “day” tiene un pequeño movimiento.',
      'Aprende la palabra con su vocal; “oo” no siempre es /uː/.'
    ],
    practice: [
      p('see', '/siː/', 'I larga; la boca apenas se mueve.'),
      p('food', '/fuːd/', 'U larga; no es /fud/ corta.'),
      p('car', '/kɑːr/', 'En acentos róticos la R acompaña a la vocal.'),
      p('name', '/neɪm/', 'Diptongo: E que se mueve hacia /ɪ/.'),
      p('moon', '/muːn/', 'La N final cierra la sílaba sin vocal extra.'),
      p('school', '/skuːl/', 'La “sch” inicial suena /sk/, no /ʃ/.')
    ]
  },
  {
    level: 'l1',
    id: 'l1-voiced-voiceless',
    title: 'Sonoras y sordas',
    short: 'vibración',
    goal: 'Sentir la diferencia entre p/b, t/d y k/g.',
    child: 'Coloca la mano en la garganta. En algunas palabras vibra y en otras no. Ese contraste es la base de muchas parejas de palabras.',
    rule: 'Las consonantes sonoras vibran en la garganta; las sordas no. En inglés, muchas sordas iniciales llevan un pequeño soplo de aire, más que en español.',
    notes: [
      'p/t/k: aire y sin vibración. b/d/g: vibración y menos aire.',
      'No añadas una vocal después de la consonante: “be” es /biː/, no /be/.',
      'Si las dos palabras de una pareja suenan igual, revisa la vibración.'
    ],
    practice: [
      p('pat — bat', '/pæt/ — /bæt/', 'La primera tiene soplo; la segunda vibra.'),
      p('tip — dip', '/tɪp/ — /dɪp/', 'Misma vocal y misma terminación.'),
      p('back — bag', '/bæk/ — /bæɡ/', 'Final /k/ sorda vs. /ɡ/ sonora.'),
      p('sip — zip', '/sɪp/ — /zɪp/', 'S sorda vs. Z sonora.'),
      p('leaf — leave', '/liːf/ — /liːv/', 'F sopla; V vibra.'),
      p('pear — bear', '/per/ — /ber/', 'P vs. B con la misma vocal.')
    ]
  },
  {
    level: 'l1',
    id: 'l1-nasals-l',
    title: 'M, N, NG y L',
    short: 'nasales y L',
    goal: 'Colocar correctamente las consonantes nasales y la L.',
    child: 'El niño juega a hacer sonidos con la nariz: “mmm”. Tú también puedes empezar por ahí y luego unir la L.',
    rule: 'm, n y ŋ salen por la nariz. La L toca detrás de los dientes. En inglés, /ŋ/ no lleva una /ɡ/ escrita al final: “sing” no es “sing-g”.',
    notes: [
      'Cierra los labios para /m/, toca el alvéolo para /n/ y levanta la parte posterior para /ŋ/.',
      'En “singer” puede haber /ŋ/ + /ɡ/, pero en “sing” solo /ŋ/.',
      'La L final a veces es oscura y corta; no la conviertas en una vocal extra.'
    ],
    practice: [
      p('man', '/mæn/', 'La boca cierra al principio y al final.'),
      p('no', '/nɑː/ o /noʊ/', 'Depende del acento: en GA suele ser /noʊ/.'),
      p('sing', '/sɪŋ/', 'Termina con /ŋ/, sin /ɡ/ audible.'),
      p('long', '/lɔːŋ/', 'L + vocal + ŋ; no “lon-go”.'),
      p('milk', '/mɪlk/', 'La L y la K se unen al final.'),
      p('lemon', '/ˈlemən/', 'Dos sílabas; la segunda es débil.')
    ]
  },
  {
    level: 'l1',
    id: 'l1-r-w-y-h',
    title: 'R, W, Y y H',
    short: 'semivocales',
    goal: 'Practicar los sonidos que cambian mucho entre español e inglés.',
    child: 'La R inglesa no vibra como la española. La Y de “yes” y la W de “we” son como pequeñas vocales que se mueven rápido.',
    rule: 'R inglesa /ɹ/ se hace sin vibrar la lengua. W y Y son semivocales: se unen a la vocal siguiente. H es un soplo, no una X fuerte.',
    notes: [
      'En “red” la lengua no toca los dientes; redondea o prepara los labios.',
      'En “we” la /w/ es breve y se une a /iː/.',
      'La H se oye como aire suave; en algunas palabras desaparece.'
    ],
    practice: [
      p('red', '/red/', 'No vibres la lengua como en la R española.'),
      p('white', '/waɪt/', 'Empieza con /w/, no con /u/.'),
      p('yes', '/jes/', 'Empieza con /j/, igual que la Y de “yo”.'),
      p('hello', '/həˈloʊ/', 'La H es un soplo; la segunda sílaba es fuerte.'),
      p('horse', '/hɔːrs/', 'La R final acompaña a la vocal en acentos róticos.'),
      p('we', '/wiː/', 'Una sola sílaba; no digas “u-ii”.')
    ]
  },

  {
    level: 'l2',
    id: 'l2-ɪ-iː',
    title: 'Pareja /ɪ/ y /iː/',
    short: 'ɪ vs iː',
    goal: 'No confundir la I corta con la I larga.',
    child: 'Una es una nota corta y la otra es una nota larga. El niño no sabe la letra, pero nota que “sit” y “seat” son distintas.',
    rule: '/ɪ/ es corta y relajada; /iː/ es larga y tensa. La longitud sola no basta: cambia la calidad de la vocal.',
    notes: [
      '“seat” tiene una vocal más tensa y larga; “sit” es más relajada.',
      'No añadas una vocal final: “seat” no es “se-a-t”.',
      'Aprende las parejas en contexto: I sit on the seat.'
    ],
    practice: [
      p('sit — seat', '/sɪt/ — /siːt/', 'Corta vs. larga.'),
      p('ship — sheep', '/ʃɪp/ — /ʃiːp/', 'Misma consonante inicial y final.'),
      p('live — leave', '/lɪv/ — /liːv/', 'Comprueba la vocal del medio.'),
      p('fill — feel', '/fɪl/ — /fiːl/', 'La L final no cambia; cambia la vocal.'),
      p('bit — beat', '/bɪt/ — /biːt/', 'Escucha la tensión, no solo la duración.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-ɛ-æ',
    title: 'Pareja /ɛ/ y /æ/',
    short: 'ɛ vs æ',
    goal: 'Separar bed/bad y ten/tan, dos errores muy comunes.',
    child: 'Un niño aprende que “bed” y “bad” se sienten distintos en la boca. Tú también: una es más cerrada, la otra más abierta.',
    rule: '/ɛ/ es más cerrada y /æ/ es más abierta, con la mandíbula baja. En muchos acentos americanos la diferencia es clara; en otros se aproxima.',
    notes: [
      'En “bad” la mandíbula baja más que en “bed”.',
      'No uses la A española automáticamente: es un sonido propio del inglés.',
      'Si no la oyes, usa la posición de la boca como ancla.'
    ],
    practice: [
      p('bed — bad', '/bed/ — /bæd/', 'Cerrada vs. abierta.'),
      p('ten — tan', '/ten/ — /tæn/', 'Misma estructura de sílaba.'),
      p('met — mat', '/met/ — /mæt/', 'Comprueba la vocal central.'),
      p('bet — bat', '/bet/ — /bæt/', 'La consonante inicial es la misma.'),
      p('end — and', '/end/ — /ænd/', '“and” casi siempre es /ænd/ en acentos americanos.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-uː-ʊ',
    title: 'Pareja /uː/ y /ʊ/',
    short: 'uː vs ʊ',
    goal: 'Evitar que todas las “oo” suenen igual.',
    child: 'No todas las “oo” son la misma música. Algunas son largas y tensas; otras, cortas y sueltas.',
    rule: '/uː/ es larga y tensa; /ʊ/ es corta y relajada. La letra “oo” puede representar cualquiera de las dos: food /fuːd/, foot /fʊd/.',
    notes: [
      'En “food” los labios están más redondeados y tensos.',
      'La U española larga se aproxima a /uː/, pero no todas las palabras con U son /uː/.',
      'Aprende la vocal con la palabra completa.'
    ],
    practice: [
      p('foot — food', '/fʊd/ — /fuːd/', 'Corta vs. larga.'),
      p('book — boom', '/bʊk/ — /buːm/', '“oo” puede ser /ʊ/ o /uː/.'),
      p('pull — pool', '/pʊl/ — /puːl/', 'Misma terminación, vocal distinta.'),
      p('full — fool', '/fʊl/ — /fuːl/', 'Escucha la tensión de los labios.'),
      p('look — loose', '/lʊk/ — /luːs/', 'La consonante final también cambia.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-ʌ-ɑː',
    title: 'Pareja /ʌ/ y /ɑː/',
    short: 'ʌ vs ɑː',
    goal: 'Distinguir una vocal relajada de una abierta larga.',
    child: 'Una palabra suelta como “cut” no tiene la misma boca que “car”. Prueba ambas y nota la diferencia.',
    rule: '/ʌ/ es corta y central; /ɑː/ suele ser más abierta y larga. En algunos acentos la diferencia se reduce; aprende la forma general primero.',
    notes: [
      '“cut” es más corta; “cart” tiene más espacio y R final.',
      'No confundas la A inglesa con la A española.',
      'En acentos sin R final, “car” puede ser /kɑː/.'
    ],
    practice: [
      p('cut — cart', '/kʌt/ — /kɑːrt/', 'Relajada vs. abierta con R.'),
      p('but — bat', '/bʌt/ — /bæt/', 'Relajada vs. abierta.'),
      p('sun — son', '/sʌn/ — /sʌn/', 'Mismo sonido: sonido igual, escritura distinta.'),
      p('hut — heart', '/hʌt/ — /hɑːrt/', 'La R final cambia el grupo.'),
      p('duck — dark', '/dʌk/ — /dɑːrk/', 'Corta vs. más abierta.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-schwa',
    title: 'Schwa: la vocal débil',
    short: 'schwa',
    goal: 'Dejar de dar fuerza a todas las vocales.',
    child: 'En muchas palabras hay una vocal que casi no se oye: “a” suave. Los niños la aprenden oyendo la frase completa, no deletreándola.',
    rule: 'La schwa /ə/ es una vocal neutra que aparece en sílabas sin acento. Cambia de letra según cómo se escriba: banana, sofa, system… todas tienen una schwa.',
    notes: [
      'Relaja la boca; no busques una vocal castellana exacta.',
      'Marca la sílaba fuerte y deja el resto suave.',
      'La schwa aparece en inglés hablado mucho más que en la escritura.'
    ],
    practice: [
      p('about', '/əˈbaʊt/', 'La primera sílaba es schwa.'),
      p('banana', '/bəˈnænə/', 'Schwa + A fuerte + schwa.'),
      p('sofa', '/ˈsoʊfə/', 'La segunda sílaba es muy suave.'),
      p('system', '/ˈsɪstəm/', 'La segunda sílaba se reduce a /əm/.'),
      p('computer', '/kəmˈpjuːtər/', 'La primera vocal casi desaparece.'),
      p('photograph', '/ˈfoʊtəɡræf/', 'La vocal media es débil; el acento está al principio.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-diphthongs',
    title: 'Diptongos: la vocal se mueve',
    short: 'diptongos',
    goal: 'Ejecutar los deslizamientos vocales sin añadir sílabas extra.',
    child: 'Algunas vocales no se quedan quietas: empiezan en un sitio y terminan en otro. Practícalas como un pequeño movimiento de la boca.',
    rule: 'Un diptongo es una vocal que se desliza hacia otra: /eɪ/, /aɪ/, /ɔɪ/, /aʊ/, /oʊ/. Sigue siendo una sola sílaba; el movimiento es corto.',
    notes: [
      'No digas dos vocales separadas: es un movimiento continuo.',
      '“day” no es /de/ seca; tiene un pequeño cierre al final.',
      'Las letras suelen ayudar: ay, oi, ow, oa, ou…'
    ],
    practice: [
      p('day', '/deɪ/', 'De /e/ a /ɪ/, en una sola sílaba.'),
      p('my', '/maɪ/', 'De /a/ a /ɪ/.'),
      p('boy', '/bɔɪ/', 'De /ɔ/ a /ɪ/.'),
      p('now', '/naʊ/', 'De /a/ a /ʊ/.'),
      p('go', '/ɡoʊ/', 'De /o/ a un pequeño /ʊ/.'),
      p('time', '/taɪm/', 'La N final no añade vocal.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-r-vowels',
    title: 'Vocales con R',
    short: 'vocales R',
    goal: 'Pronunciar las vocales que cambian cuando llega una R.',
    child: 'En muchas palabras la R se mezcla con la vocal. No hagas “e-r” separado; haz un solo sonido unido.',
    rule: 'En inglés americano, las vocales antes de R se colorean: /ɝ/ fuerte y /ɚ/ débil. En acentos no róticos, la vocal puede no tener color R y la R desaparece o se alarga.',
    notes: [
      '“bird” es una pieza única, no “b-ir-d”.',
      'En acentos no róticos, “car” puede sonar sin R final.',
      'La R no es una vibración española.'
    ],
    practice: [
      p('bird', '/bɝːd/ (GA) o /bɜːd/ (UK)', 'Vocal con color R.'),
      p('mother', '/ˈmʌðər/', 'La R final se une a la schwa.'),
      p('water', '/ˈwɔːtər/', 'No digas “gua-ter”; la R va con la vocal débil.'),
      p('car', '/kɑːr/ o /kɑː/', 'Depende de si el acento es rótico.'),
      p('teacher', '/ˈtiːtʃər/', '“er” final es débil y unida.')
    ]
  }
];
