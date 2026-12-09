/* =================== AFOND — mini-jeux =================== */
(() => {
'use strict';

// ---------------------------------------------------------------
//  Contenus des mini-jeux (modifiables)
// ---------------------------------------------------------------
const BOMB = [
  "Marques de voitures", "Pays", "Fruits et légumes", "Marques d'alcool", "Cocktails",
  "Prénoms qui commencent par M", "Séries", "Films Disney", "Rappeurs français", "Footballeurs",
  "Capitales", "Animaux", "Choses dans une salle de bain", "Mots qui riment avec « eau »", "Métiers",
  "Marques de vêtements", "Sports", "Instruments de musique", "Jeux de société", "Applis sur ton téléphone",
  "Chanteurs et chanteuses", "Super-héros", "Villes de France", "Fromages", "Desserts",
  "Fast-foods", "Personnages de dessins animés", "Langues", "Choses jaunes", "Excuses pour rentrer tard",
  "Insultes gentilles", "Mots anglais qu'on utilise en français", "Émissions de télé", "Objets dans un sac",
  "Jeux vidéo", "Plats italiens", "Parties du corps", "Couleurs", "Pokémon", "Choses qu'on dit bourré",
];
const BOMB_HOT = [
  "Endroits pour faire l'amour", "Façons de dire « faire l'amour »", "Objets d'un sex-shop",
  "Positions du Kamasutra", "Choses sexy", "Excuses pour ne pas rappeler un coup d'un soir",
];

const MIMES = [
  "Pompier", "Astronaute", "Dentiste", "Surfeur", "Titanic", "Spider-Man", "Harry Potter", "Le Roi Lion",
  "Faire du ski", "Changer une couche", "Éplucher un oignon", "Promener un chien", "Pingouin", "Kangourou",
  "Tondeuse", "Selfie", "Karaoké", "Danse du ventre", "Plongée", "Yoga", "Boxe", "Cow-boy", "Ninja", "Momie",
  "Zombie", "Vampire", "Sumo", "Bowling", "Tennis", "Golf", "Pêche", "Rodéo", "Faire un gâteau", "Se raser",
  "Se maquiller", "Grenouille", "Éléphant", "Gorille", "Serpent", "Poulet", "Robot", "Fantôme", "Pirate",
  "Chevalier", "Mariage", "Gueule de bois", "Premier date", "Embouteillage", "Tremblement de terre", "Avion",
  "Montagnes russes", "Feu d'artifice", "Lessive", "Chirurgien", "Coiffeur", "DJ", "Serveur", "Policier",
  "Facteur", "Magicien", "Clown", "Statue", "Douche froide", "Coup de soleil", "Moustique", "Football",
  "Basket", "Natation", "Escalade", "Trampoline", "Parachute", "Vélo", "Skateboard", "Moto",
  "Chef d'orchestre", "Batteur", "Guitariste", "Dinosaure", "Sirène", "Licorne",
];
const MIMES_HOT = [
  "Strip-tease", "Walk of shame", "Lap dance", "Préservatif", "Menottes", "Suçon", "Plan à trois",
  "Préliminaires", "Coup d'un soir", "Sextoy", "Lingerie", "Massage",
];
const MIME_MODES = [
  { id: 'mime', name: '🎭 Mime', rule: 'Sans parler, sans bruit.' },
  { id: 'dessin', name: '✏️ Dessin', rule: "Dessine sur un papier ou dans l'air. Ni lettres ni chiffres." },
  { id: 'parle', name: '🗣️ Explique', rule: 'Fais deviner avec des mots, sans dire le mot ni un mot de la même famille.' },
];

const LIAR = [
  ["Plage", "Piscine"], ["Chat", "Chien"], ["Pizza", "Burger"], ["Bière", "Vin"], ["Avion", "Train"],
  ["Netflix", "YouTube"], ["Café", "Thé"], ["Ski", "Snowboard"], ["Mariage", "Anniversaire"], ["Instagram", "TikTok"],
  ["Football", "Rugby"], ["Paris", "Londres"], ["Vampire", "Zombie"], ["Médecin", "Infirmier"], ["Guitare", "Piano"],
  ["Montagne", "Forêt"], ["Été", "Printemps"], ["Pomme", "Poire"], ["Lune", "Soleil"], ["Sushi", "Kebab"],
  ["Boîte de nuit", "Bar"], ["Douche", "Bain"], ["Camping", "Hôtel"], ["Pirate", "Viking"], ["Licorne", "Cheval"],
  ["Tequila", "Vodka"], ["Mojito", "Spritz"], ["Cinéma", "Théâtre"], ["Taxi", "Bus"], ["Croissant", "Pain au chocolat"],
  ["Glace", "Gâteau"], ["Policier", "Pompier"], ["Bisou", "Câlin"], ["Ex", "Crush"], ["Prof", "Élève"],
  ["Chocolat", "Caramel"], ["Tatouage", "Piercing"], ["Noël", "Nouvel an"], ["Mer", "Lac"], ["Réveil", "Alarme incendie"],
];
const LIAR_HOT = [
  ["Préservatif", "Sextoy"], ["Strip-tease", "Lap dance"], ["Coup d'un soir", "Plan cul"],
  ["Menottes", "Bandeau"], ["Douche à deux", "Bain à deux"], ["Suçon", "Morsure"],
];

// ---------------------------------------------------------------
//  Outils
// ---------------------------------------------------------------
const rnd = a => a[Math.floor(Math.random() * a.length)];
const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const name = (ctx, i) => `<span class="name">${esc(ctx.players[i].name)}</span>`;

// ---------------------------------------------------------------
//  💣 LA BOMBE
// ---------------------------------------------------------------
function bombe(ctx) {
  const cats = ctx.adult ? BOMB.concat(BOMB_HOT) : BOMB;
  let t = null;
  ctx.onClose(() => clearTimeout(t));
  const n = ctx.sips + 1;
  intro();

  function intro() {
    const cat = rnd(cats);
    ctx.body.innerHTML = `
      <div class="mg-sub">Catégorie</div>
      <div class="mg-big">${esc(cat)}</div>
      <p class="mg-p">Cite un mot de la catégorie puis passe le téléphone à ton voisin. Pas de répétition, pas d'hésitation ! Quand la bombe explose, celui qui tient le téléphone boit <b>${n} ${ctx.unit(n)}</b>.</p>
      <div class="mg-actions"><button class="btn" data-other>Autre catégorie</button><button class="btn primary" data-go>💣 Allumer</button></div>`;
    ctx.$('[data-other]').onclick = () => { ctx.sfx.tap(); intro(); };
    ctx.$('[data-go]').onclick = () => run(cat);
  }
  function run(cat) {
    const dur = 15000 + Math.random() * 30000, start = performance.now();
    ctx.body.innerHTML = `<div class="mg-sub">${esc(cat)}</div><div class="bomb">💣</div><p class="mg-p">Un mot… et passe vite !</p>`;
    const b = ctx.$('.bomb');
    const loop = () => {
      const left = dur - (performance.now() - start);
      if (left <= 0) return boom();
      ctx.sfx.tick();
      b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
      t = setTimeout(loop, Math.max(110, 750 * (left / dur)));
    };
    loop();
  }
  function boom() {
    ctx.sfx.boom(); ctx.buzz([300, 100, 400]);
    ctx.body.innerHTML = `
      <div class="mg-big boom">BOUM !</div>
      <p class="mg-p">Qui tenait le téléphone ? Il/elle boit <b>${n} ${ctx.unit(n)}</b>.</p>
      ${ctx.chips('one')}
      <div class="mg-actions"><button class="btn" data-again>Rejouer</button><button class="btn primary" data-ok>Terminer</button></div>`;
    ctx.wireChips();
    ctx.$('[data-ok]').onclick = () => { ctx.applyChips(n); ctx.done(); };
    ctx.$('[data-again]').onclick = () => { ctx.applyChips(n); intro(); };
  }
}

// ---------------------------------------------------------------
//  🎡 LA ROUE
// ---------------------------------------------------------------
function roue(ctx) {
  const P = ctx.players, N = P.length, seg = 360 / N, s = ctx.sips;
  const pen = [
    { t: `Bois ${s} ${ctx.unit(s)}`, n: s },
    { t: `Bois ${s * 2} ${ctx.unit(s * 2)}`, n: s * 2 },
    { t: `Distribue ${s + 1} ${ctx.unit(s + 1)}`, n: 0 },
    { t: "Choisis un partenaire : il/elle boit chaque fois que tu bois, jusqu'à la fin de la partie", n: 0 },
    { t: 'Tout le monde boit sauf toi 😎', n: 0 },
    { t: 'Immunité ! Tu ne bois pas pendant 3 cartes', n: 0 },
    { t: 'Vérité : le groupe te pose une question', n: 0 },
    { t: 'Action : le groupe te donne un défi', n: 0 },
    { t: 'Le joueur à ta gauche boit pour toi', n: 0 },
    { t: 'Invente une règle pour le reste de la partie', n: 0 },
  ];
  if (ctx.hot) pen.push({ t: 'Cul sec ! 🍺', n: 5 });
  const cols = ['var(--coral)', 'var(--pink)', 'var(--peach)', 'var(--rose)'];
  let rot = 0, spinning = false, timers = [];
  ctx.onClose(() => timers.forEach(clearTimeout));

  const pt = (a, r) => { const rad = a * Math.PI / 180; return `${(100 + r * Math.sin(rad)).toFixed(2)} ${(100 - r * Math.cos(rad)).toFixed(2)}`; };
  let svg = '';
  for (let i = 0; i < N; i++) {
    const a0 = i * seg, a1 = (i + 1) * seg;
    const col = cols[(N % 2 === 1 && i === N - 1 && N > 1) ? 2 : i % (N > 3 ? 4 : 2)];
    svg += `<path d="M100 100 L${pt(a0, 94)} A94 94 0 ${seg > 180 ? 1 : 0} 1 ${pt(a1, 94)} Z" fill="${col}" stroke="var(--line)" stroke-width="2.5"/>`;
    const nm = P[i].name.length > 9 ? P[i].name.slice(0, 8) + '…' : P[i].name;
    svg += `<text x="100" y="${N > 6 ? 34 : 38}" transform="rotate(${a0 + seg / 2} 100 100)" text-anchor="middle" class="wheel-txt" style="font-size:${N > 7 ? 10 : N > 4 ? 12 : 14}px">${esc(nm)}</text>`;
  }
  ctx.body.innerHTML = `
    <div class="wheel-box">
      <div class="wheel-pointer">▼</div>
      <svg class="wheel" viewBox="0 0 200 200"><g class="wheel-g">${svg}</g><circle cx="100" cy="100" r="14" fill="var(--surface)" stroke="var(--line)" stroke-width="3"/></svg>
    </div>
    <div class="wheel-result mg-p">Fais tourner la roue !</div>
    <div class="mg-actions"><button class="btn primary big" data-spin>🎡 Tourner</button></div>`;
  const g = ctx.$('.wheel-g'), res = ctx.$('.wheel-result');
  ctx.$('[data-spin]').onclick = spin;

  function spin() {
    if (spinning) return;
    spinning = true; ctx.sfx.tap();
    const target = Math.floor(Math.random() * N);
    const center = target * seg + seg / 2 + (Math.random() - 0.5) * seg * 0.6;
    const base = Math.ceil(rot / 360) * 360;
    rot = base + 360 * randInt(5, 7) + (360 - center);
    g.style.transition = 'transform 4.2s cubic-bezier(.15,.7,.12,1)';
    g.style.transform = `rotate(${rot}deg)`;
    res.innerHTML = '…';
    let d = 40;
    for (let tm = 0; tm < 3900; tm += d) { timers.push(setTimeout(() => ctx.sfx.tick(), tm)); d *= 1.12; }
    timers.push(setTimeout(() => {
      spinning = false;
      const p = rnd(pen);
      ctx.sfx.win(); ctx.buzz([60, 40, 120]);
      res.innerHTML = `${name(ctx, target)}<div class="mg-big small">${esc(p.t)}</div>`;
      const act = ctx.$('.mg-actions');
      act.innerHTML = `<button class="btn" data-spin>Relancer</button><button class="btn primary" data-ok>Terminer</button>`;
      const apply = () => { if (p.n) ctx.addSips(target, p.n, true); };
      ctx.$('[data-spin]').onclick = () => { apply(); act.innerHTML = `<button class="btn primary big" data-spin>🎡 Tourner</button>`; ctx.$('[data-spin]').onclick = spin; spin(); };
      ctx.$('[data-ok]').onclick = () => { apply(); ctx.done(); };
    }, 4300));
  }
}

// ---------------------------------------------------------------
//  ⚡ RÉFLEXE (duel sur le même écran)
// ---------------------------------------------------------------
function reflexe(ctx) {
  let t = null;
  ctx.onClose(() => clearTimeout(t));
  const n = ctx.sips + 1;
  setup();

  function setup() {
    const idx = shuffle(ctx.players.map((_, i) => i)).slice(0, 2);
    ctx.body.innerHTML = `
      <p class="mg-p">Posez le téléphone à plat entre ${name(ctx, idx[0])} et ${name(ctx, idx[1])}. Chacun garde un doigt prêt au-dessus de <b>sa moitié</b>. Dès que l'écran devient <b>rose</b>, touchez ! Toucher trop tôt = perdu. Le perdant boit <b>${n} ${ctx.unit(n)}</b>.</p>
      <div class="mg-actions"><button class="btn primary big" data-go>⚡ Prêts ?</button></div>`;
    ctx.$('[data-go]').onclick = () => arena(idx);
  }
  function arena(idx) {
    ctx.body.innerHTML = `
      <div class="reflex">
        <div class="half top" data-p="0"><span>${esc(ctx.players[idx[0]].name)}</span><b>Attendez…</b></div>
        <div class="half bottom" data-p="1"><span>${esc(ctx.players[idx[1]].name)}</span><b>Attendez…</b></div>
      </div>`;
    const box = ctx.$('.reflex');
    let phase = 'wait', over = false;
    t = setTimeout(() => {
      phase = 'go'; box.classList.add('go');
      box.querySelectorAll('b').forEach(b => { b.textContent = 'TOUCHE !'; });
      ctx.sfx.go(); ctx.buzz(80);
    }, 1500 + Math.random() * 4000);
    box.querySelectorAll('.half').forEach(h => h.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over) return;
      over = true; clearTimeout(t);
      const me = +h.dataset.p, other = 1 - me;
      const early = phase === 'wait';
      const loser = early ? idx[me] : idx[other];
      const winner = early ? idx[other] : idx[me];
      result(idx, loser, winner, early);
    }));
  }
  function result(idx, loser, winner, early) {
    ctx.sfx.boom(); ctx.buzz([150, 60, 150]);
    ctx.body.innerHTML = `
      <div class="mg-big">${early ? 'Faux départ !' : 'Trop lent !'}</div>
      <p class="mg-p">${name(ctx, loser)} boit <b>${n} ${ctx.unit(n)}</b>. Bravo ${name(ctx, winner)} ⚡</p>
      <div class="mg-actions"><button class="btn" data-again>Revanche</button><button class="btn" data-new>Autres joueurs</button><button class="btn primary" data-ok>Terminer</button></div>`;
    ctx.addSips(loser, n, true);
    ctx.$('[data-again]').onclick = () => { ctx.sfx.tap(); arena(idx); };
    ctx.$('[data-new]').onclick = () => { ctx.sfx.tap(); setup(); };
    ctx.$('[data-ok]').onclick = () => ctx.done();
  }
}

