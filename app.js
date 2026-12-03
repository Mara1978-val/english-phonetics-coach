import { levels, lessons, tiers, tierOfLevel } from './curriculum.js';
import { phonemeList } from './phonemes.js';
import { pronunciationRules } from './pronunciationRules.js';
import { videos } from './videoResources.js';
import { ruleImages, ruleImageDataURI } from './content/ruleImages.js';
import { exampleBank } from './content/exampleBank.js';
import { translateText } from './content/translations.js';
import { numberInfo, numberRanges, randomNumber } from './content/numbers.js';
import { auxiliariesList, auxRows, pronouns } from './content/auxiliaries.js';
import { questionParticles, questionCombos } from './content/questions.js';
import { wordImages, wordImageDataURI } from './content/wordImages.js';
import { photoCards, photoCategories } from './content/photoCards.js';
import { temariUnits, temariTopics, temariQuestions } from './content/temariBat1.js';

const STORAGE_KEY = 'english-phonetics-coach-state-v1';
const app = document.getElementById('main');
const nav = document.getElementById('levelNav');
const searchInput = document.getElementById('lessonSearch');
const globalStatus = document.getElementById('globalStatus');

let state = loadState();
let searchTerm = '';
let voices = [];
let currentRecognition = null;
let activeRecorder = null;
let activeStream = null;
let activeRecordingButton = null;
let activeArticle = null;
let ownAudioURL = null;
let speaking = false;
let numberRange = 'tens';
let numberValue = 42;
let numberQuiz = null;
let auxFilter = { aux: 'todos', pronoun: 'todos' };
let questionFilter = { particle: 'What', aux: 'todos' };
let wordFilter = 'todos';
let photoFilter = 'todos';
const TEMARI_KEY = 'english-phonetics-coach-temari-v1';
let temariState = loadTemariState();
let temariTab = 'teoria';
let temariUnit = 'todos';
let temariQuiz = null;

