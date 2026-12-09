/* =================== AFOND — logique du jeu =================== */
(() => {
'use strict';

// ---- Réglages modifiables ------------------------------------------
const FEEDBACK_EMAIL = '';   // adresse qui reçoit les idées (vide = partage WhatsApp/SMS…)
const WATER_EVERY = 20;      // une pause eau toutes les X cartes
const AFOND_CHANCE = 0.04;   // probabilité d'une carte « AFOND ! » (niveaux Hard / Hardcore)
const RULE_LENGTH = 10;      // une règle dure X cartes
const MAX_RULES = 3;         // règles actives en même temps
const GAME_CHANCE = 0.12;    // probabilité d'un mini-jeu surprise entre les cartes

// ---- Données --------------------------------------------------------
const LEVELS = [
  { id: 'soft',     name: 'Soft',     emoji: '🌸', desc: 'Tranquille, pour chauffer', sips: 1 },
  { id: 'medium',   name: 'Medium',   emoji: '🍻', desc: 'Ça commence à piquer',      sips: 2 },
  { id: 'hard',     name: 'Hard',     emoji: '🔥', desc: 'Les vrais dossiers',        sips: 3 },
  { id: 'potes',    name: 'Potes',    emoji: '🤝', desc: 'Spécial bande de potes',    sips: 2 },
  { id: 'couple',   name: 'Couple',   emoji: '💋', desc: 'Coquin · 18+',              sips: 2, adult: true },
  { id: 'hardcore', name: 'Hardcore', emoji: '💀', desc: 'Sans limites · 18+',        sips: 3, adult: true },
];
const MODES = [
  { id: 'jamais',      name: "Je n'ai jamais",   emoji: '🙊', rule: "Ceux qui l'ont déjà fait boivent." },
  { id: 'quipourrait', name: 'Qui pourrait…',    emoji: '👉', rule: "À 3, tout le monde pointe quelqu'un. Le plus désigné boit." },
  { id: 'duel',        name: 'Duels',            emoji: '⚔️', rule: "Deux joueurs s'affrontent, le perdant boit." },
  { id: 'defi',        name: 'Défis',            emoji: '🎯', rule: 'Un joueur, un défi. Refus = il boit double.' },
  { id: 'av',          name: 'Action ou vérité', emoji: '🎲', rule: 'Le joueur désigné choisit : action ou vérité.' },
  { id: 'regle',       name: 'Règles',           emoji: '📜', rule: `Une règle s'applique pendant ${RULE_LENGTH} cartes. Qui l'enfreint boit.` },
];
const GAMES = window.AfondGames.list;
const COLORS = ['#FF8B7B', '#EBA2CD', '#FFC2A1', '#F58BA8', '#FFD9A8', '#F7C6E0'];
const levelOf = id => LEVELS.find(l => l.id === id) || LEVELS[1];

// ---- Utilitaires ----------------------------------------------------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uid = () => Math.random().toString(36).slice(2, 10);

const store = {
  get(k, d) { try { const v = localStorage.getItem('afond.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('afond.' + k, JSON.stringify(v)); } catch (e) { /* */ } },
};

let players = store.get('players', []);
let settings = Object.assign({
  modes: [], games: [], levels: [],   // rien n'est sélectionné par défaut
  sound: true, vibrate: true, water: true, noAlcohol: false, adultOk: false, theme: 'dark',
}, store.get('settings', {}));
const save = () => { store.set('players', players); store.set('settings', settings); };
const myId = store.get('uid', null) || (() => { const u = uid(); store.set('uid', u); return u; })();
let myName = store.get('myName', '');

// ---- Multi : état ---------------------------------------------------
let role = 'local';      // 'local' (1 téléphone) | 'host' | 'client'
let hostPhase = 'lobby'; // côté hôte : 'lobby' | 'game' | 'end'
let lobby = [];          // côté hôte : [{id, name, phone}]
let remote = null;       // côté invité : dernier état reçu
let roomCode = null;
let joinRetry = null;

const noAlc = () => (role === 'client' && remote) ? !!remote.noAlc : settings.noAlcohol;
const unit = n => noAlc() ? (n > 1 ? 'gages' : 'gage') : (n > 1 ? 'gorgées' : 'gorgée');

// ---- Thème ----------------------------------------------------------
const mqDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => settings.theme === 'dark' || (settings.theme === 'auto' && mqDark.matches);
function applyTheme() {
  const d = isDark();
  document.documentElement.dataset.theme = d ? 'dark' : 'light';
  $('meta[name="theme-color"]').content = d ? '#14152B' : '#F4EEDC';
  $('#btn-theme').textContent = d ? '☀️' : '🌙';
  $('#dark-switch').checked = d;
}
if (mqDark.addEventListener) mqDark.addEventListener('change', applyTheme);
$('#btn-theme').onclick = () => { settings.theme = isDark() ? 'light' : 'dark'; save(); applyTheme(); sfx.tap(); };
$('#dark-switch').onchange = e => { settings.theme = e.target.checked ? 'dark' : 'light'; save(); applyTheme(); };

// ---- Sons (générés, aucun fichier) ----------------------------------
let actx = null;
function ac() {
  if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; actx = new C(); }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function tone(f, d, type = 'sine', v = 0.12, t0 = 0, f2 = 0) {
  if (!settings.sound) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + t0;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
}
const sfx = {
  tap:   () => tone(720, 0.06, 'triangle', 0.08),
  card:  () => { tone(260, 0.14, 'sine', 0.12, 0, 820); tone(1200, 0.05, 'triangle', 0.04, 0.1); },
  add:   () => { tone(523, 0.08, 'triangle', 0.1); tone(784, 0.12, 'triangle', 0.1, 0.07); },
  beep:  () => tone(880, 0.15, 'square', 0.06),
  tick:  () => tone(1400, 0.03, 'square', 0.04),
  go:    () => { tone(660, 0.1, 'square', 0.07); tone(1320, 0.4, 'square', 0.07, 0.1); },
  boom:  () => { tone(140, 0.7, 'sawtooth', 0.18, 0, 35); tone(70, 0.9, 'square', 0.12, 0, 30); },
  afond: () => [196, 247, 294, 392].forEach((f, i) => tone(f, 0.22, 'sawtooth', 0.06, i * 0.1)),
  win:   () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.1, i * 0.12)),
};
const buzz = p => { if (settings.vibrate && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* */ } };
document.addEventListener('pointerdown', () => { if (settings.sound) ac(); }, { once: true });

// ---- Toast & modales ------------------------------------------------
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}
function modal(html, onMount) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="modal-back"><div class="modal" role="dialog">${html}</div></div>`;
  const back = root.firstElementChild;
  back.addEventListener('click', e => { if (e.target === back) closeModal(); });
  if (onMount) onMount(back.firstElementChild);
}
const closeModal = () => { $('#modal-root').innerHTML = ''; };
const modalOpen = () => !!$('#modal-root').firstElementChild;
function confirmBox(title, text, yes, no, cb) {
  modal(`<h3>${title}</h3><p>${text}</p><div class="btns"><button class="btn" data-no>${no}</button><button class="btn primary" data-yes>${yes}</button></div>`, m => {
    $('[data-no]', m).onclick = () => { sfx.tap(); closeModal(); };
    $('[data-yes]', m).onclick = () => { sfx.tap(); closeModal(); cb(); };
  });
}

// ---- Navigation -----------------------------------------------------
let current = 'home';
let afterPlayers = 'setup';
function show(id) {
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + id));
  current = id; window.scrollTo(0, 0);
  if (id === 'players') renderPlayers();
  if (id === 'setup') { renderSetup(); requestAnimationFrame(updateScrollHint); }
  if (id === 'home') renderInstall();
  if (id === 'games') renderGames();
  if (id === 'lobby') renderLobby();
}
function go(id) { show(id); history.pushState({ s: id }, ''); }
history.replaceState({ s: 'home' }, '');
window.addEventListener('popstate', e => {
  if (modalOpen()) { closeModal(); history.pushState({ s: current }, ''); return; }
  if ($('#mg').classList.contains('show')) { history.pushState({ s: current }, ''); if (mgClose) mgClose(); return; }
  if (current === 'game') { history.pushState({ s: 'game' }, ''); askQuit(); return; }
  if (current === 'lobby') { history.pushState({ s: 'lobby' }, ''); askLeaveLobby(); return; }
  let s = (e.state && e.state.s) || 'home';
  if (s === 'game') s = game ? 'end' : 'home';
  if (s === 'lobby' && role === 'local') s = 'home';
  if ((s === 'multi' || s === 'home') && role !== 'local') s = 'lobby';
  show(s);
});
$$('[data-back]').forEach(b => b.onclick = () => { sfx.tap(); history.back(); });

// ---- Accueil --------------------------------------------------------
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let installPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; renderInstall(); });
window.addEventListener('appinstalled', () => { installPrompt = null; renderInstall(); toast('Afond est installé 🎉'); });

function renderInstall() {
  const el = $('#install-hint');
  if (isStandalone()) { el.innerHTML = ''; return; }
  if (installPrompt) {
    el.innerHTML = `<div class="install"><span>📲 Installe Afond sur ton écran d'accueil, ça marche même sans réseau.</span><button class="btn primary" id="btn-install">Installer</button></div>`;
    $('#btn-install').onclick = async () => { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; renderInstall(); };
  } else if (isIOS) {
    el.innerHTML = `<div class="install"><span>📲 <b>Sur iPhone :</b> dans Safari, touche Partager <b>⬆️</b> puis <b>« Sur l'écran d'accueil »</b>.</span></div>`;
  } else {
    el.innerHTML = `<div class="install"><span>📲 <b>Pour l'installer :</b> menu <b>⋮</b> du navigateur, puis <b>« Ajouter à l'écran d'accueil »</b>.</span></div>`;
  }
}

