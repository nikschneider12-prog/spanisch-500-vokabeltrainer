const allItems = window.SPANISH_500;
const PORT_API = '__PORT_8000__';
const API = PORT_API.startsWith('__')
  ? (location.hostname === 'localhost' ? 'http://localhost:8000' : null)
  : PORT_API;
const STORAGE_KEY = 'spanisch-500-progress';
const grammarTopics = [
  {
    title: 'Subjektpronomen',
    rule: 'Spanisch lässt Subjektpronomen oft weg, weil die Verbendung schon zeigt, wer gemeint ist. Nutze yo, tú, él/ella/usted, nosotros, vosotros, ellos/ellas/ustedes vor allem zur Betonung oder Klarheit.',
    examples: ['Yo hablo español. → Ich spreche Spanisch.', 'Hablo español. → Ich spreche Spanisch.', '¿Tú vienes? → Kommst du?']
  },
  {
    title: 'Ser vs. estar',
    rule: 'Ser beschreibt Identität, Herkunft, Beruf und eher dauerhafte Eigenschaften. Estar beschreibt Ort, Zustand und vorübergehende Situationen.',
    examples: ['Soy alemán. → Ich bin Deutscher.', 'Estoy en Torrevieja. → Ich bin in Torrevieja.', 'La comida está fría. → Das Essen ist kalt.']
  },
  {
    title: 'Regelmäßige Verben im Präsens',
    rule: 'Bei -ar, -er und -ir Verben entfernst du die Endung und setzt die passende Personalendung ein. Für Gespräche brauchst du zuerst ich, du, wir und sie/Sie.',
    examples: ['hablar: hablo, hablas, habla, hablamos, habláis, hablan', 'comer: como, comes, come, comemos, coméis, comen', 'vivir: vivo, vives, vive, vivimos, vivís, viven']
  },
  {
    title: 'Direkte Objektpronomen',
    rule: 'Direkte Objektpronomen ersetzen wen oder was: me, te, lo/la, nos, os, los/las. Sie stehen meistens vor dem konjugierten Verb.',
    examples: ['Lo entiendo. → Ich verstehe es.', 'Te veo mañana. → Ich sehe dich morgen.', 'La conozco. → Ich kenne sie.']
  },
  {
    title: 'Indirekte Objektpronomen',
    rule: 'Indirekte Objektpronomen zeigen, wem etwas passiert oder gegeben wird: me, te, le, nos, os, les. Bei le/les hilft oft die Ergänzung a él, a ella oder a ustedes.',
    examples: ['Te doy mi número. → Ich gebe dir meine Nummer.', 'Le escribo a Ana. → Ich schreibe Ana.', 'Nos gusta el pádel. → Uns gefällt Padel.']
  },
  {
    title: 'Artikel und Geschlecht',
    rule: 'Nomen sind maskulin oder feminin. Häufig gilt: -o ist maskulin, -a ist feminin, aber es gibt Ausnahmen. Artikel und Adjektive passen sich an.',
    examples: ['el libro nuevo → das neue Buch', 'la casa blanca → das weiße Haus', 'los amigos españoles → die spanischen Freunde']
  },
  {
    title: 'Vergangenheit für Gespräche',
    rule: 'Für echte Gespräche brauchst du früh zwei Vergangenheiten: pretérito perfecto für Erfahrungen mit Bezug zu jetzt und pretérito indefinido für abgeschlossene Ereignisse.',
    examples: ['He comido ya. → Ich habe schon gegessen.', 'Ayer jugué al pádel. → Gestern habe ich Padel gespielt.', 'Fui a Madrid. → Ich ging/fuhr nach Madrid.']
  },
  {
    title: 'Gesprächsreparatur',
    rule: 'Wenn du dich unterhalten willst, sind Reparatursätze extrem wichtig. Sie halten das Gespräch am Laufen, auch wenn dir Wörter fehlen.',
    examples: ['¿Cómo se dice eso? → Wie sagt man das?', '¿Puedes explicarlo de otra forma? → Kannst du es anders erklären?', 'Quiero decir que... → Ich will sagen, dass...']
  }
];

const dailyPlan = [
  ['5 Minuten', 'Alte Karten aktiv abrufen', 'Nicht lesen, sondern erst raten. Danach Feedback anschauen.'],
  ['7 Minuten', '15 neue Wörter oder Phrasen', 'Nur Wörter nehmen, die du in echten Gesprächen brauchen würdest.'],
  ['6 Minuten', 'Ein Grammatikmuster', 'Eine Regel lesen, dann 5 eigene Sätze bilden.'],
  ['5 Minuten', 'Mini-Gespräch laut sprechen', 'Eine Alltagssituation simulieren: Café, Training, Uni, Treffen.'],
  ['2 Minuten', 'Fehlerliste', 'Drei Dinge notieren, die morgen wiederkommen sollen.']
];

