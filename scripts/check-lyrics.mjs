#!/usr/bin/env node
// Проверка карточек «Назови песню со словом»: есть ли слово в текстах песен-подсказок.
// Тексты берутся из открытой базы LRCLIB (https://lrclib.net), ключ не нужен.
// Скрипт не выводит и не сохраняет тексты: в отчёте только найденная форма слова.
//
// Запуск:
//   node scripts/check-lyrics.mjs              — русский список
//   node scripts/check-lyrics.mjs --lang en    — английский список
//   node scripts/check-lyrics.mjs --word ночь  — одна карточка
//   node scripts/check-lyrics.mjs --out report.md  — плюс отчёт в файл

import { writeFileSync } from 'node:fs';
import { WORDS } from '../src/song-word/words.js';

const API = 'https://lrclib.net/api/search';
const DELAY_MS = 250;

// ---------- Аргументы ----------
const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const lang = opt('lang', 'ru');
const onlyWord = opt('word', null);
const outFile = opt('out', null);

// ---------- Поиск слова в тексте ----------
const norm = (s) => s.toLowerCase().replace(/ё/g, 'е');
const LETTERS = 'a-zа-я';

// Слова, у которых формы не получаются отрезанием окончания
const IRREGULAR = {
  'два': ['два', 'две', 'двух', 'двум', 'двое'],
  'три': ['три', 'трех', 'трем', 'трое'],
  'пять': ['пять', 'пяти'],
  'идти': ['иду', 'идешь', 'идет', 'идем', 'идете', 'идут', 'иди', 'идти', 'шел', 'шла', 'шли', 'шло', 'идя'],
  'люди': ['люди', 'людей', 'людям', 'людьми', 'людях'],
  'дети': ['дети', 'детей', 'детям', 'детьми', 'детях', 'детишк', 'детк'],
  'год': ['год', 'года', 'году', 'годом', 'годы', 'годов', 'годам', 'новогодн'],
  'хорошо': ['хорош'],
  'видеть': ['вид', 'виж'],
  'петь': ['петь', 'пою', 'поешь', 'поет', 'поем', 'поете', 'поют', 'пой', 'пел', 'пела', 'пели', 'пропой', 'спой'],
  'спать': ['спать', 'сплю', 'спишь', 'спит', 'спим', 'спите', 'спят', 'спал', 'спи'],
  'ждать': ['жд', 'жди'],
  'лёд': ['лед', 'льд'],
  'сон': ['сон', 'сна', 'сну', 'сном', 'сне', 'сны', 'снов'],
  'день': ['день', 'дня', 'дню', 'днем', 'дне', 'дни', 'дней', 'дням'],
  'ветер': ['ветер', 'ветр'],
  'огонь': ['огонь', 'огн', 'огон'],
  'рай': ['рай', 'рая', 'раю', 'раем', 'райск'],
  'мир': ['мир', 'мира', 'миру', 'миром', 'мире', 'миры'],
  'дом': ['дом', 'домик', 'домой', 'домов'],
  'имя': ['имя', 'имени', 'именем', 'имена'],
  'путь': ['путь', 'пути', 'путем'],
};

function patterns(word, language) {
  const w = norm(word);
  if (IRREGULAR[w]) return IRREGULAR[w];
  if (w.includes(' ')) return [w];
  if (language === 'en') return [w];
  // Отрезаем окончание, чтобы ловить формы: «зима» → «зим», «белый» → «бел»
  const stem = w.replace(/(ться|ать|ять|еть|ить|оть|уть|ти|ый|ий|ой|ая|яя|ое|ее|ые|ие|а|я|о|е|ь|й|ы|и|у|ю)$/, '');
  return [stem.length >= 3 ? stem : w];
}

function findForm(lyrics, word, language) {
  const text = norm(lyrics);
  for (const p of patterns(word, language)) {
    const re = new RegExp(`(?:^|[^${LETTERS}])(${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[${LETTERS}]*)`, 'i');
    const m = text.match(re);
    if (m) return m[1];
  }
  return null;
}

