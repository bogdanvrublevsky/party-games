import { WORDS } from './words.js';

const SOLO_SECONDS = 30;
const TEAM_SECONDS = 15;
const LEVEL_NAMES = { 1: 'Лёгкое · 1 балл', 2: 'Среднее · 2 балла', 3: 'Сложное · 3 балла' };
const STORAGE_KEY = 'party-games:song-word:v2';

const $ = (id) => document.getElementById(id);

// ---------- Правила ----------
const RULES = {
  solo: {
    title: 'Каждый сам за себя',
    items: [
      'Ведущий открывает слово на экране и следит за игрой.',
      'Кто первым вспомнит песню с этим словом — сразу поёт. Нужно спеть <b>минимум 5 слов подряд</b>, и одно из них — слово с карточки. Можно в другой форме: «зимой» вместо «зима».',
      'Ведущий решает, засчитать ли песню, и нажимает на имя игрока внизу экрана. Баллы зависят от слова: лёгкое — 1, среднее — 2, сложное — 3.',
      'На одно слово могут ответить несколько игроков — каждый своей песней.',
      'На слово 30 секунд. Никто не вспомнил — нажмите «Показать песни»: за каждой карточкой спрятаны три песни с этим словом.',
      'Слова идут от лёгких к сложным. Язык (RU или EN) ведущий выбирает перед каждой карточкой.',
    ],
  },
  team: {
    title: 'Команда на команду',
    items: [
      'Играют две команды. Какая начнёт первой, решает случай.',
      'Команда, чей ход, должна за <b>15 секунд</b> спеть песню со словом с карточки: <b>минимум 5 слов подряд</b>, одно из них — это слово. Можно в другой форме.',
      'Спели — ход переходит к соперникам, и они поют <b>другую</b> песню на то же слово. Повторять песни нельзя.',
      'Не вспомнили за 15 секунд — соперники получают баллы за слово: лёгкое — 1, среднее — 2, сложное — 3. Открывается новое слово, и ход снова переходит.',
      'Ведущий решает, засчитать ли песню, и нажимает «Спели» или «Не вспомнили».',
      'За каждой карточкой спрятаны три песни с этим словом — их можно открыть после раунда. Язык (RU или EN) выбирается перед каждой карточкой.',
    ],
  },
};

// ---------- Состояние ----------
const state = {
  mode: 'solo',
  lang: 'ru',
  decks: {},
  pos: { ru: 0, en: 0 },
  current: null,       // { item, lang }
  shown: 0,
  players: [],         // режим «каждый сам»: { id, name, score }
  teams: [{ name: '', score: 0 }, { name: '', score: 0 }],
  active: 0,           // чей ход в командном режиме
  roundOver: true,     // командный режим: раунд по слову закончен
  sungCount: 0,        // сколько песен спели на текущее слово
  history: [],         // для «Отменить»
};

const teamName = (i) => state.teams[i].name || `Команда ${i + 1}`;

// ---------- Сохранение ----------
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      mode: state.mode, lang: state.lang, players: state.players,
      teams: state.teams.map((t) => ({ name: t.name, score: t.score })),
    }));
  } catch { /* хранилище недоступно */ }
}

function load() {
  try {
    const d = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (d.mode === 'solo' || d.mode === 'team') state.mode = d.mode;
    if (d.lang === 'ru' || d.lang === 'en') state.lang = d.lang;
    if (Array.isArray(d.players)) state.players = d.players;
    if (Array.isArray(d.teams) && d.teams.length === 2) state.teams = d.teams;
  } catch { /* пусто */ }
}

// ---------- Экраны ----------
function showScreen(id) {
  for (const s of ['screenMode', 'screenRules', 'screenGame']) $(s).hidden = s !== id;
}

function fillRules(listEl, titleEl) {
  const r = RULES[state.mode];
  titleEl.textContent = r.title;
  listEl.innerHTML = r.items.map((t) => `<li>${t}</li>`).join('');
}

