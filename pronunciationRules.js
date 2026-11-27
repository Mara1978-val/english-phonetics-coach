import { p } from './content/helpers.js';

export const tiers = [
  {
    id: 'basico',
    number: 1,
    title: 'Básico',
    subtitle: 'Sonido, boca y primeras reglas',
    description: 'Aprende a oír y producir los sonidos, agruparlos en sílabas y no pronunciar letras de más.'
  },
  {
    id: 'medio',
    number: 2,
    title: 'Medio',
    subtitle: 'Palabras dentro de frases',
    description: 'Conecta palabras, cambia la fuerza de las vocales y controla ritmo, enlaces e entonación.'
  },
  {
    id: 'avanzado',
    number: 3,
    title: 'Avanzado',
    subtitle: 'Habla nativa y matices',
    description: 'Domina asimilación, elisión, T/R/L reales, reducciones y las decisiones de tono que hacen natural una frase.'
  }
];

export const pronunciationRules = [
  // ————— BÁSICO —————
  {
    tier: 'basico',
    title: 'Sonido ≠ letra',
    statement: 'Una letra puede representar varios sonidos y un sonido puede escribirse de varias formas. Aprende la palabra por su sonido, no deletreándola.',
    examples: [p('cat', '/kæt/', 'c = /k/.'), p('city', '/sɪti/', 'c = /s/.')]
  },
  {
    tier: 'basico',
    title: 'Vocales frente a consonantes',
    statement: 'Cada sílaba necesita una vocal. Las consonantes acompañan; la vocal es el corazón del trozo.',
    examples: [p('banana', '/bəˈnænə/', '3 vocales → 3 sílabas.'), p('strength', '/streŋθ/', '1 vocal → 1 sílaba.')]
  },
  {
    tier: 'basico',
    title: 'Sonora frente a sorda',
    statement: 'Coloca la mano en la garganta. En las sonoras vibra; en las sordas solo sale aire.',
    examples: [p('pat — bat', '/pæt/ — /bæt/', 'Misma estructura, distinta vibración.'), p('leaf — leave', '/liːf/ — /liːv/', 'F sorda, V sonora.')]
  },
  {
    tier: 'basico',
    title: 'Aspiración de p, t y k',
    statement: 'Al inicio de palabra acentuada, /p, t, k/ suelen llevar un pequeño soplo. No añadas una vocal después.',
    examples: [p('pin', '/pʰɪn/', 'Soplo inicial normal.'), p('spill', '/spɪl/', 'Tras S hay menos aspiración.')]
  },
  {
    tier: 'basico',
    title: 'No inventes vocales',
    statement: 'Las consonantes inglesas se juntan sin “ayudas”. “Stop” no es “estop” y “help” no es “jelpe”.',
    examples: [p('stop', '/stɑːp/', 'Empieza en grupo /st/.'), p('milk', '/mɪlk/', 'Termina en /lks/, sin vocal extra.')]
  },
  {
    tier: 'basico',
    title: 'E muda',
    statement: 'La e final a menudo no suena y hace larga la vocal anterior: CVCe.',
    examples: [p('cap — cape', '/kæp/ — /keɪp/', 'La e cambia la vocal.'), p('hop — hope', '/hɑːp/ — /hoʊp/', 'Patrón mágico.')]
  },
  {
    tier: 'basico',
    title: 'Equipos vocálicos',
    statement: 'Dos vocales juntas suelen formar un solo sonido: ee, ea, ai, oa, ou, oi.',
    examples: [p('rain', '/reɪn/', 'ai = /eɪ/.'), p('boat', '/boʊt/', 'oa = /oʊ/.')]
  },
  {
    tier: 'basico',
    title: 'Digrafos consonánticos',
    statement: 'Dos consonantes pueden representar un sonido nuevo: th, sh, ch, ph, ng.',
    examples: [p('ship — chip', '/ʃɪp/ — /tʃɪp/', 'sh ≠ ch.'), p('think — this', '/θɪŋk/ — /ðɪs/', 'th sorda ≠ th sonora.')]
  },
  {
    tier: 'basico',
    title: 'Vocales cortas y largas',
    statement: 'La longitud no es solo “más rápido o más lento”: cambia la calidad de la vocal.',
    examples: [p('sit — seat', '/sɪt/ — /siːt/', 'Corta relajada vs. larga tensa.'), p('foot — food', '/fʊd/ — /fuːd/', 'La escritura “oo” engaña.')]
  },
  {
    tier: 'basico',
    title: 'Schwa: la vocal que se esconde',
    statement: 'Las sílabas sin acento suelen perder su vocal y volverse /ə/. Es el secreto del inglés hablado.',
    examples: [p('about', '/əˈbaʊt/', 'La A inicial es schwa.'), p('banana', '/bəˈnænə/', 'Dos schwas alrededor de la vocal fuerte.')]
  },
  {
    tier: 'basico',
    title: 'Acento de sílaba',
    statement: 'Marca una sílaba fuerte y deja las otras ligeras. Si todas son fuertes, la palabra suena robótica.',
    examples: [p('BA-nana', '/bəˈnænə/', 'Acento en la 2.ª.'), p('im-por-TANT', '/ɪmˈpɔːrtənt/', 'Acento al final.')]
  },
  {
    tier: 'basico',
    title: 'a / an por sonido',
    statement: 'Se decide con el PRIMER SONIDO, no con la primera letra.',
    examples: [p('an hour', '/ən ˈaʊər/', 'h muda.'), p('a university', '/ə ˌjuːnɪˈvɜːrsəti/', 'empieza con /j/.')]
  },
  {
    tier: 'basico',
    title: 'the tiene dos formas',
    statement: 'Antes de consonante /ðə/; antes de vocal /ði/; la forma fuerte /ðiː/ sirve para enfatizar.',
    examples: [p('the car', '/ðə kɑːr/', 'forma débil.'), p('the end', '/ði end/', 'enlace con vocal.')]
  },
  {
    tier: 'basico',
    title: 'Plurales: /s/, /z/ o /ɪz/',
    statement: 'La terminación -s depende del sonido anterior: sordo → /s/, sonoro → /z/, sibilante → /ɪz/.',
    examples: [p('cats — dogs', '/kæts/ — /dɔɡz/', 'sorda vs. sonora.'), p('buses', '/ˈbʌsɪz/', 'sibilante añade sílaba.')]
  },

  // ————— MEDIO —————
  {
    tier: 'medio',
    title: 'Regla de pares de sílabas',
    statement: 'En muchos sustantivos de 2 sílabas el acento va al principio y en verbos a la segunda; hay excepciones y derivaciones.',
    examples: [p('REcord — reCORD', '/ˈrekərd/ — /rɪˈkɔːrd/', 'nombre vs. verbo.'), p('PREsent — preSENT', '/ˈprezənt/ — /prɪˈzent/', 'otro par.')]
  },
  {
    tier: 'medio',
    title: 'Recorte ante consonante sorda',
    statement: 'La vocal es más corta antes de /p, t, k, f, θ, s/ que antes de su equivalente sonora. Es una regla de ritmo real.',
    examples: [p('leave — leaf', '/liːv/ — /liːf/', 'leaf es más corta.'), p('bed — bet', '/bed/ — /bet/', 'bet es más corta.')]
  },
  {
    tier: 'medio',
    title: 'Largo ante consonante sonora',
    statement: 'La vocal se alarga antes de /b, d, g, v, ð, z, ʒ, dʒ, m, n, l, r/; el oído nativo percibe esa duración.',
    examples: [p('bad', '/bæːd/', 'A larga.'), p('bat', '/bæt/', 'A más corta.')]
  },
  {
    tier: 'medio',
    title: 'Enlace consonante + vocal',
    statement: 'La consonante final viaja a la vocal siguiente: no pares entre palabras si forman una unidad.',
    examples: [p('think about it', '/ˈθɪŋk əˈbaʊt ɪt/', 'K se une a A.'), p('not at all', '/nɑːt əˈtɔːl/', 'T se une a A.')]
  },
  {
    tier: 'medio',
    title: 'Enlace vocal + vocal',
    statement: 'Después de /iː/ enlaza una /j/; después de /uː/, una /w/; después de R, una /r/.',
    examples: [p('say it', '/ˈseɪ.jɪt/', 'Puente /j/.'), p('do it', '/ˈduː.wɪt/', 'Puente /w/.')]
  },
  {
    tier: 'medio',
    title: 'Formas débiles',
    statement: 'Las palabras de función se reducen en habla natural: to /tə/, of /əv/, and /ən/, can /kən/, for /fər/.',
    examples: [p('a cup of coffee', '/ə ˈkʌp əv ˈkɑːfi/', 'of es /əv/.'), p('bread and butter', '/ˈbred ən ˈbʌtər/', 'and es /ən/.')]
  },
  {
    tier: 'medio',
    title: 'Contracciones',
    statement: 'Las contracciones se pronuncian como una sola pieza y sostienen el ritmo del inglés hablado.',
    examples: [p('I’m here.', '/aɪm hɪr/', 'una pieza.'), p('don’t worry', '/ˈdoʊnt ˈwɜːri/', 'la T final se une.')]
  },
  {
    tier: 'medio',
    title: 'Ritmo acentuado',
    statement: 'Las palabras de contenido llevan el acento; las de función pasan ligeras. El tiempo entre golpes fuertes es más o menos regular.',
    examples: [p('I want a COFFEE', '/aɪ ˈwɑːnt ə ˈkɔːfi/', 'contenidos fuertes.'), p('The bus is LATE', '/ðə bʌs ɪz leɪt/', 'artículo y auxiliar débiles.')]
  },
  {
    tier: 'medio',
    title: 'Grupos de idea',
    statement: 'Las pausas van en límites de sentido: conectores, comas, finales de cláusula. Una pausa interna rompe la unidad.',
    examples: [p('On Monday, / I go to work / at eight.', '/ɑːn ˈmʌndeɪ / aɪ ɡoʊ tə wɜːrk / ət eɪt/', '3 bloques.'), p('If you need help, / call me.', '/ɪf juː niːd help / kɔːl miː/', 'condición + resultado.')]
  },
  {
    tier: 'medio',
    title: 'Acento de contraste',
    statement: 'Acentúa la palabra que corrige, contradice o presenta información nueva.',
    examples: [p('I want TEA, not coffee.', '/aɪ wɑːnt ˈtiː nɑːt ˈkɑːfi/', 'contraste.'), p('It was MY fault.', '/ɪt wəz ˈmaɪ fɔːlt/', 'énfasis.')]
  },
  {
    tier: 'medio',
    title: 'Entonación de pregunta',
    statement: 'Sí/no suele subir; WH suele bajar. La subida final señala que esperas respuesta.',
    examples: [p('Do you speak English?', '/duː juː spiːk ˈɪŋɡlɪʃ/', 'sube al final.'), p('Where do you live?', '/wer də juː lɪv/', 'cae al final.')]
  },
  {
    tier: 'medio',
    title: 'Elisión básica',
    statement: 'Algunas T finales desaparecen entre consonantes para facilitar el habla.',
    examples: [p('last night', '/læs(t) naɪt/', 'T opcional.'), p('just do it', '/dʒʌs du ɪt/', 'T final suavizada.')]
  },
  {
    tier: 'medio',
    title: 'Reducciones informales',
    statement: 'En conversación relajada, going to → gonna, want to → wanna. Úsalas según contexto.',
    examples: [p('I’m gonna go.', '/aɪm ɡənə ɡoʊ/', 'informal.'), p('Do you wanna come?', '/də juː ˈwɑːnə kʌm/', 'informal.')]
  },

  // ————— AVANZADO —————
  {
    tier: 'avanzado',
    title: 'Asimilación /t, d/ + /j/',
    statement: 'En frases encadenadas, T + Y puede volverse /tʃ/ y D + Y /dʒ/.',
    examples: [p('don’t you', '/ˈdoʊntʃə/', 't + y → tʃ.'), p('did you', '/ˈdɪdʒə/', 'd + y → dʒ.')]
  },
  {
    tier: 'avanzado',
    title: 'Asimilación nasal',
    statement: 'Una nasal cambia su punto de articulación para preparar el siguiente sonido.',
    examples: [p('in case', '/ɪn keɪs/ → /ɪm keɪs/', 'n antes de k → m.'), p('ten beds', '/ten bedz/ → /tem bedz/', 'n antes de b → m.')]
  },
  {
    tier: 'avanzado',
    title: 'Elisión en grupos difíciles',
    statement: 'Cuando tres consonantes se juntan, una puede debilitarse u omitirse sin perder significado.',
    examples: [p('exactly', '/ɪɡˈzæktli/ → /ɪɡˈzækli/', 't puede omitirse.'), p('handbag', '/ˈhændbæɡ/ → /ˈhænbæɡ/', 'd frecuentemente débil.')]
  },
  {
    tier: 'avanzado',
    title: 'Flap T americana',
    statement: 'Entre vocales, la T de muchos acentos americanos se vuelve una vibrante suave /ɾ/.',
    examples: [p('water', '/ˈwɔːɾər/', 'T → flap.'), p('city', '/ˈsɪɾi/', 'T interna.')]
  },
  {
    tier: 'avanzado',
    title: 'Oclusiva glotal',
    statement: 'Muchos acentos británicos y otros usan [ʔ] para T: el aire se corta en la garganta.',
    examples: [p('bottle', '/ˈbɒʔl̩/', 'glotal.'), p('get out', '/ˈɡeʔ aʊt/', 'T final glotal.')]
  },
  {
    tier: 'avanzado',
    title: 'L oscura y silábica',
    statement: 'La L final o presilábica se articula con la parte posterior de la lengua y puede formar su propia sílaba.',
    examples: [p('people', '/ˈpiːpəl/', 'L oscura.'), p('bottle', '/ˈbɑːtəl̩/', 'L silábica.')]
  },
  {
    tier: 'avanzado',
    title: 'H débil en pronombres',
    statement: 'En habla rápida y no muy formal, la H de he, his, her, have puede reducirse u omitirse.',
    examples: [p('tell him', '/ˈtel hɪm/ → /ˈtel ɪm/', 'H omitida.'), p('her idea', '/hər aɪˈdiːə/ → /ər aɪˈdiːə/', 'forma ligera.')]
  },
  {
    tier: 'avanzado',
    title: 'R de enlace e intrusiva',
    statement: 'En acentos no róticos, la R aparece entre vocal final y vocal siguiente: far away, law and order.',
    examples: [p('far away', '/fɑːr əˈweɪ/', 'linking R.'), p('law and order', '/ˌlɔːr ən ˈɔːrdər/', 'intrusive R.')]
  },
  {
    tier: 'avanzado',
    title: 'Reducción y ritmo en habla rápida',
    statement: 'A mayor velocidad, las vocales no acentuadas se acercan a schwa y algunas consonantes se debilitan.',
    examples: [p('photograph', '/ˈfoʊtəɡræf/', 'vocal clara.'), p('photography', '/fəˈtɑːɡrəfi/', 'el acento se desplaza y otra vocal se reduce.')]
  },
  {
    tier: 'avanzado',
    title: 'Núcleo y cola',
    statement: 'El acento nuclear marca la sílaba más nueva; la cola lleva el movimiento final del tono.',
    examples: [p('I did IT.', '/aɪ ˈdɪd ˈɪt/', 'caída: certeza.'), p('You did WHAT?', '/juː dɪd ˈwɑːt/', 'subida: sorpresa.')]
  },
  {
    tier: 'avanzado',
    title: 'Información nueva y conocida',
    statement: 'Destaca lo nuevo; reduce lo que ya está en el contexto. Eso crea el pulso natural del discurso.',
    examples: [p('The NEW one is better.', '/ðə ˈnuː wʌn ɪz ˈbetər/', 'nuevo fuerte.'), p('I already TOLD you.', '/aɪ ɔːlˈredi ˈtoʊld juː/', 'foco informativo.')]
  },
  {
    tier: 'avanzado',
    title: 'Movimientos de tono combinados',
    statement: 'Además de subir y bajar, hay caída-subida (reserva) y subida-caída (énfasis o sorpresa fuerte).',
    examples: [p('It’s good…', '/ɪts ˈɡʊd ↓↑/', 'caída-subida: “pero…”.'), p('REALLY?', '/ˈriːəli ↓/', 'subida-caída: sorpresa.')]
  },
  {
    tier: 'avanzado',
    title: 'Acentos: variantes, no errores',
    statement: 'GA y UK cambian R, vocales y T, pero mantienen contraste y significado. Elige un modelo y reconoce el otro.',
    examples: [p('dance', '/dæns/ (GA) — /dɑːns/ (UK)', 'misma palabra.'), p('hot', '/hɑːt/ (GA) — /hɒt/ (UK)', 'variantes válidas.')]
  },
  {
    tier: 'avanzado',
    title: 'Alófono no es fonema',
    statement: 'La T de “water” puede ser /ɾ/, [ʔ] o /t/ según contexto y acento: son variantes de un mismo sonido, no letras distintas.',
    examples: [p('writer', '/ˈraɪɾər/', 'flap en GA.'), p('right', '/raɪt/', 'T clara antes de grupo.')]
  },
  {
    tier: 'avanzado',
    title: 'Shadowing con retraso',
    statement: 'Para automatizar todas las reglas, repite 0,5–1 segundo detrás del modelo: copia ritmo primero y sonido después.',
    examples: [p('I’ll get back to you soon.', '/aɪl ɡet ˈbæk tə juː suːn/', 'bloques cortos.'), p('That’s exactly what I meant.', '/ðæts ɪɡˈzæktli wɑːt aɪ ˈment/', 'núcleo claro.')]
  },

  // ————— REGLAS CREADAS A PARTIR DE LOS VÍDEOS —————
  {
    tier: 'basico',
    title: 'Un símbolo IPA, un sonido',
    statement: 'El símbolo IPA no depende de la letra: /ʃ/ es siempre el sonido de “ship”, escrito sh, ti o ci. Aprende la foto del sonido, no la letra.',
    examples: [p('ship', '/ʃɪp/', 'sh = /ʃ/.'), p('nation', '/ˈneɪʃən/', 'ti también = /ʃ/.')]
  },
  {
    tier: 'basico',
    title: 'Consonantes: dónde y cómo',
    statement: 'Cada consonante se define por el lugar de la boca y por si vibra o no: labios (/p b m/), punta de la lengua (/t d n/), entre dientes (/θ ð/) y palacio (/ʃ ʒ tʃ dʒ/).',
    examples: [p('thin', '/θɪn/', 'lengua entre dientes, sin vibrar.'), p('then', '/ðen/', 'mismo sitio, con vibración.')]
  },
  {
    tier: 'basico',
    title: 'El gráfico de vocales',
    statement: 'Las vocales tensas (/iː/, /uː/) son largas y la boca se mueve; las relajadas (/ɪ/, /ʊ/) son cortas y la boca descansa. Los diptongos viajan de un punto a otro.',
    examples: [p('see', '/siː/', 'tensa y larga.'), p('sit', '/sɪt/', 'relajada y corta.')]
  },
  {
    tier: 'basico',
    title: 'La schwa en la frase',
    statement: 'La schwa /ə/ es la vocal de las sílabas sin acento, corta y sin fuerza. Aparece tanto dentro de palabras como en las palabras pequeñas de una frase.',
    examples: [p('about', '/əˈbaʊt/', 'primera sílaba reducida.'), p('a cup of tea', '/ə ˈkʌp əv ˈtiː/', 'dos schwas seguidas.')]
  },
  {
    tier: 'basico',
    title: 'TH: dos sonidos nuevos',
    statement: '/θ/ y /ð/ se hacen con la punta de la lengua entre los dientes. El primero es sordo y el segundo sonoro; sustituirlos por /t/ o /d/ cambia la palabra.',
    examples: [p('think', '/θɪŋk/', 'sin vibración.'), p('this', '/ðɪs/', 'con vibración.')]
  },
  {
    tier: 'medio',
    title: 'Los tres enlaces',
    statement: 'Consonante + vocal se pega; consonante + consonante se suaviza; vocal + vocal necesita un puente /j/, /w/ o /r/. Las palabras suenan unidas, no separadas.',
    examples: [p('turn off', '/tɜːr nɔːf/', 'la /n/ pasa a “off”.'), p('go on', '/ɡoʊ wɔːn/', 'puente /w/ entre vocales.')]
  },
  {
    tier: 'medio',
    title: 'Forma débil de palabras gramaticales',
    statement: 'Las palabras que ayudan (can, have, for, you, do) tienen forma fuerte y forma débil. Si no son el foco de la frase, se acortan y suelen usar schwa.',
    examples: [p('I can go', '/aɪ kən ɡoʊ/', '“can” débil.'), p('I CAN go', '/aɪ kæn ɡoʊ/', '“can” fuerte: es el foco.')]
  },
  {
    tier: 'medio',
    title: 'Tono: sube o baja',
    statement: 'La voz baja en afirmaciones y preguntas con WH; suele subir en preguntas de sí/no. En una lista, sube en cada elemento y baja en el último.',
    examples: [p('Are you ready?', '/ɑːr jə ˈredi/', 'subida final.'), p('Where do you live?', '/wer də jə ˈlɪv/', 'bajada final.')]
  },
  {
    tier: 'avanzado',
    title: 'Asimilación con Y y nasal',
    statement: 'En habla rápida, /t/ + /j/ se vuelve /tʃ/ y /d/ + /j/ se vuelve /dʒ/. La /n/ también se adapta a la consonante que viene después.',
    examples: [p('don’t you', '/ˈdoʊntʃə/', 'T + Y → /tʃ/.'), p('in case', '/ɪm keɪs/', 'N → /m/ antes de /k/.')]
  },
  {
    tier: 'avanzado',
    title: 'Elisión de H, T y D',
    statement: 'En grupos frecuentes de habla rápida, la /h/ de los pronombres débiles y las consonantes /t/ /d/ entre consonantes tienden a desaparecer.',
    examples: [p('give him', '/ˈɡɪv ɪm/', 'sin /h/.'), p('just do it', '/dʒʌs du ɪt/', 'sin /t/ final.')]
  },
  {
    tier: 'avanzado',
    title: 'Shadowing: copiar el todo',
    statement: 'Repetir detrás del modelo no basta: hay que hablar casi al mismo tiempo (0,5–1 s) y copiar el todo (ritmo, pausas, fuerza y emoción), sin traducir.',
    examples: [p('I’m on my way.', '/aɪm ɑːn maɪ weɪ/', 'frase corta para empezar.'), p('Let’s grab a coffee after work.', '/lets ɡræb ə ˈkɔːfi ˈæftər wɜːrk/', 'copia los dos bloques.')]
  }
];