$('#btn-play').onclick = () => { sfx.tap(); afterPlayers = 'setup'; go('players'); };
$('#btn-games').onclick = () => {
  sfx.tap(); go('games');
  if (players.length < 2) { afterPlayers = 'games'; go('players'); toast('Ajoute au moins 2 joueurs'); }
};
$('#btn-multi').onclick = () => { sfx.tap(); $('#multi-name').value = myName; $('#multi-status').textContent = ''; go('multi'); };
$('#btn-howto').onclick = () => { sfx.tap(); openHowTo(); };
$('#btn-idea').onclick = () => { sfx.tap(); openFeedback(); };

function openHowTo() {
  modal(`
    <h3>Comment jouer 🍻</h3>
    <ul>
      <li><b>Jouer</b> : un seul téléphone qui tourne. Lis la carte à voix haute.</li>
      <li><b>📡 Multi</b> : chacun sur son téléphone, on vote directement dessus.</li>
      <li><b>🙊 Je n'ai jamais</b> : ceux qui l'ont déjà fait boivent.</li>
      <li><b>👉 Qui pourrait…</b> : à « Pointez ! », tout le monde désigne quelqu'un. Le plus pointé boit.</li>
      <li><b>⚔️ Duels</b> : deux joueurs s'affrontent, le perdant boit.</li>
      <li><b>🎯 Défis</b> : le joueur désigné relève le défi, ou boit double.</li>
      <li><b>🎲 Action ou vérité</b> : le joueur désigné choisit, puis la carte se révèle.</li>
      <li><b>📜 Règles</b> : une règle tient ${RULE_LENGTH} cartes. Qui l'enfreint boit.</li>
      <li><b>🎮 Mini-jeux</b> : ils surgissent entre les cartes, ou se lancent depuis l'accueil.</li>
      <li><b>💥 AFOND !</b> : carte rare, cul sec.</li>
      <li>Touche les prénoms de ceux qui boivent pour le classement de fin de soirée.</li>
      <li><b>🃏 Joker :</b> tu peux toujours refuser. Tu bois le double à la place.</li>
      <li><b>Personne n'est jamais obligé de faire un truc qui le met mal à l'aise.</b> Et on boit de l'eau 💧.</li>
    </ul>
    <button class="btn primary big" data-close>Compris !</button>`, m => { $('[data-close]', m).onclick = () => { sfx.tap(); closeModal(); }; });
}

