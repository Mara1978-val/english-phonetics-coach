// Material de fonética creado a partir de los vídeos recomendados.
// Cada lección guarda el id del vídeo que la inspira y se muestra enlazada a él.
import { p } from './helpers.js';

export const videoLabLessons = [
  // ---------- BÁSICO ----------
  {
    level: 'l1',
    id: 'l1-video-ipa-chart',
    title: 'La tabla fonética de Marcus Carter',
    short: 'tabla IPA',
    video: 'JuFBtVFbtkA',
    goal: 'Leer los símbolos IPA de la tabla y reconocerlos en palabras sencillas.',
    child: 'Cada sonido tiene su propia foto con nombre. El alfabeto fonético es un álbum de fotos de la boca: mira la foto, no la letra.',
    rule: 'Un símbolo IPA representa siempre el mismo sonido: /ʃ/ es el sonido de “ship”, tanto si se escribe sh, ti o ci. Por eso las barras / / no son letras, son sonidos.',
    notes: [
      'El vídeo de Marcus Carter recorre la tabla entera: míralo una vez antes de practicar.',
      'Cuando escuches un símbolo, piensa en la boca: labios, lengua, dientes y aire.',
      'Si un símbolo te suena raro, vuelve al vídeo y pausa en ese punto.'
    ],
    practice: [
      p('ship', '/ʃɪp/', 'La /ʃ/ no existe como letra en español.'),
      p('cat', '/kæt/', 'La /æ/ es la A abierta de “cat”.'),
      p('this', '/ðɪs/', 'La /ð/ vibra entre los dientes.'),
      p('measure', '/ˈmeʒər/', 'La /ʒ/ es como una /ʃ/ sonora.'),
      p('red', '/red/', 'La /r/ inglesa no es la erre española.'),
      p('three', '/θriː/', 'Dos sonidos difíciles juntos: /θ/ + /r/.'),
      p('go', '/ɡoʊ/', 'Diptongo: la boca se mueve dentro de la vocal.')
    ]
  },
  {
    level: 'l1',
    id: 'l1-video-consonant-places',
    title: 'Consonantes: dónde pone la boca',
    short: 'puntos de articulación',
    video: 'RJnQaCW2FjE',
    goal: 'Asociar cada consonante con el lugar de la boca donde se produce.',
    child: 'Los sonidos se hacen en sitios distintos: con los labios, con la lengua detrás de los dientes, entre los dientes... Cambia el sitio y cambia la palabra.',
    rule: 'Las consonantes se clasifican por dónde y cómo se hacen: /p b m/ con los labios, /t d n/ con la punta de la lengua, /θ ð/ entre los dientes y /ʃ ʒ tʃ dʒ/ en el palacio. Empareja el sonido con su sitio, no con la letra.',
    notes: [
      'Pon la mano delante de la boca: /p/ empuja aire, /b/ no tanto.',
      'Para /θ/ y /ð/, saca apenas la punta de la lengua entre los dientes.',
      'Exagera el movimiento primero; después reduce la boca gradualmente.'
    ],
    practice: [
      p('pat', '/pæt/', 'Labios cerrados que se abren con aire.'),
      p('bat', '/bæt/', 'Igual sitio, pero sonoro.'),
      p('fan', '/fæn/', 'Diente sobre labio, aire continuo.'),
      p('van', '/væn/', 'Igual sitio, pero con vibración en la garganta.'),
      p('thin', '/θɪn/', 'Lengua entre dientes, sin vibrar.'),
      p('then', '/ðen/', 'Mismo sitio, con vibración.'),
      p('ship', '/ʃɪp/', 'Lengua cerca del palacio, labios redondos.'),
      p('jump', '/dʒʌmp/', 'El /dʒ/ combina lengua y palacio.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-video-vowel-chart',
    title: 'El gráfico de vocales de Hadar',
    short: 'vocales IPA',
    video: '9E6F57s-V7U',
    goal: 'Situar las vocales inglesas en el gráfico IPA y oír la diferencia entre tensas y relajadas.',
    child: 'Las vocales son como colores: parecen parecidas, pero no lo son. El gráfico las ordena según la boca: arriba/abajo y delante/detrás.',
    rule: 'Las vocales tensas son largas y la boca se mueve: /iː/ en “see”, /uː/ en “food”. Las relajadas son cortas y la boca descansa: /ɪ/ en “sit”, /ʊ/ en “good”. El diptongo empieza en un punto y termina en otro: /oʊ/ en “go”.',
    notes: [
      'El vídeo de Hadar muestra el gráfico y ofrece un PDF: úsalo como mapa.',
      'Para /iː/, sonríe; para /ɪ/, relaja la mandíbula.',
      'Alarga la vocal tensa dos cuentas y acorta la relajada a una.'
    ],
    practice: [
      p('see', '/siː/', '/iː/ tensa y larga.'),
      p('sit', '/sɪt/', '/ɪ/ relajada y corta.'),
      p('red', '/red/', '/ɛ/ abierta y corta.'),
      p('cat', '/kæt/', '/æ/ muy abierta.'),
      p('cup', '/kʌp/', '/ʌ/ corta y centrada.'),
      p('go', '/ɡoʊ/', 'Diptongo /oʊ/ con movimiento.'),
      p('daughter', '/ˈdɔːtər/', 'En americano suele ser /ˈdɔtər/.'),
      p('now', '/naʊ/', 'Diptongo /aʊ/: de abierto a redondo.')
    ]
  },
  {
    level: 'l2',
    id: 'l2-video-schwa-sentences',
    title: 'La schwa dentro de frases',
    short: 'schwa en frase',
    video: 'kjVp_xr0WR0',
    goal: 'Encontrar la schwa /ə/ en palabras y frases, y pronunciarla corta y sin fuerza.',
    child: 'La schwa es la vocal perezosa: no abre la boca, no se esfuerza y casi se oye como un “eh” muy corto. Está en las palabras que no importan tanto.',
    rule: 'La schwa /ə/ es la vocal de las sílabas sin acento: “about” /əˈbaʊt/, “pencil” /ˈpensəl/. En frases, las palabras pequeñas también se reducen: “a cup of tea” /ə ˈkʌp əv ˈtiː/. Si la alargas, la frase suena pesada.',
    notes: [
      'El vídeo de mmmEnglish explica por qué es el sonido más común del inglés.',
      'Marca con un punto las palabras débiles antes de leer la frase.',
      'La schwa no se escribe: depende del acento, no de la letra.'
    ],
    practice: [
      p('about the world', '/əˈbaʊt ðə ˈwɜːrld/', '“about” y “the” son débiles.'),
      p('a cup of tea', '/ə ˈkʌp əv ˈtiː/', 'Dos schwas en una frase cortísima.'),
      p('a photograph', '/ə ˈfoʊtəɡræf/', 'El acento cambia dentro de la familia de palabras.'),
      p('today', '/təˈdeɪ/', 'La primera sílaba se reduce.'),
      p('pencil', '/ˈpensəl/', 'La terminación -cil suena /səl/.'),
      p('I don’t know', '/aɪ ˈdoʊn noʊ/', '“don’t” pierde la T y se acorta.')
    ]
  },
  {
    level: 'l3',
    id: 'l3-video-bbc-th',
    title: 'TH: la lengua entre los dientes',
    short: 'sonidos TH',
    video: 'x6Pdp8GBwTM',
    goal: 'Producir /θ/ y /ð/ con la lengua entre los dientes, sin sustituirlos por /t/ o /d/.',
    child: 'Saca la punta de la lengua un poquito y sopla. Si notas cosquillas en la lengua, vas bien: ese es el sonido inglés que no tenemos en español.',
    rule: 'En /θ/ (“think”) y /ð/ (“this”) la punta de la lengua está entre los dientes. /θ/ es sordo (no vibra) y /ð/ es sonoro (vibra). Sustituirlos por /t/ o /d/ cambia la palabra.',
    notes: [
      'La BBC muestra la posición de cerca en el vídeo: cópiala delante de un espejo.',
      'Empieza con la lengua visible; luego escóndela poco a poco.',
      'Si te sale /t/, aprieta los dientes con suavidad y vuelve a soplar.'
    ],
    practice: [
      p('think', '/θɪŋk/', 'Sordo: sin vibración.'),
      p('three', '/θriː/', 'Sordo seguido de /r/.'),
      p('this', '/ðɪs/', 'Sonoro: la lengua vibra.'),
      p('mother', '/ˈmʌðər/', 'Sonoro en posición media.'),
      p('the other day', '/ði ˈʌðər deɪ/', 'Dos TH en una frase frecuente.'),
      p('I think so', '/aɪ ˈθɪŋk soʊ/', 'Frase útil para opinar.')
    ]
  },

  // ---------- MEDIO ----------
  {
    level: 'l4',
    id: 'l4-video-three-links',
    title: 'Los tres enlaces de Oxford',
    short: 'tres enlaces',
    video: 'nbnRm_3_QKU',
    goal: 'Aplicar los tres tipos de enlace para que las palabras suenen unidas.',
    child: 'El inglés no dice las palabras como ladrillos separados: las pega con cemento. Hay tres pegamentos distintos según los sonidos que se tocan.',
    rule: 'Consonante + vocal: la consonante final se une a la siguiente (“turn off” → /tɜːr nɔːf/). Consonante + consonante: el final se suaviza (“big girl” → /bɪɡ ɡɜːrl/). Vocal + vocal: aparece un puente /j/, /w/ o /r/ (“go on” → /ɡoʊ wɔːn/).',
    notes: [
      'El vídeo de Oxford Online English tiene ejemplos lentos y rápidos.',
      'Primero lee las dos palabras separadas; después únelas sin pausa.',
      'El puente /j/ va después de vocales frontales como /i/; el /w/, después de redondas como /oʊ/.'
    ],
    practice: [
      p('turn off', '/tɜːr nɔːf/', 'La /n/ se va con “off”.'),
      p('big girl', '/bɪɡ ɡɜːrl/', 'La /ɡ/ final se suaviza.'),
      p('go on', '/ɡoʊ wɔːn/', 'Puente /w/ entre vocales.'),
      p('see it', '/siː jɪt/', 'Puente /j/ entre vocales.'),
      p('come in', '/kʌm ɪn/', 'La /m/ inicia la sílaba siguiente.'),
      p('a lot of it', '/ə ˈlɑː də vɪt/', 'Tres enlaces seguidos: muy nativo.')
    ]
  },
  {
    level: 'l5',
    id: 'l5-video-weak-forms',
    title: 'Formas débiles con Billie English',
    short: 'formas débiles',
    video: 'ZfAT7azqfos',
    goal: 'Reducir las palabras gramaticales cuando no llevan el acento de la frase.',
    child: 'Algunas palabras son como ayudantes: no hacen ruido, ayudan a las importantes. Por eso se encogen y casi desaparecen.',
    rule: 'Las palabras gramaticales tienen forma fuerte y débil: can /kæn/ → /kən/, for /fɔːr/ → /fər/, have /hæv/ → /həv/, you /juː/ → /jə/. Usa la débil cuando la palabra no es el foco; usa la fuerte al final o al contrastar.',
    notes: [
      'El vídeo de Billie English termina con un test: hazlo en voz alta.',
      'Compara “I CAN go” (foco) con “I can GO” (débil).',
      'La forma reducida no es un error: es habla natural.'
    ],
    practice: [
      p('I can go', '/aɪ kən ɡoʊ/', '“can” débil: /kən/.'),
      p('I can’t go', '/aɪ kænt ɡoʊ/', '“can’t” conserva la vocal fuerte.'),
      p('for you', '/fər juː/', '“for” se reduce a /fər/.'),
      p('Have you been?', '/həv jə bɪn/', '“have” y “you” son débiles.'),
      p('What do you want?', '/ˈwʌd jə ˈwɑːnt/', '“do you” suena /dʒə/ o /də jə/.'),
      p('I’ll be there', '/aɪl bi ðer/', '“will” se pega al pronombre.')
    ]
  },
  {
    level: 'l6',
    id: 'l6-video-question-tone',
    title: 'Tono de preguntas y listas',
    short: 'entonación',
    video: 'mxKPb6wU1vU',
    goal: 'Elegir tono descendente en afirmaciones y preguntas WH, y ascendente en preguntas sí/no y listas.',
    child: 'La voz dibuja una línea: baja cuando ya sabes la respuesta, sube cuando preguntas algo que no sabes. En una lista, sube en cada cosa y baja al terminar.',
    rule: 'La voz baja al final de las afirmaciones y de las preguntas con WH (“Where do you live?”). Suele subir en preguntas de sí/no (“Are you ready?”). En listas, el tono sube en cada elemento y baja en el último.',
    notes: [
      'El vídeo de Pronunciation with Emma muestra todos los casos con ejemplos.',
      'Dibuja la línea con la mano mientras hablas: arriba o abajo.',
      'Un tono ascendente en una afirmación suena a duda; úsalo con intención.'
    ],
    practice: [
      p('Are you ready?', '/ɑːr jə ˈredi/', 'Sí/no: la voz sube al final.'),
      p('Where do you live?', '/wer də jə ˈlɪv/', 'WH: la voz baja al final.'),
      p('Coffee, tea, or juice?', '/ˈkɔːfi ti ɔːr dʒuːs/', 'Lista: sube, sube, baja.'),
      p('You’re coming, aren’t you?', '/jər ˈkʌmɪŋ ˌɑːrnt juː/', 'Question tag: sube si pides confirmación.'),
      p('Really?', '/ˈrɪli/', 'Sorpresa: tono alto y subida.'),
      p('I’m fine, thanks.', '/aɪm faɪn θæŋks/', 'Afirmación: bajada final.')
    ]
  },

  // ---------- AVANZADO ----------
  {
    level: 'l10',
    id: 'l10-video-assimilation-j',
    title: 'Asimilación con Y y nasales',
    short: 'asimilación /j/',
    video: 'Nbp--6rPq0Q',
    goal: 'Aplicar la asimilación de /t/ y /d/ ante /j/ y la adaptación de la nasal en frases rápidas.',
    child: 'Cuando dos sonidos se tropiezan, uno se disfraza un poco para que la boca no tenga que dar un giro raro. Es una curva suave, no un error.',
    rule: 'En habla conectada, /t/ + /j/ tiende a /tʃ/ (“don’t you” → /ˈdoʊntʃə/) y /d/ + /j/ a /dʒ/ (“did you” → /ˈdɪdʒə/). La /n/ también se adapta a la consonante siguiente: “in case” /ɪm keɪs/.',
    notes: [
      'La clase de Emma repasa asimilación con /j/ y con finales -t, -d, -n.',
      'Pronuncia primero los dos sonidos por separado y luego deslízalos.',
      'La forma cuidada sigue siendo válida: puedes alternar según la situación.'
    ],
    practice: [
      p('don’t you', '/ˈdoʊntʃə/', 'T + Y se funden en /tʃ/.'),
      p('did you', '/ˈdɪdʒə/', 'D + Y se funden en /dʒ/.'),
      p('next year', '/ˈnekʃ jɪr/', 'La T se prepara para la Y.'),
      p('in case', '/ɪm keɪs/', 'La N se vuelve /m/ antes de /k/.'),
      p('What did you say?', '/ˈwʌd ˌdɪdʒə ˈseɪ/', 'Dos reducciones en una frase.'),
      p('Would you like...?', '/ˈwʊdʒə laɪk/', 'Muy frecuente para ofrecer algo.')
    ]
  },
  {
    level: 'l10',
    id: 'l10-video-elision-h',
    title: 'Elisión de H, T y D',
    short: 'elisión real',
    video: 'p1reZ75Dn8c',
    goal: 'Reconocer y producir sonidos que desaparecen en grupos frecuentes de habla rápida.',
    child: 'A veces el inglés se salta una letra para ir más rápido, como cuando en español dices “pa’ luego”. La palabra sigue siendo la misma.',
    rule: 'La /h/ de los pronombres débiles desaparece (“give him” → /ˈɡɪv ɪm/). Las consonantes /t/ y /d/ entre otras consonantes se simplifican (“last night” → /læs(t) naɪt/, “just do it” → /dʒʌs du ɪt/).',
    notes: [
      'El vídeo de Oxford Online English muestra elisión en frases completas.',
      'La omisión ocurre en habla rápida e informal; en habla clara puedes pronunciarlo todo.',
      'Escucha primero y decide qué sonido ha desaparecido antes de repetir.'
    ],
    practice: [
      p('give him', '/ˈɡɪv ɪm/', 'La H de “him” se cae.'),
      p('last night', '/læs(t) naɪt/', 'La T se simplifica entre /s/ y /n/.'),
      p('just do it', '/dʒʌs du ɪt/', 'Otra T que desaparece.'),
      p('let me', '/ˈlemi/', '“let me” se dice casi como “lemmy”.'),
      p('I used to', '/aɪ ˈjuːstə/', '“used to” se reduce a una pieza.'),
      p('he’s been working', '/hiːz bɪn ˈwɜːrkɪŋ/', '“been” queda corta y débil.')
    ]
  },
  {
    level: 'l11',
    id: 'l11-video-shadowing',
    title: 'Rutina de shadowing con JForrest',
    short: 'shadowing',
    video: 'xzfd55HiyWE',
    goal: 'Seguir una voz nativa casi al mismo tiempo, copiando ritmo, pausas y entonación.',
    child: 'Es como cantar a la vez que la radio: no esperas a que termine, vas justo detrás. Al principio te tropezarás; poco a poco tu boca aprende el camino.',
    rule: 'El shadowing consiste en hablar 0,5–1 segundo detrás del modelo, al mismo tiempo. No traduzcas ni pienses en letras: copia el todo (sonido, ritmo, pausas, fuerza y emoción).',
    notes: [
      'El vídeo de JForrest tiene 300 frases ordenadas por nivel.',
      'Escucha una vez sin hablar; repite la segunda vez en voz alta.',
      'Si una frase se te atraganta, córtala en dos y vuelve a unirla.',
      'Grábate una vez al día: notarás el ritmo antes que los sonidos.'
    ],
    practice: [
      p('I’m on my way.', '/aɪm ɑːn maɪ weɪ/', 'Empieza con frases cortas y ritmo claro.'),
      p('Could you say that again, please?', '/kəd jə seɪ ðæt əˈɡen pliːz/', '“could you” se reduce mucho.'),
      p('I’d love to, but I’m a bit busy.', '/aɪd lʌv tə bət aɪm ə bɪt ˈbɪzi/', 'Copia la pausa después de “to”.'),
      p('Let’s grab a coffee after work.', '/lets ɡræb ə ˈkɔːfi ˈæftər wɜːrk/', 'Separa “grab a” y “after work”.'),
      p('I’ll give you a call tomorrow.', '/aɪl ɡɪv jə ə kɔːl təˈmɑːroʊ/', 'El foco está en “call”.'),
      p('That sounds like a good idea.', '/ðæt saʊndz laɪk ə ɡʊd aɪˈdiːə/', 'Termina con tono descendente.')
    ]
  }
];
