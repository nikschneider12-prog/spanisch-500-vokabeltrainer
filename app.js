const allItems = window.SPANISH_500;
const PORT_API = '__PORT_8000__';
const API = PORT_API.startsWith('__')
  ? (location.hostname === 'localhost' ? 'http://localhost:8000' : null)
  : PORT_API;
const STORAGE_KEY = 'spanisch-500-progress';
const grammarLessons = [
  {
    title: 'Subjektpronomen und Verbendungen',
    goal: 'Du erkennst an der Verbendung, wer etwas tut, und brauchst yo/tú nur noch bewusst zur Betonung.',
    pattern: 'Spanisch lässt Subjektpronomen oft weg. Die Endung trägt die Information: hablo = ich spreche, hablas = du sprichst, hablamos = wir sprechen.',
    table: ['yo hablo', 'tú hablas', 'él/ella habla', 'nosotros hablamos', 'vosotros habláis', 'ellos hablan'],
    tasks: [
      { prompt: 'Ich spreche ein bisschen Spanisch.', answer: 'Hablo un poco de español.' },
      { prompt: 'Lernst du jeden Tag?', answer: '¿Estudias todos los días?' },
      { prompt: 'Wir üben morgen zusammen.', answer: 'Practicamos juntos mañana.' }
    ]
  },
  {
    title: 'Ser vs. estar',
    goal: 'Du trennst Identität von Zustand oder Ort, statt jedes deutsche „sein“ gleich zu übersetzen.',
    pattern: 'ser = Identität, Herkunft, Beruf, Eigenschaft. estar = Ort, Zustand, gerade so sein.',
    table: ['soy alemán', 'estoy en España', 'es importante', 'está cansado', 'somos amigos', 'estamos listos'],
    tasks: [
      { prompt: 'Ich bin Deutscher.', answer: 'Soy alemán.' },
      { prompt: 'Ich bin gerade in Spanien.', answer: 'Estoy en España.' },
      { prompt: 'Das Gespräch ist wichtig.', answer: 'La conversación es importante.' }
    ]
  },
  {
    title: 'Präsens: -ar, -er, -ir',
    goal: 'Du kannst neue regelmäßige Verben schnell selbst bilden, ohne jede Form einzeln auswendig zu lernen.',
    pattern: 'Stamm + Endung. -ar: o/as/a/amos/áis/an. -er: o/es/e/emos/éis/en. -ir: o/es/e/imos/ís/en.',
    table: ['hablar → hablo, hablas', 'comer → como, comes', 'vivir → vivo, vives', 'quedamos', 'aprendo', 'subimos'],
    tasks: [
      { prompt: 'Ich lerne schnell.', answer: 'Aprendo rápido.' },
      { prompt: 'Wir treffen uns später.', answer: 'Quedamos más tarde.' },
      { prompt: 'Lebst du in Spanien?', answer: '¿Vives en España?' }
    ]
  },
  {
    title: 'Unregelmäßige Basisverben',
    goal: 'Du bekommst die häufigsten Gesprächsverben automatisch in den Kopf.',
    pattern: 'tener, hacer, ir, venir, poder und querer sind im Alltag unvermeidbar. Lerne sie in ganzen Satzmustern, nicht isoliert.',
    table: ['tengo que...', 'puedo...', 'quiero...', 'voy a...', 'vengo de...', 'hago...'],
    tasks: [
      { prompt: 'Ich muss morgen arbeiten.', answer: 'Tengo que trabajar mañana.' },
      { prompt: 'Kannst du es wiederholen?', answer: '¿Puedes repetirlo?' },
      { prompt: 'Ich will flüssiger sprechen.', answer: 'Quiero hablar con más fluidez.' }
    ]
  },
  {
    title: 'Direkte Objektpronomen',
    goal: 'Du ersetzt Dinge und Personen natürlich mit lo, la, los, las, statt jedes Nomen zu wiederholen.',
    pattern: 'me, te, lo/la, nos, os, los/las stehen meistens vor dem konjugierten Verb: lo entiendo, te veo, la conozco.',
    table: ['lo entiendo', 'la conozco', 'te veo', 'nos invitan', 'los necesito', 'las compro'],
    tasks: [
      { prompt: 'Ich verstehe es nicht.', answer: 'No lo entiendo.' },
      { prompt: 'Ich sehe dich morgen.', answer: 'Te veo mañana.' },
      { prompt: 'Ich kenne sie nicht.', answer: 'No la conozco.' }
    ]
  },
  {
    title: 'Indirekte Objektpronomen und gustar',
    goal: 'Du sagst sicher, wem etwas gefällt, fehlt, hilft oder passiert.',
    pattern: 'me, te, le, nos, os, les zeigen „wem“. Bei gustar ist die spanische Logik: mir gefällt etwas = me gusta algo.',
    table: ['me gusta', 'te digo', 'le escribo', 'nos falta', 'os parece', 'les ayuda'],
    tasks: [
      { prompt: 'Mir gefällt diese Phrase.', answer: 'Me gusta esta frase.' },
      { prompt: 'Ich sage dir die Wahrheit.', answer: 'Te digo la verdad.' },
      { prompt: 'Uns fehlt Übung.', answer: 'Nos falta práctica.' }
    ]
  },
  {
    title: 'Reflexive Verben',
    goal: 'Du kannst über Alltag, Routinen und Gefühle sprechen: levantarse, sentirse, quedarse, darse cuenta.',
    pattern: 'Reflexivpronomen vor dem konjugierten Verb: me levanto, te sientes, se queda, nos damos cuenta.',
    table: ['me levanto', 'te sientes', 'se queda', 'nos vemos', 'os acordáis', 'se dan cuenta'],
    tasks: [
      { prompt: 'Ich fühle mich sicherer.', answer: 'Me siento más seguro.' },
      { prompt: 'Wir sehen uns morgen.', answer: 'Nos vemos mañana.' },
      { prompt: 'Ich erinnere mich nicht.', answer: 'No me acuerdo.' }
    ]
  },
  {
    title: 'Gerundium und Verlauf',
    goal: 'Du drückst aus, was gerade läuft, weitergeht oder seit einer Weile passiert.',
    pattern: 'estar + gerundio = gerade tun. seguir + gerundio = weiterhin tun. llevar + Zeitraum + gerundio = seit einer Zeit tun.',
    table: ['estoy aprendiendo', 'sigues hablando', 'llevo dos semanas practicando', 'estamos intentando', 'sigue lloviendo', 'van mejorando'],
    tasks: [
      { prompt: 'Ich lerne gerade Spanisch.', answer: 'Estoy aprendiendo español.' },
      { prompt: 'Ich übe seit zwei Wochen jeden Tag.', answer: 'Llevo dos semanas practicando todos los días.' },
      { prompt: 'Sprich weiter, bitte.', answer: 'Sigue hablando, por favor.' }
    ]
  },
  {
    title: 'Perfekt vs. Indefinido',
    goal: 'Du erzählst Erlebnisse und konkrete Ereignisse, ohne in jeder Vergangenheit steckenzubleiben.',
    pattern: 'he hablado = Erfahrung oder Bezug zu jetzt. hablé = abgeschlossenes Ereignis zu einem bestimmten Zeitpunkt.',
    table: ['he aprendido mucho', 'ayer hablé', 'esta semana he practicado', 'fui a Madrid', 'ya he comido', 'lo hice ayer'],
    tasks: [
      { prompt: 'Diese Woche habe ich viel geübt.', answer: 'Esta semana he practicado mucho.' },
      { prompt: 'Gestern habe ich mit einem Spanier gesprochen.', answer: 'Ayer hablé con un español.' },
      { prompt: 'Ich habe es schon verstanden.', answer: 'Ya lo he entendido.' }
    ]
  },
  {
    title: 'Zukunft, Absicht und Verpflichtung',
    goal: 'Du kannst Pläne, Vorhaben und Notwendigkeiten schnell ausdrücken.',
    pattern: 'ir a + Infinitiv = vorhaben. tener que + Infinitiv = müssen. querer/poder + Infinitiv = wollen/können.',
    table: ['voy a practicar', 'tengo que salir', 'quiero mejorar', 'puedo quedar', 'vamos a verlo', 'hay que repetirlo'],
    tasks: [
      { prompt: 'Ich werde es nochmal versuchen.', answer: 'Voy a intentarlo otra vez.' },
      { prompt: 'Ich muss die Endungen lernen.', answer: 'Tengo que aprender las terminaciones.' },
      { prompt: 'Wir können uns später treffen.', answer: 'Podemos quedar más tarde.' }
    ]
  },
  {
    title: 'Konditional für Höflichkeit',
    goal: 'Du klingst natürlicher und weniger hart, wenn du Wünsche, Vorschläge oder Bitten formulierst.',
    pattern: 'me gustaría, podría, sería mejor, tendría que machen Sätze höflicher und gesprächstauglicher.',
    table: ['me gustaría...', 'podrías...', 'sería mejor...', 'tendría que...', 'querría...', 'me vendría bien...'],
    tasks: [
      { prompt: 'Ich würde gern flüssiger sprechen.', answer: 'Me gustaría hablar con más fluidez.' },
      { prompt: 'Könntest du langsamer sprechen?', answer: '¿Podrías hablar más despacio?' },
      { prompt: 'Es wäre besser, später zu gehen.', answer: 'Sería mejor ir más tarde.' }
    ]
  },
  {
    title: 'Subjuntivo-Starter',
    goal: 'Du lernst die häufigsten Auslöser, ohne direkt die ganze Grammatik auf einmal zu erschlagen.',
    pattern: 'Nach Zweifel, Wunsch, Möglichkeit und manchen aunque-Sätzen kommt oft Subjuntivo: puede que, quiero que, espero que, aunque.',
    table: ['puede que llegue', 'quiero que me corrijas', 'espero que entiendas', 'aunque cometa errores', 'no creo que sea', 'cuando tenga tiempo'],
    tasks: [
      { prompt: 'Vielleicht komme ich etwas später.', answer: 'Puede que llegue un poco más tarde.' },
      { prompt: 'Ich will, dass du mich korrigierst.', answer: 'Quiero que me corrijas.' },
      { prompt: 'Auch wenn ich Fehler mache, will ich sprechen.', answer: 'Aunque cometa errores, quiero hablar.' }
    ]
  }
];

