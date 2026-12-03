# English Phonetics Coach

Una web sencilla para aprender **inglés desde el sonido**, como aprende un niño pequeño: primero escuchar, imitar y repetir; después leer reglas y practicar con frases completas.

Está pensada para hablantes de español y no necesita backend, base de datos ni instalar dependencias.

## Qué incluye

- **10 niveles progresivos** + 2 niveles avanzados (12 en total), organizados en ruta **básica, media y avanzada**.
- **Reglas de fonética en español**: vocales cortas y largas, consonantes sordas/sonoras, schwa, diptongos, grupos consonánticos, enlaces, contracciones, ritmo y entonación.
- **42 reglas de pronunciación** separadas en básico, medio y avanzado: asimilación, elisión, flap T, glotal, R de enlace, H débil, L oscura, nucleus, foco y más.
- **Transcripción IPA** (aproximada al inglés general) junto a cada palabra o frase.
- **Audio con voz del navegador** en inglés, con velocidad ajustable y voz/acentos seleccionables.
- **Corrección automática aproximada** con reconocimiento de voz de Chrome/Edge: puntuación, palabras faltantes/sobrantes y transcripción.
- **Grabación local** para comparar tu voz con el modelo.
- **Progreso guardado en el navegador** (sin cuenta ni servidor).
- **Mapa de sonidos** como referencia rápida.
- **31 vídeos recomendados y verificados** de YouTube (incluido el de Marcus Carter de la tabla fonética), organizados por nivel y enlazados con la lección que los practica. Los vídeos se cargan solo al pulsar reproducir.
- **11 lecciones nuevas creadas a partir de los vídeos**, con 71 prácticas de audio y corrección, y **11 reglas nuevas** derivadas de sus explicaciones.
- **12 láminas visuales de reglas** generadas en SVG, con botón que pronuncia solo los ejemplos en inglés (nunca lee el IPA en voz alta).
- **114 láminas de palabras** (19 de ellas excepciones): cada imagen muestra la palabra, su IPA, la regla que sigue o si es excepción, la frase y la traducción; con botones para oír la palabra y la frase.
- **235 fotos de fonética recoloradas** desde la carpeta local `FOTOS FONETICA`: mismo contenido, colores cambiados y duplicados eliminados. Cada foto incluye explicación de su norma, excepción si la hay, clasificación por tipo y botones para escuchar sus palabras (1.739 palabras).
- **Temari BAT 1 desarrollado desde la foto `Temari BAT 1.jpg`**: 6 unidades, 25 puntos explicados con ejemplos y audio, y 75 ejercicios corregidos con puntos. Estructura de Teoría, Práctica, Banco, Listening y Mis puntos, igual que la web de tiempos verbales.
- **Banco de ejemplos** con 103 ejemplos únicos, su IPA, una frase en contexto, excepciones y **traducción al pasar el ratón**.
- **Mapa de sonidos con todos los ejemplos**: botón «Escuchar todos» por fonema y palabra suelta con traducción al hover.
- **Números del 0 al 999**: lectura con IPA, «Decir y corregir» con micrófono y juego de «adivina qué número se dice».
- **100 combinaciones de auxiliar + pronombre**: para qué se usa cada una, forma débil, ejemplo, escucha, corrección y «Pedir ejemplo» que comprueba tu frase.
- **800 combinaciones de pregunta** (partícula interrogativa + auxiliar + pronombre), todas escuchables y con corrección.
- Sin ejemplos repetidos: los pares idénticos del mapa y los ejemplos duplicados del banco se eliminan automáticamente.
- Total actual: **70 lecciones, 390 prácticas, 46 sonidos, 53 reglas, 31 vídeos, 12 láminas de reglas, 114 láminas de palabras, 235 fotos recoloradas, 25 puntos y 75 ejercicios del Temari, 100 combinaciones de auxiliar y 800 preguntas**.

## Cómo usarla

### Opción 1 — desde GitHub Pages

Tras activar GitHub Pages en el repositorio, entra en:

`https://Mara1978-val.github.io/english-phonetics-coach/`

Conéctate a HTTPS y usa Chrome o Edge para que funcionen micrófono y reconocimiento de voz.

### Opción 2 — en local

Desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre <http://localhost:8000>.

También puedes hacer doble clic en `index.html`, pero algunos navegadores bloquean micrófono y reconocimiento en `file://`.

## Ruta de aprendizaje

Puedes filtrar la barra lateral con **Básico / Medio / Avanzado / Todo** y entrar también a **Temari BAT 1 (foto)**, **Reglas de pronunciación**, **Vídeos recomendados**, **Fotos de fonética (recoloreadas)**, **Reglas en imágenes**, **Banco de ejemplos**, **Palabras: reglas y excepciones**, **Números (0–999)**, **Auxiliares y pronombres** y **Preguntas: todas las uniones**. El filtro de nivel funciona igual en lecciones, vídeos y banco de ejemplos.

