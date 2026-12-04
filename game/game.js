// Word Train — a word-chain game. No network, no libraries, plain browser JS.
// Rules: each new word must be in the round's category and start with the last
// letter of the previous word. 90 seconds, streaks multiply the score.
const ROUND_SECONDS = 90;

const $ = (id) => document.getElementById(id);
const screens = { howto: $('howto'), game: $('game'), over: $('over') };

function show(name) {
  for (const key of Object.keys(screens)) screens[key].classList.toggle('hidden', key !== name);
}

// Small seeded RNG so ?shot= renders are reproducible.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const state = {
  category: null, words: new Set(), used: [], score: 0, streak: 0,
  bestStreak: 0, attempts: 0, good: 0, timeLeft: ROUND_SECONDS, timer: null,
  started: false, best: 0,
};
try { state.best = Number(localStorage.getItem('wordtrain-best') || 0) || 0; } catch (e) { /* private mode */ }

function pickCategory(rng) {
  const i = Math.floor(rng() * CATEGORIES.length);
  return CATEGORIES[i];
}
function pickStarter(cat, rng) {
  return cat.words[Math.floor(rng() * cat.words.length)];
}

function renderTrain(container, words) {
  container.innerHTML = '';
  words.forEach((w, i) => {
    const car = document.createElement('span');
    car.className = 'car' + (i === 0 ? ' engine' : '');
    car.textContent = (i === 0 ? '🚂 ' : '') + w;
    container.appendChild(car);
    if (i < words.length - 1) {
      const link = document.createElement('span');
      link.className = 'link';
      link.textContent = '→';
      container.appendChild(link);
    }
  });
}

function hud() {
  $('hud-cat').textContent = state.category ? state.category.emoji + ' ' + state.category.name : '—';
  $('hud-time').textContent = state.timeLeft;
  $('hud-score').textContent = state.score;
  $('hud-streak').textContent = '×' + Math.max(1, state.streak);
  $('hud-best').textContent = Math.max(state.best, state.score);
  $('need-letter').textContent = state.used.length
    ? state.used[state.used.length - 1].slice(-1).toUpperCase()
    : '?';
  $('used-count').textContent = Math.max(0, state.used.length - 1);
  renderTrain($('train'), state.used);
}

function feedback(msg, ok) {
  const el = $('feedback');
  el.textContent = msg;
  el.className = 'feedback ' + (ok === true ? 'good' : ok === false ? 'bad' : '');
}

function startRound(category, seed) {
  const rng = mulberry32(seed == null ? (Date.now() % 2147483647) : seed);
  state.category = category || pickCategory(rng);
  state.words = new Set(state.category.words);
  state.used = [pickStarter(state.category, rng)];
  state.score = 0; state.streak = 0; state.bestStreak = 0;
  state.attempts = 0; state.good = 0; state.timeLeft = ROUND_SECONDS;
  state.started = true;
  show('game');
  hud();
  feedback('Engine word: ' + state.used[0].toUpperCase() + ' — your word must start with ' + state.used[0].slice(-1).toUpperCase() + '.');
  $('guess').value = '';
  $('guess').focus();
  clearInterval(state.timer);
  state.timer = setInterval(tick, 1000);
}

function tick() {
  state.timeLeft -= 1;
  if (state.timeLeft <= 0) { endRound(); return; }
  $('hud-time').textContent = state.timeLeft;
  if (state.timeLeft <= 10) $('hud-time').classList.add('urgent');
  else $('hud-time').classList.remove('urgent');
}

function scoreFor(word) {
  // Base: 10 per letter. Streak multiplier: +1 every 3 in a row, capped at x5.
  const mult = Math.min(5, 1 + Math.floor(state.streak / 3));
  return word.length * 10 * mult;
}