const sentenceDrills = [
  { de: 'Vielleicht wäre es besser, uns etwas später zu treffen.', es: 'Quizás sería mejor quedar un poco más tarde.', focus: 'quizás + condicional' },
  { de: 'Vielleicht kann ich nach der Arbeit kommen.', es: 'A lo mejor puedo ir después del trabajo.', focus: 'a lo mejor + Präsens' },
  { de: 'Vielleicht komme ich etwas zu spät.', es: 'Puede que llegue un poco tarde.', focus: 'puede que + subjuntivo' },
  { de: 'Ehrlich gesagt habe ich daran nicht gedacht.', es: 'La verdad es que no lo había pensado.', focus: 'la verdad es que' },
  { de: 'Es fällt mir schwer, sie zu verstehen, wenn sie schnell sprechen.', es: 'Me cuesta entenderlos cuando hablan rápido.', focus: 'me cuesta + infinitivo' },
  { de: 'Ich übe seit zwei Wochen jeden Tag.', es: 'Llevo dos semanas practicando todos los días.', focus: 'llevar + Zeitraum + gerundio' },
  { de: 'Normalerweise lerne ich morgens.', es: 'Suelo estudiar por la mañana.', focus: 'soler + infinitivo' },
  { de: 'Worauf beziehst du dich damit?', es: '¿A qué te refieres con eso?', focus: 'Gesprächsreparatur' },
  { de: 'Mir fällt das Wort auf Spanisch nicht ein.', es: 'No me sale la palabra en español.', focus: 'no me sale' },
  { de: 'Korrigiere mich, wenn ich mich irre.', es: 'Corrígeme si me equivoco.', focus: 'Imperativ + si' },
  { de: 'Klingt dieser Satz natürlich?', es: '¿Suena natural esta frase?', focus: 'Meta-Sprache' },
  { de: 'Ich versuche zu sagen, dass mir Selbstvertrauen fehlt.', es: 'Estoy intentando decir que me falta confianza.', focus: 'estar intentando + decir que' },
  { de: 'Ich würde gern sprechen können, ohne zu blockieren.', es: 'Me gustaría poder hablar sin bloquearme.', focus: 'condicional + infinitivo' },
  { de: 'Auch wenn ich Fehler mache, will ich weiterreden.', es: 'Aunque cometa errores, quiero seguir hablando.', focus: 'aunque + subjuntivo' },
  { de: 'Wenn ich es nicht verstehe, frage ich dich.', es: 'Si no lo entiendo, te pregunto.', focus: 'si + Präsens' },
  { de: 'Vor Kurzem habe ich angefangen, ernster zu üben.', es: 'Hace poco empecé a practicar más en serio.', focus: 'hace poco + indefinido' },
  { de: 'Statt alles zu übersetzen, versuche ich auf Spanisch zu denken.', es: 'En vez de traducir todo, intento pensar en español.', focus: 'en vez de + infinitivo' },
  { de: 'Ich habe Lust, mit Spaniern zu üben.', es: 'Tengo ganas de practicar con españoles.', focus: 'tener ganas de' },
  { de: 'Es lohnt sich zu sprechen, auch wenn du Fehler machst.', es: 'Merece la pena hablar aunque cometas errores.', focus: 'merece la pena + infinitivo' },
  { de: 'Ich bin gerade zu Hause angekommen.', es: 'Acabo de llegar a casa.', focus: 'acabar de + infinitivo' },
  { de: 'Ich werde es nochmal versuchen.', es: 'Voy a volver a intentarlo.', focus: 'ir a + volver a' },
  { de: 'Ich brauche zehn Minuten, um anzukommen.', es: 'Tardo diez minutos en llegar.', focus: 'tardar en + infinitivo' },
  { de: 'Es hängt davon ab, wann ich fertig bin.', es: 'Depende de la hora a la que termine.', focus: 'depende de + subjuntivo' },
  { de: 'Ich bin nicht sicher, ob ich den letzten Teil verstanden habe.', es: 'No estoy seguro de haber entendido la última parte.', focus: 'no estar seguro de' },
  { de: 'Kannst du es anders sagen?', es: '¿Lo puedes decir de otra manera?', focus: 'Umschreibung erfragen' },
  { de: 'Ich habe den Eindruck, dass sie sehr schnell sprechen.', es: 'Me da la impresión de que hablan muy rápido.', focus: 'me da la impresión de que' },
  { de: 'Einerseits will ich schnell sprechen, andererseits brauche ich Genauigkeit.', es: 'Por un lado quiero hablar rápido, por otro lado necesito precisión.', focus: 'por un lado / por otro lado' },
  { de: 'Trotz der Fehler konnte ich mich ausdrücken.', es: 'A pesar de los errores, pude explicarme.', focus: 'a pesar de + indefinido' },
  { de: 'Wichtig ist, dass ich jeden Tag übe.', es: 'Lo importante es que practique todos los días.', focus: 'lo importante es que + subjuntivo' },
  { de: 'Diesen Satz merke ich mir für morgen.', es: 'Me quedo con esta frase para mañana.', focus: 'me quedo con' }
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
  phraseIndex: 0,
  grammarIndex: 0,
  grammarTaskIndex: 0,
  sync: 'loading',
};