function openRulesScreen() {
  fillRules($('rulesList'), $('rulesTitle'));
  $('setupSolo').hidden = state.mode !== 'solo';
  $('setupTeam').hidden = state.mode !== 'team';
  $('teamName0').value = state.teams[0].name;
  $('teamName1').value = state.teams[1].name;
  renderSetupPlayers();
  showScreen('screenRules');
}

function renderSetupPlayers() {
  const box = $('setupPlayers');
  box.innerHTML = '';
  for (const p of state.players) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = p.name;
    const x = document.createElement('button');
    x.type = 'button';
    x.textContent = '✕';
    x.title = 'Убрать';
    x.addEventListener('click', () => {
      state.players = state.players.filter((q) => q.id !== p.id);
      save();
      renderSetupPlayers();
    });
    chip.append(x);
    box.append(chip);
  }
  $('setupNote').textContent = state.mode === 'solo' && !state.players.length
    ? 'Игроков можно добавить и во время игры' : '';
}

function startGame() {
  if (state.mode === 'team') {
    state.teams[0].name = $('teamName0').value.trim();
    state.teams[1].name = $('teamName1').value.trim();
    state.active = Math.random() < 0.5 ? 0 : 1;
  }
  state.current = null;
  state.roundOver = true;
  state.history = [];
  save();

  document.body.classList.toggle('mode-team', state.mode === 'team');
  document.body.classList.toggle('mode-solo', state.mode === 'solo');
  resetCardView();
  stopTimer(state.mode === 'team' ? TEAM_SECONDS : SOLO_SECONDS);
  renderScores();
  renderTeamControls();
  showScreen('screenGame');
}

// ---------- Колоды: лёгкие → средние → сложные ----------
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
  state.sungCount = 0;
  state.roundOver = false;
  state.history = state.history.filter((h) => h.kind === 'solo'); // в команде отмена — только в пределах слова
  renderCard();
  if (state.mode === 'team') renderTeamControls();
  startTimer();
}

function showEmpty(lang) {
  stopTimer();
  state.current = null;
  state.roundOver = true;
  resetCardView();
  $('word').textContent = 'Слова закончились';
  $('hint').textContent = `Все карточки (${lang.toUpperCase()}) сыграны. Нажмите «Следующее слово», чтобы перемешать заново.`;
  state.decks[lang] = null;
  state.pos[lang] = 0;
  renderTeamControls();
}

// ---------- Отрисовка карточки ----------
function resetCardView() {
  $('word').textContent = 'Готовы?';
  $('hint').textContent = state.mode === 'team'
    ? `Первой поёт команда «${teamName(state.active)}». Нажмите «Следующее слово»`
    : 'Нажмите «Следующее слово»';
  $('level').textContent = '';
  $('level').className = 'badge';
  $('cardLang').textContent = '';
  $('counter').textContent = '';
  $('fiveWords').hidden = true;
  $('songs').hidden = true;
  $('showSongs').disabled = true;
  $('showSongs').textContent = 'Показать песни';
}

