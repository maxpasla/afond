/* =================== AFOND — multi-téléphones ===================
   Les téléphones communiquent via un « broker MQTT » public et gratuit
   (aucun compte, aucun serveur à payer). Le téléphone qui crée la partie
   (l'hôte) fait tourner le jeu et diffuse l'état ; les autres envoient
   leurs actions (votes, « je l'ai fait », etc.).
=================================================================== */
(() => {
'use strict';

const BROKERS = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
];
const PREFIX = 'afond-app/v1/';
const enc = new TextEncoder(), dec = new TextDecoder();

// ---------- Mini client MQTT 3.1.1 sur WebSocket ----------
function concat(parts) {
  let len = 0; parts.forEach(p => { len += p.length; });
  const out = new Uint8Array(len); let o = 0;
  parts.forEach(p => { out.set(p, o); o += p.length; });
  return out;
}
function mstr(s) { const b = enc.encode(s); return concat([new Uint8Array([b.length >> 8, b.length & 255]), b]); }
function packet(type, body) {
  const lb = []; let x = body.length;
  do { let d = x % 128; x = Math.floor(x / 128); if (x > 0) d |= 128; lb.push(d); } while (x > 0);
  return concat([new Uint8Array([type, ...lb]), body]);
}

class Mqtt {
  constructor(url) { this.url = url; this.buf = new Uint8Array(0); this.pid = 1; this.onmessage = null; this.onclose = null; this.open = false; }
  connect(timeout = 6000) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const fail = e => { if (settled) return; settled = true; clearTimeout(t); try { this.ws.close(); } catch (x) { /* */ } reject(e); };
      const t = setTimeout(() => fail(new Error('timeout')), timeout);
      try { this.ws = new WebSocket(this.url, ['mqtt']); } catch (e) { fail(e); return; }
      this.ws.binaryType = 'arraybuffer';
      this.ws.onopen = () => {
        const id = 'afond_' + Math.random().toString(36).slice(2, 12);
        this.ws.send(packet(0x10, concat([mstr('MQTT'), new Uint8Array([4, 0x02, 0, 60]), mstr(id)])));
      };
      this.ws.onmessage = e => this._data(new Uint8Array(e.data), ok => {
        if (settled) return;
        if (!ok) { fail(new Error('refused')); return; }
        settled = true; clearTimeout(t); this.open = true;
        this.ping = setInterval(() => this._send(new Uint8Array([0xC0, 0])), 25000);
        resolve();
      });
      this.ws.onerror = () => fail(new Error('ws error'));
      this.ws.onclose = () => {
        clearInterval(this.ping);
        const was = this.open; this.open = false;
        if (!settled) fail(new Error('closed'));
        else if (was && this.onclose) this.onclose();
      };
    });
  }
  _send(b) { if (this.ws && this.ws.readyState === 1) this.ws.send(b); }
  _data(chunk, onConnack) {
    this.buf = concat([this.buf, chunk]);
    for (;;) {
      if (this.buf.length < 2) return;
      let mul = 1, len = 0, i = 1, d;
      do {
        if (i >= this.buf.length) return;
        d = this.buf[i++]; len += (d & 127) * mul; mul *= 128;
      } while (d & 128);
      if (this.buf.length < i + len) return;
      const head = this.buf[0], body = this.buf.slice(i, i + len);
      this.buf = this.buf.slice(i + len);
      const type = head >> 4;
      if (type === 2) onConnack(body[1] === 0);
      else if (type === 3) {
        const qos = (head >> 1) & 3;
        const tl = (body[0] << 8) | body[1];
        const topic = dec.decode(body.slice(2, 2 + tl));
        let p = 2 + tl; if (qos > 0) p += 2;
        if (this.onmessage) this.onmessage(topic, dec.decode(body.slice(p)));
      }
    }
  }
  subscribe(topic) {
    const id = this.pid++ & 0xffff || 1;
    this._send(packet(0x82, concat([new Uint8Array([id >> 8, id & 255]), mstr(topic), new Uint8Array([0])])));
  }
  publish(topic, msg, retain) {
    this._send(packet(0x30 | (retain ? 1 : 0), concat([mstr(topic), enc.encode(msg)])));
  }
  close() {
    this.onclose = null; this.open = false;
    try { this._send(new Uint8Array([0xE0, 0])); this.ws.close(); } catch (e) { /* */ }
    clearInterval(this.ping);
  }
}