function openFeedback() {
  let type = 'Carte';
  modal(`
    <h3>💡 Envoyer une idée</h3>
    <p>Une carte, un mode de jeu, un bug… balance !</p>
    <div class="seg">${['Carte', 'Mode de jeu', 'Bug', 'Autre'].map((t, i) => `<button class="${i ? '' : 'on'}" data-t="${t}">${t}</button>`).join('')}</div>
    <textarea id="fb-text" rows="5" maxlength="1000" placeholder="Ex : Je n'ai jamais… / Qui pourrait… / Un mode où…"></textarea>
    <div class="btns"><button class="btn" data-no>Annuler</button><button class="btn primary" data-send>Envoyer</button></div>`, m => {
    $$('.seg button', m).forEach(b => b.onclick = () => { $$('.seg button', m).forEach(x => x.classList.remove('on')); b.classList.add('on'); type = b.dataset.t; sfx.tap(); });
    $('[data-no]', m).onclick = () => { sfx.tap(); closeModal(); };
    $('[data-send]', m).onclick = async () => {
      const msg = $('#fb-text', m).value.trim();
      if (!msg) { toast('Écris ton idée d\'abord 😉'); return; }
      const text = `💡 Idée pour Afond (${type}) :\n${msg}`;
      if (FEEDBACK_EMAIL) {
        location.href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent('Idée Afond : ' + type)}&body=${encodeURIComponent(msg)}`;
        closeModal(); return;
      }
      if (navigator.share) {
        try { await navigator.share({ title: 'Idée pour Afond', text }); closeModal(); toast('Merci pour l\'idée 🙏'); } catch (e) { /* annulé */ }
        return;
      }
      try { await navigator.clipboard.writeText(text); closeModal(); toast('Idée copiée, colle-la dans le groupe 📋'); }
      catch (e) { toast('Impossible de partager ici'); }
    };
  });
}

// ---- Joueurs (1 téléphone) ------------------------------------------
function avatar(name, i) { return `<span class="avatar" style="--c:${COLORS[i % COLORS.length]}">${esc(name.charAt(0).toUpperCase())}</span>`; }
function renderPlayers() {
  $('#player-count').textContent = `${players.length}/10`;
  $('#player-list').innerHTML = players.length
    ? players.map((p, i) => `<li class="player">${avatar(p, i)}<span class="pname">${esc(p)}</span><button class="x" data-i="${i}" aria-label="Retirer ${esc(p)}">✕</button></li>`).join('')
    : '<li class="empty">Ajoute au moins 2 joueurs 👆</li>';
  $('#btn-players-next').disabled = players.length < 2;
  $('#btn-players-next').textContent = afterPlayers === 'games' ? 'Valider ✓' : 'Suivant →';
  $('#player-input').placeholder = players.length >= 10 ? '10 joueurs max' : 'Prénom du joueur';
}
$('#player-form').onsubmit = e => {
  e.preventDefault();
  const input = $('#player-input');
  const v = input.value.trim().replace(/\s+/g, ' ').slice(0, 16);
  if (!v) return;
  if (players.length >= 10) { toast('10 joueurs maximum'); return; }
  if (players.some(p => p.toLowerCase() === v.toLowerCase())) { toast('Ce prénom est déjà pris'); return; }
  players.push(v); input.value = ''; save(); sfx.add(); buzz(10); renderPlayers();
};
$('#player-list').onclick = e => {
  const b = e.target.closest('.x'); if (!b) return;
  players.splice(+b.dataset.i, 1); save(); sfx.tap(); renderPlayers();
};
$('#btn-players-next').onclick = () => {
  sfx.tap();
  if (afterPlayers === 'games') { afterPlayers = 'setup'; history.back(); } else go('setup');
};

// ---- Réglages -------------------------------------------------------
function buildDeck() {
  const deck = [];
  for (const m of settings.modes) for (const l of settings.levels) {
    if (m === 'av') { if (CARDS.av && CARDS.av[l]) for (let k = 0; k < 16; k++) deck.push({ mode: 'av', level: l }); }
    else for (const t of ((CARDS[m] && CARDS[m][l]) || [])) deck.push({ mode: m, level: l, text: t });
  }
  return shuffle(deck);
}
const enabledGames = () => settings.games.filter(id => GAMES.some(g => g.id === id));

function renderSetup() {
  const opt = (cls, on, data, emoji, nm, sub, check = true) =>
    `<button class="opt ${cls} ${on ? 'on' : ''}" ${data}><span class="emo">${emoji}</span><span><b>${nm}</b><small>${sub}</small></span>${check ? '<span class="check"></span>' : ''}</button>`;
  $('#mode-list').innerHTML = MODES.map(m => opt('mode', settings.modes.includes(m.id), `data-mode="${m.id}"`, m.emoji, m.name, m.rule)).join('');
  $('#game-toggles').innerHTML = GAMES.map(g => opt('', settings.games.includes(g.id), `data-game="${g.id}"`, g.emoji, g.name, '')).join('');
  $('#level-list').innerHTML = LEVELS.map(l => opt('', settings.levels.includes(l.id), `data-level="${l.id}"`, l.emoji, l.name, l.desc, false)).join('');
  $$('[data-set]').forEach(i => { i.checked = !!settings[i.dataset.set]; });
  const n = buildDeck().length, g = enabledGames().length;
  const who = role === 'host' ? ` · ${lobby.length} joueurs connectés` : '';
  $('#deck-info').textContent = n
    ? `${n} cartes + ${g} mini-jeu${g > 1 ? 'x' : ''}${who}`
    : g ? `${g === 1 ? 'Ce mini-jeu' : g + ' mini-jeux'} seulement${who}`
    : settings.modes.length ? 'Choisis au moins un niveau' : 'Choisis au moins un mode, un mini-jeu ou les deux';
  $('#btn-start').disabled = !(n || g) || (role === 'host' && lobby.length < 2);
}
$('#mode-list').onclick = e => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  const id = b.dataset.mode;
  settings.modes = settings.modes.includes(id) ? settings.modes.filter(x => x !== id) : [...settings.modes, id];
  save(); sfx.tap(); renderSetup();
};
$('#game-toggles').onclick = e => {
  const b = e.target.closest('[data-game]'); if (!b) return;
  const id = b.dataset.game;
  settings.games = settings.games.includes(id) ? settings.games.filter(x => x !== id) : [...settings.games, id];
  save(); sfx.tap(); renderSetup();
};
$('#level-list').onclick = e => {
  const b = e.target.closest('[data-level]'); if (!b) return;
  const id = b.dataset.level, lvl = levelOf(id);
  const toggle = () => {
    settings.levels = settings.levels.includes(id) ? settings.levels.filter(x => x !== id) : [...settings.levels, id];
    save(); sfx.tap(); renderSetup();
  };
  if (lvl.adult && !settings.adultOk && !settings.levels.includes(id)) {
    confirmBox('🔞 Contenu adulte', 'Ce niveau contient des questions et des défis sexuels. Tout le monde est majeur et d\'accord ?',
      'Oui, on est chauds', 'Non', () => { settings.adultOk = true; toggle(); });
    return;
  }
  toggle();
};
$$('[data-set]').forEach(i => i.onchange = () => { settings[i.dataset.set] = i.checked; save(); sfx.tap(); if (i.dataset.set === 'vibrate') buzz(30); renderSetup(); });
$('#btn-start').onclick = () => startGame();

// indice « Plus d'options en bas » : visible tant qu'on n'est pas arrivé en bas
function updateScrollHint() {
  if (current !== 'setup') return;
  const doc = document.documentElement;
  const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 30;
  $('#scroll-hint').classList.toggle('hide', atBottom);
}
window.addEventListener('scroll', updateScrollHint, { passive: true });
window.addEventListener('resize', updateScrollHint);
$('#scroll-hint').onclick = () => { sfx.tap(); window.scrollBy({ top: window.innerHeight * 0.7, behavior: 'smooth' }); };

// ---- Partie ---------------------------------------------------------
let game = null, lastShown = -1, lastCd = 0, cdRunning = false;

function startGame() {
  const deck = buildDeck();
  if (!deck.length && !enabledGames().length) return;
  const base = role === 'host' ? lobby : players.map(n => ({ id: null, name: n, phone: false }));
  if (base.length < 2) { toast('Il faut au moins 2 joueurs'); return; }
  game = {
    players: base.map(p => ({ id: p.id, name: p.name, phone: !!p.phone, sips: 0, picked: 0 })),
    deck, idx: -1, count: 0, sinceWater: 0, sinceGame: 0, totalSips: 0,
    card: null, selected: new Set(), votes: {}, counted: false, rules: [], cd: 0,
  };
  lastShown = -1; lastCd = 0;
  if (role === 'host') hostPhase = 'game';
  sfx.go(); buzz(40);
  go('game');
  updateSoundBtn();
  nextCard(true);
  setTimeout(() => toast('🃏 Joker : tu peux toujours refuser, tu bois double'), 600);
}

// tire des joueurs en équilibrant : ceux qui ont été le moins choisis passent en premier
function pickPlayers(n) {
  const pool = shuffle(game.players.map((p, i) => i)).sort((a, b) => game.players[a].picked - game.players[b].picked);
  const r = pool.slice(0, n); r.forEach(i => game.players[i].picked++); return r;
}
const plain = (t, c) => t.replace(/\{a\}/g, c.a != null ? game.players[c.a].name : '').replace(/\{b\}/g, c.b != null ? game.players[c.b].name : '');

function tally() {
  const t = {};
  Object.values(game.votes || {}).forEach(i => { t[i] = (t[i] || 0) + 1; });
  const max = Math.max(0, ...Object.values(t));
  return { t, top: max > 0 ? Object.keys(t).filter(k => t[k] === max).map(Number) : [] };
}

function applySips() {
  if (!game || !game.card || game.counted) return;
  game.counted = true;
  const c = game.card, s = c.sips || 0;
  if (!s) return;
  const set = new Set(game.selected);
  if (role !== 'local' && (c.mode === 'quipourrait' || c.mode === 'duel')) tally().top.forEach(i => set.add(i));
  const names = [];
  set.forEach(i => { const p = game.players[i]; if (!p) return; p.sips += s; game.totalSips += s; names.push(p.name); });
  if (names.length) { toast(`+${s} ${unit(s)} pour ${names.join(', ')}`); sfx.add(); }
}

function tickRules() {
  const ended = [];
  game.rules.forEach(r => { r.left--; if (r.left <= 0) ended.push(r); });
  if (ended.length) {
    game.rules = game.rules.filter(r => r.left > 0);
    setTimeout(() => toast(`📜 Fin de la règle : ${ended[0].txt}`), 300);
  }
}

function makeCard(c) {
  const card = { mode: c.mode, level: c.level, text: c.text, sips: levelOf(c.level).sips };
  if (c.mode === 'duel') { const [a, b] = pickPlayers(2); card.a = a; card.b = b; }
  else if (c.mode === 'defi' || c.mode === 'av') { card.a = pickPlayers(1)[0]; }
  else if (c.mode === 'regle') {
    const need = /\{b\}/.test(c.text) ? 2 : /\{a\}/.test(c.text) ? 1 : 0;
    const ps = pickPlayers(need); card.a = ps[0]; card.b = ps[1];
  }
  return card;
}

function nextCard(first) {
  if (!first) { applySips(); tickRules(); }
  game.count++; game.sinceWater++; game.sinceGame++;
  const hot = settings.levels.includes('hard') || settings.levels.includes('hardcore');
  const games = enabledGames();
  let card;
  if (settings.water && game.sinceWater > WATER_EVERY) {
    game.sinceWater = 0; card = { mode: 'water', sips: 0 };
  } else if (games.length && (!game.deck.length || (game.count > 2 && game.sinceGame >= 4 && Math.random() < GAME_CHANCE))) {
    game.sinceGame = 0; card = { mode: 'mg', game: rnd(games), sips: 0 };
  } else if (hot && game.count > 4 && Math.random() < AFOND_CHANCE) {
    card = { mode: 'afond', a: pickPlayers(1)[0], sips: 5 };
  } else {
    game.idx++;
    if (game.idx >= game.deck.length) { shuffle(game.deck); game.idx = 0; toast('Toutes les cartes sont passées, on remélange 🔀'); }
    card = makeCard(game.deck[game.idx]);
  }
  if (card.mode === 'regle') {
    game.rules.push({ txt: plain(card.text, card), left: RULE_LENGTH });
    if (game.rules.length > MAX_RULES) game.rules.shift();
  }
  game.card = card; game.selected = new Set(); game.votes = {}; game.counted = false;
  if (card.mode === 'afond') game.selected.add(card.a);
  renderGame(); sync();
  // partie « mini-jeux seulement » : le mini-jeu se lance tout seul
  if (card.mode === 'mg' && !game.deck.length && role !== 'client') {
    setTimeout(() => runMinigame(card.game, game.players, () => { renderGame(); sync(); }), first ? 250 : 400);
  }
}

function fillNames(t, c) {
  return esc(t)
    .replace(/\{a\}/g, c.a != null ? `<span class="name">${esc(game.players[c.a].name)}</span>` : '')
    .replace(/\{b\}/g, c.b != null ? `<span class="name">${esc(game.players[c.b].name)}</span>` : '');
}
const meIdx = () => role === 'local' ? -1 : game.players.findIndex(p => p.id === myId);
const hostName = () => role === 'client' ? (remote && remote.hostName) || "l'hôte" : (lobby[0] && lobby[0].name) || '';
const P = i => `<span class="name">${esc(game.players[i].name)}</span>`;

function renderGame() {
  if (!game || !game.card) return;
  const c = game.card, el = $('#card'), fresh = lastShown !== game.count;
  const lvl = c.level ? levelOf(c.level) : null;
  const lvlTag = lvl ? `<span class="lvl">${lvl.emoji} ${lvl.name}</span>` : '';
  const s = `<b>${c.sips} ${unit(c.sips)}</b>`;
  const me = meIdx();
  let head = '', body = '', foot = '';

  if (c.mode === 'jamais') {
    head = `<span class="badge">🙊 Je n'ai jamais</span>${lvlTag}`;
    body = `<div class="kicker">Je n'ai jamais…</div><div class="card-text">${fillNames(c.text, c)}</div>`;
    if (me >= 0) body += `<button class="btn me-btn ${game.selected.has(me) ? 'on' : ''}" id="btn-me">🍺 Moi, je l'ai déjà fait</button>`;
    foot = `Ceux qui l'ont déjà fait boivent ${s}`;
  } else if (c.mode === 'quipourrait') {
    head = `<span class="badge">👉 Qui pourrait…</span>${lvlTag}`;
    body = `<div class="kicker">Qui pourrait…</div><div class="card-text">${fillNames(c.text, c)}&nbsp;?</div>
            <button class="btn primary" id="btn-countdown">3, 2, 1… Pointez ! 👉</button>`;
    foot = `Le plus désigné boit ${s}`;
  } else if (c.mode === 'duel') {
    head = `<span class="badge">⚔️ Duel</span>${lvlTag}`;
    body = `<div class="versus">${P(c.a)}<span class="vs">VS</span>${P(c.b)}</div>
            <div class="card-text ${c.text.length > 90 ? 'long' : ''}">${fillNames(c.text, c)}</div>`;
    foot = `Le perdant boit ${s}`;
  } else if (c.mode === 'defi') {
    head = `<span class="badge">🎯 Défi</span>${lvlTag}`;
    body = `<div class="kicker">Défi</div><div class="card-text ${c.text.length > 90 ? 'long' : ''}">${fillNames(c.text, c)}</div>`;
    foot = `Défi refusé : ${P(c.a)} boit <b>${c.sips * 2} ${unit(c.sips * 2)}</b>`;
  } else if (c.mode === 'av') {
    head = `<span class="badge">🎲 Action ou vérité</span>${lvlTag}`;
    if (!c.choice) {
      body = `<div class="kicker">Au tour de</div><div class="card-text">${P(c.a)}</div><p class="muted" style="margin:0;font-weight:700">Choisis…</p>
              <div class="av-btns"><button class="btn primary" data-av="action">🔥 Action</button><button class="btn" data-av="verite">🤫 Vérité</button></div>`;
    } else {
      body = `<div class="kicker">${c.choice === 'action' ? '🔥 Action' : '🤫 Vérité'} pour ${P(c.a)}</div><div class="card-text ${c.text.length > 90 ? 'long' : ''}">${esc(c.text)}</div>`;
    }
    foot = `Refus : ${P(c.a)} boit <b>${c.sips * 2} ${unit(c.sips * 2)}</b>`;
  } else if (c.mode === 'regle') {
    head = `<span class="badge">📜 Nouvelle règle</span>${lvlTag}`;
    body = `<div class="kicker">Pendant ${RULE_LENGTH} cartes</div><div class="card-text ${c.text.length > 90 ? 'long' : ''}">${fillNames(c.text, c)}</div>`;
    foot = `Qui enfreint la règle boit ${s}`;
  } else if (c.mode === 'mg') {
    const g = GAMES.find(x => x.id === c.game) || GAMES[0];
    head = `<span class="badge">🎮 Mini-jeu surprise</span><span class="lvl">Bonus</span>`;
    body = `<div class="big-emoji">${g.emoji}</div><div class="card-text">${esc(g.name)}</div><p class="muted" style="margin:0;font-weight:700">${esc(g.desc)}</p>`;
    body += role === 'client'
      ? `<p class="wait">Ça se joue sur le téléphone de ${esc(hostName())} 📱</p>`
      : `<button class="btn primary big" id="btn-mg">Lancer 🎮</button>`;
    foot = game.deck && !game.deck.length ? 'Carte suivante = un nouveau mini-jeu · ✕ pour finir' : 'Ou passe directement à la carte suivante';
  } else if (c.mode === 'afond') {
    head = `<span class="badge">💥 Carte spéciale</span><span class="lvl">Rare</span>`;
    body = `<div class="big-word">AFOND !</div><div class="card-text">${P(c.a)}, cul sec !</div>
            <div class="kicker">Verre vide ? 5 ${noAlc() ? 'gages' : 'gorgées'} à la place.</div>`;
    foot = `Le Afond a parlé 🫡`;
  } else if (c.mode === 'water') {
    head = `<span class="badge">💧 Pause</span><span class="lvl">Obligatoire</span>`;
    body = `<div class="big-emoji">💧</div><div class="card-text">Pause eau ! Tout le monde boit un verre d'eau.</div>
            <div class="kicker">C'est l'ordre du Afond</div>`;
    foot = `Hydratés = plus longtemps en jeu 😎`;
  }

  el.className = `card ${c.mode}`;
  el.innerHTML = `<div class="card-head">${head}</div><div class="card-body">${body}</div><div class="card-foot">${foot}</div>`;
  if (fresh) {
    lastShown = game.count;
    void el.offsetWidth; el.classList.add('anim');
    if (c.mode === 'afond') { sfx.afond(); buzz([80, 40, 80, 40, 200]); } else { sfx.card(); buzz(15); }
  }

  const cd = $('#btn-countdown');
  if (cd) cd.onclick = () => { if (role === 'local') countdown(); else act('cd'); };
  $$('[data-av]', el).forEach(b => b.onclick = () => act('av', { choice: b.dataset.av }));
  const mb = $('#btn-me'); if (mb) mb.onclick = () => act('sel', { i: me });
  const mg = $('#btn-mg'); if (mg) mg.onclick = () => runMinigame(c.game, game.players, () => { renderGame(); sync(); });

  $('#card-count').textContent = (role === 'local' ? '' : `${roomCode} · `) + `Carte ${game.count}`;
  renderRulesBar(); renderChips(); renderBottom();
}

function renderRulesBar() {
  const b = $('#rules-bar'), r = game.rules || [];
  b.classList.toggle('show', r.length > 0);
  if (r.length) b.innerHTML = `📜 <span>${r.length > 1 ? r.length + ' règles actives' : esc(r[0].txt)}</span><b>›</b>`;
}
$('#rules-bar').onclick = () => {
  if (!game) return;
  sfx.tap();
  modal(`<h3>📜 Règles en cours</h3>${game.rules.map(r => `<div class="rule-item">${esc(r.txt)}<small>Encore ${r.left} carte${r.left > 1 ? 's' : ''}</small></div>`).join('')}
    <button class="btn primary big" data-close>OK</button>`, m => { $('[data-close]', m).onclick = () => { sfx.tap(); closeModal(); }; });
};

function renderChips() {
  const c = game.card, wrap = $('#drinkers');
  if (c.mode === 'water' || c.mode === 'mg') { wrap.classList.add('hidden'); return; }
  wrap.classList.remove('hidden');
  const voting = role !== 'local' && (c.mode === 'quipourrait' || c.mode === 'duel');
  let idxs = game.players.map((_, i) => i);
  if (c.mode === 'duel') idxs = [c.a, c.b];
  if (c.mode === 'afond') idxs = [c.a];
  if (voting) {
    const { t, top } = tally(), mine = game.votes[myId];
    $('#drinkers-title').innerHTML = c.mode === 'duel' ? 'Qui a perdu ? <small>Votez, la majorité l\'emporte</small>' : 'Votez ! <small>Le plus désigné boit</small>';
    $('#chips').innerHTML = idxs.map(i => `<button class="chip ${mine === i ? 'on' : ''} ${top.includes(i) ? 'top' : ''}" data-vote="${i}">${esc(game.players[i].name)}<span class="n">${t[i] || 0} 🗳️</span></button>`).join('');
  } else {
    $('#drinkers-title').innerHTML = 'Qui boit ? <small>Touche les prénoms pour compter</small>';
    $('#chips').innerHTML = idxs.map(i => `<button class="chip ${game.selected.has(i) ? 'on' : ''}" data-i="${i}">${esc(game.players[i].name)}<span class="n">${game.players[i].sips}</span></button>`).join('');
  }
}
$('#chips').onclick = e => {
  const b = e.target.closest('.chip'); if (!b) return;
  sfx.tap(); buzz(10);
  if (b.dataset.vote != null) act('vote', { i: +b.dataset.vote });
  else act('sel', { i: +b.dataset.i });
};

function renderBottom() {
  const el = $('#game-bottom');
  if (role === 'client') { el.innerHTML = `<p class="wait">⏳ ${esc(hostName())} passe à la carte suivante</p>`; return; }
  el.innerHTML = `<button class="btn primary big" id="btn-next">Carte suivante →</button>`;
  $('#btn-next').onclick = () => nextCard(false);
}

// actions des joueurs : en local et pour l'hôte on applique, un invité envoie à l'hôte
function act(type, data = {}) {
  if (role === 'client') { AfondNet.send(Object.assign({ from: myId, type }, data)); return; }
  handleAct(myId, type, data);
}
function handleAct(from, type, d) {
  if (!game || !game.card) return;
  const okIdx = i => Number.isInteger(i) && i >= 0 && i < game.players.length;
  if (type === 'sel' && okIdx(d.i)) { game.selected.has(d.i) ? game.selected.delete(d.i) : game.selected.add(d.i); }
  else if (type === 'vote' && okIdx(d.i)) { if (game.votes[from] === d.i) delete game.votes[from]; else game.votes[from] = d.i; }
  else if (type === 'av' && game.card.mode === 'av' && !game.card.choice && (d.choice === 'action' || d.choice === 'verite')) {
    const pool = (CARDS.av[game.card.level] || CARDS.av.soft)[d.choice];
    game.card.choice = d.choice; game.card.text = rnd(pool); sfx.card();
  } else if (type === 'cd') { game.cd = (game.cd || 0) + 1; }
  else return;
  renderGame(); sync(); checkCd();
}

function checkCd() { if (game && (game.cd || 0) > lastCd) { lastCd = game.cd; countdown(); } }
async function countdown(label = 'POINTEZ !') {
  if (cdRunning) return; cdRunning = true;
  const ov = $('#countdown'), span = ov.firstElementChild;
  ov.classList.add('show');
  for (const n of ['3', '2', '1']) {
    span.className = ''; span.textContent = n; void span.offsetWidth; span.className = 'go';
    sfx.beep(); buzz(60); await wait(750);
  }
  span.className = 'small'; span.textContent = label; void span.offsetWidth; span.className = 'small go';
  sfx.go(); buzz([120, 60, 220]);
  await wait(1300);
  ov.classList.remove('show'); cdRunning = false;
}
$('#countdown').onclick = () => $('#countdown').classList.remove('show');

$('#btn-quit').onclick = () => { sfx.tap(); askQuit(); };
$('#btn-sound').onclick = () => { settings.sound = !settings.sound; save(); updateSoundBtn(); sfx.tap(); };
function updateSoundBtn() { $('#btn-sound').textContent = settings.sound ? '🔊' : '🔇'; }
function askQuit() {
  if (role === 'client') confirmBox('Quitter la partie ?', 'Tu pourras la rejoindre avec le même code.', 'Quitter', 'Rester', () => leaveMulti());
  else confirmBox('Terminer la partie ?', 'On passe au classement de la soirée.', 'Terminer', 'Continuer', endGame);
}

// ---- Fin ------------------------------------------------------------
function endGame() {
  applySips();
  if (role === 'host') { hostPhase = 'end'; sync(); }
  renderEnd(); sfx.win(); buzz([60, 40, 60, 40, 160]);
  show('end'); history.replaceState({ s: 'end' }, '');
}
function renderEnd() {
  const ranked = game.players.slice().sort((a, b) => b.sips - a.sips);
  const medals = ['🥇', '🥈', '🥉'];
  const max = ranked[0] ? ranked[0].sips : 0, min = ranked.length ? ranked[ranked.length - 1].sips : 0;
  $('#end-stats').textContent = `${game.count} cartes jouées · ${game.totalSips} ${unit(game.totalSips)} au total`;
  $('#ranking').innerHTML = ranked.map((p, i) => {
    let title = '';
    if (max > 0 && p.sips === max) title = noAlc() ? 'Roi/Reine des gages 👑' : 'Roi/Reine de la soirée 👑';
    else if (max > min && p.sips === min) title = 'Le/La plus sage 😇';
    return `<li style="animation-delay:${i * 0.08}s"><span class="pos">${medals[i] || i + 1}</span>
      <span class="who">${esc(p.name)}${title ? `<small>${title}</small>` : ''}</span><span>${p.sips} 🍺</span></li>`;
  }).join('');
  const client = role === 'client';
  $('#btn-replay').style.display = client ? 'none' : '';
  $('#btn-home').textContent = client ? 'Quitter' : role === 'host' ? 'Retour au salon' : 'Accueil';
  $('#end-wait').textContent = client ? `⏳ En attente de ${hostName()}…` : '';
}
$('#btn-replay').onclick = () => startGame();
$('#btn-home').onclick = () => {
  sfx.tap();
  if (role === 'client') { leaveMulti(); return; }
  if (role === 'host') { hostPhase = 'lobby'; game = null; sync(); show('lobby'); history.replaceState({ s: 'lobby' }, ''); return; }
  show('home'); history.replaceState({ s: 'home' }, '');
};

// ---- Mini-jeux ------------------------------------------------------
let mgClose = null, freeplay = [];
function renderGames() {
  $('#games-players').textContent = players.length ? `Joueurs : ${players.join(', ')}` : 'Aucun joueur';
  $('#games-list').innerHTML = GAMES.map(g => `
    <button class="opt" data-run="${g.id}"><span class="emo">${g.emoji}</span><span><b>${g.name}</b><small>${g.desc}</small></span></button>`).join('');
}
$('#games-list').onclick = e => {
  const b = e.target.closest('[data-run]'); if (!b) return;
  if (players.length < 2) { afterPlayers = 'games'; go('players'); return; }
  sfx.tap();
  freeplay = players.map(n => { const old = freeplay.find(p => p.name === n); return { name: n, sips: old ? old.sips : 0 }; });
  runMinigame(b.dataset.run, freeplay, null);
};
$('#btn-games-players').onclick = () => { sfx.tap(); afterPlayers = 'games'; go('players'); };

function runMinigame(id, plist, onDone) {
  const g = GAMES.find(x => x.id === id); if (!g) return;
  const root = $('#mg'), body = $('#mg-body');
  $('#mg-title').textContent = `${g.emoji} ${g.name}`;
  body.innerHTML = ''; root.classList.add('show');
  const closers = []; let sel = new Set(), single = false, closed = false;
  const lv = settings.levels;
  const ctx = {
    players: plist, body, esc, sfx, buzz, toast, unit, countdown,
    hot: lv.includes('hard') || lv.includes('hardcore'),
    adult: lv.includes('couple') || lv.includes('hardcore'),
    sips: lv.length ? Math.max(...lv.map(l => levelOf(l).sips)) : 2,
    $: s => body.querySelector(s),
    onClose: fn => closers.push(fn),
    chips(mode) {
      sel = new Set(); single = mode === 'one';
      return `<div class="chips mg-chips">${plist.map((p, i) => `<button class="chip" data-i="${i}">${esc(p.name)}<span class="n">${p.sips}</span></button>`).join('')}</div>`;
    },
    wireChips() {
      $$('.mg-chips .chip', body).forEach(c => c.onclick = () => {
        const i = +c.dataset.i;
        if (single) sel = sel.has(i) ? new Set() : new Set([i]);
        else if (sel.has(i)) sel.delete(i); else sel.add(i);
        $$('.mg-chips .chip', body).forEach(x => x.classList.toggle('on', sel.has(+x.dataset.i)));
        sfx.tap();
      });
    },
    addSips(i, n, show) {
      if (!plist[i] || n <= 0) return;
      plist[i].sips += n;
      if (game && plist === game.players) { game.totalSips += n; sync(); }
      if (show) { toast(`+${n} ${unit(n)} pour ${plist[i].name}`); sfx.add(); }
    },
    applyChips(n) {
      const names = [];
      sel.forEach(i => { ctx.addSips(i, n, false); names.push(plist[i].name); });
      if (names.length) { toast(`+${n} ${unit(n)} pour ${names.join(', ')}`); sfx.add(); }
      sel = new Set();
    },
    done: () => close(),
  };
  function close() {
    if (closed) return; closed = true;
    closers.forEach(f => { try { f(); } catch (e) { /* */ } });
    root.classList.remove('show'); body.innerHTML = ''; mgClose = null;
    if (onDone) onDone();
  }
  mgClose = close;
  try { g.run(ctx); } catch (e) { console.error(e); close(); }
}
$('#mg-close').onclick = () => { sfx.tap(); if (mgClose) mgClose(); };

// ---- Multi ----------------------------------------------------------
function genCode() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 4; i++) s += A[Math.floor(Math.random() * A.length)]; return s; }
function getName() {
  const n = $('#multi-name').value.trim().replace(/\s+/g, ' ').slice(0, 16);
  if (!n) { toast('Entre ton prénom'); $('#multi-name').focus(); return null; }
  myName = n; store.set('myName', n); return n;
}
const mstatus = t => { $('#multi-status').textContent = t; };
function busy(on) { $('#btn-host').disabled = on; $('#btn-join').disabled = on; }