En todas las secciones nuevas el botón de escucha **solo pronuncia inglés**: nunca lee las barras ni los símbolos IPA en voz alta. Para ver la traducción, pasa el ratón por el texto inglés (o enfócalo con el teclado).

### Herramientas nuevas

- **Temari BAT 1**: contenido completo de la foto con pestañas **📘 Teoría, 🎯 Práctica, 📚 Banco de ejercicios, 🔊 Listening y 🏆 Mis puntos**. Cada punto de la foto tiene explicación en español, ejemplos en inglés con escucha y botón «Practicar este punto». Los aciertos suman puntos y se guardan en el navegador; los niveles van de Principiante a Master 👑. También se puede entrar directamente con `#temari-practica`, `#temari-banco`, `#temari-listening` o `#temari-puntos`.
- **Fotos de fonética (recoloreadas)**: 235 fotos de la carpeta local, con los colores cambiados y sin repetidas. Se clasifican en ortografía (30), vocales (102), consonantes (62), sílabas (20), palabras (10), gramática (8) y excepciones (3); 46 fichas documentan excepciones. Cada tarjeta explica la norma y permite escuchar cada palabra en inglés.
- **Reglas en imágenes**: 12 láminas SVG propias, con regla, IPA y ejemplos. Pulsa «Escuchar ejemplos» para oírlos. Incluyen un enlace a la página oficial de Phonics with Fun en Facebook por si quieres ver las láminas originales (no se copian sus imágenes).
- **Banco de ejemplos**: 103 ejemplos únicos (los duplicados se descartan), con IPA, frase en contexto, excepciones y glosa al hover.
- **Palabras en imágenes**: 114 láminas (19 excepciones) con la palabra, su IPA, la regla aplicada o el aviso de excepción, la frase y la traducción. Filtros por nivel y por «regla / excepción»; botones para oír la palabra y la frase.
- **Mapa de sonidos**: cada fonema tiene «Escuchar todos» y una ficha por palabra; ya no se oye una sola palabra.
- **Números**: escribe un número del 0 al 999, escúchalo, dilo con corrección y juega a adivinar cuál se dice entre cuatro opciones.
- **Auxiliares y pronombres**: 100 combinaciones con su uso, forma débil, frase afirmativa e interrogativa, escucha, corrección y un botón «Pedir ejemplo» que comprueba si tu frase contiene el pronombre y el auxiliar pedidos.
- **Preguntas**: 800 combinaciones de partícula interrogativa + auxiliar + pronombre, filtrables y escuchables.

### Vídeos recomendados

La página **Vídeos recomendados** reúne 31 vídeos revisados uno a uno (título, canal y disponibilidad confirmados con YouTube). Están repartidos en:

- **Básico (10)**: tabla fonética de Marcus Carter, vocales y consonantes IPA (Rachel's English, Hadar, BBC), schwa (mmmEnglish, Emma).
- **Medio (11)**: enlaces (Oxford Online English, Rachel's English, AccurateEnglish), formas débiles (Billie English), ritmo y entonación (Emma, English with Kim).
- **Avanzado (10)**: flap T (Rachel's English), habla conectada y asimilación (Emma, English with Greg, Easy English with James), elisión (Oxford Online English), acento británico (Lucy), shadowing (JForrest English).

Cada tarjeta muestra el canal, una nota en español y un botón **Practicar** que abre la lección correspondiente con audio y corrección de voz. Los vídeos se incrustan desde `youtube-nocookie.com` solo cuando haces clic, y YouTube puede mostrar anuncios o sus propias cookies al reproducirlos.

### Material creado a partir de los vídeos

Además de enlazarlos, los vídeos se han convertido en contenido propio de la web. Estas 11 lecciones nuevas tienen práctica con audio, corrección de voz y un bloque **«El vídeo de esta lección»** que abre el vídeo de origen:

| Nivel | Lección nueva | Vídeo de origen |
| --- | --- | --- |
| 1 | La tabla fonética de Marcus Carter | Marcus Carter |
| 1 | Consonantes: dónde pone la boca | Hadar (consonantes IPA) |
| 2 | El gráfico de vocales de Hadar | Hadar (vocales IPA) |
| 2 | La schwa dentro de frases | mmmEnglish |
| 3 | TH: la lengua entre los dientes | BBC Learning English |
| 4 | Los tres enlaces de Oxford | Oxford Online English |
| 5 | Formas débiles con Billie English | Billie English |
| 6 | Tono de preguntas y listas | Pronunciation with Emma |
| 10 | Asimilación con Y y nasales | Pronunciation with Emma |
| 10 | Elisión de H, T y D | Oxford Online English |
| 11 | Rutina de shadowing con JForrest | JForrest English |

También se añadieron 11 reglas a la página **Reglas de pronunciación**, una por cada tema desarrollado a partir de los vídeos.

| Nivel | Tema |
| --- | --- |
| 0 | Escucha como un niño pequeño: sonido, sílabas y primeras frases |
| 1 | Primeros sonidos: vocales cortas/largas, sonoras/sordas, nasales |
| 2 | Vocales que confunden: /ɪ/-/iː/, /ɛ/-/æ/, schwa, diptongos |
| 3 | Ortografía: E muda, equipos vocálicos, digrafos, letras mudas, acento |
| 4 | Palabras en frases: grupos, enlaces, contracciones, elisión |
| 5 | Ritmo: palabras fuertes/débiles, formas débiles, pausas y contraste |
| 6 | Entonación: afirmaciones, preguntas sí/no, WH, listas y tags |
| 7 | Gramática que se oye: a/an, the, plurales, preguntas y bloques |
| 8 | Acentos: americano, británico, variantes y habla clara |
| 9 | Repaso: palabras mezcladas, frases, párrafo y reto final |
| 10 | Habla conectada nativa: asimilación, elisión, flap/glotal, R, H/L |
| 11 | Prosodia y fluidez: núcleo, foco, reducciones, shadowing |

## Cómo funciona la corrección

Hay tres formas de practicar:

1. **Escuchar** — síntesis de voz del navegador con velocidad regulable.
2. **Decir y corregir** — el navegador escucha y la web compara el texto entendido con el objetivo. Muestra puntuación y diferencias palabra a palabra.
3. **Grabar y comparar** — graba localmente con el micrófono para oírte y compararte con el modelo.

### Corrección automática

La corrección automática es **aproximada**, no una medición fonética perfecta:

- El reconocedor de voz indica si te ha entendido; **no mide cada fonema** con precisión certificada.
- El micro, el ruido, la velocidad, el modelo de voz y el navegador influyen en el resultado.
- Si el texto es correcto pero el acento no, compara tu grabación con la IPA y el audio.
- Funciona mejor en **Chrome o Edge** y necesita permiso de micrófono.
- Si un navegador no soporta reconocimiento, sigue funcionando audio y grabación local.

## Privacidad

- El progreso se guarda con `localStorage` en tu navegador.
- Las grabaciones viven solo en la pestaña abierta y no se suben ni se guardan por la aplicación.
- El reconocimiento de voz y la voz sintética pueden usar servicios del navegador/proveedor; revisa su privacidad si te preocupa.
- La web no tiene analíticas, cookies de seguimiento ni claves.

## Estructura

```text
english-phonetics-coach/
├── index.html            # estructura principal
├── styles.css            # estilos responsive
├── app.js                # audio, reconocimiento, progreso, interfaz
├── curriculum.js          # índice de niveles y lecciones
├── phonemes.js           # mapa de sonidos IPA (pares sin duplicados)
├── pronunciationRules.js # 53 reglas por nivel básico/medio/avanzado
├── videoResources.js     # 31 vídeos verificados con lección asociada
├── content/
│   ├── foundation.js     # niveles 0–2
│   ├── structure.js      # niveles 3–5
│   ├── speaking.js       # niveles 6–9
│   ├── native.js         # niveles 10–11
│   ├── videoLab.js       # 11 lecciones creadas desde los vídeos
│   ├── ruleImages.js     # 12 láminas SVG de reglas
│   ├── exampleBank.js    # banco de ejemplos, frases y excepciones
│   ├── translations.js   # glosas para el hover
│   ├── numbers.js        # números 0–999 con IPA
│   ├── auxiliaries.js    # 100 combinaciones auxiliar + pronombre
│   ├── questions.js      # 800 combinaciones de pregunta
│   ├── wordImages.js     # 114 láminas SVG de palabras y excepciones
│   ├── photoCards.js     # 235 fichas de fotos recoloradas
│   └── temariBat1.js     # 6 unidades, 25 puntos y 75 ejercicios del Temari
├── images/phonics/       # 259 imágenes WebP recoloradas (6,6 MB)
├── tests/validate.mjs    # validación de contenidos
└── .github/workflows/pages.yml
```

## Comandos

```bash
npm test
```

Comprueba sintaxis y valida que no falten niveles, lecciones, prácticas, sonidos, reglas ni vídeos, y que cada vídeo apunte a una lección real de su mismo nivel.

## Publicar cambios

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

El workflow de GitHub Pages publica automáticamente la rama `main`.

## Licencia

Todos los derechos reservados, salvo que se indique lo contrario en una futura licencia.