// ---------------------------------------------------------------
//  🃏 PLUS OU MOINS
// ---------------------------------------------------------------
function plusmoins(ctx) {
  const SUITS = [['♥', 'red'], ['♦', 'red'], ['♣', 'black'], ['♠', 'black']];
  const LABEL = { 11: 'V', 12: 'D', 13: 'R', 14: 'A' };
  let deck = [], cur, streak = 1, turn = Math.floor(Math.random() * ctx.players.length);
  const fresh = () => { deck = []; for (let v = 2; v <= 14; v++) for (const s of SUITS) deck.push({ v, s }); shuffle(deck); };
  const draw = () => { if (!deck.length) fresh(); return deck.pop(); };
  const face = c => `<div class="pcard ${c.s[1]}"><span>${LABEL[c.v] || c.v}</span><i>${c.s[0]}</i></div>`;
  fresh(); cur = draw();
  play();

  function play(msg) {
    ctx.body.innerHTML = `
      ${msg ? `<p class="mg-p">${msg}</p>` : ''}
      <div class="mg-sub">Au tour de ${name(ctx, turn)}</div>
      ${face(cur)}
      <p class="mg-p">Mise en jeu : <b>${streak} ${ctx.unit(streak)}</b>. La suivante est plus haute ou plus basse ?</p>
      <div class="mg-actions"><button class="btn primary" data-g="up">⬆️ Plus</button><button class="btn primary" data-g="down">⬇️ Moins</button></div>
      <button class="btn mg-end" data-ok>Terminer le jeu</button>`;
    ctx.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => guess(b.dataset.g));
    ctx.$('[data-ok]').onclick = () => ctx.done();
  }
  function guess(g) {
    const next = draw();
    const ok = (g === 'up' && next.v > cur.v) || (g === 'down' && next.v < cur.v);
    const eq = next.v === cur.v;
    const who = turn;
    cur = next;
    turn = (turn + 1) % ctx.players.length;
    if (ok) {
      streak++; ctx.sfx.add();
      play(`✅ Bien vu ! ${face(next).replace('pcard', 'pcard mini')} La mise monte, passe le téléphone.`);
    } else {
      ctx.sfx.boom(); ctx.buzz(200);
      const lost = streak; streak = 1;
      ctx.addSips(who, lost, true);
      play(`❌ ${face(next).replace('pcard', 'pcard mini')} ${eq ? 'Égalité = perdu !' : 'Raté !'} ${name(ctx, who)} boit <b>${lost} ${ctx.unit(lost)}</b>.`);
    }
  }
}

