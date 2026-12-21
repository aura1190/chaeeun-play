/* 채은이의 한글·두뇌 놀이터 — 공통 뼈대 + 홈 + 04 한글 놀이터 + 05 두뇌 놀이터 */
(function () {
  'use strict';

  var ICONS = window.CE_ICONS || {};

  // ---------- 작은 도우미들 ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function icon(name, cls) {
    return '<span class="ico ' + (cls || '') + '">' + (ICONS[name] || ICONS['별']) + '</span>';
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function pickN(arr, n) { return shuffle(arr).slice(0, n); }
  function pulse(el) {
    if (!el) return;
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }

  // ---------- 저장소 (항목별 키) ----------
  var memStore = {};
  var store = {
    get: function (k, d) {
      try {
        var v = window.localStorage.getItem(k);
        return v === null ? (d === undefined ? null : d) : v;
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : (d === undefined ? null : d);
      }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, String(v)); } catch (e) { memStore[k] = String(v); }
    },
    num: function (k, d) {
      var n = parseInt(this.get(k, ''), 10);
      return isNaN(n) ? (d || 0) : n;
    }
  };

  var SECTIONS = ['hangul', 'brain', 'workbook', 'maze', 'board', 'sketch'];
  var state = {
    screen: 'home',
    sound: store.get('ce_sound', '1') !== '0',
    stars: {},
    modules: {}
  };
  SECTIONS.forEach(function (s) { state.stars[s] = Math.max(0, store.num('ce_stars_' + s, 0)); });

  function totalStars() {
    return SECTIONS.reduce(function (a, s) { return a + (state.stars[s] || 0); }, 0);
  }
  function refreshStars() {
    var t = totalStars();
    var st = $('#starTotal'); if (st) st.textContent = t;
    var hs = $('#heroStars'); if (hs) hs.textContent = t;
    SECTIONS.forEach(function (s) {
      $$('[data-star="' + s + '"]').forEach(function (e) { e.textContent = state.stars[s]; });
    });
  }
  function addStar(section, n) {
    n = n || 1;
    state.stars[section] = (state.stars[section] || 0) + n;
    store.set('ce_stars_' + section, state.stars[section]);
    refreshStars();
    var pill = $('#starPill');
    if (pill) {
      pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
      var f = document.createElement('span');
      f.className = 'star-float';
      f.textContent = '+' + n + ' ⭐';
      pill.appendChild(f);
      setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1000);
    }
  }

  // ---------- 소리: 효과음(WebAudio) + 낱말 읽기(Web Speech) ----------
  var actx = null;
  function audioCtx() {
    if (!state.sound) return null;
    if (actx) return actx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { actx = new AC(); } catch (e) { return null; }
    return actx;
  }
  function resumeAudio() {
    if (actx && actx.state === 'suspended') {
      try { actx.resume(); } catch (e) { /* 조용히 넘어감 */ }
    }
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', resumeAudio, { passive: true });
  }

  function beep(freq, t0, dur, type, vol, slideTo) {
    var ctx = audioCtx(); if (!ctx) return;
    try {
      var t = ctx.currentTime + (t0 || 0);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.1), t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + dur + 0.06);
    } catch (e) { /* 소리가 안 나도 괜찮아요 */ }
  }
  function noise(t0, dur, vol, freq, slideTo) {
    var ctx = audioCtx(); if (!ctx) return;
    try {
      var t = ctx.currentTime + (t0 || 0);
      var len = Math.max(1, Math.floor(ctx.sampleRate * Math.max(0.05, dur)));
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ctx.createBufferSource(); src.buffer = buf;
      var f = ctx.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.setValueAtTime(freq || 1200, t);
      if (slideTo) f.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      var g = ctx.createGain(); g.gain.value = vol || 0.08;
      src.connect(f); f.connect(g); g.connect(ctx.destination);
      src.start(t);
    } catch (e) { /* 조용히 넘어감 */ }
  }

  var sfx = {
    tap: function () { beep(640, 0, 0.06, 'triangle', 0.08); },
    pop: function () { beep(520, 0, 0.08, 'sine', 0.11, 900); },
    flip: function () { noise(0, 0.08, 0.07, 1900, 900); beep(700, 0, 0.05, 'triangle', 0.05, 950); },
    tick: function () { beep(1050, 0, 0.035, 'square', 0.04); },
    correct: function () {
      beep(660, 0, 0.11, 'triangle', 0.12); beep(880, 0.09, 0.13, 'triangle', 0.12); beep(1100, 0.18, 0.22, 'triangle', 0.11);
    },
    wrong: function () {
      beep(300, 0, 0.15, 'sine', 0.09, 220); beep(235, 0.13, 0.18, 'sine', 0.08, 185);
    },
    star: function () { beep(880, 0, 0.07, 'triangle', 0.09); beep(1320, 0.07, 0.16, 'triangle', 0.09); },
    fanfare: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { beep(f, i * 0.1, 0.2, 'triangle', 0.11); });
      beep(1319, 0.42, 0.34, 'triangle', 0.09);
    },
    // 탈것·동물 소리
    vehicle_fire: function () {
      for (var i = 0; i < 3; i++) {
        beep(640, i * 0.34, 0.27, 'sawtooth', 0.055, 940);
        beep(940, i * 0.34 + 0.27, 0.27, 'sawtooth', 0.055, 640);
      }
    },
    vehicle_car: function () {
      beep(82, 0, 0.95, 'sawtooth', 0.06, 68);
      beep(164, 0, 0.95, 'triangle', 0.035, 140);
      noise(0, 0.95, 0.025, 180);
      beep(420, 0.15, 0.16, 'square', 0.04); beep(420, 0.45, 0.16, 'square', 0.04);
    },
    vehicle_train: function () {
      for (var i = 0; i < 4; i++) {
        noise(i * 0.24, 0.11, 0.08, 650, 380);
        beep(170, i * 0.24, 0.1, 'triangle', 0.06, 120);
      }
      beep(720, 1.08, 0.5, 'sine', 0.06, 640);
      beep(960, 1.1, 0.5, 'sine', 0.04, 860);
    },
    vehicle_plane: function () {
      noise(0, 1.25, 0.07, 260, 2200);
      beep(190, 0, 1.2, 'sawtooth', 0.03, 380);
    },
    vehicle_bus: function () {
      beep(392, 0, 0.22, 'square', 0.06); beep(494, 0, 0.22, 'square', 0.045);
      beep(392, 0.32, 0.3, 'square', 0.06); beep(494, 0.32, 0.3, 'square', 0.045);
    },
    vehicle_ship: function () {
      beep(130, 0, 0.8, 'sawtooth', 0.09); beep(131, 0, 0.8, 'triangle', 0.07);
      beep(130, 1.0, 0.8, 'sawtooth', 0.09); beep(131, 1.0, 0.8, 'triangle', 0.07);
    },
    animal_dog: function () {
      beep(330, 0, 0.11, 'sawtooth', 0.1, 140); beep(310, 0.22, 0.11, 'sawtooth', 0.1, 135);
      beep(320, 0.5, 0.13, 'sawtooth', 0.1, 130);
    },
    animal_cat: function () {
      beep(540, 0, 0.24, 'sine', 0.09, 800); beep(800, 0.23, 0.34, 'sine', 0.09, 520);
      beep(560, 0.75, 0.22, 'sine', 0.08, 790); beep(790, 0.96, 0.3, 'sine', 0.08, 540);
    },
    animal_lion: function () {
      beep(96, 0, 0.75, 'sawtooth', 0.13, 68); noise(0, 0.75, 0.05, 220);
      beep(88, 0.85, 0.85, 'sawtooth', 0.13, 62); noise(0.85, 0.85, 0.05, 200);
    },
    animal_elephant: function () {
      beep(260, 0, 0.5, 'sawtooth', 0.08, 620);
      beep(620, 0.45, 0.38, 'sawtooth', 0.075, 430);
      beep(270, 0.95, 0.4, 'sawtooth', 0.07, 560);
    },
    animal_rabbit: function () {
      beep(300, 0, 0.24, 'sine', 0.1, 920); beep(330, 0.32, 0.26, 'sine', 0.1, 980);
    },
    animal_butterfly: function () {
      for (var i = 0; i < 6; i++) noise(i * 0.12, 0.07, 0.06, 1500 + (i % 2) * 500, 900);
    },
    thing_clock: function () {
      for (var i = 0; i < 3; i++) { beep(1500, i * 0.32, 0.03, 'square', 0.045); beep(1000, i * 0.32 + 0.16, 0.03, 'square', 0.045); }
    },
    thing_water: function () {
      beep(480, 0, 0.12, 'sine', 0.07, 900); beep(640, 0.22, 0.12, 'sine', 0.07, 1100);
      beep(540, 0.44, 0.12, 'sine', 0.07, 980); beep(700, 0.66, 0.12, 'sine', 0.07, 1150);
    },
    thing_fire: function () {
      noise(0, 1.0, 0.06, 900);
      for (var i = 0; i < 7; i++) noise(i * 0.14 + Math.random() * 0.05, 0.04, 0.05, 1600 + Math.random() * 1200);
    },
    thing_baby: function () {
      beep(520, 0, 0.3, 'sine', 0.07, 360); beep(520, 0.42, 0.35, 'sine', 0.07, 350);
    }
  };

  // ---------- 말하기 ----------
  var HAS_SPEECH = (typeof window !== 'undefined') && ('speechSynthesis' in window) && (typeof window.SpeechSynthesisUtterance === 'function');
  var voices = [];
  function loadVoices() {
    if (!HAS_SPEECH) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  }
  if (HAS_SPEECH) {
    loadVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', loadVoices); }
    catch (e) { try { window.speechSynthesis.onvoiceschanged = loadVoices; } catch (e2) { /* 무시 */ } }
  }
  // ---------- 말하기: 사람 목소리 MP3 우선 재생 + Web Speech API 폴백 ----------
  var AUDIO_MAP = (typeof window !== 'undefined' && window.CE_AUDIO) ? window.CE_AUDIO : {};
  var silentMp3 = 'data:audio/mp3;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/84TAAAAAAAAAAAAASW5mbwAAAA8AAAAGAAADAABgYGBgYGBgYGBgYGBgYGBggICAgICAgICAgICAgICAgICgoKCgoKCgoKCgoKCgoKCgwMDAwMDAwMDAwMDAwMDAwMDg4ODg4ODg4ODg4ODg4ODg4P////////////////////8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAPAAAAAAAAAAwC8YS3PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/80TEAAAAA0gAAAAATEFNRTQuMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC7/80TEUwAAA0gAAAAAMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC7/80TEpgAAA0gAAAAAMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC7/80TErAAAA0gAAAAAMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80TErAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80TErAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=';
  var audioEl = null;
  var audioSeq = 0;
  var audioUnlocked = false;

  function audioUrlFor(text) {
    var g = AUDIO_MAP['ko-KR'] || null;
    if (!g) return null;
    var k = String(text);
    return Object.prototype.hasOwnProperty.call(g, k) ? g[k] : null;
  }
  function getAudioEl() {
    if (audioEl) return audioEl;
    if (typeof Audio === 'undefined') return null;
    try {
      audioEl = new Audio();
      audioEl.preload = 'auto';
      audioEl.setAttribute('playsinline', '');
    } catch (e) { audioEl = null; }
    return audioEl;
  }
  /* iOS Safari/PWA는 사용자 터치 밖에서 play()를 막는다. 첫 터치에서 공용 <audio>를
     무음으로 한 번 재생해 두면 같은 요소는 이후 타이머 속 재생도 허용된다. */
  function unlockHangulAudio() {
    if (audioUnlocked) return;
    var el = getAudioEl(); if (!el) return;
    try { if (!el.paused) return; } catch (e) {}
    try {
      el.muted = true;
      el.src = silentMp3;
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(function () { audioUnlocked = true; }).catch(function () {});
      } else {
        audioUnlocked = true;
      }
    } catch (e) {}
    setTimeout(function () {
      if (!el) return;
      try { if (!el.paused && String(el.src || '').indexOf('data:') === 0) el.pause(); } catch (e) {}
    }, 140);
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('pointerdown', unlockHangulAudio, { passive: true });
    document.addEventListener('touchend', unlockHangulAudio, { passive: true });
    document.addEventListener('click', unlockHangulAudio, true);
  }
  function audioRateFor(r) {
    if (r == null || isNaN(r)) return 0.95;
    if (r <= 0.72) return 0.8;    // 낱말 듣기(아주 천천히)
    if (r <= 0.85) return 0.9;    // 살짝 천천히
    if (r <= 0.9) return 0.95;
    return 1;
  }
  function stopAudioSpeech() {
    audioSeq++;
    if (audioEl) {
      try { audioEl.onloadedmetadata = null; audioEl.onerror = null; } catch (e) {}
      try { audioEl.pause(); } catch (e) {}
      try { audioEl.currentTime = 0; } catch (e) {}
    }
  }
  function stopSpeak() {
    stopAudioSpeech();
    if (!HAS_SPEECH) return;
    try { window.speechSynthesis.cancel(); } catch (e) { /* 무시 */ }
  }
  function synthSpeak(text, opts) {
    opts = opts || {};
    if (!state.sound || !HAS_SPEECH) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'ko-KR';
      var ko = null;
      for (var i = 0; i < voices.length; i++) { if (/^ko([-_]|$)/i.test(voices[i].lang || '')) { ko = voices[i]; break; } }
      if (!ko) { for (var j = 0; j < voices.length; j++) { if ((voices[j].lang || '').toLowerCase().indexOf('ko') === 0) { ko = voices[j]; break; } } }
      if (ko) u.voice = ko;
      u.rate = opts.rate || 0.85;
      u.pitch = opts.pitch || 1.15;
      u.volume = (opts.volume === undefined) ? 1 : opts.volume;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function speak(text, opts) {
    opts = opts || {};
    if (!state.sound || !text) return false;
    if (typeof document !== 'undefined' && document.hidden) return false;
    var s = String(text);
    var url = audioUrlFor(s);
    var el = url ? getAudioEl() : null;
    if (el) {
      if (HAS_SPEECH) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      var my = ++audioSeq;
      var rateValue = audioRateFor(opts.rate);
      var fallback = function () { if (my === audioSeq) synthSpeak(s, opts); };
      try {
        el.muted = false;
        el.src = url;
        el.playbackRate = rateValue;
        el.onloadedmetadata = function () { try { el.playbackRate = rateValue; } catch (e) {} };
        el.onerror = function () { fallback(); };
        var p = el.play();
        if (p && typeof p.catch === 'function') p.catch(function () { fallback(); });
        return true;
      } catch (e) { /* 아래 Web Speech로 폴백 */ }
    }
    stopAudioSpeech();
    return synthSpeak(s, opts);
  }
  function speechInfo() {
    return {
      hasAudio: !!audioUrlFor('토끼'),
      unlocked: audioUnlocked,
      src: audioEl ? String(audioEl.currentSrc || audioEl.src || '') : '',
      rate: audioEl ? audioEl.playbackRate : null,
      paused: audioEl ? audioEl.paused : null
    };
  }

  // ---------- 토스트·폭죽 ----------
  var toastTimer = null;
  function toast(msg, ms) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, ms || 2400);
  }
  function confetti(anchor) {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    } catch (e) { /* 무시 */ }
    var fx = $('#fx'); if (!fx) return;
    var cx = window.innerWidth / 2, cy = window.innerHeight * 0.36;
    if (anchor && anchor.getBoundingClientRect) {
      var r = anchor.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    }
    var colors = ['#FF6B6B', '#FFD34E', '#58B368', '#5BB5F5', '#B085F5', '#FF9DB9', '#FF9A3D', '#5ED3CB'];
    for (var i = 0; i < 36; i++) {
      var p = document.createElement('span');
      p.className = 'fx-piece' + (i % 3 === 0 ? ' round' : '');
      var ang = Math.random() * Math.PI * 2;
      var dist = 80 + Math.random() * 240;
      p.style.setProperty('--x', cx + 'px');
      p.style.setProperty('--y', cy + 'px');
      p.style.setProperty('--dx', (Math.cos(ang) * dist) + 'px');
      p.style.setProperty('--dy', (Math.sin(ang) * dist + 170) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      p.style.setProperty('--d', (Math.random() * 0.12) + 's');
      p.style.background = colors[i % colors.length];
      if (i % 4 === 0) { p.style.width = '16px'; p.style.height = '10px'; }
      fx.appendChild(p);
      (function (node) { setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 1450); })(p);
    }
  }

  // ---------- 화면 이동 ----------
  function showScreen(name) {
    stopSpeak();
    state.screen = name;
    $$('.screen').forEach(function (s) { s.hidden = (s.id !== 'scr-' + name); });
    var hb = $('#btnHome'); if (hb) hb.hidden = (name === 'home');
    var lb = $('#btnLauncher'); if (lb) lb.hidden = (name !== 'home');
    document.body.classList.toggle('in-activity', name !== 'home');
    try { window.scrollTo(0, 0); } catch (e) { /* 무시 */ }
    if (name === 'home') { refreshStars(); }
    else {
      var mod = state.modules[name];
      if (mod && typeof mod.enter === 'function') mod.enter();
    }
  }
  function register(name, mod) { state.modules[name] = mod; }

  function updateSoundButton() {
    var b = $('#btnSound'); if (!b) return;
    b.textContent = state.sound ? '🔊' : '🔇';
    b.setAttribute('aria-label', state.sound ? '소리 끄기' : '소리 켜기');
  }
  function toggleSound() {
    state.sound = !state.sound;
    store.set('ce_sound', state.sound ? '1' : '0');
    updateSoundButton();
    if (!state.sound) { stopSpeak(); }
    else { sfx.pop(); }
    toast(state.sound ? '소리를 켰어요 🔊' : '소리를 껐어요 🔇', 1400);
  }

  // ======================================================================
  // 홈 화면
  // ======================================================================
  function cardArt(kind) {
    if (kind === 'hangul') {
      return '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="10" y="16" width="58" height="78" rx="16" fill="#FFFFFF" stroke="#BFE0FB" stroke-width="3"/>' +
        '<text x="39" y="70" text-anchor="middle" font-family="Jua, Pretendard, sans-serif" font-size="42" fill="#2B6FB0">토</text>' +
        '<rect x="74" y="16" width="58" height="78" rx="16" fill="#FFE7D0" stroke="#F6C093" stroke-width="3"/>' +
        '<text x="103" y="70" text-anchor="middle" font-family="Jua, Pretendard, sans-serif" font-size="42" fill="#C95A0E">끼</text>' +
        '<g transform="translate(150 30)">' +
        '<ellipse cx="16" cy="14" rx="6" ry="15" fill="#fff" stroke="#E6D6C2" stroke-width="2.4"/>' +
        '<ellipse cx="34" cy="14" rx="6" ry="15" fill="#fff" stroke="#E6D6C2" stroke-width="2.4"/>' +
        '<ellipse cx="16" cy="16" rx="3" ry="9" fill="#FFB7CB"/><ellipse cx="34" cy="16" rx="3" ry="9" fill="#FFB7CB"/>' +
        '<ellipse cx="25" cy="44" rx="21" ry="18" fill="#fff" stroke="#E6D6C2" stroke-width="2.4"/>' +
        '<circle cx="17" cy="42" r="2.8" fill="#4A3A2A"/><circle cx="33" cy="42" r="2.8" fill="#4A3A2A"/>' +
        '<ellipse cx="25" cy="48" rx="3.4" ry="2.6" fill="#FF8FAB"/>' +
        '<path d="M25 51 v3 q-3 3 -6 1 M25 54 q3 3 6 1" stroke="#4A3A2A" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '</g></svg>';
    }
    if (kind === 'brain') {
      return '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle cx="38" cy="30" r="17" fill="#FF6B6B"/><circle cx="30" cy="22" r="4" fill="#FFD0D0"/>' +
        '<path d="M100 11 L121 46 H79 Z" fill="#5BB5F5" stroke="#5BB5F5" stroke-width="4" stroke-linejoin="round"/>' +
        '<rect x="150" y="13" width="34" height="34" rx="8" fill="#FFD34E"/>' +
        '<g fill="#B9A994"><circle cx="38" cy="78" r="17"/><path d="M100 59 L121 94 H79 Z" stroke="#B9A994" stroke-width="4" stroke-linejoin="round"/><rect x="150" y="61" width="34" height="34" rx="8"/></g>' +
        '</svg>';
    }
    if (kind === 'workbook') {
      return '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="12" y="14" width="92" height="82" rx="15" fill="#FFFFFF" stroke="#F0D9A8" stroke-width="3"/>' +
        '<text x="58" y="76" text-anchor="middle" font-family="Jua, Pretendard, sans-serif" font-size="46" fill="#D99A16">가</text>' +
        '<g transform="translate(114 6) rotate(34)">' +
        '<rect x="0" y="0" width="14" height="10" rx="4" fill="#FF8FB1"/><rect x="0" y="9" width="14" height="5" fill="#B8C4D4"/>' +
        '<rect x="0" y="14" width="14" height="34" fill="#FFD34E"/><path d="M0 48 H14 L7 64 Z" fill="#F2CFA0"/>' +
        '</g>' +
        '<circle cx="170" cy="26" r="10" fill="#FF6B6B"/><circle cx="184" cy="56" r="10" fill="#58B368"/><circle cx="164" cy="84" r="10" fill="#5BB5F5"/>' +
        '</svg>';
    }
    if (kind === 'maze') {
      return '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="12" y="10" width="92" height="90" rx="14" fill="#FFFFFF" stroke="#D9CCF5" stroke-width="3"/>' +
        '<path d="M28 26 H58 V44 H44 V64 H74 V78 H90 M28 26 V46 H44 M58 44 H76 V32 M28 46 V80 H58 V64" stroke="#7C63D8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="28" cy="26" r="7" fill="#FFF" stroke="#7C63D8" stroke-width="3"/>' +
        '<g transform="translate(112 30)">' +
        '<path d="M22 60 C12 48 8 30 14 20 C18 13 26 13 30 20 C37 30 32 48 22 60 Z" fill="#FF9A3D"/>' +
        '<path d="M22 20 q-7 -11 -15 -12 q1 8 9 15 M22 20 q7 -11 15 -12 q-1 8 -9 15 M22 20 v-14" fill="#4EA867"/>' +
        '</g>' +
        '<g transform="translate(150 26)">' +
        '<ellipse cx="10" cy="9" rx="4.5" ry="12" fill="#fff" stroke="#E6D6C2" stroke-width="2.2"/>' +
        '<ellipse cx="24" cy="9" rx="4.5" ry="12" fill="#fff" stroke="#E6D6C2" stroke-width="2.2"/>' +
        '<ellipse cx="17" cy="34" rx="16" ry="14" fill="#fff" stroke="#E6D6C2" stroke-width="2.2"/>' +
        '<circle cx="11" cy="33" r="2.2" fill="#4A3A2A"/><circle cx="23" cy="33" r="2.2" fill="#4A3A2A"/>' +
        '<ellipse cx="17" cy="38" rx="2.6" ry="2" fill="#FF8FAB"/>' +
        '</g></svg>';
    }
    if (kind === 'board') {
      return '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<g><rect x="10" y="20" width="40" height="58" rx="10" fill="#FFFFFF" stroke="#F4B6C6" stroke-width="3"/>' +
        '<g transform="translate(15 32) scale(0.3)">' + '<ellipse cx="35" cy="25" rx="9" ry="21" fill="#fff" stroke="#E6D6C2" stroke-width="3"/><ellipse cx="65" cy="25" rx="9" ry="21" fill="#fff" stroke="#E6D6C2" stroke-width="3"/><ellipse cx="50" cy="64" rx="30" ry="26" fill="#fff" stroke="#E6D6C2" stroke-width="3"/><circle cx="38" cy="60" r="3.8" fill="#4A3A2A"/><circle cx="62" cy="60" r="3.8" fill="#4A3A2A"/><ellipse cx="50" cy="68" rx="4.6" ry="3.4" fill="#FF8FAB"/></g></g>' +
        '<g><rect x="56" y="20" width="40" height="58" rx="10" fill="#FFFFFF" stroke="#F4B6C6" stroke-width="3"/>' +
        '<g transform="translate(61 35) scale(0.31)"><path d="M50 29 C37 17 14 25 15 50 C16 74 35 89 50 81 C65 89 84 74 85 50 C86 25 63 17 50 29 Z" fill="#FF5A5F"/><path d="M50 29 q1 -11 8 -15" stroke="#8A5A3A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 22 q14 -12 24 0 q-12 10 -24 0z" fill="#58B368"/></g></g>' +
        '<rect x="102" y="20" width="40" height="58" rx="10" fill="#F2842B" stroke="#FFE3C6" stroke-width="3"/>' +
        '<text x="122" y="60" text-anchor="middle" font-family="Jua, sans-serif" font-size="30" fill="#FFF3E0">?</text>' +
        '<rect x="148" y="20" width="40" height="58" rx="10" fill="#F2842B" stroke="#FFE3C6" stroke-width="3"/>' +
        '<text x="168" y="60" text-anchor="middle" font-family="Jua, sans-serif" font-size="30" fill="#FFF3E0">?</text>' +
        '</svg>';
    }
    // sketch
    return '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="16" y="10" width="168" height="90" rx="16" fill="#FFFFFF" stroke="#BFE8E4" stroke-width="3"/>' +
      '<path d="M38 62 Q58 24 78 50 T118 46 T162 40" stroke="#FF6B6B" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M38 76 Q62 48 84 66 T128 62 T162 58" stroke="#5BB5F5" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M46 88 Q70 70 92 82 T150 78" stroke="#FFD34E" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(152 4) rotate(38)"><rect x="0" y="0" width="13" height="9" rx="4" fill="#FF8FB1"/><rect x="0" y="8" width="13" height="4" fill="#B8C4D4"/><rect x="0" y="12" width="13" height="26" fill="#58B368"/><path d="M0 38 H13 L6.5 52 Z" fill="#F2CFA0"/></g>' +
      '</svg>';
  }

  var PLAY = [
    { id: 'hangul', num: '04', title: '한글 놀이터', sub: '낱말 카드 · 따라쓰기 · 소리 퀴즈', cls: 't-hangul', art: 'hangul' },
    { id: 'brain', num: '05', title: '두뇌 놀이터', sub: '그림자 짝짓기 · 틀린 그림 찾기 · 생각 톡톡', cls: 't-brain', art: 'brain' },
    { id: 'workbook', num: '06', title: '한글 놀이 워크북', sub: '빈칸 낱말 · 색칠 · 자모 잇기 · 그림 소리', cls: 't-workbook', art: 'workbook' },
    { id: 'maze', num: '07', title: '미로 찾기', sub: '토토와 당근 · 1~3단계 미로', cls: 't-maze', art: 'maze' },
    { id: 'board', num: '08', title: '뒤집기 보드게임', sub: '6 · 12 · 16장 · 혼자 하기 · 1대1 대결', cls: 't-board', art: 'board' },
    { id: 'sketch', num: '09', title: '그림 스케치북', sub: '크레용 12색 · 되돌리기 · 저장', cls: 't-sketch', art: 'sketch' }
  ];

  function renderHome() {
    var host = $('#homeCards'); if (!host) return;
    host.innerHTML = PLAY.map(function (p) {
      return '<button class="play-card ' + p.cls + '" data-open="' + p.id + '" aria-label="' + esc(p.title) + ' 열기">' +
        '<span class="pc-top"><span class="pc-badge">' + p.num + '</span><span class="pc-star">' + icon('별') + '<span data-star="' + p.id + '">0</span></span></span>' +
        '<span class="pc-art" aria-hidden="true">' + cardArt(p.art) + '</span>' +
        '<span class="pc-title">' + esc(p.title) + '</span>' +
        '<span class="pc-sub">' + esc(p.sub) + '</span>' +
        '</button>';
    }).join('');
  }

  // ======================================================================
  // 04 한글 놀이터
  // ======================================================================
  var WORDS = [
    { w: '토끼', lvl: 1 }, { w: '사자', lvl: 1 }, { w: '나비', lvl: 1 }, { w: '사과', lvl: 1 },
    { w: '딸기', lvl: 1 }, { w: '수박', lvl: 1 }, { w: '포도', lvl: 1 }, { w: '귤', lvl: 1 },
    { w: '해', lvl: 1 }, { w: '달', lvl: 1 }, { w: '별', lvl: 1 }, { w: '물', lvl: 1 },
    { w: '불', lvl: 1 }, { w: '집', lvl: 1 }, { w: '꽃', lvl: 1 }, { w: '나무', lvl: 1 },
    { w: '강아지', lvl: 2 }, { w: '고양이', lvl: 2 }, { w: '코끼리', lvl: 2 }, { w: '기린', lvl: 2 },
    { w: '바나나', lvl: 2 }, { w: '자동차', lvl: 2 }, { w: '버스', lvl: 2 }, { w: '기차', lvl: 2 },
    { w: '비행기', lvl: 2 }, { w: '배', lvl: 2 }, { w: '구름', lvl: 2 }, { w: '학교', lvl: 2 },
    { w: '엄마', lvl: 2 }, { w: '아빠', lvl: 2 }, { w: '아기', lvl: 2 }, { w: '모자', lvl: 2 },
    { w: '신발', lvl: 3 }, { w: '가방', lvl: 3 }, { w: '시계', lvl: 3 }, { w: '우산', lvl: 3 },
    { w: '책', lvl: 3 }, { w: '연필', lvl: 3 }, { w: '공', lvl: 3 }, { w: '인형', lvl: 3 },
    { w: '케이크', lvl: 3 }, { w: '우유', lvl: 3 }, { w: '빵', lvl: 3 }, { w: '아이스크림', lvl: 3 },
    { w: '피자', lvl: 3 }, { w: '눈', lvl: 3 }, { w: '코', lvl: 3 }, { w: '소방차', lvl: 3 }
  ];
  var WORD_NAMES = WORDS.map(function (x) { return x.w; });
  function wordsOfLevel(lvl) { return WORDS.filter(function (x) { return x.lvl === lvl; }).map(function (x) { return x.w; }); }
  var GAHA = ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차', '카', '타', '파', '하'];

  var HANGUL_TABS = [
    { id: 'cards', label: '낱말 카드', emoji: '🃏' },
    { id: 'trace', label: '따라쓰기', emoji: '✏️' },
    { id: 'quiz', label: '소리 퀴즈', emoji: '👂' }
  ];
  var hState = { tab: 'cards', level: 1, featured: '토끼', traceGroup: 'gah', traceIdx: 0, traceDirty: false, quiz: null };

  function isLearned(w) { return store.get('ce_word_' + w, '0') === '1'; }

  function traceItems(group) {
    if (group === 'gah') return GAHA.slice();
    var lvl = parseInt(group.slice(1), 10) || 1;
    return wordsOfLevel(lvl);
  }
  function dotsHtml(total, done) {
    var out = '';
    for (var i = 0; i < total; i++) {
      out += '<span class="dot ' + (i < done ? 'on' : '') + (i === done ? ' now' : '') + '"></span>';
    }
    return out;
  }

  function renderHangulSeg() {
    var seg = $('#hangulSeg'); if (!seg) return;
    seg.innerHTML = HANGUL_TABS.map(function (t) {
      var on = hState.tab === t.id;
      return '<button class="seg-btn ' + (on ? 'active' : '') + '" role="tab" aria-selected="' + on + '" data-htab="' + t.id + '"><span class="seg-emoji" aria-hidden="true">' + t.emoji + '</span>' + t.label + '</button>';
    }).join('');
  }

  function renderHangul() {
    if (state.screen !== 'hangul') return;
    renderHangulSeg();
    var body = $('#hangulBody'); if (!body) return;
    if (hState.tab === 'cards') renderHangulCards(body);
    else if (hState.tab === 'trace') renderHangulTrace(body);
    else renderHangulQuiz(body);
  }

  // --- 낱말 카드 ---
  function renderHangulCards(body) {
    var words = wordsOfLevel(hState.level);
    if (words.indexOf(hState.featured) === -1) hState.featured = words[0];
    var feat = hState.featured;
    var learnedCount = words.filter(isLearned).length;
    var syls = Array.from(feat).map(function (s) { return '<span class="syl">' + esc(s) + '</span>'; }).join('');
    body.innerHTML =
      '<div class="chips" role="group" aria-label="단계 고르기">' +
        [1, 2, 3].map(function (n) {
          return '<button class="chip ' + (hState.level === n ? 'active' : '') + '" data-hlv="' + n + '">' + n + '단계 <span class="chip-sub">' + (n === 1 ? '쉬움' : n === 2 ? '보통' : '도전') + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="spot" id="wordSpot">' +
        '<div class="spot-art">' + icon(feat) + '</div>' +
        '<div class="spot-info">' +
          '<div class="spot-syls">' + syls + '</div>' +
          '<div class="spot-word">' + esc(feat) + '</div>' +
          '<div class="spot-btns">' +
            '<button class="btn primary" data-say="' + esc(feat) + '">🔊 다시 듣기</button>' +
            '<button class="btn soft" data-trace-word="' + esc(feat) + '">✏️ 따라쓰기</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="progress-line">배운 낱말 <b>' + learnedCount + '</b> / ' + words.length + ' ' + icon('별') + '</div>' +
      '<div class="word-grid">' +
        words.map(function (w) {
          return '<button class="word-tile ' + (isLearned(w) ? 'learned' : '') + ' ' + (w === feat ? 'selected' : '') + '" data-word="' + esc(w) + '" aria-label="' + esc(w) + ' 낱말 카드">' +
            '<span class="wt-star">' + ICONS['별'] + '</span>' +
            '<span class="ico wt-ico">' + ICONS[w] + '</span>' +
            '<span class="wt-name">' + esc(w) + '</span>' +
            '</button>';
        }).join('') +
      '</div>';
  }

  function selectWord(w) {
    hState.featured = w;
    sfx.pop();
    speak(w, { rate: 0.7 });
    var isNew = !isLearned(w);
    if (isNew) {
      store.set('ce_word_' + w, '1');
      addStar('hangul', 1);
    }
    renderHangulCards($('#hangulBody'));
    var sel = $('#hangulBody .word-tile[data-word="' + w + '"]');
    if (sel) { sel.classList.add('pop'); try { sel.scrollIntoView({ block: 'nearest' }); } catch (e) { /* 무시 */ } }
    if (isNew) {
      var lvWords = wordsOfLevel(hState.level);
      var done = lvWords.filter(isLearned).length;
      var lvlNow = hState.level;
      var key = 'ce_hv_done_' + lvlNow;
      if (done === lvWords.length && store.get(key, '0') !== '1') {
        store.set(key, '1');
        confetti($('#wordSpot'));
        sfx.fanfare();
        setTimeout(function () {
          if (state.screen === 'hangul' && hState.tab === 'cards' && hState.level === lvlNow) {
            speak(lvlNow + '단계 낱말을 다 배웠어요! 정말 대단해!', { rate: 0.9 });
          }
        }, 420);
        toast(lvlNow + '단계 낱말을 모두 배웠어요! 🎉', 2800);
      }
    }
  }

  // --- 따라쓰기 ---
  function renderHangulTrace(body) {
    var items = traceItems(hState.traceGroup);
    if (hState.traceIdx >= items.length || hState.traceIdx < 0) hState.traceIdx = 0;
    var cur = items[hState.traceIdx];
    var groups = '<button class="chip ' + (hState.traceGroup === 'gah' ? 'active' : '') + '" data-tgroup="gah">가~하</button>' +
      [1, 2, 3].map(function (n) {
        return '<button class="chip ' + (hState.traceGroup === 'l' + n ? 'active' : '') + '" data-tgroup="l' + n + '">' + n + '단계</button>';
      }).join('');
    var strip = items.map(function (it, i) {
      return '<button class="chip ' + (i === hState.traceIdx ? 'active' : '') + '" data-tidx="' + i + '" style="min-width:58px;justify-content:center;' + (it.length > 1 ? 'font-size:19px' : 'font-size:24px') + '">' + esc(it) + '</button>';
    }).join('');
    body.innerHTML =
      '<div class="chips scroll" role="group" aria-label="따라쓰기 단계 고르기">' + groups + '</div>' +
      '<div class="chips scroll" aria-label="따라 쓸 글자 고르기">' + strip + '</div>' +
      '<div class="panel">' +
        '<div class="stage-bar"><span>따라쓰기 <b>' + esc(cur) + '</b></span><span>' + (hState.traceIdx + 1) + ' / ' + items.length + '</span></div>' +
        '<div class="trace-board" id="traceBoard">' +
          '<canvas id="traceGuide" width="900" height="430" aria-hidden="true"></canvas>' +
          '<canvas id="traceInk" width="900" height="430" aria-label="손가락으로 글씨를 따라 쓰는 곳"></canvas>' +
        '</div>' +
        '<div class="trace-tools">' +
          '<button class="btn soft small" data-trace-say>🔊 들어보기</button>' +
          '<button class="btn ghost small" data-trace-clear>🧽 지우기</button>' +
          '<button class="btn primary" data-trace-done>⭐ 다 썼어요</button>' +
          '<button class="btn green" data-trace-next>다음 ➡</button>' +
        '</div>' +
      '</div>';
    initTraceCanvas(cur);
  }

  function drawTraceGuide(text) {
    var g = $('#traceGuide'); if (!g) return;
    g.dataset.text = text;
    var c = g.getContext('2d'); if (!c) return;
    var W = g.width, H = g.height;
    c.clearRect(0, 0, W, H);
    // 연습장 가운데 점선
    c.save();
    c.strokeStyle = '#EFE3CF'; c.lineWidth = 3; c.setLineDash([14, 12]);
    c.beginPath(); c.moveTo(56, H * 0.5); c.lineTo(W - 56, H * 0.5); c.stroke();
    c.restore();
    // 작은 안내 글씨
    c.save();
    c.font = '600 26px Gaegu, Jua, sans-serif';
    c.fillStyle = '#CDBBA2';
    c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('손가락으로 따라 써 봐!', 28, 18);
    c.restore();

    var chars = Array.from(text);
    var fam = 'Jua, Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
    var size = chars.length === 1 ? Math.min(H * 0.72, 300) : Math.min(H * 0.62, 270);
    c.font = size + 'px ' + fam;
    var gap = size * 0.16;
    var widths = chars.map(function (ch) { return c.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * (chars.length - 1);
    var maxW = W - 110;
    if (total > maxW) {
      var k = maxW / total;
      size *= k; gap *= k;
      c.font = size + 'px ' + fam;
      widths = chars.map(function (ch) { return c.measureText(ch).width; });
      total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * (chars.length - 1);
    }
    var x = (W - total) / 2;
    var y = H * 0.53;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    chars.forEach(function (ch, i) {
      var cx = x + widths[i] / 2;
      c.save();
      c.fillStyle = 'rgba(242, 132, 43, 0.11)';
      c.fillText(ch, cx, y);
      c.lineWidth = Math.max(3, size * 0.02);
      c.strokeStyle = 'rgba(201, 132, 60, 0.6)';
      c.setLineDash([10, 10]);
      c.lineJoin = 'round';
      c.strokeText(ch, cx, y);
      c.restore();
      x += widths[i] + gap;
    });
  }

  function initTraceCanvas(text) {
    var ink = $('#traceInk'), guide = $('#traceGuide');
    if (!ink || !guide) return;
    hState.traceDirty = false;
    drawTraceGuide(text);
    if (document.fonts && document.fonts.load) {
      try {
        document.fonts.load('300px Jua').then(function () {
          var g2 = $('#traceGuide');
          if (g2 && g2.dataset.text === text && state.screen === 'hangul' && hState.tab === 'trace') drawTraceGuide(text);
        }).catch(function () { });
      } catch (e) { /* 무시 */ }
    }
    var ctx = ink.getContext('2d'); if (!ctx) return;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#F2842B'; ctx.lineWidth = 14;
    var drawing = false, last = null;
    function pt(e) {
      var r = ink.getBoundingClientRect();
      return { x: (e.clientX - r.left) * ink.width / r.width, y: (e.clientY - r.top) * ink.height / r.height };
    }
    ink.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { ink.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
      drawing = true; hState.traceDirty = true;
      last = pt(e);
      ctx.beginPath(); ctx.fillStyle = '#F2842B';
      ctx.arc(last.x, last.y, 7, 0, Math.PI * 2); ctx.fill();
    });
    ink.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      e.preventDefault();
      var p = pt(e);
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      last = p;
    });
    function end() { drawing = false; }
    ink.addEventListener('pointerup', end);
    ink.addEventListener('pointercancel', end);
    ink.addEventListener('pointerleave', function () { /* 캡처 중이라 계속 그림 */ });
  }

  function clearTraceInk() {
    var ink = $('#traceInk'); if (!ink) return;
    var ctx = ink.getContext('2d'); if (ctx) ctx.clearRect(0, 0, ink.width, ink.height);
    hState.traceDirty = false;
  }

  // --- 소리 퀴즈 ---
  function startHangulQuiz() {
    var pool = shuffle(WORD_NAMES).slice(0, 10);
    var qs = pool.map(function (w) {
      var others = shuffle(WORD_NAMES.filter(function (x) { return x !== w; })).slice(0, 3);
      return { w: w, options: shuffle([w].concat(others)) };
    });
    hState.quiz = { phase: 'play', qs: qs, idx: 0, score: 0, locked: false };
    var qRef = hState.quiz;
    renderHangulQuiz($('#hangulBody'));
    setTimeout(function () {
      if (state.screen === 'hangul' && hState.tab === 'quiz' && hState.quiz === qRef && qRef.phase === 'play') speakQuizWord();
    }, 420);
  }
  function speakQuizWord() {
    if (!hState.quiz || hState.quiz.phase !== 'play') return;
    var q = hState.quiz.qs[hState.quiz.idx];
    if (!q) return;
    var ok = speak(q.w, { rate: 0.66 });
    var b = $('#hangulBody .speaker-btn');
    if (b) {
      b.classList.add('ringing');
      setTimeout(function () { b.classList.remove('ringing'); }, ok ? 1500 : 600);
    }
  }
  function renderHangulQuiz(body) {
    var q = hState.quiz;
    if (!q || q.phase === 'intro') {
      var best = store.num('ce_hangul_quiz_best', 0);
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS['토끼'] + '</div>' +
          '<h3 class="result-title">소리 퀴즈 10문제</h3>' +
          '<p class="result-sub">들려주는 낱말과 같은 그림을 찾아보세요!<br>' +
            (best ? '지금까지 가장 많이 맞힌 개수: ⭐ ' + best + ' / 10' : '한 문제 맞힐 때마다 별을 하나씩 줘요.') + '</p>' +
          '<div class="result-acts"><button class="btn primary" data-quiz-start>👂 퀴즈 시작!</button></div>' +
        '</div>';
      return;
    }
    if (q.phase === 'done') {
      var bestDone = store.num('ce_hangul_quiz_best', q.score);
      var starsHtml = '';
      for (var i = 0; i < 10; i++) {
        starsHtml += '<span class="ico" style="opacity:' + (i < q.score ? 1 : 0.2) + ';animation:pop .4s backwards;animation-delay:' + (i * 0.05) + 's">' + ICONS['별'] + '</span>';
      }
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS[q.score >= 8 ? '토끼' : '강아지'] + '</div>' +
          '<h3 class="result-title">10문제 중 ' + q.score + '개 맞혔어요!</h3>' +
          '<div class="result-stars">' + starsHtml + '</div>' +
          '<p class="result-sub">가장 많이 맞힌 기록: ⭐ ' + bestDone + ' / 10</p>' +
          '<div class="result-acts">' +
            '<button class="btn primary" data-quiz-again>🔄 다시 도전</button>' +
            '<button class="btn soft" data-go-trace>✏️ 따라쓰기 하러 가기</button>' +
          '</div>' +
        '</div>';
      return;
    }
    var cur = q.qs[q.idx];
    var dots = '';
    for (var d = 0; d < q.qs.length; d++) {
      dots += '<span class="dot ' + (d < q.idx ? 'on' : '') + (d === q.idx ? ' now' : '') + '"></span>';
    }
    body.innerHTML =
      '<div class="quiz-top"><span>문제 <b>' + (q.idx + 1) + '</b> / 10</span><span>⭐ <b>' + q.score + '</b></span></div>' +
      '<div class="dots" style="margin-bottom:12px" aria-hidden="true">' + dots + '</div>' +
      '<div class="panel" id="quizPanel" data-answer="' + esc(cur.w) + '">' +
        '<div class="listen-box">' +
          '<button class="speaker-btn" data-quiz-say aria-label="낱말 다시 듣기">🔊</button>' +
          '<div class="listen-text">잘 듣고!<br>같은 그림을 콕 눌러 봐</div>' +
        '</div>' +
        '<div class="quiz-opts">' +
          cur.options.map(function (o) {
            return '<button class="q-opt" data-opt="' + esc(o) + '" aria-label="' + esc(o) + '">' +
              '<span class="ico qo-ico">' + ICONS[o] + '</span><span class="qo-name">' + esc(o) + '</span></button>';
          }).join('') +
        '</div>' +
      '</div>';
  }
  function onQuizOpt(btn) {
    var q = hState.quiz;
    if (!q || q.phase !== 'play' || q.locked) return;
    var cur = q.qs[q.idx];
    var pick = btn.dataset.opt;
    if (pick === cur.w) {
      q.locked = true;
      btn.classList.add('correct');
      q.score++;
      addStar('hangul', 1);
      sfx.correct();
      speak(cur.w + '! 정답이야!', { rate: 0.8 });
      // 진행 점은 다음 문제로 넘어갈 때 갱신돼요
      setTimeout(function () {
        if (hState.quiz !== q) return;
        q.idx++; q.locked = false;
        var visible = state.screen === 'hangul' && hState.tab === 'quiz';
        if (q.idx >= q.qs.length) finishHangulQuiz(visible);
        else if (visible) {
          renderHangulQuiz($('#hangulBody'));
          setTimeout(function () {
            if (hState.quiz === q && q.phase === 'play' && state.screen === 'hangul' && hState.tab === 'quiz') speakQuizWord();
          }, 380);
        }
      }, 1150);
    } else {
      btn.classList.add('wrong');
      btn.disabled = true;
      sfx.wrong();
      setTimeout(function () {
        if (hState.quiz === q && state.screen === 'hangul' && hState.tab === 'quiz') speak('다시 한번 잘 들어볼까?', { rate: 0.9 });
      }, 300);
      setTimeout(function () {
        if (hState.quiz === q && q.phase === 'play' && state.screen === 'hangul' && hState.tab === 'quiz') speakQuizWord();
      }, 1650);
    }
  }
  function finishHangulQuiz(visible) {
    var q = hState.quiz; if (!q) return;
    q.phase = 'done';
    var best = store.num('ce_hangul_quiz_best', 0);
    if (q.score > best) store.set('ce_hangul_quiz_best', q.score);
    if (visible === false) return;   // 다른 화면에 있는 동안에는 소리를 내지 않아요 (다시 들어오면 결과 화면이 보여요)
    if (q.score >= 8) {
      confetti($('#hangulBody'));
      sfx.fanfare();
      setTimeout(function () {
        if (state.screen === 'hangul' && hState.tab === 'quiz' && hState.quiz === q) speak('와! ' + q.score + '개나 맞혔어요! 정말 대단해!', { rate: 0.88 });
      }, 240);
    } else {
      sfx.star();
      setTimeout(function () {
        if (state.screen === 'hangul' && hState.tab === 'quiz' && hState.quiz === q) speak(q.score + '개 맞혔어요! 잘했어! 한 번 더 해볼까?', { rate: 0.88 });
      }, 160);
    }
    renderHangulQuiz($('#hangulBody'));
  }

  // --- 한글 놀이터 클릭 처리 (한 번만 연결) ---
  var hangulBound = false;
  function bindHangul() {
    if (hangulBound) return; hangulBound = true;
    var root = $('#scr-hangul');
    root.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-htab]'))) {
        sfx.tap(); hState.tab = t.dataset.htab; stopSpeak();
        if (hState.tab === 'quiz') hState.quiz = hState.quiz || null;
        renderHangul(); return;
      }
      if ((t = e.target.closest('[data-hlv]'))) {
        sfx.tap(); hState.level = parseInt(t.dataset.hlv, 10);
        hState.featured = wordsOfLevel(hState.level)[0]; stopSpeak();
        renderHangul(); return;
      }
      if ((t = e.target.closest('[data-word]'))) { selectWord(t.dataset.word); return; }
      if ((t = e.target.closest('[data-say]'))) { sfx.pop(); speak(t.dataset.say, { rate: 0.7 }); pulse(t); return; }
      if ((t = e.target.closest('[data-trace-word]'))) {
        sfx.tap(); stopSpeak();
        var w = t.dataset.traceWord;
        var lvl = 1; WORDS.forEach(function (x) { if (x.w === w) lvl = x.lvl; });
        hState.tab = 'trace'; hState.traceGroup = 'l' + lvl;
        var idx = wordsOfLevel(lvl).indexOf(w); hState.traceIdx = idx < 0 ? 0 : idx;
        renderHangul(); return;
      }
      if ((t = e.target.closest('[data-tgroup]'))) {
        sfx.tap(); stopSpeak(); hState.traceGroup = t.dataset.tgroup; hState.traceIdx = 0; renderHangul(); return;
      }
      if ((t = e.target.closest('[data-tidx]'))) {
        sfx.tap(); stopSpeak(); hState.traceIdx = parseInt(t.dataset.tidx, 10); renderHangul(); return;
      }
      if ((t = e.target.closest('[data-trace-say]'))) {
        sfx.pop();
        var items = traceItems(hState.traceGroup); var cur = items[hState.traceIdx];
        speak(cur, { rate: 0.68 }); return;
      }
      if ((t = e.target.closest('[data-trace-clear]'))) {
        sfx.pop(); clearTraceInk(); toast('지웠어요! 다시 써 볼까?', 1300); return;
      }
      if ((t = e.target.closest('[data-trace-done]'))) {
        if (!hState.traceDirty) { toast('먼저 손가락으로 글씨를 써 볼까?', 1500); speak('손가락으로 따라 써 봐!', { rate: 0.9 }); return; }
        sfx.fanfare(); addStar('hangul', 1);
        var its = traceItems(hState.traceGroup); var word = its[hState.traceIdx];
        store.set('ce_trace_' + word, '1');
        confetti($('#traceBoard'));
        speak(word + ' 잘 썼어요! 정말 멋져!', { rate: 0.88 });
        toast('잘 썼어요! ⭐ +1', 1800);
        hState.traceDirty = false;
        return;
      }
      if ((t = e.target.closest('[data-trace-next]'))) {
        sfx.tap(); stopSpeak();
        var arr = traceItems(hState.traceGroup);
        hState.traceIdx = (hState.traceIdx + 1) % arr.length; renderHangul(); return;
      }
      if (e.target.closest('[data-quiz-start]') || e.target.closest('[data-quiz-again]')) {
        sfx.pop(); startHangulQuiz(); return;
      }
      if (e.target.closest('[data-quiz-say]')) { sfx.pop(); speakQuizWord(); return; }
      if ((t = e.target.closest('[data-opt]'))) { if (t.dataset.opt) onQuizOpt(t); return; }
      if ((t = e.target.closest('[data-go-trace]'))) {
        sfx.tap(); stopSpeak(); hState.tab = 'trace'; renderHangul(); return;
      }
    });
  }

  register('hangul', {
    enter: function () { bindHangul(); renderHangul(); }
  });

  // ======================================================================
  // 05 두뇌 놀이터
  // ======================================================================
  var CAT_POOLS = {
    animal: ['토끼', '강아지', '고양이', '사자', '코끼리', '기린', '나비', '물고기', '게'],
    food: ['사과', '바나나', '딸기', '수박', '포도', '귤', '케이크', '우유', '빵', '아이스크림', '피자'],
    thing: ['자동차', '버스', '기차', '비행기', '배', '소방차', '집', '학교', '모자', '신발', '가방', '시계', '우산', '책', '연필', '공', '인형', '꽃', '나무', '해', '달', '별', '구름', '불', '물']
  };
  var ALL_ICON_POOL = CAT_POOLS.animal.concat(CAT_POOLS.food, CAT_POOLS.thing);
  function poolOf(name) {
    for (var k in CAT_POOLS) { if (CAT_POOLS[k].indexOf(name) !== -1) return k; }
    return 'thing';
  }

  var BRAIN_TABS = [
    { id: 'shadow', label: '그림자 짝짓기', emoji: '🌓' },
    { id: 'spot', label: '틀린 그림 찾기', emoji: '🔍' },
    { id: 'think', label: '생각 톡톡', emoji: '💡' }
  ];
  var SPOT_LEVELS = { 1: [0, 1, 2], 2: [2, 3, 4], 3: [3, 4, 5] };
  // x, y, s 는 그림판 너비에 대한 % (x·y는 가운데 기준, s는 그림 너비)
  var SPOT_SCENES = [
    {
      name: '풀밭',
      bg: 'linear-gradient(180deg,#CFEDFF 0%,#CFEDFF 36%,#C6EDD0 36%,#B4E4C1 100%)',
      items: [
        { icon: '해', x: 15, y: 13, s: 24, alt: ['tint:300', 'tint:310'] },
        { icon: '구름', x: 76, y: 11, s: 24 },
        { icon: '버섯', x: 89, y: 33, s: 14, alt: ['hide', 'swap:꽃'] },
        { icon: '나비', x: 25, y: 34, s: 14, alt: ['tint:200', 'hide'] },
        { icon: '나무', x: 82, y: 58, s: 26 },
        { icon: '토끼', x: 44, y: 60, s: 30 },
        { icon: '꽃', x: 12, y: 62, s: 18, alt: ['swap:별', 'hide'] },
        { icon: '딸기', x: 66, y: 86, s: 14, alt: ['hide', 'tint:90'] }
      ]
    },
    {
      name: '바닷속',
      bg: 'linear-gradient(180deg,#8FD4F7 0%,#B9E6FA 48%,#E4F7FF 100%)',
      items: [
        { icon: '물', x: 50, y: 9, s: 11 },
        { icon: '물', x: 36, y: 26, s: 8 },
        { icon: '물', x: 88, y: 30, s: 8 },
        { icon: '물고기', x: 22, y: 28, s: 22, alt: ['tint:160', 'hide'] },
        { icon: '물고기', x: 72, y: 22, s: 18, alt: ['tint:250', 'swap:조개'] },
        { icon: '게', x: 15, y: 64, s: 18, alt: ['swap:불가사리', 'hide'] },
        { icon: '조개', x: 46, y: 82, s: 18, alt: ['hide', 'tint:260'] },
        { icon: '불가사리', x: 82, y: 64, s: 18, alt: ['tint:180', 'swap:물고기'] }
      ]
    },
    {
      name: '과수원',
      bg: 'linear-gradient(180deg,#FFF0C4 0%,#FFE9C9 34%,#CFEDBE 34%,#B8E2A5 100%)',
      items: [
        { icon: '해', x: 85, y: 11, s: 20, alt: ['tint:290'] },
        { icon: '사과', x: 52, y: 18, s: 15, alt: ['hide', 'tint:100'] },
        { icon: '바나나', x: 77, y: 33, s: 16, alt: ['swap:귤', 'hide'] },
        { icon: '나비', x: 50, y: 43, s: 13, alt: ['hide', 'tint:200'] },
        { icon: '나무', x: 18, y: 53, s: 30 },
        { icon: '꽃', x: 80, y: 74, s: 18, alt: ['swap:나비', 'hide'] },
        { icon: '딸기', x: 51, y: 76, s: 16, alt: ['swap:사과', 'hide'] },
        { icon: '토끼', x: 25, y: 88, s: 20, alt: ['swap:강아지', 'hide'] }
      ]
    },
    {
      name: '밤하늘',
      bg: 'linear-gradient(180deg,#2C2A5E 0%,#443E7C 58%,#5B5496 100%)',
      items: [
        { icon: '달', x: 18, y: 15, s: 24, alt: ['tint:40'] },
        { icon: '별', x: 48, y: 12, s: 11 },
        { icon: '별', x: 68, y: 26, s: 12, alt: ['tint:120'] },
        { icon: '별', x: 86, y: 14, s: 10 },
        { icon: '로켓', x: 54, y: 46, s: 22, alt: ['hide', 'swap:비행기'] },
        { icon: '집', x: 19, y: 68, s: 26, alt: ['tint:150'] },
        { icon: '구름', x: 43, y: 78, s: 24, alt: ['hide', 'swap:해'] },
        { icon: '고양이', x: 81, y: 68, s: 18, alt: ['swap:강아지', 'hide'] }
      ]
    },
    {
      name: '눈사람 마을',
      bg: 'linear-gradient(180deg,#CFE9FF 0%,#E8F5FF 52%,#FFFFFF 100%)',
      items: [
        { icon: '구름', x: 75, y: 12, s: 24, alt: ['hide'] },
        { icon: '별', x: 50, y: 18, s: 12, alt: ['tint:260'] },
        { icon: '새', x: 56, y: 38, s: 14, alt: ['swap:나비', 'hide'] },
        { icon: '눈사람', x: 26, y: 56, s: 30, alt: ['swap:토끼', 'hide'] },
        { icon: '나무', x: 81, y: 54, s: 26, alt: ['tint:100', 'swap:집'] },
        { icon: '모자', x: 62, y: 78, s: 16, alt: ['swap:별', 'hide'] },
        { icon: '토끼', x: 16, y: 88, s: 16, alt: ['hide', 'swap:곰'] }
      ]
    },
    {
      name: '장난감 방',
      bg: 'linear-gradient(180deg,#FFF2DC 0%,#FFE6C2 100%)',
      items: [
        { icon: '시계', x: 50, y: 14, s: 14, alt: ['hide'] },
        { icon: '공', x: 19, y: 27, s: 22, alt: ['tint:150', 'hide'] },
        { icon: '인형', x: 72, y: 36, s: 26, alt: ['swap:곰', 'hide'] },
        { icon: '책', x: 15, y: 54, s: 16, alt: ['hide', 'swap:별'] },
        { icon: '우산', x: 82, y: 72, s: 18, alt: ['hide', 'swap:꽃'] },
        { icon: '자동차', x: 27, y: 74, s: 24, alt: ['swap:기차', 'hide'] },
        { icon: '연필', x: 54, y: 88, s: 14, alt: ['tint:200'] }
      ]
    }
  ];

  var bState = {
    game: 'shadow', level: 1,
    shadow: { stage: 0, total: 6, q: null, locked: false },
    spot: { stage: 0, total: 3, tpls: null, stageData: null },
    think: { stage: 0, total: 8, qs: null, locked: false }
  };
  var spotTimer = null;

  function renderBrainSeg() {
    var seg = $('#brainSeg'); if (!seg) return;
    seg.innerHTML = BRAIN_TABS.map(function (t) {
      var on = bState.game === t.id;
      return '<button class="seg-btn ' + (on ? 'active' : '') + '" role="tab" aria-selected="' + on + '" data-btab="' + t.id + '"><span class="seg-emoji" aria-hidden="true">' + t.emoji + '</span>' + t.label + '</button>';
    }).join('');
  }
  function renderBrainLevels() {
    var host = $('#brainLevels'); if (!host) return;
    host.innerHTML = [1, 2, 3].map(function (n) {
      return '<button class="chip ' + (bState.level === n ? 'active' : '') + '" data-blv="' + n + '">' + n + '단계 <span class="chip-sub">' + (n === 1 ? '쉬움' : n === 2 ? '보통' : '도전') + '</span></button>';
    }).join('');
  }
  function resetBrainLevel() {
    clearTimeout(spotTimer);
    bState.shadow = { stage: 0, total: 6, q: null, locked: false };
    bState.spot = { stage: 0, total: 3, tpls: null, stageData: null };
    bState.think = { stage: 0, total: 8, qs: null, locked: false };
  }
  function renderBrain() {
    if (state.screen !== 'brain') return;
    renderBrainSeg(); renderBrainLevels();
    var body = $('#brainBody'); if (!body) return;
    if (bState.game === 'shadow') renderBrainShadow(body);
    else if (bState.game === 'spot') renderBrainSpot(body);
    else renderBrainThink(body);
  }

  // --- 그림자 짝짓기 ---
  function makeShadowQ(level) {
    var target = rnd(ALL_ICON_POOL);
    var n = level === 1 ? 3 : 4;
    var tp = poolOf(target);
    var cands;
    if (level === 1) cands = ALL_ICON_POOL.filter(function (x) { return poolOf(x) !== tp; });
    else if (level === 2) cands = ALL_ICON_POOL.filter(function (x) { return x !== target; });
    else {
      cands = ALL_ICON_POOL.filter(function (x) { return x !== target && poolOf(x) === tp; });
      if (cands.length < n - 1) cands = ALL_ICON_POOL.filter(function (x) { return x !== target; });
    }
    var dist = pickN(cands, n - 1);
    return { target: target, options: shuffle([target].concat(dist)) };
  }
  function renderBrainShadow(body) {
    var st = bState.shadow;
    if (st.stage >= st.total) {
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS['고양이'] + '</div>' +
          '<h3 class="result-title">그림자 짝짓기 ' + st.total + '판을 모두 맞혔어요!</h3>' +
          '<p class="result-sub">눈썰미가 정말 좋은데?</p>' +
          '<div class="result-acts"><button class="btn primary" data-restart-shadow>🔄 한 번 더</button></div>' +
        '</div>';
      return;
    }
    if (!st.q) st.q = makeShadowQ(bState.level);
    var q = st.q;
    body.innerHTML =
      '<div class="panel">' +
        '<div class="stage-bar"><span>그림자 짝짓기 <b>' + (st.stage + 1) + '</b> / ' + st.total + '</span><div class="dots" aria-hidden="true">' + dotsHtml(st.total, st.stage) + '</div></div>' +
        '<p class="prompt">컬러 그림과 똑같은 그림자를 찾아봐!</p>' +
        '<div class="shadow-target" id="shadowTarget">' + ICONS[q.target] + '</div>' +
        '<div class="shadow-opts ' + (q.options.length === 4 ? 'cols-4' : '') + '" data-answer="' + esc(q.target) + '">' +
          q.options.map(function (o) {
            return '<button class="shadow-opt" data-shadow-opt="' + esc(o) + '" aria-label="그림자 ' + esc(o) + '">' + ICONS[o] + '</button>';
          }).join('') +
        '</div>' +
      '</div>';
  }
  function onShadowOpt(btn) {
    var st = bState.shadow; if (!st.q || st.locked) return;
    var pick = btn.dataset.shadowOpt;
    if (pick === st.q.target) {
      st.locked = true;
      btn.classList.add('correct');
      addStar('brain', 1); sfx.correct();
      var bestKey = 'ce_shadow_best_L' + bState.level;
      store.set(bestKey, Math.max(store.num(bestKey, 0), st.stage + 1));
      if (st.stage + 1 >= st.total) {
        addStar('brain', 2); sfx.fanfare(); confetti($('#brainBody'));
        speak('그림자 짝짓기 다 했어요! 정말 대단해!', { rate: 0.9 });
      } else {
        speak(['찾았다! 정답!', '맞았어! 멋지다!', '정확해!'][Math.floor(Math.random() * 3)], { rate: 0.95 });
      }
      setTimeout(function () {
        if (bState.shadow !== st) return;
        st.stage++; st.q = null; st.locked = false;
        if (state.screen === 'brain' && bState.game === 'shadow') renderBrain();
      }, 850);
    } else {
      btn.classList.add('wrong'); sfx.wrong();
      setTimeout(function () { btn.classList.remove('wrong'); }, 480);
    }
  }

  // --- 틀린 그림 찾기 ---
  function startSpotLevel() {
    clearTimeout(spotTimer);
    bState.spot = { stage: 0, total: 3, tpls: (SPOT_LEVELS[bState.level] || SPOT_LEVELS[1]).slice(), stageData: null };
    makeSpotStage();
  }
  function makeSpotStage() {
    var st = bState.spot;
    var tplIdx = st.tpls[st.stage % st.tpls.length];
    var tpl = SPOT_SCENES[tplIdx];
    var cands = [];
    tpl.items.forEach(function (it, i) { if (it.alt && it.alt.length) cands.push(i); });
    var chosen = pickN(cands, 3);
    var diffs = chosen.map(function (idx) {
      var raw = rnd(tpl.items[idx].alt);
      var parts = raw.split(':');
      return { idx: idx, kind: parts[0], arg: parts[1] || '' };
    });
    st.stageData = { tplIdx: tplIdx, diffs: diffs, found: [false, false, false], locked: false };
  }
  function renderBrainSpot(body) {
    var st = bState.spot;
    if (!st.tpls) startSpotLevel();
    if (st.stage >= st.total) {
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS['토끼'] + '</div>' +
          '<h3 class="result-title">틀린 그림 ' + st.total + '판을 모두 찾았어요!</h3>' +
          '<p class="result-sub">작은 차이도 잘도 찾아냈구나!</p>' +
          '<div class="result-acts"><button class="btn primary" data-restart-spot>🔄 한 번 더</button></div>' +
        '</div>';
      return;
    }
    if (!st.stageData) makeSpotStage();
    var sd = st.stageData;
    var tpl = SPOT_SCENES[sd.tplIdx];
    var foundCount = sd.found.filter(Boolean).length;
    function panel(side) {
      var itemsHtml = tpl.items.map(function (it, i) {
        var diff = null;
        for (var k = 0; k < sd.diffs.length; k++) { if (sd.diffs[k].idx === i) { diff = sd.diffs[k]; break; } }
        var shownIcon = it.icon, extra = '';
        if (side === 'B' && diff) {
          if (diff.kind === 'hide') return '';
          if (diff.kind === 'swap') shownIcon = diff.arg;
          if (diff.kind === 'tint') extra = 'filter:hue-rotate(' + diff.arg + 'deg) saturate(1.25);';
        }
        return '<span class="scene-item" style="left:' + it.x + '%;top:' + it.y + '%;width:' + it.s + '%;' + extra + '">' + (ICONS[shownIcon] || '') + '</span>';
      }).join('');
      var hotHtml = sd.diffs.map(function (diff, di) {
        var it = tpl.items[diff.idx];
        var w = Math.min(Math.max(it.s * 1.4, 11), 23);
        return '<button class="hot ' + (sd.found[di] ? 'found' : '') + '" style="left:' + it.x + '%;top:' + it.y + '%;width:' + w + '%" data-hot="' + di + '" aria-label="다른 곳 ' + (di + 1) + '"' + (sd.found[di] ? ' disabled' : '') + '></button>';
      }).join('');
      return '<div class="spot-panel" data-side="' + side + '" style="background:' + tpl.bg + '">' + itemsHtml + hotHtml + '<span class="flash"></span></div>';
    }
    body.innerHTML =
      '<div class="panel">' +
        '<div class="stage-bar"><span>틀린 그림 찾기 <b>' + (st.stage + 1) + '</b> / ' + st.total + '</span><span>찾은 곳 <b>' + foundCount + '</b> / 3</span></div>' +
        '<p class="prompt">두 그림에서 다른 곳 <b>3군데</b>를 콕콕 찾아봐!</p>' +
        '<div class="spot-panels" id="spotPanels" data-answer="' + esc(sd.diffs.map(function (x) { return tpl.items[x.idx].icon; }).join(',')) + '">' + panel('A') + panel('B') + '</div>' +
        '<div class="trace-tools" style="margin-top:14px">' +
          '<button class="btn green" data-next-spot' + (foundCount === 3 ? '' : ' hidden') + '>다음 그림 ➡</button>' +
        '</div>' +
      '</div>';
  }
  function onSpotHot(btn) {
    var st = bState.spot, sd = st && st.stageData;
    if (!sd || sd.locked) return;
    var di = parseInt(btn.dataset.hot, 10);
    if (sd.found[di]) return;
    sd.found[di] = true;
    addStar('brain', 1); sfx.correct();
    $$('#scr-brain .hot[data-hot="' + di + '"]').forEach(function (h) { h.classList.add('found'); h.disabled = true; });
    $$('#scr-brain .spot-panel .flash').forEach(function (f) { f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); });
    var n = sd.found.filter(Boolean).length;
    var bar = $('#scr-brain .stage-bar span:last-child b'); if (bar) bar.textContent = n;
    if (n >= 3) {
      sd.locked = true;
      addStar('brain', 1);
      var anchor = $('#spotPanels');
      confetti(anchor);
      sfx.fanfare();
      speak('세 군데를 모두 찾았어요! 정말 눈썰미가 좋은데?', { rate: 0.9 });
      var next = $('#scr-brain [data-next-spot]'); if (next) next.hidden = false;
      store.set('ce_spot_best_L' + bState.level, st.total);
      clearTimeout(spotTimer);
      spotTimer = setTimeout(function () {
        if (state.screen === 'brain' && bState.game === 'spot' && bState.spot === st && st.stageData === sd && sd.locked) nextSpotStage();
      }, 2300);
    } else {
      speak(n === 1 ? '찾았다! 하나!' : '또 찾았다! 둘!', { rate: 0.95 });
    }
  }
  function nextSpotStage() {
    clearTimeout(spotTimer);
    var st = bState.spot; if (!st) return;
    st.stage++;
    if (st.stage >= st.total) {
      addStar('brain', 2); sfx.fanfare(); confetti($('#brainBody'));
      speak('틀린 그림을 모두 찾았어요! 정말 대단해!', { rate: 0.9 });
      st.stageData = null;
    } else {
      makeSpotStage();
    }
    if (state.screen === 'brain' && bState.game === 'spot') renderBrain();
  }

  // --- 생각 톡톡 ---
  function makePatternQ(level) {
    var three = pickN(ALL_ICON_POOL, 3);
    var a = three[0], b = three[1], c = three[2];
    if (level === 1) {
      var start = rnd([a, b]);
      var other = start === a ? b : a;
      return { type: 'pattern', prompt: '다음엔 누가 올까?', seq: [start, other, start, other, start], answer: other, options: shuffle([start, other]) };
    }
    if (level === 2) {
      var o2 = shuffle([a, b, c]);
      return { type: 'pattern', prompt: '규칙을 보고, 다음엔 누가 올까?', seq: [o2[0], o2[1], o2[2], o2[0], o2[1]], answer: o2[2], options: shuffle([o2[0], o2[1], o2[2]]) };
    }
    var o3 = shuffle([a, b, c]);
    return { type: 'pattern', prompt: '규칙을 보고, 다음엔 누가 올까?', seq: [o3[0], o3[0], o3[1], o3[1], o3[0], o3[0]], answer: o3[1], options: shuffle([o3[0], o3[1], o3[2]]) };
  }
  function makeOddQ(level) {
    var base, odd, filter = '';
    if (level === 1) {
      var pa = rnd(['animal', 'food']);
      var pb = pa === 'animal' ? 'food' : 'animal';
      base = rnd(CAT_POOLS[pa]); odd = rnd(CAT_POOLS[pb]);
    } else if (level === 2) {
      var pool = rnd(Object.keys(CAT_POOLS));
      var two = pickN(CAT_POOLS[pool], 2);
      base = two[0]; odd = two[1];
    } else {
      base = rnd(ALL_ICON_POOL); odd = base;
      filter = 'filter:hue-rotate(' + rnd([80, 150, 230, 310]) + 'deg) saturate(1.5);';
    }
    var oddIdx = Math.floor(Math.random() * 4);
    var items = [];
    for (var i = 0; i < 4; i++) items.push(i === oddIdx ? { icon: odd, style: filter } : { icon: base, style: '' });
    return { type: 'odd', prompt: '혼자 다른 친구를 찾아봐!', items: items, answerIdx: oddIdx };
  }
  function makeCountQ(level) {
    var iconName = rnd(CAT_POOLS.food.concat(CAT_POOLS.animal));
    var range = level === 1 ? [1, 4] : level === 2 ? [3, 7] : [5, 9];
    var n = range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1));
    var opts = [n];
    var guard = 0;
    while (opts.length < 3 && guard < 40) {
      guard++;
      var cand = n + rnd([-2, -1, 1, 2]);
      if (cand >= 1 && cand <= 10 && opts.indexOf(cand) === -1) opts.push(cand);
    }
    return { type: 'count', prompt: '몇 개일까요?', icon: iconName, count: n, options: shuffle(opts) };
  }
  function makeThinkQuestions(level) {
    var qs = [];
    for (var i = 0; i < 3; i++) qs.push(makePatternQ(level));
    for (var j = 0; j < 3; j++) qs.push(makeOddQ(level));
    for (var k = 0; k < 2; k++) qs.push(makeCountQ(level));
    return shuffle(qs);
  }
  function renderBrainThink(body) {
    var st = bState.think;
    if (!st.qs) st.qs = makeThinkQuestions(bState.level);
    if (st.stage >= st.total) {
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS['사자'] + '</div>' +
          '<h3 class="result-title">생각 톡톡 ' + st.total + '문제를 모두 풀었어요!</h3>' +
          '<p class="result-sub">정말 똑똑한 채은이구나!</p>' +
          '<div class="result-acts"><button class="btn primary" data-restart-think>🔄 한 번 더</button></div>' +
        '</div>';
      return;
    }
    var q = st.qs[st.stage];
    var inner = '';
    if (q.type === 'pattern') {
      inner =
        '<div class="pattern-row">' +
          q.seq.map(function (x) { return '<span class="pat-item">' + ICONS[x] + '</span>'; }).join('<span class="pat-arrow" aria-hidden="true">›</span>') +
          '<span class="pat-arrow" aria-hidden="true">›</span><span class="pat-item q-mark">?</span>' +
        '</div>' +
        '<div class="think-opts">' +
          q.options.map(function (o) { return '<button class="think-opt" data-think-opt="p:' + esc(o) + '" aria-label="' + esc(o) + '">' + ICONS[o] + '</button>'; }).join('') +
        '</div>';
    } else if (q.type === 'odd') {
      inner =
        '<div class="odd-grid">' +
          q.items.map(function (it, i) {
            return '<button class="odd-item" data-think-opt="o:' + i + '"><span class="ico" style="width:100%;height:100%;' + it.style + '">' + ICONS[it.icon] + '</span></button>';
          }).join('') +
        '</div>';
    } else {
      var iconsHtml = '';
      for (var i = 0; i < q.count; i++) {
        iconsHtml += '<span class="ci" style="animation-delay:' + (i * 0.05) + 's">' + ICONS[q.icon] + '</span>';
      }
      inner =
        '<div class="count-icons" aria-label="그림 ' + q.count + '개">' + iconsHtml + '</div>' +
        '<div class="think-opts">' +
          q.options.map(function (n) {
            var dots = ''; for (var d = 0; d < n; d++) dots += '<i></i>';
            return '<button class="count-opt" data-think-opt="c:' + n + '" aria-label="' + n + '개"><span class="co-num">' + n + '</span><span class="co-dots">' + dots + '</span></button>';
          }).join('') +
        '</div>';
    }
    body.innerHTML =
      '<div class="panel">' +
        '<div class="stage-bar"><span>생각 톡톡 <b>' + (st.stage + 1) + '</b> / ' + st.total + '</span><div class="dots" aria-hidden="true">' + dotsHtml(st.total, st.stage) + '</div></div>' +
        '<p class="prompt" style="margin-bottom:10px">' + esc(q.prompt) + '</p>' +
        '<div id="thinkArea" data-answer="' + esc(q.type === 'pattern' ? q.answer : q.type === 'odd' ? ('o:' + q.answerIdx) : ('c:' + q.count)) + '">' + inner + '</div>' +
      '</div>';
  }
  function onThinkOpt(btn) {
    var st = bState.think; if (!st.qs || st.locked) return;
    var q = st.qs[st.stage];
    var val = btn.dataset.thinkOpt || '';
    var ok = false;
    if (q.type === 'pattern') ok = (val === 'p:' + q.answer);
    else if (q.type === 'odd') ok = (val === 'o:' + q.answerIdx);
    else ok = (val === 'c:' + q.count);
    if (ok) {
      st.locked = true;
      btn.classList.add('correct');
      addStar('brain', 1); sfx.correct();
      speak(rnd(['정답! 정말 좋아!', '맞았어! 멋지다!', '와! 정답이야!', '최고야! 정답!']), { rate: 0.95 });
      var key = 'ce_think_best_L' + bState.level;
      store.set(key, Math.max(store.num(key, 0), st.stage + 1));
      setTimeout(function () {
        if (bState.think !== st) return;
        st.stage++; st.locked = false;
        var visible = state.screen === 'brain' && bState.game === 'think';
        if (st.stage >= st.total) {
          addStar('brain', 2);
          if (visible) { sfx.fanfare(); confetti($('#brainBody')); speak('생각 톡톡 ' + st.total + '문제를 다 풀었어요! 정말 똑똑해!', { rate: 0.9 }); }
        }
        if (visible) renderBrain();
      }, 950);
    } else {
      btn.classList.add('wrong'); sfx.wrong();
      speak('음, 다시 생각해 볼까?', { rate: 0.95 });
      setTimeout(function () { btn.classList.remove('wrong'); }, 480);
    }
  }

  var brainBound = false;
  function bindBrain() {
    if (brainBound) return; brainBound = true;
    var root = $('#scr-brain');
    root.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-btab]'))) {
        sfx.tap(); stopSpeak(); clearTimeout(spotTimer);
        bState.game = t.dataset.btab;
        if (bState.game === 'spot' && !bState.spot.tpls) startSpotLevel();
        renderBrain(); return;
      }
      if ((t = e.target.closest('[data-blv]'))) {
        sfx.tap(); stopSpeak(); bState.level = parseInt(t.dataset.blv, 10);
        resetBrainLevel();
        if (bState.game === 'spot') startSpotLevel();
        renderBrain(); return;
      }
      if ((t = e.target.closest('[data-shadow-opt]'))) { onShadowOpt(t); return; }
      if ((t = e.target.closest('[data-hot]'))) { onSpotHot(t); return; }
      if (e.target.closest('[data-next-spot]')) { sfx.pop(); nextSpotStage(); return; }
      if ((t = e.target.closest('[data-think-opt]'))) { onThinkOpt(t); return; }
      if (e.target.closest('[data-restart-shadow]')) { sfx.pop(); bState.shadow = { stage: 0, total: 6, q: null, locked: false }; renderBrain(); return; }
      if (e.target.closest('[data-restart-spot]')) { sfx.pop(); startSpotLevel(); renderBrain(); return; }
      if (e.target.closest('[data-restart-think]')) { sfx.pop(); bState.think = { stage: 0, total: 8, qs: null, locked: false }; renderBrain(); return; }
    });
  }

  register('brain', {
    enter: function () { bindBrain(); if (bState.game === 'spot' && !bState.spot.tpls) startSpotLevel(); renderBrain(); }
  });

  // ======================================================================
  // 내보내기 & 시작
  // ======================================================================
  window.CE = {
    $: $, $$: $$, esc: esc, icon: icon, shuffle: shuffle, rnd: rnd, pickN: pickN,
    store: store, state: state, sfx: sfx, speak: speak, stopSpeak: stopSpeak,
    toast: toast, confetti: confetti, addStar: addStar, refreshStars: refreshStars,
    showScreen: showScreen, register: register, HAS_SPEECH: HAS_SPEECH, speechInfo: speechInfo,
    WORDS: WORDS, WORD_NAMES: WORD_NAMES, wordsOfLevel: wordsOfLevel
  };

  document.addEventListener('DOMContentLoaded', function () {
    var brand = $('#brandRabbit'); if (brand) brand.innerHTML = ICONS['토끼'];
    var spi = $('#starPillIco'); if (spi) spi.innerHTML = ICONS['별'];
    var hsi = $('#heroStarIco'); if (hsi) hsi.innerHTML = ICONS['별'];
    var hs = $('#heroSun'); if (hs) hs.innerHTML = ICONS['해'];

    renderHome();
    updateSoundButton();
    refreshStars();

    document.addEventListener('click', function (e) {
      var t;
      if (e.target.closest('#btnHome') || e.target.closest('[data-home]')) {
        sfx.tap(); showScreen('home'); return;
      }
      if (e.target.closest('#btnSound')) { toggleSound(); return; }
      if ((t = e.target.closest('[data-open]'))) {
        sfx.pop(); showScreen(t.dataset.open); return;
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopSpeak();
    });

    showScreen('home');
  });
})();
