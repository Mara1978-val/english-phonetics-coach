// Contenido creado desde la foto "Temari BAT 1" con la estructura del sitio de tenses:
// teoría, práctica corregida, banco de ejercicios, listening y puntos.

const t = (id, unit, name, explanation, examples, questions) => ({
  id, unit, name, explanation, examples, questions
});

export const temariUnits = [
  {
    id: 'u1', number: 1, title: 'Food', reference: 'Units 1–2',
    topics: [
      t('u1-vocab', 'u1', 'Words from the Text · Food',
        'Vocabulario del texto sobre comida: palabras para ingredientes, recetas, sabores y restaurantes. Aprende la palabra en su frase, no aislada.',
        ['ingredient', 'recipe', 'flavour', 'delicious', 'a balanced diet'],
        [
          { text: 'Choose the word that means “very tasty”.', options: ['delicious', 'dangerous', 'careful', 'suitable'], answer: 0, explanation: '“Delicious” significa delicioso o muy sabroso.' },
          { text: 'A ____ is a set of instructions to cook something.', options: ['recipe', 'receipt', 'record', 'review'], answer: 0, explanation: '“Recipe” es la receta; “receipt” es el recibo.' },
          { text: 'We need fresh ____ to make the salad.', options: ['ingredients', 'opinions', 'instruments', 'invitations'], answer: 0, explanation: 'Los ingredientes son los componentes de la receta.' }
        ]),
      t('u1-collocations', 'u1', 'Collocations with do, make and take',
        '“Do” para tareas y actividades, “make” para crear o producir algo, “take” para coger, llevar o captar. No son intercambiables.',
        ['do the shopping', 'make a cake', 'take a photo', 'make a decision', 'take your time'],
        [
          { text: 'I need to ____ the shopping before dinner.', options: ['do', 'make', 'take', 'have'], answer: 0, explanation: '“Do the shopping” es la expresión fija para hacer la compra.' },
          { text: 'She ____ a delicious cake for the party.', options: ['made', 'did', 'took', 'got'], answer: 0, explanation: 'Se usa “make” porque se crea algo.' },
          { text: 'Let me ____ a photo of this dish.', options: ['take', 'make', 'do', 'give'], answer: 0, explanation: '“Take a photo” es la forma estándar.' }
        ]),
      t('u1-idioms', 'u1', 'Food Idioms',
        'Expresiones con comida que no se traducen literalmente. “A piece of cake” es algo muy fácil; “spill the beans” es revelar un secreto.',
        ['a piece of cake', 'spill the beans', 'bite your tongue', 'the apple of my eye'],
        [
          { text: 'The exam was a piece of cake. It means the exam was…', options: ['very easy', 'very hard', 'very long', 'very strange'], answer: 0, explanation: '“A piece of cake” = algo fácil.' },
          { text: '“Spill the beans” means…', options: ['to reveal a secret', 'to cook dinner', 'to waste food', 'to tell a lie'], answer: 0, explanation: 'Revelar un secreto, normalmente sin querer.' },
          { text: 'I had to bite my tongue. I wanted to…', options: ['say nothing', 'laugh loudly', 'leave the room', 'eat something'], answer: 0, explanation: '“Bite your tongue” = contenerse para no decir algo.' }
        ]),
      t('u1-relatives', 'u1', 'Defining and Non-defining Relative Clauses',
        'La oración de relativo especifica (defining, sin comas, con that/which/who) o añade información extra (non-defining, entre comas, sin that).',
        ['The cake that I made was delicious.', 'My brother, who is a chef, lives in London.', 'The restaurant which we visited was closed.'],
        [
          { text: 'Choose the defining relative clause.', options: ['The book that I bought is great.', 'My mum, who is a doctor, is here.', 'Paris, which is beautiful, is crowded.', 'My friend, who lives nearby, came.'], answer: 0, explanation: 'La primera especifica de qué libro se habla y no lleva comas.' },
          { text: 'In non-defining clauses we CANNOT use…', options: ['that', 'who', 'which', 'where'], answer: 0, explanation: '“That” no se usa en oraciones entre comas.' },
          { text: 'The man ___ car was stolen is my neighbour.', options: ['whose', 'who', 'which', 'that'], answer: 0, explanation: '“Whose” indica posesión.' }
        ])
    ]
  },
  {
    id: 'u2', number: 2, title: 'Inclusivity', reference: 'Units 1–2',
    topics: [
      t('u2-vocab', 'u2', 'Words from the Text · Inclusivity',
        'Vocabulario para hablar de diversidad, respeto e igualdad. Fíjate en las formas de palabra y en las frases que las acompañan.',
        ['inclusive', 'respect', 'diversity', 'equality', 'belonging'],
        [
          { text: 'The school promotes ____ and respect.', options: ['diversity', 'distance', 'difficulty', 'discount'], answer: 0, explanation: '“Diversity” = diversidad.' },
          { text: 'Everyone should feel a sense of ____.', options: ['belonging', 'building', 'borrowing', 'burning'], answer: 0, explanation: '“Sense of belonging” = sensación de pertenecer.' },
          { text: 'We treat everyone with ____.', options: ['respect', 'respection', 'respectful', 'respecting'], answer: 0, explanation: 'Después de “with” se necesita el sustantivo “respect”.' }
        ]),
      t('u2-suffixes', 'u2', 'Adjective Suffixes',
        'Los sufijos -ful, -less, -able, -ive y -al forman adjetivos: careful / careless, comfortable, active, cultural. -less cambia el sentido a “sin”.',
        ['careful', 'homeless', 'comfortable', 'active', 'cultural'],
        [
          { text: 'The opposite of “careful” is…', options: ['careless', 'carefulless', 'uncareful', 'carefully'], answer: 0, explanation: 'El sufijo -less indica ausencia.' },
          { text: '“Comfortable” comes from the noun…', options: ['comfort', 'comfortable', 'comforting', 'comfortless'], answer: 0, explanation: 'Sustantivo comfort + sufijo -able.' },
          { text: 'Which suffix forms “cultural”?', options: ['-al', '-ful', '-less', '-ive'], answer: 0, explanation: 'culture + -al = cultural.' }
        ]),
      t('u2-prepositions', 'u2', 'Prepositional Phrases',
        'Frases fijas con preposición: in favour of, in terms of, with regard to, because of. Se aprenden como bloques.',
        ['in favour of', 'in terms of', 'with regard to', 'because of'],
        [
          { text: 'I am ____ of equal rights for everyone.', options: ['in favour', 'in front', 'in charge', 'in time'], answer: 0, explanation: '“In favour of” = a favor de.' },
          { text: '____ of cost, this is the best option.', options: ['In terms', 'In favour', 'In front', 'In case'], answer: 0, explanation: '“In terms of” = en cuanto a.' },
          { text: 'The match was cancelled ____ the rain.', options: ['because of', 'because', 'due', 'thanks'], answer: 0, explanation: '“Because of” va seguido de sustantivo.' }
        ]),
      t('u2-modals', 'u2', 'Modals and Modal Perfects',
        'Modal + infinitivo para presente o futuro: must, should, might. Modal + have + participio para el pasado: must have done, should have done, might have done.',
        ['You must be careful.', 'You should help others.', 'She must have felt lonely.', 'He should have apologised.'],
        [
          { text: 'She ____ have been tired; she worked all day.', options: ['must', 'must to', 'has', 'is'], answer: 0, explanation: '“Must have + participio” expresa una deducción sobre el pasado.' },
          { text: 'You ____ have told me earlier. (crítica)', options: ['should', 'shall', 'would', 'could to'], answer: 0, explanation: '“Should have + participio” critica una acción pasada.' },
          { text: 'After a modal verb we use…', options: ['the infinitive without to', 'the infinitive with to', 'the -ing form', 'the past simple'], answer: 0, explanation: 'Must/should/might + infinitivo sin “to” (excepto ought to).' }
        ])
    ]
  },
  {
    id: 'u3', number: 3, title: 'Money', reference: 'Units 3–4 · Competences Assessment, page 62',
    topics: [
      t('u3-vocab', 'u3', 'Words from the Text · Money',
        'Vocabulario de dinero: budget, afford, debt, savings, income.Úsalos en frases para recordar su uso real.',
        ['budget', 'afford', 'debt', 'savings', 'income'],
        [
          { text: 'I cannot ____ a new car this year.', options: ['afford', 'spend', 'cost', 'pay'], answer: 0, explanation: '“Afford” = permitirse económicamente.' },
          { text: 'We need to plan our ____ before travelling.', options: ['budget', 'debt', 'saving', 'income'], answer: 0, explanation: 'El presupuesto se planifica.' },
          { text: 'She has a lot of ____ from the bank.', options: ['debt', 'budget', 'income', 'change'], answer: 0, explanation: 'Deuda con el banco.' }
        ]),
      t('u3-idioms', 'u3', 'Common Expressions and Idioms',
        'Expresiones habituales sobre dinero: cost an arm and a leg (muy caro), break the bank (gastar demasiado), save for a rainy day (ahorrar para imprevistos), in the red (en números rojos).',
        ['cost an arm and a leg', 'break the bank', 'save for a rainy day', 'in the red'],
        [
          { text: 'That jacket cost an arm and a leg. It was…', options: ['very expensive', 'very cheap', 'very old', 'very light'], answer: 0, explanation: 'Expresión para algo muy caro.' },
          { text: '“In the red” means a company is…', options: ['losing money', 'earning money', 'closing early', 'hiring staff'], answer: 0, explanation: 'Números rojos = pérdidas.' },
          { text: 'You should save money for a rainy day:…', options: ['for unexpected needs', 'for sunny holidays', 'for buying sweets', 'for paying nothing'], answer: 0, explanation: 'Ahorrar para imprevistos.' }
        ]),
      t('u3-prefixes', 'u3', 'Prefixes',
        'Los prefijos cambian el significado: un- / in- / dis- (negación), re- (de nuevo), pre- (antes). Ejemplos: unfair, inactive, disappear, refund, preview.',
        ['unfair', 'inactive', 'disappear', 'refund', 'preview'],
        [
          { text: 'The prefix in “unfair” means…', options: ['not', 'again', 'before', 'very'], answer: 0, explanation: 'un- = negación.' },
          { text: '“Refund” means to give money…', options: ['back', 'before', 'again and again', 'away'], answer: 0, explanation: 're- = de vuelta / de nuevo.' },
          { text: 'Which prefix means “before”?', options: ['pre-', 'dis-', 'un-', 're-'], answer: 0, explanation: 'pre- significa antes.' }
        ]),
      t('u3-conditionals', 'u3', 'Conditionals and Time Clauses',
        'Zero: If + presente, presente (hechos). First: If + presente, will + infinitivo (real). Second: If + pasado, would + infinitivo (hipotético). Third: If + past perfect, would have + participio (pasado irreal). En time clauses con when/as soon as/until se usa presente para el futuro.',
        ['If you heat water, it boils.', 'If I have time, I will call you.', 'If I were rich, I would travel.', 'If I had known, I would have come.', 'As soon as I arrive, I will text you.'],
        [
          { text: 'If I ____ time tomorrow, I will come.', options: ['have', 'will have', 'had', 'would have'], answer: 0, explanation: 'En la first conditional, la prótesis va en presente.' },
          { text: 'If I ____ you, I would save more.', options: ['were', 'am', 'will be', 'have been'], answer: 0, explanation: 'Second conditional con “were” para hipótesis.' },
          { text: 'As soon as she ____, we will start.', options: ['arrives', 'will arrive', 'arrived', 'would arrive'], answer: 0, explanation: 'En time clauses de futuro se usa el presente.' }
        ]),
    ]
  },
  {
    id: 'u4', number: 4, title: 'Culture', reference: 'Units 3–4 · Competences Assessment, page 62',
    topics: [
      t('u4-vocab', 'u4', 'Words from the Text · Culture',
        'Vocabulario cultural: tradition, custom, heritage, celebration, community. Observa las preposiciones que suelen acompañarlas.',
        ['tradition', 'custom', 'heritage', 'celebration', 'community'],
        [
          { text: 'A ____ is something people do every year.', options: ['tradition', 'tradictional', 'traditional', 'traditions'], answer: 0, explanation: 'Se necesita el sustantivo “tradition”.' },
          { text: 'The town is famous for its cultural ____.', options: ['heritage', 'hereditary', 'inherit', 'heir'], answer: 0, explanation: '“Heritage” = patrimonio.' },
          { text: 'The whole ____ took part in the festival.', options: ['community', 'communication', 'committee', 'common'], answer: 0, explanation: 'Comunidad.' }
        ]),
      t('u4-way', 'u4', 'Expressions with way',
        'Expresiones con way: in a way (en cierto modo), by the way (por cierto), on the way (de camino), no way (ni hablar), make way (dejar paso).',
        ['in a way', 'by the way', 'on the way', 'no way', 'make way'],
        [
          { text: '____, where is the museum?', options: ['By the way', 'In the way', 'On the way', 'No way'], answer: 0, explanation: '“By the way” introduce un comentario nuevo.' },
          { text: 'I am ____ home now. See you soon.', options: ['on the way', 'in a way', 'by the way', 'under way'], answer: 0, explanation: '“On the way” = de camino.' },
          { text: '“No way!” means…', options: ['definitely not', 'perhaps', 'of course', 'later'], answer: 0, explanation: 'Expresión de sorpresa o rechazo.' }
        ]),
      t('u4-phrasal', 'u4', 'Phrasal Verbs (2)',
        'Los phrasal verbs combinan verbo + partícula. Muchos son no separables: look after (cuidar), get over (superar), look forward to (esperar con ilusión), put off (posponer), turn up (aparecer).',
        ['look after', 'get over', 'look forward to', 'put off', 'turn up'],
        [
          { text: 'I need to ____ my little sister.', options: ['look after', 'look for', 'look up', 'look into'], answer: 0, explanation: '“Look after” = cuidar.' },
          { text: 'We are ____ to the concert.', options: ['looking forward', 'looking after', 'looking up', 'looking over'], answer: 0, explanation: '“Look forward to” va seguido de -ing.' },
          { text: 'He didn’t ____ at the party.', options: ['turn up', 'turn off', 'turn down', 'turn into'], answer: 0, explanation: '“Turn up” = aparecer.' }
        ]),
      t('u4-passive', 'u4', 'The Passive and The Causative',
        'Pasiva: be + participio (“The room was cleaned”). Causative: have/get + objeto + participio (“I had my hair cut”) para decir que alguien hizo algo para ti.',
        ['The room was cleaned yesterday.', 'The book was written by a famous author.', 'I had my hair cut last week.', 'She got her car repaired.'],
        [
          { text: 'The letter ____ by Mary yesterday.', options: ['was written', 'wrote', 'is writing', 'has wrote'], answer: 0, explanation: 'Pasiva en pasado: was + participio.' },
          { text: 'I had my bike ____ last month.', options: ['repaired', 'repair', 'repairing', 'to repair'], answer: 0, explanation: 'Causative: have + objeto + participio.' },
          { text: 'The causative expresses that…', options: ['someone did it for you', 'you did it yourself', 'it will happen tomorrow', 'it is impossible'], answer: 0, explanation: 'Alguien realiza la acción por ti.' }
        ])
    ]
  },
  {
    id: 'u5', number: 5, title: 'Technology', reference: 'Units 5–6 · Competences Assessment, page 92',
    topics: [
      t('u5-vocab', 'u5', 'Words from the Text · Technology',
        'Vocabulario tecnológico: device, software, screen, update, password. Aprende también las preposiciones habituales.',
        ['device', 'software', 'screen', 'update', 'password'],
        [
          { text: 'You need a ____ to log in.', options: ['password', 'passport', 'passage', 'passenger'], answer: 0, explanation: 'Contraseña.' },
          { text: 'Install the ____ before using the app.', options: ['software', 'hardware', 'someware', 'softwear'], answer: 0, explanation: 'Software es la parte lógica del ordenador.' },
          { text: 'My phone needs an ____.', options: ['update', 'upgrade', 'upset', 'upward'], answer: 0, explanation: 'Actualización.' }
        ]),
      t('u5-adjprep', 'u5', 'Adjectives and Prepositions',
        'Ciertos adjetivos van con preposición fija: interested in, good at, afraid of, responsible for, different from, proud of.',
        ['interested in', 'good at', 'afraid of', 'responsible for', 'different from'],
        [
          { text: 'She is interested ____ languages.', options: ['in', 'at', 'of', 'for'], answer: 0, explanation: '“Interested in” es la combinación correcta.' },
          { text: 'He is good ____ maths.', options: ['at', 'in', 'on', 'with'], answer: 0, explanation: '“Good at” para habilidades.' },
          { text: 'I am responsible ____ the project.', options: ['for', 'of', 'to', 'with'], answer: 0, explanation: '“Responsible for”.' }
        ]),
      t('u5-chance', 'u5', 'Expressions with chance',
        'Expresiones con chance: by chance (por casualidad), take a chance (arriesgarse), have a chance (tener una oportunidad), no chance (ninguna posibilidad).',
        ['by chance', 'take a chance', 'have a chance', 'no chance'],
        [
          { text: 'I found the photo ____ while cleaning.', options: ['by chance', 'on chance', 'for chance', 'with chance'], answer: 0, explanation: '“By chance” = por casualidad.' },
          { text: 'Let’s ____ and try again.', options: ['take a chance', 'have a chance', 'make a chance', 'get a chance'], answer: 0, explanation: 'Arriesgarse.' },
          { text: 'There is ____ of winning; it is too hard.', options: ['no chance', 'any chance', 'a little chance', 'by chance'], answer: 0, explanation: '“No chance” = sin posibilidad.' }
        ]),
      t('u5-reported', 'u5', 'Reported Speech',
        'En estilo indirecto cambian los pronombres, el tiempo verbal y las palabras de lugar/tiempo: “I am tired” → “He said he was tired”. En preguntas: “Where do you live?” → “She asked where I lived”.',
        ['He said he was tired.', 'She told me to sit down.', 'They asked if I could help.', 'He said that he had finished.'],
        [
          { text: 'Direct: “I am busy.” Reported: He said he ____ busy.', options: ['was', 'is', 'has been', 'will be'], answer: 0, explanation: 'El presente cambia a pasado en el estilo indirecto.' },
          { text: 'Direct: “Do you like it?” Reported: She asked ____ I liked it.', options: ['if', 'that', 'what', 'where'], answer: 0, explanation: 'Las preguntas sí/no se introducen con if/whether.' },
          { text: 'In reported speech, “here” usually becomes…', options: ['there', 'here', 'now', 'today'], answer: 0, explanation: 'Cambian los adverbios de lugar.' }
        ])
    ]
  },
  {
    id: 'u6', number: 6, title: 'Environment', reference: 'Units 5–6 · Competences Assessment, page 92',
    topics: [
      t('u6-vocab', 'u6', 'Words from the Text · Environment',
        'Vocabulario medioambiental: pollution, recycling, climate, waste, renewable. Presta atención a los sufijos nominales.',
        ['pollution', 'recycling', 'climate', 'waste', 'renewable'],
        [
          { text: 'Air ____ is a serious problem in cities.', options: ['pollution', 'polluted', 'pollute', 'polluting'], answer: 0, explanation: 'Se necesita el sustantivo.' },
          { text: 'We should reduce ____ and reuse more.', options: ['waste', 'wasteful', 'wasting', 'wasted'], answer: 0, explanation: '“Waste” como sustantivo = residuos.' },
          { text: 'Solar energy is ____.', options: ['renewable', 'renewing', 'renewed', 'renew'], answer: 0, explanation: 'Energía renovable.' }
        ]),
      t('u6-phrasal', 'u6', 'Phrasal Verbs (3)',
        'Más phrasal verbs: throw away (tirar), cut down (reducir/talar), pick up (recoger), run out of (agotar), look for (buscar).',
        ['throw away', 'cut down', 'pick up', 'run out of', 'look for'],
        [
          { text: 'Don’t ____ the paper; recycle it.', options: ['throw away', 'throw up', 'throw in', 'throw out of'], answer: 0, explanation: 'Tirar algo a la basura.' },
          { text: 'We have ____ milk; let’s buy some.', options: ['run out of', 'run into', 'run after', 'run over'], answer: 0, explanation: 'Quedarse sin algo.' },
          { text: 'Please ____ your toys before bed.', options: ['pick up', 'pick out', 'pick on', 'pick at'], answer: 0, explanation: 'Recoger del suelo.' }
        ]),
      t('u6-suffixes', 'u6', 'Noun Suffixes',
        'Sufijos para formar sustantivos: -tion (pollution), -ment (development), -ness (kindness), -ity (ability), -ance (importance).',
        ['pollution', 'development', 'kindness', 'ability', 'importance'],
        [
          { text: 'The noun form of “develop” is…', options: ['development', 'developing', 'developness', 'develoption'], answer: 0, explanation: 'Verbo develop + -ment.' },
          { text: '“Kind” + ____ = kindness.', options: ['-ness', '-tion', '-ment', '-ity'], answer: 0, explanation: 'El sufijo -ness forma sustantivos de cualidad.' },
          { text: 'The noun of “important” is…', options: ['importance', 'importantness', 'importation', 'importment'], answer: 0, explanation: 'important + -ance.' }
        ]),
      t('u6-gerunds', 'u6', 'Gerunds and Infinitives',
        'Después de ciertos verbos se usa gerundio (enjoy, avoid, mind, practise, look forward to) y después de otros infinitivo (want, decide, hope, plan, promise).',
        ['I enjoy reading.', 'Avoid wasting water.', 'She wants to help.', 'We look forward to seeing you.'],
        [
          { text: 'I enjoy ____ in the park.', options: ['walking', 'to walk', 'walk', 'walked'], answer: 0, explanation: '“Enjoy” va seguido de gerundio.' },
          { text: 'They decided ____ early.', options: ['to leave', 'leaving', 'leave', 'left'], answer: 0, explanation: '“Decide” va seguido de infinitivo.' },
          { text: 'We look forward to ____ you.', options: ['seeing', 'see', 'to see', 'seen'], answer: 0, explanation: 'En “look forward to”, to es preposición: va seguido de -ing.' }
        ]),
      t('u6-review', 'u6', 'Review',
        'Repaso mixto de todas las unidades: colocations, condicionales, pasiva/causative, estilo indirecto, phrasal verbs, gerundios e infinitivos.',
        ['If we recycle more, we will reduce waste.', 'The report was written by the students.', 'He said he had finished.', 'I look forward to hearing from you.'],
        [
          { text: 'If we ____ more, we will reduce waste.', options: ['recycle', 'will recycle', 'recycled', 'would recycle'], answer: 0, explanation: 'First conditional: presente en la prótesis.' },
          { text: 'The report ____ by the students.', options: ['was written', 'wrote', 'is writing', 'has wrote'], answer: 0, explanation: 'Pasiva.' },
          { text: 'He said he ____ finished.', options: ['had', 'has', 'have', 'will have'], answer: 0, explanation: 'Estilo indirecto con past perfect.' }
        ])
    ]
  }
];

export const temariTopics = temariUnits.flatMap(unit =>
  unit.topics.map(topic => ({ ...topic, unitTitle: unit.title, unitNumber: unit.number }))
);

export const temariQuestions = temariTopics.flatMap(topic =>
  topic.questions.map((question, index) => ({
    id: `${topic.id}-q${index + 1}`,
    topicId: topic.id,
    topicName: topic.name,
    unitId: topic.unit,
    ...question
  }))
);