// ---------------------------------------------------------------
//  🎭 MIMES & DESSINS
// ---------------------------------------------------------------
function mimes(ctx) {
  const words = shuffle(ctx.adult ? MIMES.concat(MIMES_HOT) : MIMES.slice());
  let wi = 0, turn = Math.floor(Math.random() * ctx.players.length), t = null;
  ctx.onClose(() => clearInterval(t));
  const n = ctx.sips + 1;
  const word = () => { if (wi >= words.length) { shuffle(words); wi = 0; } return words[wi++]; };
  intro();

  function intro() {
    const mode = rnd(MIME_MODES);
    ctx.body.innerHTML = `
      <div class="mg-sub">C'est à ${name(ctx, turn)} de faire deviner</div>
      <div class="mg-big">${mode.name}</div>
      <p class="mg-p">${mode.rule} 60 secondes. Si personne ne trouve, ${name(ctx, turn)} boit <b>${n} ${ctx.unit(n)}</b>. Celui qui trouve distribue <b>${n}</b>.</p>
      <p class="mg-p"><b>Les autres : ne regardez pas l'écran 👀</b></p>
      <div class="mg-actions"><button class="btn primary big" data-see>Voir mon mot</button></div>`;
    ctx.$('[data-see]').onclick = () => reveal(mode);
  }
  function reveal(mode) {
    let w = word();
    ctx.body.innerHTML = `
      <div class="mg-sub">${mode.name}</div><div class="mg-big secret">${esc(w)}</div>
      <div class="mg-actions"><button class="btn" data-skip>Autre mot</button><button class="btn primary" data-go>⏱️ Lancer le chrono</button></div>`;
    ctx.$('[data-skip]').onclick = () => { ctx.sfx.tap(); reveal(mode); };
    ctx.$('[data-go]').onclick = () => run(mode, w);
  }
  function run(mode, w) {
    let left = 60;
    ctx.body.innerHTML = `
      <div class="timer">60</div><div class="mg-sub">${mode.name} · <span class="secret-small">${esc(w)}</span></div>
      <div class="mg-actions"><button class="btn" data-pass>⏭️ Passer</button><button class="btn primary big" data-found>✅ Trouvé !</button></div>`;
    const el = ctx.$('.timer');
    ctx.$('[data-pass]').onclick = () => { w = word(); ctx.$('.secret-small').textContent = w; ctx.sfx.tap(); };
    ctx.$('[data-found]').onclick = () => { clearInterval(t); found(); };
    t = setInterval(() => {
      left--; el.textContent = left;
      if (left <= 10) { ctx.sfx.tick(); el.classList.add('hurry'); }
      if (left <= 0) { clearInterval(t); timeout(w); }
    }, 1000);
  }
  function found() {
    ctx.sfx.win();
    ctx.body.innerHTML = `
      <div class="mg-big">Trouvé ! 🎉</div><p class="mg-p">Qui a trouvé ? Il/elle distribue <b>${n} ${ctx.unit(n)}</b> à qui il/elle veut.</p>
      <div class="mg-actions"><button class="btn" data-next>Joueur suivant</button><button class="btn primary" data-ok>Terminer</button></div>`;
    wireEnd();
  }
  function timeout(w) {
    ctx.sfx.boom(); ctx.buzz([200, 80, 200]);
    ctx.addSips(turn, n, true);
    ctx.body.innerHTML = `
      <div class="mg-big">Temps écoulé ⌛</div><p class="mg-p">Le mot était <b>${esc(w)}</b>. ${name(ctx, turn)} boit <b>${n} ${ctx.unit(n)}</b>.</p>
      <div class="mg-actions"><button class="btn" data-next>Joueur suivant</button><button class="btn primary" data-ok>Terminer</button></div>`;
    wireEnd();
  }
  function wireEnd() {
    ctx.$('[data-next]').onclick = () => { turn = (turn + 1) % ctx.players.length; ctx.sfx.tap(); intro(); };
    ctx.$('[data-ok]').onclick = () => ctx.done();
  }
}