let syncT = null;
function sync() {
  if (role !== 'host') return;
  clearTimeout(syncT);
  syncT = setTimeout(() => AfondNet.publishState(snapshot()), 50);
}
function snapshot() {
  const base = { v: 2, host: myId, hostName: hostName(), noAlc: settings.noAlcohol };
  if (hostPhase === 'lobby' || !game) return Object.assign(base, { phase: 'lobby', players: lobby.map(p => ({ id: p.id, name: p.name, phone: p.phone, sips: 0 })) });
  return Object.assign(base, {
    phase: hostPhase,
    players: game.players.map(p => ({ id: p.id, name: p.name, phone: p.phone, sips: p.sips })),
    card: game.card, count: game.count, sel: [...game.selected], votes: game.votes,
    rules: game.rules, cd: game.cd || 0, totalSips: game.totalSips,
  });
}

$('#btn-host').onclick = async () => {
  const n = getName(); if (!n) return;
  busy(true); mstatus('Connexion…');
  try {
    roomCode = genCode();
    await AfondNet.host(roomCode, { onAct: onHostAct, onStatus: netStatus });
    role = 'host'; hostPhase = 'lobby'; game = null;
    lobby = [{ id: myId, name: n, phone: true }];
    mstatus(''); sfx.go(); go('lobby'); sync();
  } catch (e) { mstatus(e.message); } finally { busy(false); }
};