const el = (id) => document.getElementById(id);
const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();
const normalizeAnswer = (value) => normalize(value).replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ');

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

function recordPracticeResult(ok) {
  state.quizTotal += 1;
  if (ok) state.quizCorrect += 1;
  saveProgress();
  renderStats();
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
    <span class="card-kicker">Einzelwort · Deutsch → Spanisch</span>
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
    const answer = normalizeAnswer(el('writeAnswer').value);
    const expected = normalizeAnswer(item.spanish);
    const ok = answer === expected;
    if (ok) state.known.add(item.id);
    state.quizTotal += 1;
    if (ok) state.quizCorrect += 1;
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

function renderPhraseDrill() {
  const drill = sentenceDrills[state.phraseIndex % sentenceDrills.length];
  el('studyCard').innerHTML = `
    <span class="card-kicker">Satzdrill · Deutsch → Spanisch · ${state.phraseIndex + 1}/${sentenceDrills.length}</span>
    <h2 class="section-title">Produziere den ganzen Satz aktiv.</h2>
    <p class="sentence-target">${drill.de}</p>
    <p class="translation">Fokus: ${drill.focus}</p>
    <form class="write-form sentence-form" id="phraseForm">
      <label class="field">
        <span>Deine spanische Version</span>
        <input id="phraseAnswer" autocomplete="off" data-testid="input-phrase-answer" />
      </label>
      <button class="primary-button" type="submit" data-testid="button-check-phrase">Prüfen</button>
    </form>
    <div class="feedback-detail" id="phraseFeedback" aria-live="polite"></div>
    <div class="actions">
      <button class="secondary-button" id="showPhraseButton" type="button" data-testid="button-show-phrase">Lösung zeigen</button>
      <button class="secondary-button" id="nextPhraseButton" type="button" data-testid="button-next-phrase">Nächster Satz</button>
    </div>
  `;
  el('phraseAnswer').focus();
  el('phraseForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const answer = normalizeAnswer(el('phraseAnswer').value);
    const expected = normalizeAnswer(drill.es);
    const ok = answer === expected;
    recordPracticeResult(ok);
    el('phraseFeedback').className = `feedback-detail ${ok ? 'ok' : 'bad'}`;
    el('phraseFeedback').innerHTML = `
      <strong>${ok ? 'Richtig.' : 'Noch nicht ganz.'}</strong>
      <span>Erwartet: ${drill.es}</span>
      ${ok ? '' : '<small>Tipp: Akzente und Satzzeichen werden ignoriert, aber Wortstellung und Verbform sollten sitzen.</small>'}
    `;
  });
  el('showPhraseButton').addEventListener('click', () => {
    el('phraseFeedback').className = 'feedback-detail';
    el('phraseFeedback').innerHTML = `<strong>Lösung</strong><span>${drill.es}</span>`;
  });
  el('nextPhraseButton').addEventListener('click', () => {
    state.phraseIndex = (state.phraseIndex + 1) % sentenceDrills.length;
    renderPhraseDrill();
  });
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
  if (state.mode === 'phrase') {
    renderPhraseDrill();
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
  const lesson = grammarLessons[state.grammarIndex % grammarLessons.length];
  const task = lesson.tasks[state.grammarTaskIndex % lesson.tasks.length];
  el('studyCard').innerHTML = `
    <span class="card-kicker">Grammatikdrill · Lektion ${state.grammarIndex + 1}/${grammarLessons.length}</span>
    <div class="lesson-layout">
      <section class="lesson-main">
        <h2 class="section-title">${lesson.title}</h2>
        <p class="lesson-goal">${lesson.goal}</p>
        <div class="pattern-box">
          <strong>Muster</strong>
          <p>${lesson.pattern}</p>
        </div>
        <div class="mini-table">
          ${lesson.table.map(item => `<span>${item}</span>`).join('')}
        </div>
      </section>
      <section class="task-card" aria-label="Aktive Grammatikaufgabe">
        <span class="card-kicker">Aufgabe ${state.grammarTaskIndex + 1}/${lesson.tasks.length}</span>
        <h3>${task.prompt}</h3>
        <form class="write-form" id="grammarForm">
          <label class="field">
            <span>Spanisch</span>
            <input id="grammarAnswer" autocomplete="off" data-testid="input-grammar-answer" />
          </label>
          <button class="primary-button" type="submit" data-testid="button-check-grammar">Prüfen</button>
        </form>
        <div class="feedback-detail" id="grammarFeedback" aria-live="polite"></div>
      </section>
    </div>
    <div class="lesson-nav actions">
      <button class="secondary-button" id="prevLessonButton" type="button" data-testid="button-prev-lesson">Vorige Lektion</button>
      <button class="secondary-button" id="showGrammarButton" type="button" data-testid="button-show-grammar">Antwort zeigen</button>
      <button class="secondary-button" id="nextTaskButton" type="button" data-testid="button-next-task">Nächste Aufgabe</button>
      <button class="secondary-button" id="nextLessonButton" type="button" data-testid="button-next-lesson">Nächste Lektion</button>
    </div>
  `;
  el('grammarAnswer').focus();
  el('grammarForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const ok = normalizeAnswer(el('grammarAnswer').value) === normalizeAnswer(task.answer);
    recordPracticeResult(ok);
    el('grammarFeedback').className = `feedback-detail ${ok ? 'ok' : 'bad'}`;
    el('grammarFeedback').innerHTML = `<strong>${ok ? 'Richtig.' : 'Noch nicht ganz.'}</strong><span>${task.answer}</span>`;
  });
  el('showGrammarButton').addEventListener('click', () => {
    el('grammarFeedback').className = 'feedback-detail';
    el('grammarFeedback').innerHTML = `<strong>Antwort</strong><span>${task.answer}</span>`;
  });
  el('nextTaskButton').addEventListener('click', () => {
    state.grammarTaskIndex = (state.grammarTaskIndex + 1) % lesson.tasks.length;
    renderGrammar();
  });
  el('prevLessonButton').addEventListener('click', () => {
    state.grammarIndex = (state.grammarIndex - 1 + grammarLessons.length) % grammarLessons.length;
    state.grammarTaskIndex = 0;
    renderGrammar();
  });
  el('nextLessonButton').addEventListener('click', () => {
    state.grammarIndex = (state.grammarIndex + 1) % grammarLessons.length;
    state.grammarTaskIndex = 0;
    renderGrammar();
  });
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