// ---------------------------------------------------------------
//  🕵️ LE MENTEUR
// ---------------------------------------------------------------
function menteur(ctx) {
  const P = ctx.players;
  if (P.length < 3) {
    ctx.body.innerHTML = `<div class="mg-big">Il faut au moins 3 joueurs 🙈</div><div class="mg-actions"><button class="btn primary big" data-ok>Retour</button></div>`;
    ctx.$('[data-ok]').onclick = () => ctx.done();
    return;
  }
  const s = ctx.sips;
  setup();

  function setup() {
    const pair = shuffle(rnd(ctx.adult ? LIAR.concat(LIAR_HOT) : LIAR).slice());
    const liar = Math.floor(Math.random() * P.length);
    const order = P.map((_, i) => i);
    ctx.body.innerHTML = `
      <p class="mg-p">Chaque joueur va voir un mot secret. <b>Tout le monde a le même mot… sauf un menteur</b>, qui a un mot proche. Il ne sait pas qu'il est le menteur !</p>
      <p class="mg-p">Passez le téléphone à tour de rôle, sans regarder le mot des autres.</p>
      <div class="mg-actions"><button class="btn primary big" data-go>C'est parti</button></div>`;
    ctx.$('[data-go]').onclick = () => pass(0);

    function pass(k) {
      if (k >= order.length) return discuss();
      const i = order[k];
      ctx.body.innerHTML = `
        <div class="mg-sub">Passe le téléphone à</div><div class="mg-big">${esc(P[i].name)}</div>
        <div class="mg-actions"><button class="btn primary big" data-see>👀 Voir mon mot</button></div>`;
      ctx.$('[data-see]').onclick = () => {
        ctx.sfx.tap();
        ctx.body.innerHTML = `
          <div class="mg-sub">${esc(P[i].name)}, ton mot est</div><div class="mg-big secret">${esc(i === liar ? pair[1] : pair[0])}</div>
          <p class="mg-p">Mémorise-le et cache l'écran !</p>
          <div class="mg-actions"><button class="btn primary big" data-ok>OK, j'ai retenu</button></div>`;
        ctx.$('[data-ok]').onclick = () => { ctx.sfx.tap(); pass(k + 1); };
      };
    }
    function discuss() {
      const first = rnd(order);
      ctx.body.innerHTML = `
        <div class="mg-big small">Tout le monde a vu son mot ✅</div>
        <p class="mg-p">En commençant par ${name(ctx, first)}, chacun dit <b>UN seul mot</b> en rapport avec son mot secret. Faites 2 tours, puis votez en pointant le menteur !</p>
        <div class="mg-actions"><button class="btn primary big" data-vote>3, 2, 1… Votez ! 👉</button></div>`;
      ctx.$('[data-vote]').onclick = async () => {
        await ctx.countdown('VOTEZ !');
        ctx.body.innerHTML = `
          <p class="mg-p">Vous avez désigné quelqu'un ? Révélez le menteur.</p>
          <div class="mg-actions"><button class="btn primary big" data-rev>🕵️ Révéler</button></div>`;
        ctx.$('[data-rev]').onclick = reveal;
      };
    }
    function reveal() {
      ctx.sfx.afond(); ctx.buzz([100, 50, 200]);
      ctx.body.innerHTML = `
        <div class="mg-sub">Le menteur était</div><div class="mg-big">${esc(P[liar].name)}</div>
        <p class="mg-p">Son mot : <b>${esc(pair[1])}</b> · Les autres : <b>${esc(pair[0])}</b></p>
        <p class="mg-p">Vous l'aviez démasqué ?</p>
        <div class="mg-actions"><button class="btn" data-no>❌ Non</button><button class="btn primary" data-yes>✅ Oui</button></div>`;
      ctx.$('[data-yes]').onclick = () => { ctx.addSips(liar, s + 2, true); end(); };
      ctx.$('[data-no]').onclick = () => { P.forEach((_, i) => { if (i !== liar) ctx.addSips(i, s, false); }); ctx.toast(`Le menteur gagne : tous les autres boivent ${s} 🍺`); end(); };
    }
    function end() {
      ctx.body.innerHTML = `<div class="mg-big small">Manche terminée</div>
        <div class="mg-actions"><button class="btn" data-again>Nouvelle manche</button><button class="btn primary" data-ok>Terminer</button></div>`;
      ctx.$('[data-again]').onclick = () => { ctx.sfx.tap(); setup(); };
      ctx.$('[data-ok]').onclick = () => ctx.done();
    }
  }
}