function renderCard() {
  const { item, lang } = state.current;
  const card = $('card');
  card.classList.remove('flip');
  void card.offsetWidth;
  card.classList.add('flip');

  $('word').textContent = item.w;
  $('hint').textContent = '';
  $('fiveWords').hidden = false;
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

// ---------- Счёт ----------
function renderScores(flashId, flashPoints) {
  const box = $('players');
  box.innerHTML = '';

  const entries = state.mode === 'team'
    ? state.teams.map((t, i) => ({ id: `t${i}`, name: teamName(i), score: t.score, cls: `team t${i}${i === state.active && !state.roundOver ? ' active' : ''}` }))
    : state.players.map((p) => ({ id: String(p.id), name: p.name, score: p.score, cls: '' }));

  for (const e of entries) {
    const btn = document.createElement('button');
    btn.className = `player ${e.cls}`;
    btn.dataset.id = e.id;
    btn.title = state.mode === 'solo' ? 'Нажмите, чтобы начислить баллы за текущее слово' : '';

    const name = document.createElement('span');
    name.textContent = e.name;
    const score = document.createElement('span');
    score.className = 'score';
    score.textContent = e.score;
    btn.append(name, score);

    if (state.mode === 'solo') {
      const remove = document.createElement('button');
      remove.className = 'remove';
      remove.type = 'button';
      remove.title = 'Убрать игрока';
      remove.textContent = '✕';
      remove.dataset.remove = e.id;
      btn.append(remove);
    }

    if (e.id === flashId) {
      btn.classList.add('scored');
      const plus = document.createElement('span');
      plus.className = 'plus';
      plus.textContent = `+${flashPoints}`;
      btn.append(plus);
    }
    box.append(btn);
  }
  $('undo').disabled = state.history.length === 0;
}

// ----- Каждый сам -----
function addPlayer(name) {
  name = name.trim();
  if (!name) return;
  state.players.push({ id: Date.now() + Math.random(), name, score: 0 });
  save();
}

function removePlayer(id) {
  const p = state.players.find((x) => String(x.id) === id);
  if (!p || !confirm(`Убрать игрока «${p.name}»?`)) return;
  state.players = state.players.filter((x) => x !== p);
  state.history = state.history.filter((h) => String(h.id) !== id);
  save();
  renderScores();
}

function awardSolo(id) {
  if (!state.current) return;
  const p = state.players.find((x) => String(x.id) === id);
  if (!p) return;
  const points = state.current.item.lvl;
  p.score += points;
  state.history.push({ kind: 'solo', id: p.id, points });
  save();
  renderScores(id, points);
}

// ----- Команды -----
function snapshotTeam() {
  return {
    kind: 'team',
    scores: state.teams.map((t) => t.score),
    active: state.active,
    roundOver: state.roundOver,
    sungCount: state.sungCount,
  };
}

function renderTeamControls() {
  const team = state.mode === 'team';
  const playing = team && state.current && !state.roundOver;
  $('teamSang').hidden = !team;
  $('teamFailed').hidden = !team;
  $('teamSang').disabled = !playing;
  $('teamFailed').disabled = !playing;

  const banner = $('turnBanner');
  banner.hidden = !team;
  if (team) {
    banner.className = `turn-banner t${state.active}`;
    if (!state.current) {
      banner.innerHTML = `Первой поёт: <b>${escapeHtml(teamName(state.active))}</b>`;
    } else if (state.roundOver) {
      banner.innerHTML = `Следующее слово начинает: <b>${escapeHtml(teamName(state.active))}</b>`;
    } else {
      const extra = state.sungCount ? ` · песен на это слово: ${state.sungCount}` : '';
      banner.innerHTML = `Поёт: <b>${escapeHtml(teamName(state.active))}</b>${extra}`;
    }
  }
  renderScores();
}

function teamSang() {
  if (state.mode !== 'team' || !state.current || state.roundOver) return;
  state.history.push(snapshotTeam());
  state.sungCount++;
  state.active = 1 - state.active;
  renderTeamControls();
  startTimer();
}

function teamFailed() {
  if (state.mode !== 'team' || !state.current || state.roundOver) return;
  state.history.push(snapshotTeam());
  const winner = 1 - state.active;
  const points = state.current.item.lvl;
  state.teams[winner].score += points;
  state.roundOver = true;
  state.active = winner; // ход переходит к соперникам
  stopTimer();
  save();
  renderTeamControls();
  renderScores(`t${winner}`, points);
  $('hint').textContent = `Команда «${teamName(1 - winner)}» не вспомнила песню — +${points} команде «${teamName(winner)}»`;
}

// ----- Отмена и сброс -----
function undo() {
  const last = state.history.pop();
  if (!last) return;
  if (last.kind === 'solo') {
    const p = state.players.find((x) => x.id === last.id);
    if (p) p.score -= last.points;
    save();
    renderScores();
    return;
  }
  last.scores.forEach((s, i) => (state.teams[i].score = s));
  state.active = last.active;
  state.roundOver = last.roundOver;
  state.sungCount = last.sungCount;
  $('hint').textContent = '';
  save();
  renderTeamControls();
  if (!state.roundOver) startTimer();
}

function resetScores() {
  if (!confirm('Обнулить счёт?')) return;
  state.players.forEach((p) => (p.score = 0));
  state.teams.forEach((t) => (t.score = 0));
  state.history = [];
  save();
  renderScores();
}

// ---------- Таймер ----------
let timerId = null;
let left = SOLO_SECONDS;
let running = false;

const roundSeconds = () => (state.mode === 'team' ? TEAM_SECONDS : SOLO_SECONDS);

function renderTimer() {
  const t = $('timer');
  t.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  t.classList.toggle('low', left > 0 && left <= 5);
  t.classList.toggle('done', left === 0);
  $('timerToggle').textContent = running ? '⏸' : '▶';
  $('timerToggle').disabled = left === 0 || !state.current;
}

function tick() {
  left--;
  if (left <= 0) {
    left = 0;
    clearInterval(timerId);
    running = false;
    beep();
    if (state.mode === 'team' && !state.roundOver) $('teamFailed').classList.add('pulse');
  }
  renderTimer();
}

function startTimer() {
  clearInterval(timerId);
  $('teamFailed').classList.remove('pulse');
  left = roundSeconds();
  running = true;
  timerId = setInterval(tick, 1000);
  renderTimer();
}

function stopTimer(resetTo) {
  clearInterval(timerId);
  running = false;
  $('teamFailed').classList.remove('pulse');
  if (resetTo) left = resetTo;
  renderTimer();
}

function toggleTimer() {
  if (left === 0) return;
  if (running) {
    clearInterval(timerId);
    running = false;
  } else {
    running = true;
    timerId = setInterval(tick, 1000);
  }
  renderTimer();
}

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

function wakeAudio() {
  try { audioCtx ??= new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch {}
}

const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- События ----------
document.querySelectorAll('.mode-tile').forEach((b) =>
  b.addEventListener('click', () => {
    state.mode = b.dataset.mode;
    save();
    openRulesScreen();
  }),
);

$('rulesBack').addEventListener('click', () => showScreen('screenMode'));
$('gameBack').addEventListener('click', () => {
  stopTimer();
  showScreen('screenMode');
});
$('startGame').addEventListener('click', () => { wakeAudio(); startGame(); });

$('setupAddPlayer').addEventListener('submit', (e) => {
  e.preventDefault();
  addPlayer($('setupPlayerName').value);
  $('setupPlayerName').value = '';
  $('setupPlayerName').focus();
  renderSetupPlayers();
});

$('showRules').addEventListener('click', () => {
  fillRules($('dialogRules'), $('dialogTitle'));
  $('rulesDialog').showModal();
});

$('next').addEventListener('click', () => { wakeAudio(); nextCard(); });
$('showSongs').addEventListener('click', toggleSongs);
$('teamSang').addEventListener('click', teamSang);
$('teamFailed').addEventListener('click', teamFailed);
$('timerToggle').addEventListener('click', toggleTimer);
$('timerRestart').addEventListener('click', () => {
  if (state.current && !(state.mode === 'team' && state.roundOver)) startTimer();
});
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
  renderScores();
});

$('players').addEventListener('click', (e) => {
  if (state.mode !== 'solo') return;
  const rm = e.target.closest('[data-remove]');
  if (rm) {
    e.stopPropagation();
    removePlayer(rm.dataset.remove);
    return;
  }
  const btn = e.target.closest('.player');
  if (btn) awardSolo(btn.dataset.id);
});

// Горячие клавиши ведущего (на экране игры, когда не печатаем)
document.addEventListener('keydown', (e) => {
  if ($('screenGame').hidden || e.target.tagName === 'INPUT' || $('rulesDialog').open) return;
  const k = e.key.toLowerCase();
  if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); $('next').click(); }
  else if (e.key === ' ') { e.preventDefault(); toggleSongs(); }
  else if (k === 'r' || k === 'к') $('timerRestart').click();
  else if (state.mode === 'team' && (k === 'y' || k === 'н')) teamSang();
  else if (state.mode === 'team' && (k === 'n' || k === 'т')) teamFailed();
});

// ---------- Старт ----------
load();
renderLang();
showScreen('screenMode');
