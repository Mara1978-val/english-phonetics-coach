import { p } from './helpers.js';

export const structureLevels = [
  {
    id: 'l3',
    number: 3,
    title: 'Ortografía y sílabas',
    description: 'Leer sonidos en palabras: letras mudas, equipos vocálicos, grupos consonánticos.'
  },
  {
    id: 'l4',
    number: 4,
    title: 'Palabras dentro de frases',
    description: 'Cómo se conectan sonidos cuando una palabra acaba y otra empieza.'
  },
  {
    id: 'l5',
    number: 5,
    title: 'Ritmo y palabras débiles',
    description: 'El inglés se marca con fuerza en algunas palabras y se suaviza en otras.'
  }
];

export const structureLessons = [
  {
    level: 'l3',
    id: 'l3-silent-e',
    title: 'E muda: la regla mágica',
    short: 'e muda',
    goal: 'Reconocer cuándo la e final cambia la vocal anterior y cuándo no hace nada.',
    child: 'Es como un truco de magia: una letra invisible cambia la vocal. “Cap” es una cosa; “cape” es otra.',
    rule: 'En muchos patrones CVCe, la e final no se pronuncia y hace que la vocal anterior sea larga: hat/hate, sit/site, cub/cube. Es una tendencia, no una regla absoluta.',
    notes: [
      'Si ves vocal + consonante + e, sospecha vocal larga.',
      'Hay excepciones: “have” tiene /æ/, “love” tiene /ʌ/.',
      'Compara pares: cap/cape, bit/bite, not/note.'
    ],
    practice: [
      p('cap — cape', '/kæp/ — /keɪp/', 'La e cambia la A larga.'),
      p('sit — site', '/sɪt/ — /saɪt/', 'La vocal se abre y se desliza.'),
      p('hop — hope', '/hɑːp/ — /hoʊp/', 'Sin e, vocal corta; con e, vocal larga.'),
      p('cub — cube', '/kʌb/ — /kjuːb/', 'La U pasa a /juː/.'),
      p('mad — made', '/mæd/ — /meɪd/', 'La e muda no se oye.')
    ]
  },
  {
    level: 'l3',
    id: 'l3-vowel-teams',
    title: 'Equipos vocálicos',
    short: 'vowel teams',
    goal: 'Leer combinaciones de vocales sin pronunciar dos vocales separadas.',
    child: 'Dos letras pueden hacer un solo sonido. El niño no separa “ea”; oye “tea” y lo repite entero.',
    rule: 'Muchas vocales largas se escriben con equipos: ee/ea (iː), ai/ay (eɪ), oa/ow (oʊ), oi/oy (ɔɪ), ou/ow (aʊ), oo (uː o ʊ). El equipo se lee como una unidad.',
    notes: [
      '“ea” no siempre es /iː/: “head” es /hɛd/, “great” es /ɡreɪt/.',
      '“oo” no siempre es /uː/: “food” vs “book”.',
      'Aprende el sonido con la palabra, no solo la letra.'
    ],
    practice: [
      p('tea', '/tiː/', 'ee/ea pueden ser /iː/.'),
      p('head', '/hɛd/', 'Excepción: ea suena /ɛ/.'),
      p('rain', '/reɪn/', 'ai es un solo deslizamiento.'),
      p('boat', '/boʊt/', 'oa es /oʊ/.'),
      p('house', '/haʊs/', 'ou es /aʊ/.'),
      p('coin', '/kɔɪn/', 'oi es /ɔɪ/.')
    ]
  },
  {
    level: 'l3',
    id: 'l3-digraphs',
    title: 'Digrafos consonánticos',
    short: 'digrafos',
    goal: 'Leer th, sh, ch, ph, wh, ck y ng como sonidos completos.',
    child: 'Dos letras se juntan para inventar un sonido nuevo, como en “ch”. No se leen “c-h” por separado.',
    rule: 'Un digrafo es una pareja de letras que representa un sonido: th /θ o ð/, sh /ʃ/, ch /tʃ/, ph /f/, wh /w/, ck /k/, ng /ŋ/. El valor de cada letra cambia dentro del equipo.',
    notes: [
      'th puede ser sorda (/θ/ en think) o sonora (/ð/ en this).',
      'sh no es la ch española: es más suave y continua.',
      'ph suena /f/, como en phone y photo.'
    ],
    practice: [
      p('think', '/θɪŋk/', 'th sorda + ng + k.'),
      p('this', '/ðɪs/', 'th sonora; la lengua toca los dientes.'),
      p('ship', '/ʃɪp/', 'No es “chip”.'),
      p('chip', '/tʃɪp/', 'Africada: suena como una CH española.'),
      p('phone', '/foʊn/', 'ph = /f/.'),
      p('ring', '/rɪŋ/', 'ng = /ŋ/, sin /ɡ/.')
    ]
  },
  {
    level: 'l3',
    id: 'l3-silent-letters',
    title: 'Letras mudas',
    short: 'letras mudas',
    goal: 'Dejar de pronunciar letras que están escritas pero no suenan.',
    child: 'A veces hay letras que están de decoración. El niño aprende a mirar la palabra entera, no a pronunciar cada letra.',
    rule: 'Hay letras mudas frecuentes: k en know, w en write, b en doubt, h en hour, s en island. No son universales: la pronunciación depende de la palabra.',
    notes: [
      'Si la palabra te suena rara al deletrearla, busca una letra muda.',
      'En “hour” la h no suena, pero en “hat” sí.',
      'La escritura inglesa conserva historia; la pronunciación cambia.'
    ],
    practice: [
      p('know', '/noʊ/', 'La k inicial no suena.'),
      p('write', '/raɪt/', 'La w inicial no suena.'),
      p('doubt', '/daʊt/', 'La b final no suena.'),
      p('hour', '/aʊər/', 'La h no suena; por eso decimos “an hour”.'),
      p('island', '/ˈaɪlənd/', 'La s no suena.'),
      p('psychology', '/saɪˈkɑːlədʒi/', 'La p inicial no suena.')
    ]
  },
  {
    level: 'l3',
    id: 'l3-word-stress',
    title: 'Dónde cae el acento',
    short: 'acento',
    goal: 'Colocar el acento de palabras de dos y tres sílabas.',
    child: 'El acento es el “golpe” de la palabra. Un niño aprende BA-nana, no ba-na-NA. Tú puedes palmear el golpe.',
    rule: 'No existe una sola regla universal, pero hay pistas: muchos sustantivos de 2 sílabas acentúan la primera y muchos verbos la segunda; -ity y -tion suelen ir con el golpe justo antes.',
    notes: [
      'El acento cambia el significado en algunos pares: RECORD (nombre) vs. record (verbo).',
      'Las sílabas sin acento suelen tener schwa.',
      'Si pones el acento mal, la palabra puede dejar de reconocerse.'
    ],
    practice: [
      p('REcord / record', '/ˈrekərd/ — /rɪˈkɔːrd/', 'Nombre vs. verbo.'),
      p('PREsent / present', '/ˈprezənt/ — /prɪˈzent/', 'Otra pareja nombre/verbo.'),
      p('imporTANT', '/ɪmˈpɔːrtənt/', 'El acento va en la última sílaba.'),
      p('univerSITy', '/ˌjuːnɪˈvɜːrsəti/', 'Acento en la tercera sílaba; hay acento secundario al principio.'),
      p('PHOto graph / phoTOgraphy', '/ˈfoʊtəɡræf/ — /fəˈtɑːɡrəfi/', 'La derivación puede mover el acento.')
    ]
  },

  {
    level: 'l4',
    id: 'l4-clusters',
    title: 'Grupos de consonantes',
    short: 'grupos',
    goal: 'Pronunciar varias consonantes seguidas sin meter vocales entre ellas.',
    child: 'El niño juega a “stop” y notará que no hay espacio para una vocal. Tú también: junta los sonidos sin inventar pausas.',
    rule: 'El inglés permite grupos consonánticos al inicio y al final: /st/, /str/, /spr/, /ks/, /ŋk/, /nds/. Los hablantes hispanos suelen añadir una vocal epentética: “estop” en vez de “stop”.',
    notes: [
      'En “street” hay tres consonantes antes de la vocal: s + t + r.',
      'No añadas /e/ ni /i/ entre consonantes.',
      'Si el grupo es difícil, di la secuencia muy despacio y luego acelera.'
    ],
    practice: [
      p('stop', '/stɑːp/', 'Empieza con /st/, no /est/.'),
      p('street', '/striːt/', 's + t + r + iː + t.'),
      p('explain', '/ɪkˈspleɪn/', 'Empieza con /ɪks/ + pl.'),
      p('box', '/bɑːks/', 'La x suena /ks/.'),
      p('think', '/θɪŋk/', 'th + ŋ + k.'),
      p('friends', '/frendz/', 'No digas “fu-rends”; une todo.')
    ]
  },
  {
    level: 'l4',
    id: 'l4-linking-cv',
    title: 'Enlace consonante + vocal',
    short: 'enlace C-V',
    goal: 'Unir el final de una palabra con el principio de la siguiente.',
    child: 'Cuando una palabra acaba en consonante y la siguiente empieza en vocal, el sonido viaja: “a apple” se oye como “a-napple”.',
    rule: 'La consonante final se “presta” a la vocal siguiente. No hay pausa entre palabras: last apple → /læst ˈæpəl/ se oye como /ˈlæs.təˈpəl/ en el habla fluida.',
    notes: [
      'No digas “last … apple”; deja que la T llegue a la A.',
      'Escucha el bloque, no las palabras por separado.',
      'Practica con frases cortas y repite sin pausa.'
    ],
    practice: [
      p('think about it', '/ˈθɪŋk əˈbaʊt ɪt/', 'La K se une a “about”.'),
      p('not at all', '/nɑːt əˈtɔːl/', 'La T se une a “at”.'),
      p('come in', '/ˈkʌm ɪn/', 'La M se une a “in”.'),
      p('turn off', '/ˈtɜːrn ɔːf/', 'La N se une a “off”.'),
      p('a big apple', '/ə ˈbɪɡ ˈæpəl/', 'La G suena antes de la A.')
    ]
  },
  {
    level: 'l4',
    id: 'l4-linking-vv',
    title: 'Enlace vocal + vocal',
    short: 'enlace V-V',
    goal: 'Añadir un sonido puente cuando dos vocales se tocan.',
    child: 'Cuando dos vocales se juntan, la boca necesita un puente. No es una regla extraña: es el camino más fácil.',
    rule: 'Después de /iː/ suele enlazar una /j/ suave; después de /uː/ una /w/; después de una R vocal, una /r/. Son enlaces naturales, no letras escritas.',
    notes: [
      '“say it” se oye como “say-y-it”, pero la /j/ es muy breve.',
      '“do it” lleva una /w/ pequeña.',
      'En acentos róticos, la R final se une a la vocal siguiente.'
    ],
    practice: [
      p('say it', '/seɪ ɪt/ → /seɪ.jɪt/', 'La /j/ es un puente suave.'),
      p('do it', '/duː ɪt/ → /duː.wɪt/', 'La /w/ evita una pausa.'),
      p('go out', '/ɡoʊ aʊt/ → /ɡoʊ.waʊt/', 'El puente es casi invisible.'),
      p('she is', '/ʃiː ɪz/ → /ʃiː.zɪz/', 'La S se une a la vocal.'),
      p('far away', '/fɑːr əˈweɪ/ o /fɑː.əˈweɪ/', 'En GA la R enlaza; en UK suele usarse linking R.')
    ]
  },
  {
    level: 'l4',
    id: 'l4-contractions',
    title: 'Contracciones',
    short: 'contracciones',
    goal: 'Pronunciar las formas contraídas que usan los nativos en conversación.',
    child: 'En el habla normal, algunas palabras se hacen pequeñas: “do not” se convierte en “don’t”. El oído las reconoce como un solo bloque.',
    rule: 'Las contracciones se leen como una unidad: I’m, you’re, it’s, don’t, let’s, what’s. No pronuncies la letra omitida; el sonido desaparece.',
    notes: [
      '“can’t” cambia según acento: GA /kænt/, UK /kɑːnt/.',
      'En inglés formal a veces se prefiere la forma completa.',
      'Las contracciones también afectan al ritmo: son más ligeras que la forma completa.'
    ],
    practice: [
      p('I’m here.', '/aɪm hɪr/', 'I’m es una pieza.'),
      p('You’re right.', '/jʊr ˈraɪt/', 'La R se une a “you”.'),
      p('It’s cold.', '/ɪts koʊld/', 'No digas “it-is”.'),
      p('Don’t worry.', '/ˈdoʊnt ˈwɜːri/', 'La T final se une a “worry”.'),
      p('What’s that?', '/ˈwʌts ðæt/', 'La S final se une a “that”.'),
      p('I can’t hear you.', '/aɪ kænt hɪr juː/ o /aɪ kɑːnt hɪr juː/', 'Escucha la vocal de “can’t”.')
    ]
  },
  {
    level: 'l4',
    id: 'l4-elision',
    title: 'Sonidos que se esconden',
    short: 'elisión',
    goal: 'Entender y producir omisiones naturales en grupos difíciles.',
    child: 'Cuando hay muchos sonidos juntos, la boca ahorra trabajo. No es pereza: es el atajo normal del habla.',
    rule: 'Algunas consonantes se omiten o se suavizan en frases rápidas: “next day” /nekst deɪ/, “just do it” /dʒʌs du ɪt/, “want to” → “wanna” (informal).',
    notes: [
      'La omisión es normal en habla informal; en lectura formal puedes ser más claro.',
      'No inventes omisiones que cambien el sentido; aprende las expresiones comunes.',
      'Escucha la frase entera antes de imitar el atajo.'
    ],
    practice: [
      p('next day', '/nekst ˈdeɪ/ o /neks ˈdeɪ/', 'La T puede suavizarse antes de D.'),
      p('last chance', '/læst ˈtʃæns/', 'La T final puede ser muy suave.'),
      p('just do it', '/dʒʌs du ɪt/', 'La T final a veces casi desaparece.'),
      p('I want to go', '/aɪ wɑːnt tə ɡoʊ/ → /aɪ wɑːnə ɡoʊ/', '“wanna” es informal.'),
      p('I’m going to call', '/aɪm ˈɡoʊɪŋ tə ˈkɔːl/ → /aɪm ɡənə ˈkɔːl/', '“gonna” es informal.')
    ]
  },

  {
    level: 'l5',
    id: 'l5-content-function',
    title: 'Palabras fuertes y ligeras',
    short: 'fuerte/debil',
    goal: 'Entender qué palabras deben destacarse en una frase.',
    child: 'En una frase, algunas palabras llevan el mensaje y otras hacen de andamio. El niño aprende a oír las importantes.',
    rule: 'Las palabras de contenido (sustantivos, verbos, adjetivos, adverbios) suelen llevar acento de frase. Las de función (artículos, preposiciones, auxiliares) van ligeras.',
    notes: [
      'Destaca las palabras que cambian el significado.',
      'No pronuncies todas las palabras con la misma fuerza.',
      'Si suena robótico, casi siempre es por dar fuerza a todo.'
    ],
    practice: [
      p('I want COFFEE.', '/aɪ wɑːnt ˈkɔːfi/', '“want” y “coffee” son fuertes.'),
      p('The BUS is LATE.', '/ðə bʌs ɪz leɪt/', 'Artículo y “is” van suaves.'),
      p('She READS every DAY.', '/ʃiː ˈriːdz ˈevri ˈdeɪ/', 'Verbo y adverbio destacan.'),
      p('We LIVE near the PARK.', '/wiː ˈlɪv nɪr ðə ˈpɑːrk/', '“live” y “park” llevan el mensaje.'),
      p('That was REALLY good.', '/ðæt wəz ˈrɪli ɡʊd/', 'El adjetivo es el centro.')
    ]
  },
  {
    level: 'l5',
    id: 'l5-weak-forms',
    title: 'Formas débiles',
    short: 'formas débiles',
    goal: 'Reducir palabras gramaticales como to, of, for, and, can.',
    child: 'Las palabras pequeñas casi se esconden. El niño oye “cup of coffee” como “cup’v coffee”.',
    rule: 'En habla natural, muchas palabras de función tienen forma débil: to /tə/, of /əv/ o /ə/, for /fər/, and /ən/, can /kən/, have /əv/, do /də/, are /ər/.',
    notes: [
      'La forma débil no es un error: es la pronunciación normal en contexto.',
      'Cuando la palabra tiene énfasis, vuelve a su forma fuerte.',
      'Aprende pares: “I can do it” vs. “Yes, I CAN”.'
    ],
    practice: [
      p('I want to go.', '/aɪ wɑːnt tə ɡoʊ/', 'to suena /tə/.'),
      p('a cup of coffee', '/ə ˈkʌp əv ˈkɑːfi/', 'of es /əv/.'),
      p('bread and butter', '/ˈbred ən ˈbʌtər/', 'and es /ən/.'),
      p('for example', '/fər ɪɡˈzæmpəl/', 'for es débil.'),
      p('I can do it.', '/aɪ kən du ɪt/', 'can es /kən/ cuando no está enfatizada.'),
      p('They are here.', '/ðer hɪr/ o /ðər hɪr/', 'are se reduce.')
    ]
  },
  {
    level: 'l5',
    id: 'l5-contrast-stress',
    title: 'Acento de contraste',
    short: 'énfasis',
    goal: 'Cambiar el significado moviendo el acento.',
    child: 'Si alguien dice “YO lo dije”, entiendes que no fue otra persona. El acento cambia la historia.',
    rule: 'La palabra acentuada señala el contraste: “I didn’t say HE said it” significa que no fue él. El acento puede caer en la palabra nueva o en la que corrige.',
    notes: [
      'En negaciones, acentúa el verbo o el elemento contrastado.',
      'Las palabras sin contraste vuelven a su forma débil.',
      'Practica diciendo la frase con dos acentos distintos.'
    ],
    practice: [
      p('I didn’t say HE said it.', '/aɪ ˈdɪdnt seɪ ˈhiː sed ɪt/', 'No fue él.'),
      p('I didn’t say HE said it.', '/aɪ ˈdɪdnt seɪ hiː ˈsed ɪt/', 'Él no lo dijo, sino que lo repitió.'),
      p('I want TEA, not coffee.', '/aɪ wɑːnt ˈtiː nɑːt ˈkɑːfi/', 'Contrasta tea/coffee.'),
      p('It’s not MY fault.', '/ɪts nɑːt ˈmaɪ fɔːlt/', 'Destaca “my”.'),
      p('We go on MONDAY, not Tuesday.', '/wiː ɡoʊ ɑːn ˈmʌndeɪ nɑːt ˈtuːzdeɪ/', 'Destaca el día correcto.')
    ]
  },
  {
    level: 'l5',
    id: 'l5-thought-groups',
    title: 'Grupos de idea',
    short: 'pausas',
    goal: 'Dividir frases largas en bloques con sentido y no pausar en cualquier sitio.',
    child: 'Un niño respira entre ideas, no entre palabras al azar. Tú harás lo mismo con la mano: cada grupo es un bloque.',
    rule: 'El inglés habla en grupos de idea. Se pausa en límites naturales: después de sujetos largos, antes de conectores y entre elementos de una lista. La pausa no corta una unidad.',
    notes: [
      'No pares entre sujeto y verbo si son cortos: “She / goes” se oye raro.',
      'Usa comas y puntos como señales de pausa.',
      'El ritmo se recupera después de la pausa: vuelve a marcar las palabras fuertes.'
    ],
    practice: [
      p('On Monday / I go to work / at eight.', '/ɑːn ˈmʌndeɪ / aɪ ɡoʊ tə wɜːrk / ət eɪt/', 'Tres bloques, no siete pausas.'),
      p('If you need help / just call me.', '/ɪf juː niːd help / dʒʌst kɔːl miː/', 'Pausa antes del imperativo.'),
      p('After work / we can meet / near the station.', '/ˈæftər wɜːrk / wiː kən miːt / nɪr ðə ˈsteɪʃən/', 'Separa las ideas, no las letras.'),
      p('The problem is / that we have no time.', '/ðə ˈprɑːbləm ɪz / ðæt wiː hæv noʊ taɪm/', 'La pausa prepara la explicación.'),
      p('Please / turn off / the light.', '/pliːz / tɜːrn ɔːf / ðə laɪt/', 'Imperativo claro y cortés.')
    ]
  },
  {
    level: 'l5',
    id: 'l5-weak-vs-strong',
    title: 'Forma fuerte o débil según el contexto',
    short: 'contexto',
    goal: 'Saber cuándo una palabra pequeña debe recuperar su forma completa.',
    child: 'A veces la palabra pequeña se esconde y a otra vez hay que levantar la voz. El contexto decide.',
    rule: 'Las formas débiles son normales, pero con contraste, lentitud o claridad se usan formas fuertes: “to” puede ser /tə/ o /tuː/; “for” puede ser /fər/ o /fɔːr/.',
    notes: [
      'No hay una forma “correcta” única; depende de la función.',
      'Si quieres que te entiendan, alarga ligeramente la palabra.',
      'Escucha la frase: la posición y el énfasis eligen la forma.'
    ],
    practice: [
      p('I’m going to the store.', '/aɪm ɡoʊɪŋ tə ðə stɔːr/', 'to y the van débiles.'),
      p('Come to me!', '/ˈkʌm tuː miː/', 'to se alarga antes de una palabra enfatizada.'),
      p('Who is it for?', '/huː ɪz ɪt fɔːr/', 'for puede mantenerse fuerte al final.'),
      p('It’s for you.', '/ɪts fər juː/', 'for va débil antes de la palabra fuerte.'),
      p('Are you coming?', '/ˈɑːr juː ˈkʌmɪŋ/ o /ər juː ˈkʌmɪŋ/', 'Depende del énfasis y acento.')
    ]
  }
];