// ---------- Поиск песни в LRCLIB ----------
const NOT_ARTIST = /^(м\/ф|к\/ф|народн|детск|советск|песня|романс|муз\.|оперетта|пионерск|traditional|—)/i;

function titleVariants(title) {
  const inner = [...title.matchAll(/[«(]([^»)]+)[»)]/g)].map((m) => m[1].replace(/[«»"]/g, '').trim());
  const base = title.replace(/\s*\(.*$/, '').replace(/[«»]/g, '').trim();
  return [...new Set([base, ...inner].filter(Boolean))];
}

async function search(params) {
  const url = `${API}?${new URLSearchParams(params)}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'party-games-lyrics-check (github.com/bogdanvrublevsky/party-games)' } });
  if (!res.ok) throw new Error(`LRCLIB ответил ${res.status}`);
  return res.json();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findSong(title, artist) {
  const useArtist = artist && !NOT_ARTIST.test(artist);
  const artistMain = useArtist ? artist.split(/\s+(?:и|&|feat\.?)\s+|,/)[0].trim() : null;

  for (const t of titleVariants(title)) {
    const queries = artistMain
      ? [{ track_name: t, artist_name: artistMain }, { q: `${artistMain} ${t}` }]
      : [{ q: t }];
    for (const q of queries) {
      const results = await search(q);
      await sleep(DELAY_MS);
      const withText = results.filter((r) => r.plainLyrics);
      if (!withText.length) continue;
      // Предпочитаем совпадение по исполнителю
      const best = artistMain
        ? withText.find((r) => norm(r.artistName).includes(norm(artistMain))) || withText[0]
        : withText[0];
      return best;
    }
  }
  return null;
}

// ---------- Основной цикл ----------
const list = (WORDS[lang] || []).filter((c) => !onlyWord || norm(c.w) === norm(onlyWord));
if (!list.length) {
  console.error('Нет карточек для проверки.');
  process.exit(1);
}

const rows = [];
const stats = { ok: 0, missing: 0, notFound: 0, error: 0 };

console.log(`Проверяю ${list.length} карточек (${lang.toUpperCase()}), ${list.length * 3} песен. Это займёт несколько минут.\n`);

for (const card of list) {
  console.log(`■ ${card.w}`);
  for (const [title, artist] of card.songs) {
    let status, note;
    try {
      const song = await findSong(title, artist);
      if (!song) {
        status = 'notFound';
        note = 'нет в базе — проверить вручную';
      } else {
        const form = findForm(song.plainLyrics, card.w, lang);
        const matched = `${song.artistName} — ${song.trackName}`;
        if (form) {
          status = 'ok';
          note = `«${form}» (нашёл: ${matched})`;
        } else {
          status = 'missing';
          note = `слова нет в тексте (нашёл: ${matched}) — проверить, та ли это песня`;
        }
      }
    } catch (e) {
      status = 'error';
      note = e.message;
    }
    stats[status]++;
    const icon = { ok: '✅', missing: '❌', notFound: '❓', error: '⚠️' }[status];
    console.log(`  ${icon} ${title} — ${artist}: ${note}`);
    rows.push({ word: card.w, title, artist, status, note });
  }
}

console.log(`\nИтого: ✅ ${stats.ok}  ❌ ${stats.missing}  ❓ ${stats.notFound}  ⚠️ ${stats.error}`);

if (outFile) {
  const section = (st, head) => {
    const r = rows.filter((x) => x.status === st);
    return r.length ? `## ${head} (${r.length})\n\n${r.map((x) => `- **${x.word}**: ${x.title} — ${x.artist}. ${x.note}`).join('\n')}\n\n` : '';
  };
  writeFileSync(
    outFile,
    `# Проверка песен (${lang.toUpperCase()})\n\n` +
      section('missing', '❌ Слова нет в тексте') +
      section('notFound', '❓ Нет в базе LRCLIB') +
      section('error', '⚠️ Ошибки') +
      section('ok', '✅ Подтверждено'),
  );
  console.log(`Отчёт сохранён: ${outFile}`);
}