const conversationDrills = [
  'Du triffst jemanden in Spanien und erklärst, wer du bist, woher du kommst und warum du Spanisch lernst.',
  'Du verabredest dich mit Freunden: Uhrzeit, Ort, was ihr macht und was du noch erledigen musst.',
  'Du erklärst nach dem Training, was gut lief, was schwierig war und was ihr morgen verbessern wollt.',
  'Du bestellst in einem Restaurant und reagierst, wenn du eine Nachfrage nicht verstehst.',
  'Du erzählst, was du gestern gemacht hast und was du morgen vorhast.'
];
let state = {
  mode: 'cards',
  category: 'Alle',
  query: '',
  order: [...allItems],
  index: 0,
  revealed: false,
  seen: new Set(),
  known: new Set(),
  quizCorrect: 0,
  quizTotal: 0,
  sync: 'loading',
};

const el = (id) => document.getElementById(id);
const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();

function filteredItems() {
  const q = normalize(state.query);
  return state.order.filter(item => {
    const inCategory = state.category === 'Alle' || item.category === state.category;
    const inSearch = !q || normalize(`${item.spanish} ${item.german} ${item.phrase}`).includes(q);
    return inCategory && inSearch;
  });
}

function currentItem() {
  const items = filteredItems();
  if (state.index >= items.length) state.index = 0;
  return items[state.index] || null;
}

function shuffle() {
  const array = [...state.order];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  state.order = array;
  state.index = 0;
  state.revealed = false;
  render();
}

function nextCard() {
  const items = filteredItems();
  state.index = items.length ? (state.index + 1) % items.length : 0;
  state.revealed = false;
  render();
}

function markKnown() {
  const item = currentItem();
  if (!item) return;
  state.known.add(item.id);
  state.seen.add(item.id);
  saveProgress();
  nextCard();
}

function markSeen(item) {
  if (!item) return;
  const before = state.seen.size;
  state.seen.add(item.id);
  if (state.seen.size !== before) saveProgress();
}

async function loadProgress() {
  if (!API) {
    loadLocalProgress();
    state.sync = 'saved';
    return;
  }
  try {
    const response = await fetch(`${API}/api/progress`);
    if (!response.ok) throw new Error('Progress load failed');
    const progress = await response.json();
    state.seen = new Set(progress.seen || []);
    state.known = new Set(progress.known || []);
    state.quizCorrect = progress.quizCorrect || 0;
    state.quizTotal = progress.quizTotal || 0;
    state.sync = 'saved';
  } catch (error) {
    loadLocalProgress();
    state.sync = 'saved';
  }
}