$('#btn-join').onclick = async () => {
  const n = getName(); if (!n) return;
  const code = $('#join-code').value.trim().toUpperCase();
  if (!/^[A-Z]{4}$/.test(code)) { toast('Le code fait 4 lettres'); return; }
  busy(true); mstatus('Recherche de la partie…');
  role = 'client'; roomCode = code; remote = null; game = null;
  try {
    await AfondNet.join(code, { onState: onClientState, onStatus: netStatus });
    sendJoin(); mstatus(''); sfx.go();
    clearInterval(joinRetry);
    let k = 0;
    joinRetry = setInterval(() => {
      if (role !== 'client' || ++k > 6 || (remote && remote.players && remote.players.some(p => p.id === myId))) { clearInterval(joinRetry); return; }
      sendJoin();
    }, 2500);
  } catch (e) { role = 'local'; roomCode = null; mstatus(e.message); } finally { busy(false); }
};
const sendJoin = () => AfondNet.send({ from: myId, type: 'join', name: myName });

function netStatus(st) {
  const txt = st === 'reconnecting' ? '📡 Reconnexion…' : '';
  $('#lobby-status').textContent = txt;
  if (st === 'reconnecting') toast('📡 Connexion perdue, reconnexion…');
  if (st === 'online') { toast('📡 Reconnecté'); if (role === 'client') sendJoin(); }
}