// ---------------------------------------------------------------
//  📳 SECOUE !
// ---------------------------------------------------------------
function secoue(ctx) {
  let listening = false, rolling = false, last = null, timers = [];
  const max = ctx.hot ? 5 : 3;
  const onMotion = e => {
    const a = e.accelerationIncludingGravity; if (!a || rolling) return;
    if (last) {
      const d = Math.abs(a.x - last.x) + Math.abs(a.y - last.y) + Math.abs(a.z - last.z);
      if (d > 28) roll();
    }
    last = { x: a.x || 0, y: a.y || 0, z: a.z || 0 };
  };
  const stop = () => { if (listening) window.removeEventListener('devicemotion', onMotion); listening = false; timers.forEach(clearTimeout); };
  ctx.onClose(stop);
  const needsPerm = typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function';
  idle();

  function listen() { if (!listening) { window.addEventListener('devicemotion', onMotion); listening = true; } }
  function idle() {
    ctx.body.innerHTML = `
      <div class="shake">📱</div>
      <div class="mg-big small">Secoue le téléphone !</div>
      <p class="mg-p">Le téléphone désigne qui boit, et combien.</p>
      <div class="mg-actions">${needsPerm && !listening ? '<button class="btn" data-perm>Activer le capteur</button>' : ''}<button class="btn primary" data-roll>Ou touche ici</button></div>`;
    if (!needsPerm) listen();
    const pb = ctx.$('[data-perm]');
    if (pb) pb.onclick = async () => {
      try { const r = await DeviceMotionEvent.requestPermission(); if (r === 'granted') { listen(); pb.remove(); ctx.toast('Capteur activé, secoue !'); } }
      catch (e) { ctx.toast('Capteur indisponible'); }
    };
    ctx.$('[data-roll]').onclick = roll;
  }
  function roll() {
    if (rolling) return;
    rolling = true; ctx.buzz(200);
    const P = ctx.players, target = Math.floor(Math.random() * P.length), n = randInt(1, max);
    ctx.body.innerHTML = `<div class="slot"><span class="name">…</span></div>`;
    const el = ctx.$('.slot .name');
    let d = 50, tm = 0, k = Math.floor(Math.random() * P.length);
    while (tm < 2200) { const kk = k++ % P.length; timers.push(setTimeout(() => { el.textContent = P[kk].name; ctx.sfx.tick(); }, tm)); tm += d; d *= 1.1; }
    timers.push(setTimeout(() => {
      rolling = false;
      ctx.sfx.win(); ctx.buzz([80, 40, 160]);
      ctx.body.innerHTML = `
        <div class="slot"><span class="name">${esc(P[target].name)}</span></div>
        <div class="mg-big">${n} ${ctx.unit(n)} !</div>
        <div class="mg-actions"><button class="btn" data-again>Encore</button><button class="btn primary" data-ok>Terminer</button></div>`;
      ctx.addSips(target, n, true);
      ctx.$('[data-again]').onclick = () => { ctx.sfx.tap(); last = null; idle(); };
      ctx.$('[data-ok]').onclick = () => ctx.done();
    }, tm + 150));
  }
}