let saveTimer;
function saveProgress() {
  clearTimeout(saveTimer);
  state.sync = 'saving';
  renderStats();
  saveTimer = setTimeout(async () => {
    if (!API) {
      saveLocalProgress();
      state.sync = 'saved';
      renderStats();
      return;
    }
    try {
      const response = await fetch(`${API}/api/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seen: [...state.seen],
          known: [...state.known],
          quizCorrect: state.quizCorrect,
          quizTotal: state.quizTotal,
        }),
      });
      if (!response.ok) throw new Error('Progress save failed');
      state.sync = 'saved';
    } catch (error) {
      saveLocalProgress();
      state.sync = 'saved';
    }
    renderStats();
  }, 250);
}

async function resetProgress() {
  state.seen = new Set();
  state.known = new Set();
  state.quizCorrect = 0;
  state.quizTotal = 0;
  state.sync = 'saving';
  renderStats();
  try {
    if (API) await fetch(`${API}/api/progress/reset`, { method: 'POST' });
    clearLocalProgress();
    state.sync = 'saved';
  } catch (error) {
    clearLocalProgress();
    state.sync = 'saved';
  }
  state.index = 0;
  state.revealed = false;
  render();
}

function saveLocalProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      seen: [...state.seen],
      known: [...state.known],
      quizCorrect: state.quizCorrect,
      quizTotal: state.quizTotal,
    }));
  } catch (error) {}
}

function loadLocalProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const progress = JSON.parse(raw);
    state.seen = new Set(progress.seen || []);
    state.known = new Set(progress.known || []);
    state.quizCorrect = progress.quizCorrect || 0;
    state.quizTotal = progress.quizTotal || 0;
  } catch (error) {}
}

function clearLocalProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {}
}

function renderStats() {
  el('seenCount').textContent = state.seen.size;
  el('knownCount').textContent = state.known.size;
  const score = state.quizTotal ? Math.round((state.quizCorrect / state.quizTotal) * 100) : 0;
  el('scoreCount').textContent = `${score}%`;
  const percent = Math.round((state.known.size / allItems.length) * 100);
  el('progressFill').style.width = `${percent}%`;
  el('progressText').textContent = `${state.known.size} von ${allItems.length} Einträgen als gelernt markiert.`;
  const syncText = {
    loading: 'Fortschritt wird geladen...',
    saving: 'Fortschritt wird gespeichert...',
    saved: 'Fortschritt gespeichert.',
    offline: 'Speichern gerade nicht erreichbar.'
  }[state.sync];
  el('syncStatus').textContent = syncText;
}

function renderMiniList(items) {
  el('miniList').innerHTML = items.slice(0, 9).map(item => `
    <div class="mini-item">
      <span>${item.spanish}</span>
      <span>${item.german}</span>
    </div>
  `).join('');
}

function renderCards(item) {
  el('studyCard').innerHTML = `
    <span class="card-kicker">${item.category} · ${state.index + 1}/${filteredItems().length}</span>
    <h2 class="term">${item.spanish}</h2>
    <p class="translation">${state.revealed ? item.german : 'Übersetzung verborgen'}</p>
    ${state.revealed ? `<p class="phrase">${item.phrase}</p>` : ''}
    <div class="actions">
      <button class="primary-button" id="revealButton" type="button" data-testid="button-reveal">${state.revealed ? 'Nochmal verstecken' : 'Aufdecken'}</button>
      <button class="secondary-button" id="knownButton" type="button" data-testid="button-known">Kann ich</button>
      <button class="secondary-button" id="nextButton" type="button" data-testid="button-next">Nächste Karte</button>
    </div>
  `;
  el('revealButton').addEventListener('click', () => { markSeen(item); state.revealed = !state.revealed; render(); });
  el('knownButton').addEventListener('click', markKnown);
  el('nextButton').addEventListener('click', () => { markSeen(item); nextCard(); });
}

function renderQuiz(item) {
  const pool = allItems.filter(x => x.id !== item.id);
  const options = [item, ...pool.sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
  el('studyCard').innerHTML = `
    <span class="card-kicker">Quiz · Was bedeutet das?</span>
    <h2 class="term">${item.spanish}</h2>
    <p class="translation">${item.phrase}</p>
    <div class="options">
      ${options.map(option => `<button class="option-button" type="button" data-answer="${option.id}" data-testid="button-option-${option.id}">${option.german}</button>`).join('')}
    </div>
    <p class="feedback" id="quizFeedback"></p>
    <div class="actions"><button class="secondary-button" id="nextButton" type="button" data-testid="button-next-quiz">Nächste Frage</button></div>
  `;
  document.querySelectorAll('.option-button').forEach(button => {
    button.addEventListener('click', () => {
      const correct = Number(button.dataset.answer) === item.id;
      markSeen(item);
      state.quizTotal += 1;
      if (correct) {
        state.quizCorrect += 1;
        state.known.add(item.id);
      }
      saveProgress();
      document.querySelectorAll('.option-button').forEach(btn => {
        btn.disabled = true;
        if (Number(btn.dataset.answer) === item.id) btn.classList.add('correct');
      });
      if (!correct) button.classList.add('wrong');
      el('quizFeedback').textContent = correct ? 'Richtig. Stark gemacht.' : `Nicht ganz. Richtig ist: ${item.german}`;
      el('quizFeedback').className = `feedback ${correct ? 'ok' : 'bad'}`;
      renderStats();
    });
  });
  el('nextButton').addEventListener('click', nextCard);
}

function renderWrite(item) {
  el('studyCard').innerHTML = `
    <span class="card-kicker">Schreibübung · Deutsch → Spanisch</span>
    <h2 class="term">${item.german}</h2>
    <p class="translation">Schreibe die spanische Form.</p>
    <form class="write-form" id="writeForm">
      <label class="field">
        <span>Antwort</span>
        <input id="writeAnswer" autocomplete="off" data-testid="input-write-answer" />
      </label>
      <button class="primary-button" type="submit" data-testid="button-check-write">Prüfen</button>
    </form>
    <p class="feedback" id="writeFeedback"></p>
    <p class="phrase" id="writePhrase" hidden>${item.phrase}</p>
    <div class="actions"><button class="secondary-button" id="nextButton" type="button" data-testid="button-next-write">Nächste Aufgabe</button></div>
  `;
  el('writeForm').addEventListener('submit', (event) => {
    event.preventDefault();
    markSeen(item);
    const answer = normalize(el('writeAnswer').value);
    const expected = normalize(item.spanish);
    const ok = answer === expected;
    if (ok) state.known.add(item.id);
    saveProgress();
    el('writeFeedback').textContent = ok ? 'Richtig.' : `Fast. Richtige Antwort: ${item.spanish}`;
    el('writeFeedback').className = `feedback ${ok ? 'ok' : 'bad'}`;
    el('writePhrase').hidden = false;
    renderStats();
  });
  el('nextButton').addEventListener('click', nextCard);
}

function renderList(items) {
  el('studyCard').innerHTML = `
    <span class="card-kicker">Liste · ${items.length} Treffer</span>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Spanisch</th><th>Deutsch</th><th>Beispiel</th><th>Kategorie</th></tr></thead>
        <tbody>
          ${items.map(item => `<tr><td>${item.spanish}</td><td>${item.german}</td><td>${item.phrase}</td><td>${item.category}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function render() {
  const items = filteredItems();
  renderStats();
  renderMiniList(items);
  if (state.mode === 'grammar') {
    renderGrammar();
    return;
  }
  if (state.mode === 'daily') {
    renderDaily();
    return;
  }
  if (!items.length) {
    el('studyCard').innerHTML = `<span class="card-kicker">Keine Treffer</span><h2 class="term">Nichts gefunden</h2><p class="translation">Ändere Suche oder Kategorie.</p>`;
    return;
  }
  const item = currentItem();
  if (state.mode === 'cards') renderCards(item);
  if (state.mode === 'quiz') renderQuiz(item);
  if (state.mode === 'write') renderWrite(item);
  if (state.mode === 'list') renderList(items);
  renderStats();
}

function renderGrammar() {
  el('studyCard').innerHTML = `
    <span class="card-kicker">Grammatik · sprechen können statt nur erkennen</span>
    <h2 class="section-title">Die wichtigsten Bausteine für echte Gespräche</h2>
    <div class="grammar-grid">
      ${grammarTopics.map((topic, index) => `
        <article class="grammar-card">
          <h3>${index + 1}. ${topic.title}</h3>
          <p>${topic.rule}</p>
          <ul>${topic.examples.map(example => `<li>${example}</li>`).join('')}</ul>
        </article>
      `).join('')}
    </div>
  `;
}

function renderDaily() {
  el('studyCard').innerHTML = `
    <span class="card-kicker">Tagesplan · 25 Minuten</span>
    <h2 class="section-title">Dein täglicher Ablauf für A2/B1 → echte Gespräche</h2>
    <div class="plan-list">
      ${dailyPlan.map(([time, title, detail]) => `
        <article class="plan-step">
          <strong>${time}</strong>
          <div>
            <h3>${title}</h3>
            <p>${detail}</p>
          </div>
        </article>
      `).join('')}
    </div>
    <div class="drill-box">
      <h3>Gesprächsdrill des Tages</h3>
      <p id="dailyDrill">${conversationDrills[Math.floor(Math.random() * conversationDrills.length)]}</p>
      <button class="secondary-button" id="newDrillButton" type="button" data-testid="button-new-drill">Neuer Drill</button>
    </div>
  `;
  el('newDrillButton').addEventListener('click', () => {
    el('dailyDrill').textContent = conversationDrills[Math.floor(Math.random() * conversationDrills.length)];
  });
}

async function setup() {
  const categories = ['Alle', ...new Set(allItems.map(item => item.category))];
  el('categorySelect').innerHTML = categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
  el('modeSelect').addEventListener('change', event => { state.mode = event.target.value; state.index = 0; state.revealed = false; render(); });
  el('categorySelect').addEventListener('change', event => { state.category = event.target.value; state.index = 0; state.revealed = false; render(); });
  el('searchInput').addEventListener('input', event => { state.query = event.target.value; state.index = 0; render(); });
  el('shuffleButton').addEventListener('click', shuffle);
  el('resetProgressButton').addEventListener('click', resetProgress);
  const preferredDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let theme = preferredDark ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  el('themeToggle').textContent = theme === 'dark' ? 'Hell' : 'Dunkel';
  el('themeToggle').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    el('themeToggle').textContent = theme === 'dark' ? 'Hell' : 'Dunkel';
  });
  await loadProgress();
  render();
}

setup();