function onHostAct(m) {
  if (role !== 'host' || !m || typeof m.from !== 'string') return;
  if (m.type === 'join') {
    let name = String(m.name || '').trim().slice(0, 16) || 'Joueur';
    const taken = n => lobby.some(p => p.id !== m.from && p.name.toLowerCase() === n.toLowerCase());
    let k = 2; const base = name; while (taken(name)) name = `${base} ${k++}`;
    const p = lobby.find(x => x.id === m.from);
    if (p) { p.name = name; p.phone = true; }
    else { if (lobby.length >= 10) return; lobby.push({ id: m.from, name, phone: true }); toast(`👋 ${name} a rejoint la partie`); sfx.add(); }
    if (game) {
      const gp = game.players.find(x => x.id === m.from);
      if (gp) { gp.phone = true; gp.name = name; } else game.players.push({ id: m.from, name, phone: true, sips: 0, picked: 0 });
      if (current === 'game') renderGame();
    }
    if (current === 'lobby') renderLobby();
    if (current === 'setup') renderSetup();
    sync(); return;
  }
  if (m.type === 'leave') {
    const p = lobby.find(x => x.id === m.from);
    if (p) {
      if (hostPhase === 'lobby') { lobby = lobby.filter(x => x !== p); toast(`${p.name} est parti(e)`); }
      else p.phone = false;
    }
    if (current === 'lobby') renderLobby();
    sync(); return;
  }
  if (hostPhase === 'game') handleAct(m.from, m.type, m);
}