function loadTemariState() {
  try {
    const saved = JSON.parse(localStorage.getItem(TEMARI_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return { points: 0, done: {} };
    return {
      points: Math.max(0, Math.round(Number(saved.points) || 0)),
      done: saved.done && typeof saved.done === 'object' ? saved.done : {}
    };
  } catch { return { points: 0, done: {} }; }
}
function saveTemariState() { localStorage.setItem(TEMARI_KEY, JSON.stringify(temariState)); }

function loadState() {
  const fallback = { completed: {}, scores: {}, accent: 'en-US', voiceURI: '', rate: 0.85, tier: 'todos' };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return fallback;
    const tier = ['todos', 'basico', 'medio', 'avanzado'].includes(saved.tier) ? saved.tier : 'todos';
    return {
      completed: saved.completed && typeof saved.completed === 'object' ? saved.completed : {},
      scores: saved.scores && typeof saved.scores === 'object' ? saved.scores : {},
      accent: saved.accent === 'en-GB' ? 'en-GB' : 'en-US',
      voiceURI: typeof saved.voiceURI === 'string' ? saved.voiceURI : '',
      rate: Number.isFinite(Number(saved.rate)) ? Math.min(1.15, Math.max(0.55, Number(saved.rate))) : 0.85,
      tier
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { setGlobalStatus('No puedo guardar el progreso en este navegador.'); }
}

function escapeHTML(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function setGlobalStatus(message) { globalStatus.textContent = message; }

function normalise(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replaceAll('\u2018', "'")
    .replaceAll('\u2019', "'")
    .replaceAll(/[^a-z0-9'\u00c0-\u024f]+/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim();
}

function tokenise(value) { return normalise(value).split(' ').filter(Boolean); }

function levenshtein(a, b) {
  const left = Array.isArray(a) ? a : String(a).split('');
  const right = Array.isArray(b) ? b : String(b).split('');
  if (!left.length) return right.length;
  if (!right.length) return left.length;
  let previous = Array.from({ length: right.length + 1 }, (_, i) => i);
  for (let i = 1; i <= left.length; i++) {
    const current = [i];
    for (let j = 1; j <= right.length; j++) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      );
    }
    previous = current;
  }
  return previous[right.length];
}

function wordDiff(expected, actual) {
  const a = tokenise(expected);
  const b = tokenise(actual);
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const result = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { result.push({ type: 'missing', word: a[i++] }); }
    else { result.push({ type: 'extra', word: b[j++] }); }
  }
  while (i < a.length) result.push({ type: 'missing', word: a[i++] });
  while (j < b.length) result.push({ type: 'extra', word: b[j++] });
  return result;
}

export function evaluateSpeech(expected, actual) {
  const a = tokenise(expected);
  const b = tokenise(actual);
  if (!b.length) return { score: 0, exact: false, diff: wordDiff(expected, actual), recognized: actual || '' };
  const normalisedExpected = normalise(expected);
  const normalisedActual = normalise(actual);
  if (normalisedExpected === normalisedActual) return { score: 100, exact: true, diff: [], recognized: actual };
  const maxLength = Math.max(a.length, b.length, 1);
  const distance = levenshtein(a, b);
  const score = Math.max(0, Math.round((1 - distance / maxLength) * 100));
  return { score, exact: false, diff: wordDiff(expected, actual), recognized: actual };
}

function progressKey(lesson, index) { return `${lesson.id}:${index}`; }
function isDone(lesson, index) { return Boolean(state.completed[progressKey(lesson, index)]); }
function bestScore(lesson, index) { return Number(state.scores[progressKey(lesson, index)] || 0); }

function allPracticeCount() { return lessons.reduce((sum, lesson) => sum + lesson.practice.length, 0); }
function completedCount() { return Object.keys(state.completed).filter(key => state.completed[key]).length; }

function markDone(lesson, index, score = 100) {
  const key = progressKey(lesson, index);
  state.completed[key] = true;
  state.scores[key] = Math.max(bestScore(lesson, index), score);
  saveState();
  updateProgress();
}

function levelStats(level) {
  const items = lessons.filter(lesson => lesson.level === level.id);
  const total = items.reduce((sum, lesson) => sum + lesson.practice.length, 0);
  const done = items.reduce((sum, lesson) => sum + lesson.practice.filter((_, index) => isDone(lesson, index)).length, 0);
  return { total, done };
}

function tierTabsHTML() {
  const options = [{ id: 'todos', title: 'Todo', subtitle: 'Toda la ruta' }, ...tiers];
  return options.map(tier => {
    const active = state.tier === tier.id;
    return `<button type="button" class="tier-tab ${active ? 'active' : ''}" data-tier="${escapeHTML(tier.id)}" aria-pressed="${active}" title="${escapeHTML(tier.subtitle || 'Toda la ruta')}">${escapeHTML(tier.title)}</button>`;
  }).join('');
}

function renderTierTabs() {
  const container = document.getElementById('tierTabs');
  if (container) container.innerHTML = tierTabsHTML();
}

function renderNav() {
  const query = searchTerm.trim().toLocaleLowerCase('es');
  const current = currentLesson();
  const visibleLevels = query || state.tier === 'todos'
    ? levels
    : levels.filter(level => level.tier === state.tier);

  const groups = visibleLevels.map(level => {
    const items = lessons.filter(lesson => lesson.level === level.id).filter(lesson => {
      if (!query) return true;
      return `${lesson.title} ${lesson.short} ${lesson.rule}`.toLocaleLowerCase('es').includes(query);
    });
    if (!items.length) return '';
    const stats = levelStats(level);
    const tier = tiers.find(item => item.id === level.tier);
    return `
      <section class="level-group tier-${escapeHTML(level.tier)}" aria-label="${escapeHTML(level.title)}">
        <h2 class="level-heading">Nivel ${level.number} · ${escapeHTML(tier?.title || 'Nivel')} · ${escapeHTML(level.title)} <span class="tag">${stats.done}/${stats.total}</span></h2>
        ${items.map(lesson => `
          <button class="lesson-link ${lesson.id === current?.id ? 'active' : ''} ${lesson.practice.every((_, i) => isDone(lesson, i)) ? 'done' : ''}"
                  type="button" data-lesson="${escapeHTML(lesson.id)}" aria-current="${lesson.id === current?.id ? 'page' : 'false'}">
            <span>${escapeHTML(lesson.title)}</span><span class="check" aria-hidden="true">${lesson.practice.every((_, i) => isDone(lesson, i)) ? '✓' : ''}</span>
          </button>`).join('')}
      </section>`;
  }).join('');

  if (groups.trim()) nav.innerHTML = groups;
  else if (query) nav.innerHTML = '<p class="empty-search">No hay lecciones con esa búsqueda.</p>';
  else nav.innerHTML = '<p class="empty-search">No hay lecciones en este nivel todavía.</p>';
  renderTierTabs();
}

function updateProgress() {
  const total = allPracticeCount();
  const done = completedCount();
  const percent = total ? Math.round(done / total * 100) : 0;
  document.getElementById('progressText').textContent = `${done} de ${total} prácticas`;
  document.getElementById('overallProgress').value = percent;
  renderNav();
}

function currentLesson() {
  let id = '';
  try { id = decodeURIComponent(location.hash.replace(/^#/, '')); }
  catch { id = location.hash.replace(/^#/, ''); }
  return lessons.find(lesson => lesson.id === id) || lessons[0];
}

function voicePanel() {
  const englishVoices = voices.filter(voice => voice.lang.toLowerCase().startsWith('en'));
  const options = ['<option value="">Voz automática</option>'].concat(englishVoices.map(voice =>
    `<option value="${escapeHTML(voice.voiceURI)}" ${voice.voiceURI === state.voiceURI ? 'selected' : ''}>${escapeHTML(voice.name)} (${escapeHTML(voice.lang)})</option>`
  ));
  return `
    <section class="voice-panel" aria-label="Ajustes de audio">
      <label>Acento preferido
        <select id="accentSelect">
          <option value="en-US" ${state.accent === 'en-US' ? 'selected' : ''}>Inglés americano (en-US)</option>
          <option value="en-GB" ${state.accent === 'en-GB' ? 'selected' : ''}>Inglés británico (en-GB)</option>
        </select>
      </label>
      <label>Voz del navegador
        <select id="voiceSelect">${options.join('')}</select>
      </label>
      <label>Velocidad <output id="rateOutput" for="rateInput">${state.rate.toFixed(2)}×</output>
        <input id="rateInput" type="range" min="0.55" max="1.15" step="0.05" value="${state.rate}">
      </label>
      <button id="testVoiceBtn" class="secondary" type="button">Probar voz</button>
    </section>`;
}

function renderLesson() {
  const lesson = currentLesson();
  const index = lessons.findIndex(item => item.id === lesson.id);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const level = levels.find(item => item.id === lesson.level);
  const doneCount = lesson.practice.filter((_, i) => isDone(lesson, i)).length;
  const sourceVideo = lesson.video ? videos.find(item => item.id === lesson.video) : null;

  app.innerHTML = `
    <article class="lesson">
      <header class="lesson-header">
        <div class="eyebrow">Nivel ${level?.number ?? ''} · ${escapeHTML(tiers.find(item => item.id === level?.tier)?.title || 'Nivel')} · ${escapeHTML(level?.title ?? '')}</div>
        <h1>${escapeHTML(lesson.title)}</h1>
        <p class="lead">${escapeHTML(lesson.goal)}</p>
        <div class="lesson-meta">
          <span class="badge">${doneCount}/${lesson.practice.length} prácticas</span>
          <span class="badge">Paso ${index + 1} de ${lessons.length}</span>
          <span class="badge">${escapeHTML(lesson.short)}</span>
        </div>
      </header>

      <section class="child-box">
        <h2>Como un niño pequeño</h2>
        <p>${escapeHTML(lesson.child)}</p>
      </section>

      <section class="rule-box">
        <h2>Regla o patrón</h2>
        <p>${escapeHTML(lesson.rule)}</p>
      </section>

      ${lesson.notes.length ? `<section class="note-box"><h2>Cómo aplicarlo</h2><ul>${lesson.notes.map(note => `<li>${escapeHTML(note)}</li>`).join('')}</ul></section>` : ''}

      ${sourceVideo ? `
      <section class="card video-source">
        <h2>El vídeo de esta lección</h2>
        <p class="small muted">Material creado a partir de “${escapeHTML(sourceVideo.title)}” · ${escapeHTML(sourceVideo.channel)}.</p>
        <button class="video-thumb video-thumb-inline" type="button"
                data-video-play="${escapeHTML(sourceVideo.id)}"
                data-video-title="${escapeHTML(sourceVideo.title)}"
                aria-label="Reproducir vídeo de esta lección">
          <img src="https://i.ytimg.com/vi/${encodeURIComponent(sourceVideo.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
          <span class="play-badge" aria-hidden="true">▶ Ver vídeo</span>
        </button>
      </section>` : ''}

      <section class="card" aria-labelledby="audio-title">
        <h2 id="audio-title">Audio y corrección</h2>
        <p class="small muted">Escucha primero. Después repite sin mirar la transcripción, y por último pulsa “Decir y corregir”. La aplicación no necesita una base de audios: usa la voz del navegador.</p>
        ${voicePanel()}
        <p id="audioSupport" class="small muted"></p>
      </section>

      <section class="card" aria-labelledby="practice-title">
        <h2 id="practice-title">Practica poco a poco</h2>
        <p class="small muted">IPA entre barras: pronunciación broad de inglés general. Las formas débiles pueden variar dentro de una frase. “Corrección” comprueba si el reconocedor te ha entendido; no mide cada fonema con precisión perfecta.</p>
        <div class="practice-list">
          ${lesson.practice.map((item, i) => {
            const key = progressKey(lesson, i);
            return `
              <article class="practice ${isDone(lesson, i) ? 'done' : ''}" data-lesson="${escapeHTML(lesson.id)}" data-index="${i}" data-key="${escapeHTML(key)}">
                <p class="practice-target" lang="en">${escapeHTML(item.text)}</p>
                <p class="ipa" lang="en">${escapeHTML(item.ipa)}</p>
                <p class="practice-note">${escapeHTML(item.note || 'Escucha, repite y compara. No seas duro contigo mismo.')}</p>
                <div class="actions">
                  <button class="listen" type="button" data-action="listen">Escuchar</button>
                  <button class="listen" type="button" data-action="slow">Despacio</button>
                  <button class="speak" type="button" data-action="speak">Decir y corregir</button>
                  <button class="record" type="button" data-action="record">Grabar y comparar</button>
                  <button class="self-check ${isDone(lesson, i) ? 'done' : ''}" type="button" data-action="self">${isDone(lesson, i) ? 'Hecho' : 'Ya me sale'}</button>
                </div>
                <audio class="own-audio" controls hidden preload="metadata" aria-label="Tu grabación"></audio>
                <div class="feedback" role="status" aria-live="polite"></div>
                <div class="small muted" style="margin-top:.45rem">Mejor puntuación registrada: ${bestScore(lesson, i)}%</div>
              </article>`;
          }).join('')}
        </div>
      </section>

      <section class="practice-tip">
        <h2>Rutina recomendada</h2>
        <ol class="steps">
          <li>Escucha el modelo dos veces sin hablar.</li>
          <li>Repite en voz baja, imitando ritmo, no solo letras.</li>
          <li>Pulsa “Decir y corregir” y lee las palabras que faltan o sobran.</li>
          <li>Escucha tu grabación y compárala con el modelo; ajusta una cosa cada vez.</li>
          <li>Repite después de 5 minutos y otra vez al día siguiente.</li>
        </ol>
      </section>

      <nav class="lesson-nav" aria-label="Navegación entre lecciones">
        <button class="secondary" type="button" data-nav="${escapeHTML(previous?.id || '')}" ${previous ? '' : 'disabled'}>← ${escapeHTML(previous?.title || 'Principio')}</button>
        <button class="primary" type="button" data-nav="${escapeHTML(next?.id || '')}" ${next ? '' : 'disabled'}>${escapeHTML(next?.title || 'Fin')} →</button>
      </nav>
    </article>`;

  setGlobalStatus(`${lesson.title} · ${doneCount}/${lesson.practice.length}`);
  updateAudioSupport();
  updateProgress();
}

function renderSounds() {
  app.innerHTML = `
    <section class="sounds-page">
      <div class="lesson-header">
        <div class="eyebrow">Referencia</div>
        <h1>Mapa de sonidos del inglés</h1>
        <p class="lead">Una letra no siempre equivale a un sonido, y un sonido no siempre se escribe igual. IPA describe sonido; la ortografía describe escritura.</p>
      </div>
      <section class="note-box">
        <h2>Cómo usarlo</h2>
        <p>Pulsa «Escuchar todos» para oír todos los ejemplos del sonido, o pulsa una palabra suelta para escucharla sola. Pasa el ratón por cada palabra para ver su traducción. La voz lee solo el inglés, no el IPA.</p>
        <p class="small muted">Sistema de referencia: inglés general (sobre todo GA). [ ] sería una transcripción más estrecha; aquí se usan transcripciones amplias. Los acentos cambian alófonos y algunas fusiones.</p>
      </section>
      <h2 class="section-title">Consonantes</h2>
      <div class="phoneme-grid">
        ${phonemeList.filter(item => !['Vocal larga','Vocal corta','Diptongo','Vocal central','Vocal R','Diptongo UK','Vocal UK','Alofono'].includes(item.type) && !item.type.startsWith('Vocal')).map(renderPhoneme).join('')}
      </div>
      <h2 class="section-title">Vocales y diptongos</h2>
      <div class="phoneme-grid">
        ${phonemeList.filter(item => item.type.startsWith('Vocal') || item.type.startsWith('Diptongo')).map(renderPhoneme).join('')}
      </div>
      <p class="small muted">“UK” señala variantes del inglés británico, no una regla universal. En inglés general americano /ɒ/ suele no ser fonema distinto y /ɜː/ se representa /ɝː/.</p>
    </section>`;
  setGlobalStatus('Mapa de sonidos');
}

function renderVideos() {
  const list = state.tier === 'todos' ? videos : videos.filter(video => video.tier === state.tier);
  const cards = list.map(video => {
    const lesson = lessons.find(item => item.id === video.lesson);
    const level = lesson ? levels.find(item => item.id === lesson.level) : null;
    const tier = tiers.find(item => item.id === video.tier);
    return `
      <article class="video-card tier-${escapeHTML(video.tier)}">
        <button class="video-thumb" type="button"
                data-video-play="${escapeHTML(video.id)}"
                data-video-title="${escapeHTML(video.title)}"
                aria-label="Reproducir: ${escapeHTML(video.title)}">
          <img src="https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
          <span class="play-badge" aria-hidden="true">▶ Reproducir</span>
        </button>
        <div class="video-body">
          <p class="video-channel">${escapeHTML(video.channel)} <span class="video-tier">${escapeHTML(tier?.title || '')}</span></p>
          <h3>${escapeHTML(video.title)}</h3>
          <p class="video-note">${escapeHTML(video.note)}</p>
          ${lesson ? `<button class="secondary" type="button" data-nav="${escapeHTML(lesson.id)}">Practicar: ${escapeHTML(lesson.title)}${level ? ` · Nivel ${level.number}` : ''}</button>` : ''}
        </div>
      </article>`;
  }).join('');

  app.innerHTML = `
    <section class="videos-page">
      <div class="lesson-header">
        <div class="eyebrow">Aula de vídeo · ${videos.length} vídeos revisados uno a uno</div>
        <h1>Vídeos de pronunciación</h1>
        <p class="lead">Profesores de confianza seleccionados para acompañar cada nivel de la ruta. Cada vídeo enlaza con la lección que lo practica.</p>
      </div>
      <section class="note-box">
        <h2>Cómo usarlos</h2>
        <p>1. Mira el vídeo de tu nivel.  2. Pausa y repite en voz alta.  3. Pulsa “Practicar” para hacer la lección con audio y corrección de voz aquí mismo.</p>
        <p class="small muted">El vídeo solo se carga cuando pulsas reproducir, así la página sigue siendo rápida.</p>
      </section>
      <div class="tier-tabs video-tier-tabs" role="group" aria-label="Filtrar vídeos por nivel">${tierTabsHTML()}</div>
      <div class="video-grid">${cards || '<p class="empty-search">No hay vídeos en este nivel todavía.</p>'}</div>
    </section>`;
  setGlobalStatus(`Vídeos · ${list.length} disponibles`);
}

function renderRules() {
  const tierSections = tiers.map(tier => {
    const tierLevels = levels.filter(level => level.tier === tier.id);
    const tierLessons = lessons.filter(lesson => tierLevels.some(level => level.id === lesson.level));
    const rules = pronunciationRules.filter(rule => rule.tier === tier.id);
    const firstLesson = tierLessons[0];
    const lessonNumbers = tierLevels.map(level => level.number);
    const range = lessonNumbers.length ? `Niveles ${Math.min(...lessonNumbers)}–${Math.max(...lessonNumbers)}` : '';
    return `
      <section class="rule-tier" id="reglas-${escapeHTML(tier.id)}">
        <div class="rule-tier-header">
          <div>
            <div class="eyebrow">Nivel ${tier.number} · ${escapeHTML(tier.subtitle)}</div>
            <h2>${escapeHTML(tier.title)}</h2>
            <p class="lead">${escapeHTML(tier.description)}</p>
            <p class="tag">${range} · ${tierLessons.length} lecciones · ${rules.length} reglas</p>
          </div>
          ${firstLesson ? `<button class="primary" type="button" data-nav="${escapeHTML(firstLesson.id)}">Empezar por aquí</button>` : ''}
        </div>
        <div class="rule-grid">
          ${rules.map(rule => `
            <article class="rule-card">
              <h3>${escapeHTML(rule.title)}</h3>
              <p>${escapeHTML(rule.statement)}</p>
              <div class="rule-examples">
                ${rule.examples.map(example => `
                  <div class="rule-example">
                    <div>
                      <p class="practice-target" lang="en">${escapeHTML(example.text)}</p>
                      <p class="ipa" lang="en">${escapeHTML(example.ipa)}</p>
                      ${example.note ? `<p class="small muted">${escapeHTML(example.note)}</p>` : ''}
                    </div>
                    <button class="secondary" type="button" data-speak="${escapeHTML(example.text)}">Escuchar</button>
                  </div>`).join('')}
              </div>
            </article>`).join('')}
        </div>
      </section>`;
  }).join('');

  app.innerHTML = `
    <section class="rules-page">
      <div class="lesson-header">
        <div class="eyebrow">Referencia completa</div>
        <h1>Reglas de pronunciación</h1>
        <p class="lead">Las reglas que necesitas saber, organizadas como una ruta: primero el sonido, después las conexiones de palabra y por último el habla nativa real.</p>
      </div>
      <section class="note-box">
        <h2>Cómo estudiar esta página</h2>
        <p>No memorices todas las reglas de golpe. Elige tu nivel, lee una regla, escucha los ejemplos y ve a una lección para practicarla con micrófono. Las reglas avanzadas presuponen que ya controlas las básicas.</p>
        <p class="small muted">Las notaciones entre paréntesis o con símbolos especiales son variantes de acento. IPA describe el sonido amplio; no indica letras.</p>
      </section>
      ${tierSections}
    </section>`;
  setGlobalStatus('Reglas de pronunciación');
}

function tip(text, translation) {
  const gloss = translation || translateText(text);
  return `<span class="has-tip" data-tip="${escapeHTML(gloss)}" title="${escapeHTML(gloss)}" tabindex="0">${escapeHTML(text)}</span>`;
}

function speakMany(texts) {
  const list = (Array.isArray(texts) ? texts : String(texts).split('|'))
    .map(item => String(item).trim()).filter(Boolean);
  if (list.length) speak(list.join(', '));
}

function setInlineFeedback(id, kind, html) {
  const node = document.getElementById(id);
  if (!node) return;
  node.className = `inline-feedback ${kind || ''}`;
  node.innerHTML = html;
}

function normaliseWords(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/).map(word => word.replace(/^'+|'+$/g, '')).filter(Boolean);
}

function recognizeOnce(prompt, onResult, button, originalLabel = 'Decir y corregir') {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { setGlobalStatus('Reconocimiento no disponible. Usa Chrome o Edge.'); return; }
  if (!window.isSecureContext && !['localhost', '127.0.0.1'].includes(location.hostname)) {
    setGlobalStatus('El reconocimiento necesita HTTPS o localhost.'); return;
  }
  if (currentRecognition) { currentRecognition.abort(); currentRecognition = null; return; }
  const recognition = new Recognition();
  currentRecognition = recognition;
  recognition.lang = state.accent;
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.maxAlternatives = 3;
  const restore = () => { if (button) { button.disabled = false; button.textContent = originalLabel; } };
  if (button) { button.disabled = true; button.textContent = 'Escuchando…'; }
  setGlobalStatus(prompt);
  recognition.onresult = event => {
    currentRecognition = null;
    restore();
    onResult(Array.from(event.results[0]).map(item => item.transcript));
  };
  recognition.onerror = event => {
    currentRecognition = null;
    restore();
    setGlobalStatus(`No te he oído: ${event.error || 'error'}. Inténtalo otra vez.`);
  };
  recognition.onend = () => { currentRecognition = null; restore(); };
  recognition.start();
}

function renderRuleImages() {
  const cards = ruleImages.map(rule => `
    <article class="rule-image-card">
      <img src="${ruleImageDataURI(rule)}" alt="Regla visual: ${escapeHTML(rule.title)}" loading="lazy">
      <div class="rule-image-body">
        <h3>${escapeHTML(rule.title)}</h3>
        <p class="small muted">${tip(rule.examples.join(' · '))}</p>
        <button class="primary" type="button" data-speak-many="${escapeHTML(rule.examples.join('|'))}">Escuchar ejemplos</button>
      </div>
    </article>`).join('');
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Referencia visual · ${ruleImages.length} láminas</div>
        <h1>Reglas en imágenes</h1>
        <p class="lead">Láminas creadas para esta web con la regla, su IPA y ejemplos. Pulsa «Escuchar ejemplos» para oír las palabras en inglés.</p>
      </div>
      <section class="note-box">
        <h2>Escucha sin leer símbolos</h2>
        <p>El botón pronuncia solo las palabras en inglés: no dice las barras ni los símbolos IPA en voz alta. Pasa el ratón por un ejemplo para ver su traducción.</p>
      </section>
      <section class="card source-link">
        <h2>¿Buscabas las láminas originales?</h2>
        <p class="small muted">Estas láminas son propias. No copiamos las imágenes de otros creadores, pero puedes abrir la página oficial de <strong>Phonics with Fun</strong> en Facebook para ver las suyas.</p>
        <a class="primary" href="https://www.facebook.com/phonicswithfunn" target="_blank" rel="noopener noreferrer">Ver láminas originales en Facebook ↗</a>
      </section>
      <div class="rule-image-grid">${cards}</div>
    </section>`;
  setGlobalStatus('Reglas en imágenes');
}

function renderExampleBank() {
  const entries = exampleBank.filter(entry => state.tier === 'todos' || entry.tier === state.tier);
  const tiersTitle = tiers.find(item => item.id === state.tier)?.title || 'Todo';
  const items = entries.map(entry => {
    const all = [...entry.examples, ...entry.exceptions];
    const row = item => `
      <div class="bank-row">
        <div>${tip(item.text)}</div>
        <div class="ipa">${escapeHTML(item.ipa)}</div>
        <div>${tip(item.phrase)}</div>
        <div class="small">${escapeHTML(item.note || '—')}</div>
      </div>`;
    return `
      <details class="bank-item tier-${escapeHTML(entry.tier)}">
        <summary><strong>${escapeHTML(entry.rule)}</strong> <span class="tag">${entry.examples.length} ejemplos${entry.exceptions.length ? ` · ${entry.exceptions.length} excepciones` : ''}</span></summary>
        <p>${escapeHTML(entry.statement)}</p>
        <div class="bank-table">
          <div class="bank-row bank-head"><div>Inglés (hover = traducción)</div><div>IPA</div><div>Frase en contexto</div><div>Nota</div></div>
          ${entry.examples.map(row).join('')}
        </div>
        ${entry.exceptions.length ? `<h4>Excepciones</h4><div class="bank-table">${entry.exceptions.map(row).join('')}</div>` : ''}
        <button class="secondary" type="button" data-speak-many="${escapeHTML(all.map(item => item.text).join('|'))}">Escuchar todos los ejemplos</button>
      </details>`;
  }).join('');
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Banco de ejemplos · ${tiersTitle}</div>
        <h1>Ejemplos, frases y excepciones</h1>
        <p class="lead">Una norma, varios ejemplos con su IPA, una frase donde se usa y las excepciones. Pasa el ratón por el texto inglés para ver la traducción.</p>
      </div>
      <p class="small muted">Los ejemplos repetidos se han eliminado. La voz lee solo el inglés, nunca los símbolos IPA.</p>
      <div class="bank-list">${items || '<p class="empty-search">No hay ejemplos en este nivel.</p>'}</div>
    </section>`;
  setGlobalStatus(`Banco de ejemplos · ${entries.length} normas`);
}

function makeNumberQuiz() {
  const answer = randomNumber(numberRange);
  const range = numberRanges.find(item => item.id === numberRange);
  const options = new Set([answer]);
  const step = Math.max(1, Math.floor((range.max - range.min) / 10));
  let guard = 0;
  while (options.size < 4 && guard++ < 100) {
    const delta = Math.floor(Math.random() * (step * 6 + 1)) - step * 3;
    const candidate = Math.max(range.min, Math.min(range.max, answer + delta));
    if (candidate !== answer) options.add(candidate);
  }
  return { answer, options: [...options].sort(() => Math.random() - 0.5) };
}

function renderNumbers() {
  const info = numberInfo(numberValue);
  const quizInfo = numberQuiz ? numberInfo(numberQuiz.answer) : null;
  const rangeTabs = numberRanges.map(range => `
    <button type="button" class="tier-tab ${numberRange === range.id ? 'active' : ''}" data-num-range="${range.id}">${escapeHTML(range.title)}</button>`).join('');
  const quiz = numberQuiz ? `
    <section class="card" aria-labelledby="quiz-title">
      <h2 id="quiz-title">Adivina qué número se dice</h2>
      <p class="small muted">Escucha y elige el número correcto. Después inténtalo tú con el micrófono.</p>
      <button class="primary" type="button" data-speak="${escapeHTML(quizInfo.words)}">Escuchar el número oculto</button>
      <div class="quiz-options">
        ${numberQuiz.options.map(option => `<button class="secondary" type="button" data-guess="${option}">${option}</button>`).join('')}
      </div>
      <div id="numberQuizFeedback" class="inline-feedback"></div>
    </section>` : `
    <section class="card">
      <h2>Juego de adivinanza</h2>
      <p class="small muted">La web dirá un número y tendrás que elegir cuál es entre cuatro opciones.</p>
      <button class="primary" type="button" data-quiz-new="1">Empezar reto</button>
    </section>`;
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Práctica · números hasta 3 cifras</div>
        <h1>Números: leer, decir y adivinar</h1>
        <p class="lead">Del 0 al 999. Escucha, repite con corrección y juega a reconocer el número que se dice.</p>
      </div>
      <div class="tier-tabs" role="group" aria-label="Rango de números">${rangeTabs}</div>
      <section class="card">
        <label for="numberInput">Elige un número (0–999)</label>
        <div class="number-controls">
          <input id="numberInput" type="number" min="0" max="999" step="1" value="${numberValue}">
          <button class="secondary" type="button" data-num-show="1">Mostrar y escuchar</button>
        </div>
        <p class="number-display" lang="en">${tip(info.words)}</p>
        <p class="ipa">${escapeHTML(info.ipa)}</p>
        ${info.ukNote ? `<p class="small muted">${escapeHTML(info.ukNote)}</p>` : ''}
        <div class="actions">
          <button class="listen" type="button" data-speak="${escapeHTML(info.words)}">Escuchar</button>
          <button class="speak" type="button" data-check-number="1" data-label="Decir y corregir">Decir y corregir</button>
        </div>
        <div id="numberFeedback" class="inline-feedback"></div>
      </section>
      ${quiz}
    </section>`;
  setGlobalStatus(`Números · ${info.value}`);
}

function renderAuxiliaries() {
  const auxTabs = ['todos', ...new Set(auxRows.map(row => row.auxId))].map(id => {
    const label = id === 'todos' ? 'Todos' : (auxiliariesList.find(aux => aux.id === id)?.name || id);
    return `<button type="button" class="tier-tab ${auxFilter.aux === id ? 'active' : ''}" data-aux-filter="${escapeHTML(id)}">${escapeHTML(label)}</button>`;
  }).join('');
  const pronounTabs = ['todos', ...pronouns.map(pronoun => pronoun.word)].map(word => `
    <button type="button" class="tier-tab ${auxFilter.pronoun === word ? 'active' : ''}" data-pronoun-filter="${escapeHTML(word)}">${word === 'todos' ? 'Todos' : escapeHTML(word)}</button>`).join('');
  const rows = auxRows.filter(row =>
    (auxFilter.aux === 'todos' || row.auxId === auxFilter.aux) &&
    (auxFilter.pronoun === 'todos' || row.pronoun === auxFilter.pronoun)
  );
  const table = rows.map(row => `
    <article class="grammar-row">
      <div class="grammar-head">
        <div><strong>${escapeHTML(row.auxName)}</strong> + ${escapeHTML(row.pronoun)} <span class="small muted">(${escapeHTML(row.pronounEs)})</span></div>
        <div class="ipa">${escapeHTML(row.chunkIpa)}</div>
      </div>
      <p class="small">${escapeHTML(row.use)}</p>
      <div class="grammar-examples">
        <div>${tip(row.statement)} <span class="ipa">${escapeHTML(row.statementIpa)}</span></div>
        <div>${tip(row.question)} <span class="ipa">${escapeHTML(row.questionIpa)}</span></div>
      </div>
      <div class="actions">
        <button class="listen" type="button" data-speak="${escapeHTML(row.statement)}">Escuchar</button>
        <button class="speak" type="button" data-check-aux="${escapeHTML(row.id)}" data-label="Decir y corregir">Decir y corregir</button>
        <button class="secondary" type="button" data-ask-example="${escapeHTML(row.id)}" data-label="Pedir ejemplo">Pedir ejemplo</button>
      </div>
      <div id="fb-${escapeHTML(row.id)}" class="inline-feedback"></div>
    </article>`).join('');
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Gramática audible · ${auxRows.length} combinaciones</div>
        <h1>Auxiliares con cada pronombre</h1>
        <p class="lead">Para qué sirve cada auxiliar, cómo suena unido al pronombre, ejemplos en frase y práctica con micrófono.</p>
      </div>
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Filtrar auxiliares">${auxTabs}</div>
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Filtrar pronombres">${pronounTabs}</div>
      <p class="small muted">Mostrando ${rows.length} de ${auxRows.length} combinaciones. Las formas débiles son aproximadas.</p>
      <div class="grammar-list">${table || '<p class="empty-search">No hay combinaciones con ese filtro.</p>'}</div>
    </section>`;
  setGlobalStatus(`Auxiliares · ${rows.length} combinaciones`);
}

function renderQuestions() {
  const particleTabs = ['Todas', ...questionParticles.map(item => item.word)].map(word => `
    <button type="button" class="tier-tab ${questionFilter.particle === word ? 'active' : ''}" data-q-particle="${escapeHTML(word)}">${escapeHTML(word)}</button>`).join('');
  const auxIds = ['todos', ...new Set(questionCombos.map(item => item.auxId))];
  const auxTabs = auxIds.map(id => {
    const label = id === 'todos' ? 'Todos los auxiliares' : (auxiliariesList.find(aux => aux.id === id)?.name || id);
    return `<button type="button" class="tier-tab ${questionFilter.aux === id ? 'active' : ''}" data-q-aux="${escapeHTML(id)}">${escapeHTML(label)}</button>`;
  }).join('');
  const particle = questionParticles.find(item => item.word === questionFilter.particle);
  const rows = questionCombos.filter(item =>
    (questionFilter.particle === 'Todas' || item.particle === questionFilter.particle) &&
    (questionFilter.aux === 'todos' || item.auxId === questionFilter.aux)
  );
  const table = rows.map(row => `
    <div class="question-row">
      <div><strong>${tip(row.chunk)}</strong> <span class="ipa">${escapeHTML(row.ipa)}</span></div>
      <div class="small">${tip(row.example)}</div>
      <div class="actions">
        <button class="listen" type="button" data-speak="${escapeHTML(row.chunk)}">Escuchar</button>
        <button class="speak" type="button" data-check-question="${escapeHTML(row.id)}" data-label="Decir y corregir">Decir y corregir</button>
      </div>
      <div id="q-${escapeHTML(row.id)}" class="inline-feedback"></div>
    </div>`).join('');
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Preguntas · ${questionCombos.length} combinaciones posibles</div>
        <h1>Partículas interrogativas + pronombre + auxiliar</h1>
        <p class="lead">Todas las combinaciones gramaticales: partícula, auxiliar y pronombre unidos en habla conectada.</p>
      </div>
      ${particle ? `<section class="note-box"><h2>${escapeHTML(particle.word)}</h2><p>Se usa para ${escapeHTML(particle.use)}. Al unirse al auxiliar, las palabras pequeñas se reducen.</p></section>` : ''}
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Partícula interrogativa">${particleTabs}</div>
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Auxiliar de la pregunta">${auxTabs}</div>
      <p class="small muted">Mostrando ${rows.length} de ${questionCombos.length} combinaciones. Pasa el ratón para traducir; la voz lee solo el inglés.</p>
      <div class="question-list">${table || '<p class="empty-search">No hay combinaciones con ese filtro.</p>'}</div>
    </section>`;
  setGlobalStatus(`Preguntas · ${rows.length} combinaciones`);
}

function shuffleList(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function temariLevel() {
  if (temariState.points >= 80) return 'Master 👑';
  if (temariState.points >= 40) return 'Avanzado 🚀';
  if (temariState.points >= 15) return 'Intermedio 🌿';
  return 'Principiante 🌱';
}

function temariFilteredQuestions() {
  return temariUnit === 'todos'
    ? temariQuestions
    : temariQuestions.filter(question => question.unitId === temariUnit);
}

function renderTemari() {
  const tabs = [
    ['teoria', '📘 Teoría'], ['practica', '🎯 Práctica'], ['banco', '📚 Banco de ejercicios'],
    ['listening', '🔊 Listening'], ['puntos', '🏆 Mis puntos']
  ].map(([id, title]) => `
    <button type="button" class="tier-tab ${temariTab === id ? 'active' : ''}" data-temari-tab="${id}">${title}</button>`).join('');

  const unitTabs = ['todos', ...temariUnits.map(unit => unit.id)].map(id => {
    const label = id === 'todos' ? 'Todas las unidades' : `Unit ${temariUnits.find(unit => unit.id === id).number}: ${temariUnits.find(unit => unit.id === id).title}`;
    return `<button type="button" class="tier-tab ${temariUnit === id ? 'active' : ''}" data-temari-unit="${id}">${escapeHTML(label)}</button>`;
  }).join('');

  let content = '';

  if (temariTab === 'teoria') {
    content = temariUnits.map(unit => `
      <details class="temari-unit">
        <summary><strong>Unit ${unit.number}: ${escapeHTML(unit.title)}</strong> <span class="tag">${escapeHTML(unit.reference)}</span></summary>
        ${unit.topics.map(topic => `
          <article class="temari-topic">
            <h3>${escapeHTML(topic.name)}</h3>
            <p>${escapeHTML(topic.explanation)}</p>
            <div class="example-chips">
              ${topic.examples.map(example => `<button class="word-chip" type="button" data-speak="${escapeHTML(example)}" title="${escapeHTML(translateText(example))}">${escapeHTML(example)}</button>`).join('')}
            </div>
            <div class="actions">
              <button class="listen" type="button" data-speak-many="${escapeHTML(topic.examples.join('|'))}">🔊 Escuchar ejemplos</button>
              <button class="secondary" type="button" data-temari-practice="${escapeHTML(topic.id)}">Practicar este punto</button>
            </div>
          </article>`).join('')}
      </details>`).join('');
  } else if (temariTab === 'practica') {
    const question = temariQuiz?.questions[temariQuiz.index];
    content = `
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Unidad">${unitTabs}</div>
      <section class="card">
        <h2>Práctica guiada</h2>
        <p class="small muted">Cinco preguntas al azar. Cada acierto suma 1 punto y verás la explicación.</p>
        <button class="primary" type="button" data-temari-start="1">Empezar 5 preguntas</button>
      </section>
      ${question ? `
      <section class="card temari-question">
        <p class="small muted">Pregunta ${temariQuiz.index + 1} de ${temariQuiz.questions.length}</p>
        <h3>${escapeHTML(question.text)}</h3>
        <div class="quiz-options">
          ${question.options.map((option, index) => `
            <button class="secondary ${temariQuiz.answered ? (index === question.answer ? 'correct' : index === temariQuiz.chosen ? 'wrong' : '') : ''}"
                    type="button" data-temari-option="${index}">${escapeHTML(option)}</button>`).join('')}
        </div>
        ${temariQuiz.answered ? `
          <div class="inline-feedback ${temariQuiz.chosen === question.answer ? 'good' : 'bad'}">
            <strong>${temariQuiz.chosen === question.answer ? '¡Correcto! +1 punto' : 'No es correcto.'}</strong> ${escapeHTML(question.explanation)}
          </div>
          <button class="primary" type="button" data-temari-next="1">${temariQuiz.index + 1 < temariQuiz.questions.length ? 'Siguiente pregunta' : 'Ver resultado'}</button>` : ''}
      </section>` : ''}`;
  } else if (temariTab === 'banco') {
    const questions = temariFilteredQuestions();
    content = `
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Unidad">${unitTabs}</div>
      <p class="small muted">${questions.length} ejercicios. Escribe tu respuesta pulsando una opción; verás la explicación y sumarás puntos si aciertas.</p>
      <div class="temari-bank">
        ${questions.map(question => `
          <article class="temari-question" data-temari-question="${escapeHTML(question.id)}">
            <p class="small muted">${escapeHTML(question.topicName)}</p>
            <h3>${escapeHTML(question.text)}</h3>
            <div class="quiz-options">
              ${question.options.map((option, index) => `<button class="secondary" type="button" data-temari-bank-option="${index}">${escapeHTML(option)}</button>`).join('')}
            </div>
            <div id="bankfb-${escapeHTML(question.id)}" class="inline-feedback ${temariState.done[question.id] === true ? 'good' : temariState.done[question.id] === false ? 'bad' : ''}">
              ${temariState.done[question.id] === true ? '✅ Ya respondido correctamente.' : temariState.done[question.id] === false ? '❌ Respondido incorrectamente. Puedes intentarlo otra vez.' : ''}
            </div>
          </article>`).join('')}
      </div>`;
  } else if (temariTab === 'listening') {
    content = temariTopics.map(topic => `
      <section class="card">
        <h3>${escapeHTML(topic.name)}</h3>
        <div class="example-chips">
          ${topic.examples.map(example => `<button class="word-chip" type="button" data-speak="${escapeHTML(example)}" title="${escapeHTML(translateText(example))}">${escapeHTML(example)}</button>`).join('')}
        </div>
        <button class="listen" type="button" data-speak-many="${escapeHTML(topic.examples.join('|'))}">🔊 Escuchar todos</button>
      </section>`).join('');
  } else {
    const done = Object.values(temariState.done).filter(Boolean).length;
    content = `
      <section class="card">
        <h2>${temariLevel()}</h2>
        <p>Tus puntos: <strong>${temariState.points}</strong></p>
        <p class="small muted">Ejercicios acertados: ${done} de ${temariQuestions.length} · Nivel: ${temariLevel()}</p>
        <progress max="${Math.max(80, temariState.points)}" value="${temariState.points}"></progress>
        <button class="secondary" type="button" data-temari-reset="1">Reiniciar puntos</button>
      </section>`;
  }

  app.innerHTML = `
    <section class="tools-page temari-page">
      <div class="lesson-header">
        <div class="eyebrow">Temari BAT 1 · 6 unidades · ${temariQuestions.length} ejercicios</div>
        <h1>Temari BAT 1: contenido de la foto</h1>
        <p class="lead">Todos los puntos de la foto explicados, con ejemplos, escucha y práctica corregida. Misma estructura que tu web de tiempos verbales.</p>
        <div class="lesson-meta"><span class="badge">⭐ ${temariState.points} puntos</span><span class="badge">🏆 ${temariLevel()}</span></div>
      </div>
      <div class="tier-tabs" role="group" aria-label="Secciones">${tabs}</div>
      ${content}
    </section>`;
  setGlobalStatus(`Temari BAT 1 · ${temariTab} · ${temariState.points} puntos`);
}

function renderPhotos() {
  const tabs = photoCategories.map(category => `
    <button type="button" class="tier-tab ${photoFilter === category.id ? 'active' : ''}" data-photo-cat="${category.id}">${escapeHTML(category.title)}</button>`).join('');
  const cards = photoCards.filter(card => photoFilter === 'todos' || card.categoria === photoFilter);
  const html = cards.map(card => {
    const category = photoCategories.find(item => item.id === card.categoria);
    return `
      <article class="photo-card ${card.excepcion ? 'has-exception' : ''}">
        <img src="images/phonics/${encodeURIComponent(card.file)}" alt="Foto de fonética: ${escapeHTML(card.regla)}" loading="lazy">
        <div class="photo-body">
          <span class="tag">${escapeHTML(category?.title || card.categoria)}</span>
          <p>${escapeHTML(card.regla)}</p>
          ${card.excepcion ? `<p class="exception-note">Excepción: ${escapeHTML(card.excepcion)}</p>` : ''}
          <div class="example-chips">
            ${card.palabras.map(word => `<button class="word-chip" type="button" data-speak="${escapeHTML(word)}" title="${escapeHTML(translateText(word))}">${escapeHTML(word)}</button>`).join('')}
          </div>
          <p class="small muted">Pulsa una palabra para oírla. Pasa el ratón para ver su traducción.</p>
        </div>
      </article>`;
  }).join('');
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Archivo visual · ${photoCards.length} fotos recoloradas</div>
        <h1>Fotos de fonética: normas y excepciones</h1>
        <p class="lead">Imágenes recoloradas a partir de la carpeta local, con duplicados eliminados. Cada foto explica su norma, se clasifica por tipo y permite escuchar sus palabras.</p>
      </div>
      <div class="tier-tabs grammar-tabs" role="group" aria-label="Clasificar por norma de fonética">${tabs}</div>
      <p class="small muted">Mostrando ${cards.length} de ${photoCards.length} fotos. El audio pronuncia solo el inglés; nunca lee símbolos IPA.</p>
      <div class="photo-grid">${html || '<p class="empty-search">No hay fotos de este tipo.</p>'}</div>
    </section>`;
  setGlobalStatus(`Fotos de fonética · ${cards.length}`);
}

function renderWordImages() {
  const kinds = [
    { id: 'todos', title: 'Todas' },
    { id: 'regla', title: 'Siguen la regla' },
    { id: 'excepcion', title: 'Excepciones' }
  ];
  const tabs = kinds.map(kind => `
    <button type="button" class="tier-tab ${wordFilter === kind.id ? 'active' : ''}" data-word-kind="${kind.id}">${escapeHTML(kind.title)}</button>`).join('');
  const rows = wordImages.filter(card =>
    (state.tier === 'todos' || card.tier === state.tier) &&
    (wordFilter === 'todos' || card.kind === wordFilter)
  );
  const cards = rows.map(card => `
    <article class="rule-image-card word-image-card ${card.kind === 'excepcion' ? 'is-exception' : ''}">
      <img src="${wordImageDataURI(card)}" alt="Palabra: ${escapeHTML(card.word)}" loading="lazy">
      <div class="rule-image-body">
        <h3>${tip(card.word)}</h3>
        <p class="small muted">${escapeHTML(card.rule)}${card.kind === 'excepcion' ? ' · excepción' : ''}</p>
        <div class="actions">
          <button class="listen" type="button" data-speak="${escapeHTML(card.word)}">Escuchar palabra</button>
          <button class="secondary" type="button" data-speak="${escapeHTML(card.phrase)}">Escuchar frase</button>
        </div>
      </div>
    </article>`).join('');
  app.innerHTML = `
    <section class="tools-page">
      <div class="lesson-header">
        <div class="eyebrow">Galería de palabras · ${rows.length} láminas</div>
        <h1>Palabras: reglas y excepciones</h1>
        <p class="lead">Cada imagen muestra una palabra, su IPA, la regla que sigue o si es una excepción, y una frase donde aparece. El audio pronuncia solo el inglés.</p>
      </div>
      <div class="tier-tabs" role="group" aria-label="Filtrar por regla o excepción">${tabs}</div>
      <p class="small muted">Pasa el ratón por la palabra para ver su traducción. Se usan solo ejemplos únicos del banco.</p>
      <div class="rule-image-grid">${cards || '<p class="empty-search">No hay láminas con estos filtros.</p>'}</div>
    </section>`;
  setGlobalStatus(`Palabras en imágenes · ${rows.length}`);
}

function phonemeExamples(item) {
  const raw = [item.example, ...(item.pairs || []).flatMap(pair => pair.split('—'))];
  return [...new Set(raw.map(word => word.trim()).filter(Boolean))];
}

function renderPhoneme(item) {
  const examples = phonemeExamples(item);
  return `
    <article class="phoneme">
      <div class="phoneme-top">
        <div><span class="symbol">${escapeHTML(item.symbol)}</span><div class="tag">${escapeHTML(item.name)} · ${escapeHTML(item.type)}</div></div>
        <button class="secondary" type="button" data-speak-many="${escapeHTML(examples.join('|'))}">Escuchar todos (${examples.length})</button>
      </div>
      <p><strong lang="en">${escapeHTML(item.example)}</strong></p>
      <div class="example-chips">
        ${examples.map(word => `<button class="word-chip" type="button" data-speak="${escapeHTML(word)}" title="${escapeHTML(translateText(word))}">${escapeHTML(word)}</button>`).join('')}
      </div>
      <p class="small">${escapeHTML(item.spanish)}</p>
      <p class="small muted">${escapeHTML(item.tip)}</p>
    </article>`;
}

function updateAudioSupport() {
  const recognitionAvailable = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const synthesisAvailable = 'speechSynthesis' in window;
  const secure = window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const recordingAvailable = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  document.getElementById('audioSupport').textContent =
    `Audio: ${synthesisAvailable ? 'disponible' : 'no disponible'} · Reconocimiento de voz: ${recognitionAvailable ? 'disponible' : 'no disponible'} · Grabación local: ${recordingAvailable ? 'disponible' : 'no disponible'} · Contexto seguro: ${secure ? 'sí' : 'no'}. ` +
    `Usa Chrome o Edge para más funciones. El micrófono necesita permiso y, normalmente, HTTPS o localhost. ${recognitionAvailable ? '' : 'Si no hay reconocimiento, usa “Grabar y comparar” y la autocorrección.'}`;
}

function populateVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = window.speechSynthesis.getVoices();
  const select = document.getElementById('voiceSelect');
  if (!select) return;
  const englishVoices = voices.filter(voice => voice.lang.toLowerCase().startsWith('en'));
  select.innerHTML = '<option value="">Voz automática</option>' + englishVoices.map(voice =>
    `<option value="${escapeHTML(voice.voiceURI)}" ${voice.voiceURI === state.voiceURI ? 'selected' : ''}>${escapeHTML(voice.name)} (${escapeHTML(voice.lang)})</option>`
  ).join('');
}

function chooseVoice() {
  const exact = voices.find(voice => voice.voiceURI === state.voiceURI);
  if (exact) return exact;
  return voices.find(voice => voice.lang.toLowerCase().replace('_', '-').startsWith(state.accent.toLowerCase())) ||
    voices.find(voice => voice.lang.toLowerCase().startsWith('en')) || null;
}

function speak(text, rateMultiplier = 1) {
  if (!('speechSynthesis' in window)) { setGlobalStatus('Este navegador no tiene síntesis de voz.'); return; }
  if (!text.trim()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.accent;
  utterance.rate = Math.min(1.4, Math.max(0.45, state.rate * rateMultiplier));
  utterance.pitch = 1;
  utterance.volume = 1;
  const voice = chooseVoice();
  if (voice) { utterance.voice = voice; utterance.lang = voice.lang; }
  utterance.onstart = () => { speaking = true; setGlobalStatus('Reproduciendo audio…'); };
  utterance.onend = () => { speaking = false; setGlobalStatus('Audio terminado.'); };
  utterance.onerror = event => { speaking = false; setGlobalStatus(`No pude reproducir audio: ${event.error || 'error desconocido'}.`); };
  window.speechSynthesis.speak(utterance);
  // Algunas versiones de Chrome necesitan una reanudación explícita.
  window.speechSynthesis.resume();
}

function setFeedback(article, kind, html) {
  const feedback = article.querySelector('.feedback');
  feedback.className = `feedback ${kind}`;
  feedback.innerHTML = html;
}

function renderSpeechFeedback(article, target, evaluation, recognisedText) {
  const { score, exact, diff } = evaluation;
  const kind = score >= 85 ? 'good' : score >= 50 ? 'partial' : 'bad';
  const missing = diff.filter(item => item.type === 'missing').map(item => item.word);
  const extra = diff.filter(item => item.type === 'extra').map(item => item.word);
  let title = 'Repite después del modelo.';
  if (exact || score === 100) title = '¡El reconocedor te ha entendido exactamente!';
  else if (score >= 85) title = 'Muy cerca. Revisa el ritmo y las palabras débiles.';
  else if (score >= 50) title = 'Parte correcta; hay palabras que corregir.';
  else title = 'Escucha otra vez, despacio, y repite por trozos.';
  const diffHTML = [
    missing.length ? `<div><strong>Falta o se ha entendido poco:</strong> <span class="diff-list">${missing.map(word => `<span class="diff missing">${escapeHTML(word)}</span>`).join('')}</span></div>` : '',
    extra.length ? `<div><strong>Sobrante o escuchado de más:</strong> <span class="diff-list">${extra.map(word => `<span class="diff extra">${escapeHTML(word)}</span>`).join('')}</span></div>` : ''
  ].join('');
  const hint = `<p class="small"><strong>Objetivo:</strong> ${escapeHTML(article.querySelector('.ipa')?.textContent || '')}. ${exact ? 'Ahora compara tu acento, no solo las palabras.' : 'No solo corrijas las letras: vuelve a escuchar la pronunciación completa.'}</p>`;
  setFeedback(article, kind, `
    <p><span class="score">Puntuación aproximada: ${score}%</span> · ${escapeHTML(title)}</p>
    <p class="heard"><strong>El reconocedor ha entendido:</strong> “${escapeHTML(recognisedText || '(nada)')}”</p>
    ${diffHTML}
    ${hint}
    <p class="small muted">Esto no certifica fonética perfecta. Si te ha entendido pero notas diferencia de acento, usa tu grabación y el IPA. Si no te ha entendido, repite con más claridad.</p>`);
}

function startSpeech(article, target) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = article.querySelector('[data-action="speak"]');
  if (!Recognition) {
    setFeedback(article, 'partial', 'Este navegador no ofrece reconocimiento de voz. Usa Chrome/Edge o graba y compárate tú mismo. <a href="https://github.com/Mara1978-val/english-phonetics-coach#corrección-automática" target="_blank" rel="noopener">Ver límites</a>.');
    return;
  }
  if (currentRecognition) { currentRecognition.abort(); currentRecognition = null; return; }
  if (activeRecorder?.state === 'recording') {
    setFeedback(article, 'partial', 'Detén la grabación antes de usar la corrección automática, para que el micrófono no compita.');
    return;
  }
  if (!window.isSecureContext && !['localhost', '127.0.0.1'].includes(location.hostname)) {
    setFeedback(article, 'bad', 'El reconocimiento necesita un contexto seguro: abre la web por HTTPS o localhost.');
    return;
  }

  const recognition = new Recognition();
  currentRecognition = recognition;
  recognition.lang = state.accent;
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.maxAlternatives = 3;
  button.disabled = true;
  button.textContent = 'Escuchando…';
  setFeedback(article, '', 'Habla ahora, con calma. Si no te entiende, inténtalo otra vez.');

  recognition.onresult = event => {
    const result = event.results[0];
    const alternatives = Array.from(result).map(item => item.transcript);
    const evaluations = alternatives.map(text => evaluateSpeech(target, text));
    const bestIndex = evaluations.reduce((best, item, index, array) => item.score > array[best].score ? index : best, 0);
    const evaluation = evaluations[bestIndex];
    const recognisedText = alternatives[bestIndex] || '';
    const lesson = lessons.find(item => item.id === article.dataset.lesson);
    const practiceIndex = Number(article.dataset.index);
    if (lesson) {
      const key = progressKey(lesson, practiceIndex);
      state.scores[key] = Math.max(Number(state.scores[key] || 0), evaluation.score);
      if (evaluation.score >= 85) state.completed[key] = true;
      saveState();
    }
    renderSpeechFeedback(article, target, evaluation, recognisedText);
  };
  recognition.onnomatch = () => setFeedback(article, 'bad', 'No ha reconocido ninguna palabra. Vuelve a escuchar y habla más cerca del micrófono.');
  recognition.onerror = event => {
    const messages = {
      'not-allowed': 'No has dado permiso al micrófono.',
      'service-not-allowed': 'El servicio de reconocimiento no está permitido.',
      'no-speech': 'No he oído voz. Inténtalo otra vez.',
      'audio-capture': 'No encuentro un micrófono.',
      'network': 'El reconocedor necesita conexión o no responde.',
      'aborted': 'Reconocimiento cancelado.'
    };
    setFeedback(article, 'bad', `${escapeHTML(messages[event.error] || `Error: ${event.error || 'desconocido'}`)} Puedes usar grabación local y autocorrección.`);
  };
  recognition.onend = () => {
    currentRecognition = null;
    button.disabled = false;
    button.textContent = 'Decir y corregir';
    updateProgress();
  };
  try { recognition.start(); }
  catch (error) {
    currentRecognition = null;
    button.disabled = false;
    button.textContent = 'Decir y corregir';
    setFeedback(article, 'bad', `No pude iniciar el micrófono: ${escapeHTML(error.message)}`);
  }
}

async function toggleRecording(article, button) {
  if (currentRecognition) {
    currentRecognition.abort();
    currentRecognition = null;
    setFeedback(article, 'partial', 'He cancelado la corrección automática para grabarte. Habla con calma y pulsa “Parar grabación”.');
    return;
  }
  if (activeRecorder?.state === 'recording') { activeRecorder.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    setFeedback(article, 'bad', 'Este navegador no permite grabación local. Usa el reconocimiento de voz si está disponible.');
    return;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    activeRecorder = recorder;
    activeStream = stream;
    activeArticle = article;
    activeRecordingButton = button;
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    recorder.onerror = () => setFeedback(article, 'bad', 'No pude grabar. Revisa el permiso del micrófono.');
    recorder.onstop = () => {
      stream.getTracks().forEach(track => track.stop());
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      if (ownAudioURL) URL.revokeObjectURL(ownAudioURL);
      ownAudioURL = URL.createObjectURL(blob);
      const audio = article.querySelector('.own-audio');
      audio.src = ownAudioURL;
      audio.hidden = false;
      setFeedback(article, 'partial', 'Grabación lista. Pulsa reproducir en tu grabación y compárala con “Escuchar”. No se ha subido ni guardado en disco.');
      activeRecorder = null;
      activeStream = null;
      activeArticle = null;
      activeRecordingButton = null;
      button.textContent = 'Grabar y comparar';
    };
    recorder.start();
    button.textContent = 'Parar grabación';
    setFeedback(article, '', 'Grabando… Habla la frase completa. Pulsa “Parar grabación”.');
  } catch (error) {
    activeStream?.getTracks().forEach(track => track.stop());
    activeRecorder = null;
    activeStream = null;
    activeArticle = null;
    activeRecordingButton = null;
    button.textContent = 'Grabar y comparar';
    setFeedback(article, 'bad', `No pude acceder al micrófono: ${escapeHTML(error.message)}. Revisa permisos y usa HTTPS o localhost.`);
  }
}

function render() {
  const hash = location.hash.replace(/^#/, '');
  if (hash === 'sounds') renderSounds();
  else if (hash === 'reglas') renderRules();
  else if (hash === 'videos') renderVideos();
  else if (hash === 'imagenes') renderRuleImages();
  else if (hash === 'banco') renderExampleBank();
  else if (hash === 'numeros') renderNumbers();
  else if (hash === 'auxiliares') renderAuxiliaries();
  else if (hash === 'preguntas') renderQuestions();
  else if (hash === 'palabras') renderWordImages();
  else if (hash === 'fotos') renderPhotos();
  else if (hash === 'temari') renderTemari();
  else if (hash.startsWith('temari-')) {
    const tab = hash.slice(7);
    if (['teoria', 'practica', 'banco', 'listening', 'puntos'].includes(tab)) temariTab = tab;
    renderTemari();
  }
  else renderLesson();
  renderNav();
  populateVoices();
}

function handleAppClick(event) {
  const videoPlay = event.target.closest('[data-video-play]');
  if (videoPlay) {
    const id = videoPlay.dataset.videoPlay;
    if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
      const title = videoPlay.dataset.videoTitle || 'Vídeo de pronunciación';
      const frame = document.createElement('div');
      frame.className = 'video-frame';
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${escapeHTML(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
      videoPlay.replaceWith(frame);
      frame.querySelector('iframe')?.focus();
    }
    return;
  }

  const manyButton = event.target.closest('[data-speak-many]');
  if (manyButton) { speakMany(manyButton.dataset.speakMany); return; }

  const rangeButton = event.target.closest('[data-num-range]');
  if (rangeButton) {
    numberRange = rangeButton.dataset.numRange;
    numberValue = randomNumber(numberRange);
    numberQuiz = null;
    renderNumbers();
    return;
  }

  const showNumber = event.target.closest('[data-num-show]');
  if (showNumber) {
    const input = document.getElementById('numberInput');
    numberValue = Math.max(0, Math.min(999, Math.round(Number(input?.value) || 0)));
    numberQuiz = null;
    renderNumbers();
    speak(numberInfo(numberValue).words);
    return;
  }

  const newQuiz = event.target.closest('[data-quiz-new]');
  if (newQuiz) {
    numberQuiz = makeNumberQuiz();
    renderNumbers();
    speak(numberInfo(numberQuiz.answer).words);
    return;
  }

  const guess = event.target.closest('[data-guess]');
  if (guess && numberQuiz) {
    const value = Number(guess.dataset.guess);
    if (value === numberQuiz.answer) {
      setInlineFeedback('numberQuizFeedback', 'good', `¡Correcto! El número era ${numberQuiz.answer}.`);
    } else {
      setInlineFeedback('numberQuizFeedback', 'bad', `No era ${value}. Vuelve a escuchar: era ${numberQuiz.answer}.`);
      speak(numberInfo(numberQuiz.answer).words);
    }
    return;
  }

  const checkNumber = event.target.closest('[data-check-number]');
  if (checkNumber) {
    const target = numberInfo(numberValue).words;
    recognizeOnce('Di el número en inglés…', alternatives => {
      const best = alternatives.map(text => evaluateSpeech(target, text)).sort((a, b) => b.score - a.score)[0];
      setInlineFeedback('numberFeedback', best.score >= 85 ? 'good' : best.score >= 50 ? 'partial' : 'bad',
        `<p><strong>Objetivo:</strong> ${escapeHTML(target)} · <strong>Puntuación aproximada:</strong> ${best.score}%</p><p>He oído: “${escapeHTML(best.recognized || 'nada')}”.</p>`);
    }, checkNumber, checkNumber.dataset.label || 'Decir y corregir');
    return;
  }

  const auxFilterButton = event.target.closest('[data-aux-filter]');
  if (auxFilterButton) { auxFilter.aux = auxFilterButton.dataset.auxFilter; renderAuxiliaries(); return; }
  const pronounFilterButton = event.target.closest('[data-pronoun-filter]');
  if (pronounFilterButton) { auxFilter.pronoun = pronounFilterButton.dataset.pronounFilter; renderAuxiliaries(); return; }
  const temariTabButton = event.target.closest('[data-temari-tab]');
  if (temariTabButton) { temariTab = temariTabButton.dataset.temariTab; renderTemari(); return; }
  const temariUnitButton = event.target.closest('[data-temari-unit]');
  if (temariUnitButton) { temariUnit = temariUnitButton.dataset.temariUnit; temariQuiz = null; renderTemari(); return; }
  const temariPractice = event.target.closest('[data-temari-practice]');
  if (temariPractice) {
    const topic = temariTopics.find(item => item.id === temariPractice.dataset.temariPractice);
    if (topic) {
      temariUnit = topic.unit;
      temariTab = 'practica';
      temariQuiz = { questions: shuffleList(temariQuestions.filter(item => item.topicId === topic.id)).slice(0, 5), index: 0, answered: false, chosen: null };
      renderTemari();
    }
    return;
  }
  const temariStart = event.target.closest('[data-temari-start]');
  if (temariStart) {
    temariQuiz = { questions: shuffleList(temariFilteredQuestions()).slice(0, 5), index: 0, answered: false, chosen: null };
    renderTemari();
    return;
  }
  const temariOption = event.target.closest('[data-temari-option]');
  if (temariOption && temariQuiz && !temariQuiz.answered) {
    const question = temariQuiz.questions[temariQuiz.index];
    temariQuiz.chosen = Number(temariOption.dataset.temariOption);
    temariQuiz.answered = true;
    const correct = temariQuiz.chosen === question.answer;
    if (!(question.id in temariState.done)) {
      temariState.done[question.id] = correct;
      if (correct) temariState.points += 1;
      saveTemariState();
    }
    renderTemari();
    return;
  }
  const temariNext = event.target.closest('[data-temari-next]');
  if (temariNext && temariQuiz) {
    temariQuiz.index += 1;
    if (temariQuiz.index >= temariQuiz.questions.length) {
      setGlobalStatus(`Reto terminado · ${temariState.points} puntos`);
      temariQuiz = null;
    }
    renderTemari();
    return;
  }
  const bankOption = event.target.closest('[data-temari-bank-option]');
  if (bankOption) {
    const card = bankOption.closest('[data-temari-question]');
    const id = card?.dataset.temariQuestion;
    const question = temariQuestions.find(item => item.id === id);
    if (question && card) {
      const chosen = Number(bankOption.dataset.temariBankOption);
      const correct = chosen === question.answer;
      const first = !(id in temariState.done);
      if (first) {
        temariState.done[id] = correct;
        if (correct) temariState.points += 1;
        saveTemariState();
      }
      card.querySelectorAll('[data-temari-bank-option]').forEach((button, index) => {
        button.classList.toggle('correct', index === question.answer);
        button.classList.toggle('wrong', index === chosen && !correct);
      });
      setInlineFeedback(`bankfb-${id}`, correct ? 'good' : 'bad',
        `<strong>${correct ? '¡Correcto!' : 'No es correcto.'}</strong> ${escapeHTML(question.explanation)}${first ? '' : ' Ya habías respondido antes.'}`);
      setGlobalStatus(`Temari · ${temariState.points} puntos`);
    }
    return;
  }
  const temariReset = event.target.closest('[data-temari-reset]');
  if (temariReset) { temariState = { points: 0, done: {} }; saveTemariState(); renderTemari(); return; }

  const photoCategoryButton = event.target.closest('[data-photo-cat]');
  if (photoCategoryButton) { photoFilter = photoCategoryButton.dataset.photoCat; renderPhotos(); return; }
  const wordKindButton = event.target.closest('[data-word-kind]');
  if (wordKindButton) { wordFilter = wordKindButton.dataset.wordKind; renderWordImages(); return; }
  const particleButton = event.target.closest('[data-q-particle]');
  if (particleButton) { questionFilter.particle = particleButton.dataset.qParticle; renderQuestions(); return; }
  const questionAuxButton = event.target.closest('[data-q-aux]');
  if (questionAuxButton) { questionFilter.aux = questionAuxButton.dataset.qAux; renderQuestions(); return; }

  const checkAux = event.target.closest('[data-check-aux]');
  if (checkAux) {
    const row = auxRows.find(item => item.id === checkAux.dataset.checkAux);
    if (row) recognizeOnce(`Di: ${row.statement}`, alternatives => {
      const best = alternatives.map(text => evaluateSpeech(row.statement, text)).sort((a, b) => b.score - a.score)[0];
      setInlineFeedback(`fb-${row.id}`, best.score >= 85 ? 'good' : best.score >= 50 ? 'partial' : 'bad',
        `<p><strong>Objetivo:</strong> ${escapeHTML(row.statement)} · <strong>${best.score}%</strong></p><p>He oído: “${escapeHTML(best.recognized || 'nada')}”.</p>`);
    }, checkAux, checkAux.dataset.label || 'Decir y corregir');
    return;
  }

  const askExample = event.target.closest('[data-ask-example]');
  if (askExample) {
    const row = auxRows.find(item => item.id === askExample.dataset.askExample);
    if (row) recognizeOnce(`Di una frase con “${row.pronoun} ${row.form}”…`, alternatives => {
      const transcript = alternatives[0] || '';
      const words = normaliseWords(transcript);
      const hasPronoun = words.includes(row.pronoun.toLowerCase());
      const hasAux = words.includes(row.form.toLowerCase());
      const ok = hasPronoun && hasAux && words.length >= 3;
      setInlineFeedback(`fb-${row.id}`, ok ? 'good' : 'partial',
        `<p>He oído: “${escapeHTML(transcript || 'nada')}”.</p><p>${ok ? 'Buen ejemplo: usas el pronombre y el auxiliar correctos.' : `Necesito oír “${escapeHTML(row.pronoun)} ${escapeHTML(row.form)}” en tu frase.`}</p><p class="small">Modelo: ${escapeHTML(row.statement)}</p>`);
    }, askExample, askExample.dataset.label || 'Pedir ejemplo');
    return;
  }

  const checkQuestion = event.target.closest('[data-check-question]');
  if (checkQuestion) {
    const row = questionCombos.find(item => item.id === checkQuestion.dataset.checkQuestion);
    if (row) recognizeOnce(`Di: ${row.chunk}`, alternatives => {
      const best = alternatives.map(text => evaluateSpeech(row.chunk, text)).sort((a, b) => b.score - a.score)[0];
      setInlineFeedback(`q-${row.id}`, best.score >= 85 ? 'good' : best.score >= 50 ? 'partial' : 'bad',
        `<p><strong>Objetivo:</strong> ${escapeHTML(row.chunk)} · <strong>${best.score}%</strong></p><p>He oído: “${escapeHTML(best.recognized || 'nada')}”.</p>`);
    }, checkQuestion, checkQuestion.dataset.label || 'Decir y corregir');
    return;
  }

  const soundButton = event.target.closest('[data-speak]');
  if (soundButton) { speak(soundButton.dataset.speak); return; }

  const navButton = event.target.closest('[data-nav]');
  if (navButton) {
    if (!navButton.dataset.nav) return;
    location.hash = navButton.dataset.nav;
    app.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const practice = event.target.closest('.practice');
  const actionButton = event.target.closest('[data-action]');
  if (!practice || !actionButton) return;
  const target = practice.querySelector('.practice-target')?.textContent || '';
  const lesson = lessons.find(item => item.id === practice.dataset.lesson);
  const index = Number(practice.dataset.index);
  const action = actionButton.dataset.action;
  if (action === 'listen') speak(target);
  else if (action === 'slow') speak(target, 0.65);
  else if (action === 'speak') startSpeech(practice, target);
  else if (action === 'record') toggleRecording(practice, actionButton);
  else if (action === 'self' && lesson) {
    const key = progressKey(lesson, index);
    const already = Boolean(state.completed[key]);
    state.completed[key] = !already;
    if (!already) state.scores[key] = Math.max(Number(state.scores[key] || 0), 100);
    saveState();
    render();
  }
}

app.addEventListener('click', handleAppClick);
app.addEventListener('change', event => {
  if (event.target.id === 'accentSelect') { state.accent = event.target.value; saveState(); }
  if (event.target.id === 'voiceSelect') { state.voiceURI = event.target.value; saveState(); }
  if (event.target.id === 'numberInput') { numberValue = Math.max(0, Math.min(999, Math.round(Number(event.target.value) || 0))); }
});
app.addEventListener('input', event => {
  if (event.target.id !== 'rateInput') return;
  state.rate = Number(event.target.value);
  document.getElementById('rateOutput').textContent = `${state.rate.toFixed(2)}×`;
  saveState();
});
app.addEventListener('click', event => {
  if (event.target.id !== 'testVoiceBtn') return;
  speak(state.accent === 'en-GB' ? 'Hello. This is a short test. Listen carefully and repeat slowly.' : 'Hello. This is a short test. Listen carefully and repeat slowly.');
});

nav.addEventListener('click', event => {
  const button = event.target.closest('[data-lesson]');
  if (!button) return;
  location.hash = button.dataset.lesson;
  app.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
searchInput.addEventListener('input', () => { searchTerm = searchInput.value; renderNav(); });
document.addEventListener('click', event => {
  const button = event.target.closest('[data-tier]');
  if (!button) return;
  state.tier = button.dataset.tier;
  saveState();
  render();
});
document.getElementById('videosBtn').addEventListener('click', () => { location.hash = 'videos'; app.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
['temariBtn', 'fotosBtn', 'imagenesBtn', 'bancoBtn', 'palabrasBtn', 'numerosBtn', 'auxiliaresBtn', 'preguntasBtn'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    location.hash = id.replace('Btn', '');
    app.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
document.getElementById('soundsBtn').addEventListener('click', () => { location.hash = 'sounds'; app.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
document.getElementById('rulesBtn').addEventListener('click', () => { location.hash = 'reglas'; app.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
document.getElementById('homeBtn').addEventListener('click', () => { location.hash = lessons[0].id; app.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
window.addEventListener('hashchange', render);
window.addEventListener('beforeunload', () => {
  activeStream?.getTracks().forEach(track => track.stop());
  if (ownAudioURL) URL.revokeObjectURL(ownAudioURL);
  window.speechSynthesis?.cancel();
});

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = populateVoices;
  window.speechSynthesis.getVoices();
}
render();
setTimeout(populateVoices, 250);