window.AfondGames = {
  list: [
    { id: 'bombe', name: 'La Bombe', emoji: '💣', desc: "Une catégorie, un minuteur caché. Cite un mot et passe le téléphone. Celui qui l'a quand ça explose boit.", run: bombe },
    { id: 'roue', name: 'La Roue', emoji: '🎡', desc: 'La roue désigne un joueur et sa sanction.', run: roue },
    { id: 'reflexe', name: 'Réflexe', emoji: '⚡', desc: 'Duel de réflexes sur le même écran. Le plus lent boit.', run: reflexe },
    { id: 'plusmoins', name: 'Plus ou moins', emoji: '🃏', desc: "Carte plus haute ou plus basse ? La mise monte à chaque bonne réponse.", run: plusmoins },
    { id: 'mimes', name: 'Mimes & dessins', emoji: '🎭', desc: 'Fais deviner un mot en mimant, en dessinant ou en expliquant. 60 secondes.', run: mimes },
    { id: 'menteur', name: 'Le Menteur', emoji: '🕵️', desc: "Tout le monde a le même mot sauf un. Démasquez-le !", run: menteur },
    { id: 'secoue', name: 'Secoue !', emoji: '📳', desc: 'Secoue le téléphone : il désigne qui boit, et combien.', run: secoue },
  ],
};
})();