function onClientState(s) {
  if (role !== 'client') return;
  if (!s) { toast("L'hôte a fermé la partie"); leaveMulti(true); return; }
  if (!Array.isArray(s.players)) return;
  remote = s;
  if (s.phase === 'lobby') {
    game = null;
    if (current !== 'lobby') { show('lobby'); history.pushState({ s: 'lobby' }, ''); } else renderLobby();
  } else if (s.phase === 'game' && s.card) {
    const entering = current !== 'game';
    game = {
      players: s.players, card: s.card, count: s.count || 0, selected: new Set(s.sel || []),
      votes: s.votes || {}, rules: s.rules || [], cd: s.cd || 0, totalSips: s.totalSips || 0,
    };
    if (entering) { lastShown = -1; lastCd = game.cd; show('game'); history.pushState({ s: 'game' }, ''); updateSoundBtn(); }
    renderGame(); checkCd();
  } else if (s.phase === 'end') {
    game = { players: s.players, count: s.count || 0, totalSips: s.totalSips || 0 };
    renderEnd();
    if (current !== 'end') { show('end'); sfx.win(); }
  }
}

function renderLobby() {
  const host = role === 'host';
  const list = host ? lobby : (remote ? remote.players : []);
  $('#room-code').textContent = roomCode || '----';
  $('#lobby-info').textContent = host
    ? `Donne le code à tes potes (${list.length}/10 joueurs)`
    : `✅ Connecté ! En attente que ${hostName()} lance la partie…`;
  $('#lobby-list').innerHTML = list.map((p, i) => `
    <li class="player">${avatar(p.name, i)}<span class="pname">${esc(p.name)}${p.id === myId ? ' (toi)' : ''}</span>
      <span class="ptag">${i === 0 ? '👑 hôte' : p.phone ? '📱' : '👤 sans tel'}</span>
      ${host && !p.phone && i > 0 ? `<button class="x" data-rm="${esc(p.id)}" aria-label="Retirer">✕</button>` : ''}</li>`).join('');
  $('#offline-form').style.display = host ? '' : 'none';
  $('#btn-lobby-next').style.display = host ? '' : 'none';
  $('#btn-lobby-next').disabled = list.length < 2;
}
$('#lobby-list').onclick = e => {
  const b = e.target.closest('[data-rm]'); if (!b || role !== 'host') return;
  lobby = lobby.filter(p => p.id !== b.dataset.rm); sfx.tap(); renderLobby(); sync();
};
$('#offline-form').onsubmit = e => {
  e.preventDefault();
  const v = $('#offline-input').value.trim().replace(/\s+/g, ' ').slice(0, 16);
  if (!v || role !== 'host') return;
  if (lobby.length >= 10) { toast('10 joueurs maximum'); return; }
  if (lobby.some(p => p.name.toLowerCase() === v.toLowerCase())) { toast('Ce prénom est déjà pris'); return; }
  lobby.push({ id: 'off_' + uid(), name: v, phone: false });
  $('#offline-input').value = ''; sfx.add(); renderLobby(); sync();
};
$('#btn-lobby-next').onclick = () => { sfx.tap(); go('setup'); };
$('#btn-lobby-leave').onclick = () => { sfx.tap(); askLeaveLobby(); };
$('#btn-share').onclick = async () => {
  const url = location.origin + location.pathname + '?join=' + roomCode;
  const text = `🍻 Rejoins ma partie Afond ! Code : ${roomCode}`;
  if (navigator.share) { try { await navigator.share({ title: 'Afond', text, url }); } catch (e) { /* */ } return; }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); toast('Lien copié 📋'); } catch (e) { toast(`Code : ${roomCode}`); }
};
function askLeaveLobby() {
  if (role === 'host') confirmBox('Fermer la partie ?', 'Tous les joueurs seront déconnectés.', 'Fermer', 'Annuler', closeRoom);
  else if (role === 'client') confirmBox('Quitter la partie ?', 'Tu pourras revenir avec le même code.', 'Quitter', 'Rester', () => leaveMulti());
  else show('home');
}
function closeRoom() {
  AfondNet.clearRoom();
  setTimeout(() => AfondNet.close(), 400);
  role = 'local'; lobby = []; game = null; roomCode = null;
  show('home'); history.replaceState({ s: 'home' }, '');
}
function leaveMulti(silent) {
  clearInterval(joinRetry);
  if (role === 'client' && !silent) AfondNet.send({ from: myId, type: 'leave' });
  setTimeout(() => AfondNet.close(), 300);
  role = 'local'; remote = null; game = null; roomCode = null;
  closeModal(); $('#countdown').classList.remove('show');
  show('home'); history.replaceState({ s: 'home' }, '');
}