// ---------- Couche « partie » ----------
let client = null, brokerIdx = 0, role = null, code = null, h = {}, lastState = null, stopped = true, retryT = null, retries = 0;

function topicState() { return PREFIX + code + '/s'; }
function topicAct() { return PREFIX + code + '/a'; }

function wire() {
  client.onmessage = (topic, msg) => {
    if (role === 'host' && topic === topicAct()) {
      let m = null;
      try { m = JSON.parse(msg); } catch (e) { return; }
      // un invité qui arrive demande l'état (certains brokers ne gardent pas le dernier message)
      if (m && m.type === 'ping') { if (lastState) client.publish(topicState(), lastState, true); return; }
      try { h.onAct && h.onAct(m); } catch (e) { /* */ }
    } else if (role === 'client' && topic === topicState()) {
      if (!msg) { h.onState && h.onState(null); return; }
      try { h.onState && h.onState(JSON.parse(msg)); } catch (e) { /* */ }
    }
  };
  client.onclose = () => { if (!stopped) reconnect(); };
  client.subscribe(role === 'host' ? topicAct() : topicState());
}

function reconnect() {
  if (stopped) return;
  clearTimeout(retryT);
  h.onStatus && h.onStatus('reconnecting');
  const delay = Math.min(8000, 800 * Math.pow(1.6, retries++));
  retryT = setTimeout(async () => {
    if (stopped) return;
    const c = new Mqtt(BROKERS[brokerIdx]);
    try {
      await c.connect();
      if (stopped) { c.close(); return; }
      client = c; retries = 0; wire();
      if (role === 'host' && lastState) client.publish(topicState(), lastState, true);
      h.onStatus && h.onStatus('online');
    } catch (e) { reconnect(); }
  }, delay);
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !stopped && client && !client.open) { retries = 0; reconnect(); }
});

async function host(roomCode, handlers) {
  close();
  role = 'host'; code = roomCode; h = handlers; stopped = false; lastState = null;
  for (let i = 0; i < BROKERS.length; i++) {
    const c = new Mqtt(BROKERS[i]);
    try { await c.connect(); client = c; brokerIdx = i; break; } catch (e) { /* broker suivant */ }
  }
  if (!client) { stopped = true; throw new Error('Impossible de se connecter. Vérifie ta connexion internet.'); }
  wire();
}

async function join(roomCode, handlers) {
  close();
  role = 'client'; code = roomCode; h = handlers; stopped = false;
  for (let i = 0; i < BROKERS.length; i++) {
    const c = new Mqtt(BROKERS[i]);
    try { await c.connect(); } catch (e) { continue; }
    const first = await new Promise(resolve => {
      const t = setTimeout(() => resolve(null), 3000);
      c.onmessage = (topic, msg) => { if (topic === PREFIX + roomCode + '/s' && msg) { clearTimeout(t); resolve(msg); } };
      c.subscribe(PREFIX + roomCode + '/s');
      setTimeout(() => c.publish(PREFIX + roomCode + '/a', '{"type":"ping"}', false), 300);
    });
    if (first) {
      client = c; brokerIdx = i; wire();
      try { h.onState && h.onState(JSON.parse(first)); } catch (e) { /* */ }
      return;
    }
    c.close();
  }
  stopped = true;
  throw new Error('Partie introuvable. Vérifie le code (et que l\'hôte a bien l\'appli ouverte).');
}

function publishState(obj) {
  if (role !== 'host' || !client) return;
  lastState = JSON.stringify(obj);
  client.publish(topicState(), lastState, true);
}
function send(obj) { if (role === 'client' && client) client.publish(topicAct(), JSON.stringify(obj), false); }
function clearRoom() { if (role === 'host' && client) client.publish(topicState(), '', true); }
function close() {
  stopped = true; clearTimeout(retryT);
  if (client) client.close();
  client = null; role = null; lastState = null;
}

window.AfondNet = { host, join, publishState, send, clearRoom, close, get code() { return code; }, get role() { return role; } };
})();
