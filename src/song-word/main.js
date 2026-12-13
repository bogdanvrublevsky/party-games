import { WORDS } from './words.js';

const ROUND_SECONDS = 30;
const LEVEL_NAMES = { 1: 'Лёгкое · 1 балл', 2: 'Среднее · 2 балла', 3: 'Сложное · 3 балла' };
const STORAGE_KEY = 'party-games:song-word';

const $ = (id) => document.getElementById(id);

// ---------- Состояние ----------
const state = {
  lang: 'ru',
  decks: {},        // перемешанные колоды по языкам
  pos: { ru: 0, en: 0 },
  current: null,    // { item, lang }
  players: [],      // { id, name, score }
  history: [],      // последние начисления, для «Отменить»
  shown: 0,
};

// ---------- Сохранение (имена и счёт переживут перезагрузку) ----------
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ players: state.players, lang: state.lang }));
  } catch { /* хранилище недоступно — ничего страшного */ }
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (Array.isArray(data.players)) state.players = data.players;
    if (data.lang === 'ru' || data.lang === 'en') state.lang = data.lang;
  } catch { /* пусто */ }
}

// ---------- Колоды: сначала лёгкие, потом средние, потом сложные ----------
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck(lang) {
  const list = WORDS[lang] || [];
  return [1, 2, 3].flatMap((lvl) => shuffle(list.filter((w) => w.lvl === lvl)));
}

function nextCard() {
  const lang = state.lang;
  if (!state.decks[lang]) state.decks[lang] = buildDeck(lang);
  const deck = state.decks[lang];

  if (state.pos[lang] >= deck.length) {
    showEmpty(lang);
    return;
  }

  const item = deck[state.pos[lang]++];
  state.current = { item, lang };
  state.shown++;
  renderCard();
  startTimer();
}

function showEmpty(lang) {
  stopTimer();
  state.current = null;
  $('word').textContent = 'Слова закончились';
  $('hint').textContent = `Все карточки (${lang.toUpperCase()}) сыграны. Нажмите «Следующее слово», чтобы перемешать заново.`;
  $('level').textContent = '';
  $('level').className = 'badge';
  $('cardLang').textContent = '';
  $('songs').hidden = true;
  $('showSongs').disabled = true;
  state.decks[lang] = null;
  state.pos[lang] = 0;
}

// ---------- Отрисовка ----------
function renderCard() {
  const { item, lang } = state.current;
  const card = $('card');
  card.classList.remove('flip');
  void card.offsetWidth; // перезапуск анимации
  card.classList.add('flip');

  $('word').textContent = item.w;
  $('hint').textContent = '';
  $('level').textContent = LEVEL_NAMES[item.lvl];
  $('level').className = `badge lvl${item.lvl}`;
  $('cardLang').textContent = lang.toUpperCase();
  $('counter').textContent = `Карточка ${state.shown}`;

  $('songList').innerHTML = '';
  for (const [title, artist] of item.songs) {
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = title;
    const s = document.createElement('span');
    s.textContent = ` — ${artist}`;
    li.append(b, s);
    $('songList').append(li);
  }
  $('songs').hidden = true;
  $('showSongs').disabled = false;
  $('showSongs').textContent = 'Показать песни';
}

function toggleSongs() {
  if (!state.current) return;
  const hidden = !$('songs').hidden;
  $('songs').hidden = hidden;
  $('showSongs').textContent = hidden ? 'Показать песни' : 'Скрыть песни';
}

function renderLang() {
  document.querySelectorAll('.lang').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));
}

function renderPlayers(scoredId) {
  const box = $('players');
  box.innerHTML = '';
  for (const p of state.players) {
    const btn = document.createElement('button');
    btn.className = 'player';
    btn.title = 'Нажмите, чтобы начислить баллы за текущую карточку';
    btn.dataset.id = p.id;

    const name = document.createElement('span');
    name.textContent = p.name;
    const score = document.createElement('span');
    score.className = 'score';
    score.textContent = p.score;

    const remove = document.createElement('button');
    remove.className = 'remove';
    remove.type = 'button';
    remove.title = 'Убрать игрока';
    remove.textContent = '✕';
    remove.dataset.remove = p.id;

    btn.append(name, score, remove);
    box.append(btn);

    if (p.id === scoredId) {
      btn.classList.add('scored');
      const plus = document.createElement('span');
      plus.className = 'plus';
      plus.textContent = `+${state.history.at(-1)?.points ?? ''}`;
      btn.append(plus);
    }
  }
  $('undo').disabled = state.history.length === 0;
}

