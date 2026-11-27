# English Phonetics Coach

Una web sencilla para aprender **inglés desde el sonido**, como aprende un niño pequeño: primero escuchar, imitar y repetir; después leer reglas y practicar con frases completas.

Está pensada para hablantes de español y no necesita backend, base de datos ni instalar dependencias.

## Qué incluye

- **10 niveles progresivos** (del sonido inicial al párrafo natural).
- **Reglas de fonética en español**: vocales cortas y largas, consonantes sordas/sonoras, schwa, diptongos, grupos consonánticos, enlaces, contracciones, ritmo y entonación.
- **Transcripción IPA** (aproximada al inglés general) junto a cada palabra o frase.
- **Audio con voz del navegador** en inglés, con velocidad ajustable y voz/acentos seleccionables.
- **Corrección automática aproximada** con reconocimiento de voz de Chrome/Edge: puntuación, palabras faltantes/sobrantes y transcripción.
- **Grabación local** para comparar tu voz con el modelo.
- **Progreso guardado en el navegador** (sin cuenta ni servidor).
- **Mapa de sonidos** como referencia rápida.
- Total inicial: **48 lecciones y 263 prácticas**.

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
├── phonemes.js           # mapa de sonidos IPA
├── content/
│   ├── foundation.js     # niveles 0–2
│   ├── structure.js      # niveles 3–5
│   └── speaking.js       # niveles 6–9
├── tests/validate.mjs    # validación de contenidos
└── .github/workflows/pages.yml
```

## Comandos

```bash
npm test
```

Comprueba sintaxis y valida que no falten niveles, lecciones, prácticas ni sonidos.

## Publicar cambios

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

El workflow de GitHub Pages publica automáticamente la rama `main`.

## Licencia

Todos los derechos reservados, salvo que se indique lo contrario en una futura licencia.