function submitWord(raw) {
  if (!state.started) return;
  const word = raw.trim().toLowerCase();
  state.attempts += 1;
  if (!word) { feedback('Type a word first.', false); return; }
  if (!/^[a-z]+$/.test(word)) { feedback('Letters only, please — no numbers or spaces.', false); return; }
  const need = state.used[state.used.length - 1].slice(-1);
  if (word[0] !== need) {
    state.streak = 0; hud();
    feedback('✗ Must start with "' + need.toUpperCase() + '" — "' + word + '" starts with "' + word[0].toUpperCase() + '".', false);
    return;
  }
  if (!state.words.has(word)) {
    state.streak = 0; hud();
    feedback('✗ "' + word + '" is not in the ' + state.category.name + ' list. Try another ' + state.category.name.toLowerCase() + ' word.', false);
    return;
  }
  if (state.used.includes(word)) {
    state.streak = 0; hud();
    feedback('✗ "' + word + '" is already on the train. Pick a fresh one.', false);
    return;
  }
  const pts = scoreFor(word);
  state.used.push(word);
  state.score += pts;
  state.streak += 1;
  state.good += 1;
  if (state.streak > state.bestStreak) state.bestStreak = state.streak;
  hud();
  feedback('✓ +' + pts + ' — "' + word + '" joins the train!', true);
  $('guess').value = '';
  $('guess').focus();
}

function endRound() {
  clearInterval(state.timer);
  state.started = false;
  $('final-score').textContent = state.score;
  $('final-count').textContent = Math.max(0, state.used.length - 1);
  $('final-streak').textContent = state.bestStreak;
  $('final-acc').textContent = state.attempts ? Math.round((state.good / state.attempts) * 100) + '%' : '—';
  renderTrain($('final-train'), state.used);
  if (state.score > state.best) {
    state.best = state.score;
    try { localStorage.setItem('wordtrain-best', String(state.best)); } catch (e) { /* private mode */ }
  }
  show('over');
}

// Category picker on the how-to screen.
CATEGORIES.forEach((cat) => {
  const btn = document.createElement('button');
  btn.className = 'cat-btn';
  btn.type = 'button';
  btn.textContent = cat.emoji + ' ' + cat.name + ' (' + cat.words.length + ')';
  btn.addEventListener('click', () => startRound(cat));
  $('cat-picker').appendChild(btn);
});
$('start-btn').addEventListener('click', () => startRound(null));
$('again-btn').addEventListener('click', () => { show('howto'); });
$('guess-form').addEventListener('submit', (e) => {
  e.preventDefault();
  submitWord($('guess').value);
});

// ---- deterministic screenshot states: ?shot=howto|play|end&seed=N ----
// howto: the rules screen. play: a mid-game train with fixed words. end: a
// finished round with a fixed score. All seeded, so screenshots are stable.
(function shotMode() {
  const q = new URLSearchParams(location.search);
  const shot = q.get('shot');
  if (!shot) return;
  const seed = Number(q.get('seed') || 1);
  const rng = mulberry32(seed);
  if (shot === 'howto') { show('howto'); return; }
  const cat = CATEGORIES[Math.floor(rng() * CATEGORIES.length)];
  // Fixed demo chains per category (each links by last letter, all in-list).
  const demo = {
    animals: ['tiger', 'rabbit', 'turtle', 'elephant', 'tapir', 'rhino'],
    food: ['beef', 'fish', 'ham', 'milk', 'kiwi', 'icecream'],
    places: ['shop', 'plaza', 'arena', 'attic', 'cinema', 'airport'],
    jobs: ['chef', 'florist', 'therapist', 'tutor', 'reporter', 'ranger'],
    colors: ['plum', 'mint', 'teal', 'lilac', 'cream', 'magenta'],
    sports: ['cricket', 'tennis', 'soccer', 'racing', 'golf', 'fencing'],
  };
  const chain = demo[cat.id] || demo.animals;
  state.category = cat;
  state.words = new Set(cat.words);
  state.used = chain.slice();
  state.score = chain.slice(1).reduce((s, w) => s + w.length * 10, 0);
  state.streak = 3; state.bestStreak = 3; state.good = chain.length - 1; state.attempts = chain.length - 1;
  state.timeLeft = 47;
  if (shot === 'play') {
    state.started = true;
    show('game');
    hud();
    feedback('✓ +' + (chain[chain.length - 1].length * 10) + ' — "' + chain[chain.length - 1] + '" joins the train!', true);
    clearInterval(state.timer); // frozen clock for the screenshot
  } else if (shot === 'end') {
    state.started = false;
    $('final-score').textContent = state.score;
    $('final-count').textContent = chain.length - 1;
    $('final-streak').textContent = 3;
    $('final-acc').textContent = '100%';
    renderTrain($('final-train'), state.used);
    show('over');
  }
})();