// ---------- Игроки и очки ----------
function addPlayer(name) {
  name = name.trim();
  if (!name) return;
  state.players.push({ id: Date.now() + Math.random(), name, score: 0 });
  save();
  renderPlayers();
}

function removePlayer(id) {
  const p = state.players.find((x) => x.id === id);
  if (!p || !confirm(`Убрать игрока «${p.name}»?`)) return;
  state.players = state.players.filter((x) => x.id !== id);
  state.history = state.history.filter((h) => h.id !== id);
  save();
  renderPlayers();
}

function award(id) {
  if (!state.current) return; // карточка ещё не открыта
  const p = state.players.find((x) => x.id === id);
  if (!p) return;
  const points = state.current.item.lvl;
  p.score += points;
  state.history.push({ id, points });
  save();
  renderPlayers(id);
}

function undo() {
  const last = state.history.pop();
  if (!last) return;
  const p = state.players.find((x) => x.id === last.id);
  if (p) p.score -= last.points;
  save();
  renderPlayers();
}

function resetScores() {
  if (!confirm('Обнулить счёт всех игроков?')) return;
  state.players.forEach((p) => (p.score = 0));
  state.history = [];
  save();
  renderPlayers();
}

// ---------- Таймер ----------
let timerId = null;
let left = ROUND_SECONDS;
let running = false;

function renderTimer() {
  const t = $('timer');
  t.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  t.classList.toggle('low', left > 0 && left <= 5);
  t.classList.toggle('done', left === 0);
  $('timerToggle').textContent = running ? '⏸' : '▶';
  $('timerToggle').disabled = left === 0;
}

function tick() {
  left--;
  if (left <= 0) {
    left = 0;
    stopTimer();
    beep();
  }
  renderTimer();
}

function startTimer() {
  stopTimer();
  left = ROUND_SECONDS;
  running = true;
  timerId = setInterval(tick, 1000);
  renderTimer();
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  running = false;
  renderTimer();
}

function toggleTimer() {
  if (left === 0) return;
  if (running) {
    stopTimer();
  } else {
    running = true;
    timerId = setInterval(tick, 1000);
    renderTimer();
  }
}

// Звук окончания — генерируется в браузере, без аудиофайлов
let audioCtx = null;
function beep() {
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    [0, 0.25, 0.5].forEach((offset, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.value = i === 2 ? 660 : 880;
      gain.gain.setValueAtTime(0.25, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + (i === 2 ? 0.6 : 0.2));
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.65);
    });
  } catch { /* звук недоступен */ }
}

// ---------- События ----------
$('next').addEventListener('click', () => {
  // первый клик пользователя «будит» звук в браузере
  try { audioCtx ??= new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch {}
  nextCard();
});
$('showSongs').addEventListener('click', toggleSongs);
$('timerToggle').addEventListener('click', toggleTimer);
$('timerRestart').addEventListener('click', () => { if (state.current) startTimer(); });
$('undo').addEventListener('click', undo);
$('resetScores').addEventListener('click', resetScores);

document.querySelectorAll('.lang').forEach((b) =>
  b.addEventListener('click', () => {
    state.lang = b.dataset.lang;
    save();
    renderLang();
  }),
);

$('addPlayer').addEventListener('submit', (e) => {
  e.preventDefault();
  addPlayer($('playerName').value);
  $('playerName').value = '';
  $('playerName').focus();
});

$('players').addEventListener('click', (e) => {
  const rm = e.target.closest('[data-remove]');
  if (rm) {
    e.stopPropagation();
    removePlayer(Number(rm.dataset.remove));
    return;
  }
  const btn = e.target.closest('.player');
  if (btn) award(Number(btn.dataset.id));
});

// Горячие клавиши для ведущего (когда не печатаем имя)
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); $('next').click(); }
  else if (e.key === ' ') { e.preventDefault(); toggleSongs(); }
  else if (e.key.toLowerCase() === 'r' || e.key.toLowerCase() === 'к') { if (state.current) startTimer(); }
});

// ---------- Старт ----------
load();
renderLang();
renderPlayers();
renderTimer();
$('timerToggle').disabled = true;