// ---- Logo : espace les lettres selon la police réelle du téléphone ----
function layoutLogo() {
  const svg = $('#logo-svg'); if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  $$('g.lg', svg).forEach(g => g.remove());
  const make = cls => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'lg logo-word ' + cls);
    g.setAttribute('font-size', '100'); g.setAttribute('font-weight', '900'); g.setAttribute('text-anchor', 'middle');
    for (const ch of 'AFOND') { const t = document.createElementNS(NS, 'text'); t.textContent = ch; g.appendChild(t); }
    svg.appendChild(g); return g;
  };
  const shadow = make('logo-shadow'), main = make('logo-main');
  // mesure de l'encre réelle de chaque lettre (sans les marges invisibles de la police)
  const c = document.createElement('canvas').getContext('2d');
  c.font = `900 100px ${getComputedStyle(main.children[0]).fontFamily}`;
  c.textAlign = 'center';
  const ink = [...'AFOND'].map(ch => { const m = c.measureText(ch); return [m.actualBoundingBoxLeft, m.actualBoundingBoxRight]; });
  if (!ink.every(([l, r]) => l + r > 0)) return;
  const gap = 9;
  const pos = []; let x = 0;
  ink.forEach(([l, r], i) => { const cx = i ? x + gap + l : l; pos.push(cx); x = cx + r; });
  const raw = x;                                          // largeur totale à taille 100
  const k = Math.min(1.35, Math.max(0.7, 318 / raw));   // le mot fait ~318 de large
  [shadow, main].forEach(g => g.setAttribute('font-size', (100 * k).toFixed(1)));
  const x0 = 180 - (raw * k) / 2;
  pos.forEach((p, i) => {
    // rotation autour du milieu de la lettre (sinon les lettres penchées s'écartent en haut)
    const tr = `translate(${(x0 + p * k).toFixed(1)} ${i % 2 ? 103 : 99}) rotate(${i % 2 ? 4 : -4} 0 ${(-36 * k).toFixed(1)})`;
    main.children[i].setAttribute('transform', tr);
    shadow.children[i].setAttribute('transform', tr);
  });
  shadow.setAttribute('transform', 'translate(6 6)');
}

// ---- Démarrage ------------------------------------------------------
layoutLogo();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutLogo);
applyTheme();
renderInstall();
const joinParam = new URLSearchParams(location.search).get('join');
if (joinParam && /^[A-Za-z]{4}$/.test(joinParam)) {
  history.replaceState({ s: 'home' }, '', location.pathname);
  $('#join-code').value = joinParam.toUpperCase();
  $('#multi-name').value = myName;
  go('multi');
}
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
})();
