/* 채은이의 영어 놀이방 — 동작 로직
   · 소리: 사람 목소리 MP3(audio/manifest.js → window.CE_AUDIO)를 먼저 재생하고,
     오디오가 없는 문장만 Web Speech API(영어 en-US → 한국어 ko-KR 차례 읽기)로 폴백
   · 속도: 천천히(오디오 0.82x)/보통(1.0x) — audio.playbackRate에 반영
   · AudioContext(있을 때만): 챈트 멜로디 반주
   · localStorage: 항목별 키로 별·읽은 동화·퀴즈 기록 저장
   · 라우팅: 해시(#home, #opposites, #quiz, #books, #book/<id>, #songs) */
(function () {
  'use strict';

  const hasDOM = (typeof document !== 'undefined') && !!document.getElementById;
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  const wait = function (ms) { return new Promise(function (res) { setTimeout(res, ms); }); };

  /* ───────────── 저장 키 (항목별) ───────────── */
  const K = {
    opp: function (i) { return 'ce.opp.' + i; },            // '1' — 반대말 짝 들어봄 (별 1)
    book: function (id) { return 'ce.book.' + id; },        // '1' — 동화 끝까지 읽음 (별 3)
    bookPage: function (id) { return 'ce.bookpage.' + id; },// 마지막으로 본 쪽 (0부터)
    chant: function (id) { return 'ce.chant.' + id; },      // '1' — 챈트 끝까지 들음 (별 1)
    quizStar: 'ce.quiz.star',
    quizCorrect: 'ce.quiz.correct',
    quizWrong: 'ce.quiz.wrong',
    quizPlays: 'ce.quiz.plays',
    quizBest: 'ce.quiz.best',
    speed: 'ce.speed',      // 'slow' | 'normal'
    showKo: 'ce.showko',    // '1' | '0'
    melody: 'ce.melody'     // '1' | '0'
  };

  const memStore = {};
  function lsGet(key) {
    try {
      if (typeof localStorage !== 'undefined') {
        const v = localStorage.getItem(key);
        if (v !== null) return v;
      }
    } catch (e) {}
    return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : null;
  }
  function lsSet(key, value) {
    memStore[key] = String(value);
    try { if (typeof localStorage !== 'undefined') localStorage.setItem(key, String(value)); } catch (e) {}
  }
  function lsInt(key) {
    const n = parseInt(lsGet(key) || '0', 10);
    return isFinite(n) ? n : 0;
  }

  const state = {
    speed: lsGet(K.speed) === 'slow' ? 'slow' : 'normal',
    showKo: lsGet(K.showKo) !== '0',
    melody: lsGet(K.melody) !== '0',
    pairExample: null,
    quiz: null
  };
  const readerState = { id: null, page: 0, auto: false, autoToken: 0 };
  const songState = { id: CHANTS.length ? CHANTS[0].id : null, playing: false, line: -1, melodyHandle: null, token: 0 };
  let quizTimer = null;        // 다음 문제 자동 읽기 예약
  let quizRetryTimer = null;   // 오답 뒤 다시 듣기 예약

  function clearQuizTimers() {
    if (quizTimer) { clearTimeout(quizTimer); quizTimer = null; }
    if (quizRetryTimer) { clearTimeout(quizRetryTimer); quizRetryTimer = null; }
  }

  function rate() { return state.speed === 'slow' ? 0.7 : 1; }

  /* ───────────── 별 계산 ───────────── */
  function starsFromOpposites() {
    let n = 0;
    for (let i = 0; i < OPPOSITE_PAIRS.length; i++) if (lsGet(K.opp(i)) === '1') n++;
    return n;
  }
  function starsFromBooks() {
    let n = 0;
    for (let i = 0; i < BOOKS.length; i++) if (lsGet(K.book(BOOKS[i].id)) === '1') n += 3;
    return n;
  }
  function starsFromChants() {
    let n = 0;
    for (let i = 0; i < CHANTS.length; i++) if (lsGet(K.chant(CHANTS[i].id)) === '1') n++;
    return n;
  }
  function totalStars() {
    return starsFromOpposites() + lsInt(K.quizStar) + starsFromBooks() + starsFromChants();
  }

  /* ───────────── 소리: 사람 목소리 MP3 우선 재생 + Web Speech API 폴백 ───────────── */
  const Speech = (function () {
    const synth = (typeof window !== 'undefined' && window.speechSynthesis) ? window.speechSynthesis : null;
    const Utter = (typeof window !== 'undefined' && window.SpeechSynthesisUtterance) ? window.SpeechSynthesisUtterance : null;
    let voices = [];
    let seq = 0;

    /* 1) 사람 목소리 오디오 (audio/manifest.js → window.CE_AUDIO) */
    const audioMap = (typeof window !== 'undefined' && window.CE_AUDIO) ? window.CE_AUDIO : {};
    let audioEl = null;
    let audioDone = null;          // 지금 재생 중인 항목이 끝났을 때 부를 콜백
    let audioUnlocked = false;
    const preloaded = {};
    const preloadOrder = [];
    const SILENT_WAV = 'data:audio/mp3;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/84TAAAAAAAAAAAAASW5mbwAAAA8AAAAGAAADAABgYGBgYGBgYGBgYGBgYGBggICAgICAgICAgICAgICAgICgoKCgoKCgoKCgoKCgoKCgwMDAwMDAwMDAwMDAwMDAwMDg4ODg4ODg4ODg4ODg4ODg4P////////////////////8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAPAAAAAAAAAAwC8YS3PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/80TEAAAAA0gAAAAATEFNRTQuMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC7/80TEUwAAA0gAAAAAMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC7/80TEpgAAA0gAAAAAMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC7/80TErAAAA0gAAAAAMSAoYWxwaGEgMClVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80TErAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80TErAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=';

    function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
    function audioUrl(lang, text) {
      const l = String(lang || 'en-US');
      const g = audioMap[l] || audioMap[l.split('-')[0]] || null;
      if (!g) return null;
      const key = String(text);
      return hasOwn(g, key) ? g[key] : null;
    }
    function hasAudio() {
      for (const k in audioMap) { if (hasOwn(audioMap, k)) return true; }
      return false;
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
       무음으로 한 번 재생해 두면 같은 요소는 이후 타이머 속 재생(퀴즈 자동 읽기 등)도 허용된다. */
    function unlockAudio() {
      if (audioUnlocked || audioDone) return;
      const el = getAudioEl();
      if (!el) return;
      try { if (!el.paused && el.muted) return; } catch (e) {}
      try {
        el.muted = true;
        el.src = SILENT_WAV;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(function () { audioUnlocked = true; }).catch(function () {});
        } else {
          audioUnlocked = true;
        }
      } catch (e) {}
      setTimeout(function () {
        if (el && !audioDone && String(el.src || '').indexOf('data:') === 0) {
          try { el.pause(); } catch (e) {}
        }
      }, 140);
    }
    function preload(url) {
      if (!url || preloaded[url] || typeof Audio === 'undefined') return;
      try {
        const a = new Audio();
        a.preload = 'auto';
        a.src = url;
        preloaded[url] = a;
        preloadOrder.push(url);
        while (preloadOrder.length > 6) { delete preloaded[preloadOrder.shift()]; }
      } catch (e) {}
    }
    function stopAudio() {
      const el = audioEl;
      const d = audioDone;
      audioDone = null;
      if (el) {
        try { el.onended = null; el.onerror = null; el.onloadedmetadata = null; } catch (e) {}
        try { el.pause(); } catch (e) {}
        try { el.currentTime = 0; } catch (e) {}
      }
      if (d) { try { d(); } catch (e) {} }
    }
    function audioRate(r) {
      if (r == null) return 1;
      if (r <= 0.8) return 0.82;     // 천천히
      if (r < 0.985) return 0.95;    // 살짝 천천히(한국어 뜻 등)
      return 1;
    }
    function playAudioItem(url, rateValue, done, onFail) {
      const el = getAudioEl();
      if (!el) { onFail(); return; }
      let settled = false;
      const myDone = function () { finish(true); };
      const finish = function (ok) {
        if (settled) return;
        settled = true;
        if (audioDone === myDone) audioDone = null;
        try { el.onended = null; el.onerror = null; el.onloadedmetadata = null; } catch (e) {}
        if (ok) { try { done(); } catch (e) {} }
        else { try { onFail(); } catch (e) {} }
      };
      audioDone = myDone;
      try {
        el.muted = false;
        el.src = url;
        el.playbackRate = rateValue;
        el.onloadedmetadata = function () { try { el.playbackRate = rateValue; } catch (e) {} };
        el.onended = function () { finish(true); };
        el.onerror = function () { finish(false); };
        const p = el.play();
        if (p && typeof p.catch === 'function') p.catch(function () { finish(false); });
      } catch (e) { finish(false); }
    }

    /* 2) Web Speech API (오디오 파일이 없을 때의 폴백) */
    function loadVoices() {
      if (!synth) return;
      try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    }
    loadVoices();
    if (synth && typeof synth.addEventListener === 'function') {
      try { synth.addEventListener('voiceschanged', loadVoices); } catch (e) {}
    }

    function pickVoice(lang) {
      if (!voices.length) loadVoices();
      const l = String(lang || 'en-US').toLowerCase();
      const base = l.split('-')[0];
      let v = null;
      for (let i = 0; i < voices.length; i++) {
        if (String(voices[i].lang || '').toLowerCase() === l) { v = voices[i]; break; }
      }
      if (!v) {
        for (let i = 0; i < voices.length; i++) {
          if (String(voices[i].lang || '').toLowerCase().indexOf(base) === 0) { v = voices[i]; break; }
        }
      }
      return v || null;
    }

    function supported() { return !!(synth && Utter) || hasAudio(); }
    function stop() {
      seq++;
      stopAudio();
      if (synth) { try { synth.cancel(); } catch (e) {} }
    }

    function speakSynthItem(it, done) {
      let finished = false;
      const advance = function () {
        if (finished) return;
        finished = true;
        try { done(); } catch (e) {}
      };
      let u;
      try {
        u = new Utter(it.text);
        u.lang = it.lang || 'en-US';
        const v = pickVoice(u.lang);
        if (v) u.voice = v;
        u.rate = it.rate != null ? it.rate : 1;
        u.pitch = it.pitch != null ? it.pitch : 1;
        u.onend = advance;
        u.onerror = advance;
      } catch (e) { advance(); return; }
      // iOS 계열은 cancel 직후 곧바로 speak하면 첫 문장을 건너뛰는 경우가 있어 아주 짧게 쉰다
      setTimeout(function () {
        if (finished) return;
        try { synth.speak(u); } catch (e) { advance(); }
      }, 60);
      // onend가 오지 않는 기기 대비 넉넉한 안전 타이머
      const est = (Math.max(1, it.text.length) * 130 + 1500) / (u.rate || 1);
      setTimeout(advance, est + 80);
    }

    /* items: [{ text, lang, rate, pitch, gap }]
       hooks: { onStartLine(i), onEnd() } → Promise(끝나면 resolve) */
    function speakSeq(items, hooks) {
      hooks = hooks || {};
      return new Promise(function (resolve) {
        if (!items || !items.length) { resolve(); return; }
        const my = ++seq;
        stopAudio();
        if (synth) { try { synth.cancel(); } catch (e) {} }

        if (!supported()) {
          // 음성 엔진도 오디오도 없는 곳에서도 화면 진행이 흐르도록 추정 시간으로 진행
          let i = 0;
          const step = function () {
            if (my !== seq) { resolve(); return; }
            if (i >= items.length) { if (hooks.onEnd) hooks.onEnd(); resolve(); return; }
            if (hooks.onStartLine) hooks.onStartLine(i);
            const est = Math.max(650, items[i].text.length * 65);
            i++;
            setTimeout(step, est);
          };
          step();
          return;
        }

        let i = 0;
        const next = function () {
          if (my !== seq) { resolve(); return; }
          if (i >= items.length) { if (hooks.onEnd) hooks.onEnd(); resolve(); return; }
          const it = items[i];
          if (hooks.onStartLine) hooks.onStartLine(i);
          // 다음 항목 오디오를 미리 받아 둔다
          const nx = items[i + 1];
          if (nx) { const nu = audioUrl(nx.lang, nx.text); if (nu) preload(nu); }
          const advance = function () {
            if (my !== seq) { resolve(); return; }
            i++;
            setTimeout(function () {
              if (my !== seq) { resolve(); return; }
              next();
            }, it.gap != null ? it.gap : 240);
          };
          const url = audioUrl(it.lang, it.text);
          if (url) {
            playAudioItem(url, audioRate(it.rate), advance, function () {
              // 오디오를 못 읽으면 기존 Web Speech로 넘어간다
              if (my !== seq) { resolve(); return; }
              if (synth && Utter) speakSynthItem(it, advance);
              else advance();
            });
          } else if (synth && Utter) {
            speakSynthItem(it, advance);
          } else {
            setTimeout(advance, Math.max(650, it.text.length * 65));
          }
        };
        next();
      });
    }

    if (typeof document !== 'undefined' && document.addEventListener) {
      const unlockOnce = function () { unlockAudio(); };
      document.addEventListener('pointerdown', unlockOnce, { passive: true });
      document.addEventListener('touchend', unlockOnce, { passive: true });
      document.addEventListener('click', unlockOnce, true);
    }

    return {
      supported: supported, stop: stop, speakSeq: speakSeq, pickVoice: pickVoice, hasAudio: hasAudio, audioUrl: audioUrl,
      info: function () {
        return {
          hasAudio: hasAudio(), unlocked: audioUnlocked, playing: !!audioDone,
          rate: audioEl ? audioEl.playbackRate : null,
          src: audioEl ? String(audioEl.currentSrc || audioEl.src || '') : ''
        };
      }
    };
  })();

  function speakWordSeq(word) {
    return Speech.speakSeq([
      { text: word.en, lang: 'en-US', rate: rate(), gap: 400 },
      { text: word.ko, lang: 'ko-KR', rate: 0.95, gap: 120 }
    ]);
  }
  function speakExampleSeq(word) {
    return Speech.speakSeq([{ text: word.ex, lang: 'en-US', rate: rate(), gap: 100 }]);
  }

  /* ───────────── 소리: 챈트 반주 (AudioContext 있을 때만) ───────────── */
  const Melody = (function () {
    let ctx = null;
    function AC() {
      return (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
    }
    function available() { return !!AC(); }
    function getCtx() {
      if (!AC()) return null;
      if (!ctx) { try { ctx = new (AC())(); } catch (e) { ctx = null; } }
      return ctx;
    }
    function freq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
    function playLoop(notes, bpm, volume) {
      const c = getCtx();
      if (!c || !notes || !notes.length) return { stop: function () {} };
      if (c.state === 'suspended') { try { c.resume(); } catch (e) {} }
      const master = c.createGain();
      master.gain.value = volume != null ? volume : 0.05;
      master.connect(c.destination);
      const beat = 60 / (bpm || 110);
      const schedule = function (t0) {
        let t = t0;
        for (let k = 0; k < notes.length; k++) {
          const m = notes[k][0];
          const dur = notes[k][1] * beat;
          if (m) {
            try {
              const osc = c.createOscillator();
              const g = c.createGain();
              osc.type = 'triangle';
              osc.frequency.value = freq(m);
              g.gain.setValueAtTime(0.0001, t);
              g.gain.exponentialRampToValueAtTime(1, t + 0.02);
              g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.14, dur * 0.9));
              osc.connect(g);
              g.connect(master);
              osc.start(t);
              osc.stop(t + dur + 0.03);
            } catch (e) {}
          }
          t += dur;
        }
        return t;
      };
      let stopped = false;
      let nextT = schedule(c.currentTime + 0.06);
      const timer = setInterval(function () {
        if (stopped) return;
        if (nextT - c.currentTime < 0.7) nextT = schedule(nextT);
      }, 180);
      return {
        stop: function () {
          if (stopped) return;
          stopped = true;
          clearInterval(timer);
          try { master.gain.setTargetAtTime(0.0001, c.currentTime, 0.04); } catch (e) { try { master.gain.value = 0; } catch (e2) {} }
          setTimeout(function () { try { master.disconnect(); } catch (e) {} }, 400);
        }
      };
    }
    return { available: available, playLoop: playLoop };
  })();

  /* ───────────── 작은 UI 도구 ───────────── */
  const STAR_GLYPH = '<span class="st" aria-hidden="true">★</span>';

  function topbar(opts) {
    return '<header class="topbar">' +
      '<button class="icon-btn" data-action="nav" data-to="' + opts.back + '" aria-label="' + (opts.backLabel || '뒤로 가기') + '">←</button>' +
      '<h2 class="topbar-title">' + opts.title + '</h2>' +
      '<div class="starchip" aria-label="모은 별 ' + totalStars() + '개">' + STAR_GLYPH + '<b>' + totalStars() + '</b></div>' +
      '</header>';
  }
  function updateStarChips() {
    const n = totalStars();
    $$('.starchip').forEach(function (el) {
      const b = el.querySelector('b');
      if (b) b.textContent = String(n);
      el.setAttribute('aria-label', '모은 별 ' + n + '개');
    });
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function fireStars(count, fromEl) {
    const fx = $('#fx');
    if (!fx) return;
    const chip = $('.starchip');
    let tx = (typeof window !== 'undefined' ? window.innerWidth : 360) - 60;
    let ty = 36;
    if (chip && chip.getBoundingClientRect) {
      const cr = chip.getBoundingClientRect();
      tx = cr.left + cr.width / 2;
      ty = cr.top + cr.height / 2;
    }
    let sx = (typeof window !== 'undefined' ? window.innerWidth : 360) / 2;
    let sy = (typeof window !== 'undefined' ? window.innerHeight : 600) / 2;
    if (fromEl && fromEl.getBoundingClientRect) {
      const r = fromEl.getBoundingClientRect();
      if (r.width || r.height) { sx = r.left + r.width / 2; sy = r.top + r.height / 2; }
    }
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'fx-star';
      s.textContent = '⭐';
      const jx = (Math.random() - 0.5) * 90;
      const jy = (Math.random() - 0.5) * 70;
      s.style.setProperty('--x0', Math.round(sx + jx - 15) + 'px');
      s.style.setProperty('--y0', Math.round(sy + jy - 15) + 'px');
      s.style.setProperty('--x1', Math.round(tx - 15) + 'px');
      s.style.setProperty('--y1', Math.round(ty - 15) + 'px');
      s.style.setProperty('--rot', Math.round(Math.random() * 140 - 70) + 'deg');
      s.style.animationDelay = (i * 70) + 'ms';
      fx.appendChild(s);
      setTimeout(function () { try { s.remove(); } catch (e) {} }, 1300 + i * 70);
    }
    if (fromEl && fromEl.getBoundingClientRect) {
      const r = fromEl.getBoundingClientRect();
      if (r.width || r.height) {
        const p = document.createElement('span');
        p.className = 'fx-plus';
        p.textContent = '+1 ⭐';
        p.style.left = Math.round(r.left + r.width / 2) + 'px';
        p.style.top = Math.round(r.top - 4) + 'px';
        fx.appendChild(p);
        setTimeout(function () { try { p.remove(); } catch (e) {} }, 1150);
      }
    }
  }

  function awardStar(fromEl, silentToast) {
    const chip = $('.starchip');
    if (chip) { chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop'); }
    fireStars(3, fromEl);
    updateStarChips();
    if (!silentToast) {
      const n = totalStars();
      toast('별을 모았어요! ★ ' + n + '개');
    }
  }

  /* ───────────── 라우터 ───────────── */
  const VIEW_NAMES = ['home', 'opposites', 'quiz', 'books', 'book', 'songs'];
  function parseRoute(hash) {
    const raw = String(hash || '#home').replace(/^#\/?/, '');
    const parts = raw.split('/');
    return { name: parts[0] || 'home', arg: parts.slice(1).join('/') || '' };
  }
  function currentRoute() {
    if (typeof location !== 'undefined' && location.hash) return location.hash;
    return '#home';
  }
  function go(hash) {
    if (typeof location !== 'undefined') {
      if (location.hash === hash) render();
      else location.hash = hash;
    } else {
      render();
    }
  }
  function render() {
    if (!hasDOM) return;
    const r = parseRoute(currentRoute());
    let name = VIEW_NAMES.indexOf(r.name) >= 0 ? r.name : 'home';
    if (name === 'book' && !BOOKS.some(function (b) { return b.id === r.arg; })) name = 'books';

    // 화면을 떠나면 읽던 소리와 예약된 타이머 정리
    clearQuizTimers();
    Speech.stop();
    if (name !== 'songs') stopChant();
    if (name !== 'book') { readerState.auto = false; readerState.autoToken++; }
    state.quiz = null;   // 퀴즈는 화면을 오갈 때마다 안내 화면부터

    VIEW_NAMES.forEach(function (n) {
      const el = $('#view-' + n);
      if (el) el.hidden = (n !== name);
    });

    if (name === 'home') renderHome();
    else if (name === 'opposites') renderOpposites();
    else if (name === 'quiz') renderQuiz();
    else if (name === 'books') renderBooks();
    else if (name === 'book') renderBook(r.arg);
    else if (name === 'songs') renderSongs();

    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ───────────── 홈 ───────────── */
  function renderHome() {
    const v = $('#view-home');
    if (!v) return;
    v.innerHTML =
      '<div class="home-top">' +
        '<a class="launcher-btn" href="../" aria-label="전체 놀이방으로 돌아가기"><span class="lb-ico" aria-hidden="true">🏠</span> 전체 놀이방</a>' +
        '<div class="starchip" aria-label="모은 별 ' + totalStars() + '개">' + STAR_GLYPH + '<b>' + totalStars() + '</b></div>' +
      '</div>' +
      '<div class="hero">' +
        '<div class="hero-copy">' +
          '<span class="hero-kicker">토끼 비니와 함께</span>' +
          '<h1>채은이의 영어 놀이방</h1>' +
          '<p class="hero-sub">콕 눌러 듣고, 넘겨 보며 영어와 친해져요!</p>' +
        '</div>' +
        '<div class="hero-art">' + Art.heroArt() + '</div>' +
      '</div>' +
      '<div class="home-grid">' +
        '<button class="mode-card orange" data-action="nav" data-to="#opposites">' +
          '<div class="mode-head">' +
            '<div class="mode-copy">' +
              '<span class="mode-tag">02 · 영어 소리 카드</span>' +
              '<h2 class="mode-title">반대말 짝꿍</h2>' +
            '</div>' +
            '<div class="mode-art">' + Art.wordArt('big') + '</div>' +
          '</div>' +
          '<p class="mode-desc">big ↔ small! 반대말 30쌍을 영어 다음 한국어 소리로 듣고, 예문도 들어 봐요.</p>' +
          '<div class="mode-chips"><span class="chip">30쌍 카드</span><span class="chip">영어 → 한국어</span><span class="chip">듣기 퀴즈</span></div>' +
          '<span class="mode-go">놀러 가기 <span class="arrow" aria-hidden="true">→</span></span>' +
        '</button>' +
        '<button class="mode-card green" data-action="nav" data-to="#books">' +
          '<div class="mode-head">' +
            '<div class="mode-copy">' +
              '<span class="mode-tag">03 · 영어 그림책</span>' +
              '<h2 class="mode-title">영어 그림책방</h2>' +
            '</div>' +
            '<div class="mode-art">' + Art.sceneArt('hat-1') + '</div>' +
          '</div>' +
          '<p class="mode-desc">비니와 친구들의 창작 영어 동화 5편을 넘기며 읽고, 신나는 영어 챈트도 불러요.</p>' +
          '<div class="mode-chips"><span class="chip">동화 5편</span><span class="chip">주요 단어</span><span class="chip">챈트 3곡</span></div>' +
          '<span class="mode-go">놀러 가기 <span class="arrow" aria-hidden="true">→</span></span>' +
        '</button>' +
      '</div>' +
      '<p class="coming-note">🎬 01 영어 애니 극장은 다음에 열려요!</p>';
  }

  /* ───────────── 02 반대말 짝꿍 ───────────── */
  function speedSegHTML() {
    return '<div class="seg" role="group" aria-label="읽기 속도">' +
      '<button class="seg-btn" data-action="speed" data-value="slow" aria-pressed="' + (state.speed === 'slow') + '">🐢 천천히</button>' +
      '<button class="seg-btn" data-action="speed" data-value="normal" aria-pressed="' + (state.speed === 'normal') + '">🐰 보통</button>' +
      '</div>';
  }

  function pairHTML(pair, idx) {
    const found = lsGet(K.opp(idx)) === '1';
    const ex = (state.pairExample && state.pairExample.idx === idx) ? state.pairExample : null;
    let exHtml = '';
    if (ex) {
      const w = pair[ex.side];
      exHtml = '<div class="ex-bar">' +
        '<div class="ex-text"><span class="ex-en">' + w.ex + '</span><span class="ex-ko">' + w.exKo + '</span></div>' +
        '<button class="ex-play" data-action="example" data-pair="' + idx + '" data-side="' + ex.side + '" aria-label="예문 듣기">🔊</button>' +
        '</div>';
    }
    return '<div class="pair' + (found ? ' found' : '') + '" data-pair="' + idx + '">' +
      '<div class="pair-row">' +
        wordBtnHTML(pair.a, idx, 'a') +
        '<div class="pair-mid" aria-hidden="true"><span class="swap">↔</span></div>' +
        wordBtnHTML(pair.b, idx, 'b') +
      '</div>' + exHtml + '</div>';
  }
  function wordBtnHTML(w, idx, side) {
    return '<button class="word" data-action="word" data-pair="' + idx + '" data-side="' + side + '" aria-label="' + w.en + ', ' + w.ko + '">' +
      '<span class="word-art">' + Art.wordArt(w.art) + '</span>' +
      '<span class="word-en">' + w.en + '</span>' +
      '<span class="word-ko">' + w.ko + '</span>' +
      '</button>';
  }

  function renderOpposites() {
    const v = $('#view-opposites');
    if (!v) return;
    const found = starsFromOpposites();
    const pct = Math.round(found / OPPOSITE_PAIRS.length * 100);
    v.innerHTML = topbar({ back: '#home', backLabel: '놀이방으로', title: '반대말 짝꿍' }) +
      '<div class="controls">' + speedSegHTML() +
        '<button class="btn primary" data-action="nav" data-to="#quiz"><span aria-hidden="true">🎧</span> 듣기 퀴즈</button>' +
      '</div>' +
      '<div class="progress-line">' +
        '<span id="oppProgressText">들어 본 짝꿍 ' + found + ' / ' + OPPOSITE_PAIRS.length + '</span>' +
        '<span class="progress-bar"><i id="oppProgressBar" style="width:' + pct + '%"></i></span>' +
      '</div>' +
      '<p class="hint-line">카드를 콕 누르면 영어 단어 → 한국어 뜻 순서로 들려요.</p>' +
      '<div class="pair-grid" id="pairGrid">' +
        OPPOSITE_PAIRS.map(function (p, i) { return pairHTML(p, i); }).join('') +
      '</div>';
  }

  function updateOppProgress() {
    const found = starsFromOpposites();
    const txt = $('#oppProgressText');
    if (txt) txt.textContent = '들어 본 짝꿍 ' + found + ' / ' + OPPOSITE_PAIRS.length;
    const bar = $('#oppProgressBar');
    if (bar) bar.style.width = Math.round(found / OPPOSITE_PAIRS.length * 100) + '%';
    updateStarChips();
  }

  function updatePair(idx) {
    const grid = $('#pairGrid');
    if (!grid) return null;
    // 다른 짝에 열려 있던 예문/재생 표시는 접어요 (한 번에 한 짝만 펼침)
    $$('.pair .word.playing', grid).forEach(function (el) { el.classList.remove('playing'); });
    $$('.pair .ex-bar', grid).forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
    const old = grid.querySelector('.pair[data-pair="' + idx + '"]');
    if (!old) return null;
    const temp = document.createElement('div');
    temp.innerHTML = pairHTML(OPPOSITE_PAIRS[idx], idx);
    const fresh = temp.firstElementChild;
    old.replaceWith(fresh);
    const side = state.pairExample ? state.pairExample.side : null;
    const btn = side ? fresh.querySelector('.word[data-side="' + side + '"]') : null;
    if (btn) btn.classList.add('playing');
    return btn;
  }

  async function onWordTap(btn) {
    const idx = Number(btn.dataset.pair);
    const side = btn.dataset.side;
    const pair = OPPOSITE_PAIRS[idx];
    if (!pair) return;
    const word = pair[side];
    Speech.stop();
    const wasNew = lsGet(K.opp(idx)) !== '1';
    if (wasNew) lsSet(K.opp(idx), '1');
    state.pairExample = { idx: idx, side: side };
    const newBtn = updatePair(idx);
    const animated = newBtn || btn;
    if (wasNew) { awardStar(animated); updateOppProgress(); }
    await speakWordSeq(word);
    if (animated && animated.classList) animated.classList.remove('playing');
  }

  async function onExampleTap(btn) {
    const idx = Number(btn.dataset.pair);
    const side = btn.dataset.side;
    const pair = OPPOSITE_PAIRS[idx];
    if (!pair) return;
    await speakExampleSeq(pair[side]);
  }

  function setSpeed(value) {
    state.speed = (value === 'slow') ? 'slow' : 'normal';
    lsSet(K.speed, state.speed);
    $$('[data-action="speed"]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.value === state.speed));
    });
  }

  /* ───────────── 듣기 퀴즈 ───────────── */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function allWordItems() {
    const out = [];
    OPPOSITE_PAIRS.forEach(function (p, pi) {
      out.push({ pi: pi, side: 'a', w: p.a });
      out.push({ pi: pi, side: 'b', w: p.b });
    });
    return out;
  }

  function newQuiz(count) {
    const n = count || 10;
    const all = allWordItems();
    const picked = [];
    const usedPairs = {};
    shuffle(all).forEach(function (item) {
      if (picked.length >= n) return;
      if (usedPairs[item.pi]) return;
      usedPairs[item.pi] = true;
      picked.push(item);
    });
    const qs = picked.map(function (item) {
      const pool = shuffle(all.filter(function (x) {
        return x.pi !== item.pi && x.w.ko !== item.w.ko && x.w.en !== item.w.en;
      }));
      const distractors = [];
      for (let k = 0; k < pool.length && distractors.length < 2; k++) {
        const c = pool[k];
        if (distractors.some(function (d) { return d.w.ko === c.w.ko || d.w.en === c.w.en; })) continue;
        distractors.push(c);
      }
      return { target: item, options: shuffle([item, distractors[0], distractors[1]]) };
    });
    return { qs: qs, i: 0, stars: 0, correct: 0, wrong: 0, tries: 0, answered: false, done: false };
  }

  function renderQuiz() {
    const v = $('#view-quiz');
    if (!v) return;
    const qz = state.quiz;
    const bar = topbar({ back: '#opposites', backLabel: '반대말로', title: '듣기 퀴즈' });

    if (!qz) {
      const plays = lsInt(K.quizPlays);
      const rec = plays > 0
        ? '지금까지 맞힌 문제 ' + lsInt(K.quizCorrect) + '개 · 최고 기록 ' + lsInt(K.quizBest) + '/10 · 퀴즈 별 ' + lsInt(K.quizStar) + '개'
        : '아직 퀴즈를 풀어 본 적이 없어요. 첫 별을 모아 볼까요?';
      v.innerHTML = bar +
        '<div class="quiz"><div class="quiz-card"><div class="result-card">' +
          '<div class="result-art">' + Art.heroArt() + '</div>' +
          '<h3 class="result-title">귀로 듣고 찾아봐요!</h3>' +
          '<p class="result-sub">영어 단어를 듣고 알맞은 그림 카드를<br>콕 눌러 주세요. 모두 10문제예요!</p>' +
          '<div class="result-btns">' +
            '<button class="btn primary" data-action="quiz-start"><span aria-hidden="true">🎧</span> 시작하기</button>' +
            '<button class="btn ghost" data-action="nav" data-to="#opposites">← 카드 보러 가기</button>' +
          '</div>' +
          '<p class="quiz-record">' + rec + '</p>' +
        '</div></div></div>';
      return;
    }

    if (qz.done) {
      const title = qz.correct >= 8 ? '정말 잘했어요!' : (qz.correct >= 5 ? '참 잘했어요!' : '재미있었어요!');
      const sub = qz.stars > 0 ? '이번에 별 ' + qz.stars + '개를 모았어요! ★' : '다음에는 별을 더 모아 봐요!';
      v.innerHTML = bar +
        '<div class="quiz"><div class="quiz-card"><div class="result-card">' +
          '<div class="result-art">' + Art.heroArt() + '</div>' +
          '<h3 class="result-title">' + title + '</h3>' +
          '<div class="result-score">' + qz.correct + ' / ' + qz.qs.length + '</div>' +
          '<p class="result-sub">' + sub + '</p>' +
          '<div class="result-btns">' +
            '<button class="btn primary" data-action="quiz-start">🎧 한 번 더 놀기</button>' +
            '<button class="btn ghost" data-action="nav" data-to="#opposites">카드 보러 가기</button>' +
          '</div>' +
          '<p class="quiz-record">최고 기록 ' + lsInt(K.quizBest) + '/10 · 모은 퀴즈 별 ' + lsInt(K.quizStar) + '개</p>' +
        '</div></div></div>';
      return;
    }

    const cur = qz.qs[qz.i];
    let starDots = '';
    for (let k = 0; k < qz.qs.length; k++) {
      starDots += '<i class="' + (k < qz.stars ? 'on' : '') + '">★</i>';
    }
    v.innerHTML = bar +
      '<div class="quiz"><div class="quiz-card">' +
        '<div class="quiz-head">' +
          '<span class="q-step">문제 ' + (qz.i + 1) + ' / ' + qz.qs.length + '</span>' +
          '<span class="q-stars" aria-label="이번에 모은 별 ' + qz.stars + '개">' + starDots + '</span>' +
        '</div>' +
        '<div class="quiz-prompt">' +
          '<p class="quiz-ask">이 영어 단어를 들어 보세요!</p>' +
          '<button class="big-listen" data-action="quiz-replay" id="replayBtn"><span class="spk" aria-hidden="true">🔊</span> 다시 듣기</button>' +
        '</div>' +
        '<div class="quiz-options" id="quizOptions">' +
          cur.options.map(function (opt, oi) {
            return '<button class="choice" data-action="quiz-pick" data-opt="' + oi + '">' +
              '<span class="word-art">' + Art.wordArt(opt.w.art) + '</span>' +
              '<span class="word-en">' + opt.w.en + '</span>' +
              '<span class="word-ko">' + opt.w.ko + '</span>' +
              '</button>';
          }).join('') +
        '</div>' +
        '<div class="quiz-foot" id="quizFoot"></div>' +
      '</div></div>';
  }

  function startQuiz() {
    clearQuizTimers();
    state.quiz = newQuiz(10);
    renderQuiz();
    autoSpeakQuestion();
  }

  function autoSpeakQuestion() {
    clearTimeout(quizTimer);
    const btn = $('#replayBtn');
    if (btn) { btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse'); }
    const qzRef = state.quiz;
    quizTimer = setTimeout(function () {
      quizTimer = null;
      const qz = state.quiz;
      if (qz && qz === qzRef && !qz.done && !qz.answered) replayQuizWord();
    }, 320);
  }

  function replayQuizWord() {
    clearTimeout(quizTimer); quizTimer = null;
    const qz = state.quiz;
    if (!qz || qz.done || qz.answered) return;
    const cur = qz.qs[qz.i];
    if (!cur) return;
    Speech.stop();
    Speech.speakSeq([{ text: cur.target.w.en, lang: 'en-US', rate: rate(), gap: 100 }]);
    const btn = $('#replayBtn');
    if (btn) { btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse'); }
  }

  function onQuizPick(btn) {
    const qz = state.quiz;
    if (!qz || qz.done || qz.answered) return;
    clearTimeout(quizRetryTimer); quizRetryTimer = null;
    const curIndex = qz.i;
    const cur = qz.qs[curIndex];
    const opt = cur.options[Number(btn.dataset.opt)];
    if (!opt) return;

    if (opt === cur.target) {
      qz.answered = true;
      btn.classList.add('correct');
      $$('#quizOptions .choice').forEach(function (el) {
        if (el !== btn) el.classList.add('dim');
      });
      const firstTry = qz.tries === 0;
      if (firstTry) {
        qz.stars++;
        qz.correct++;
        lsSet(K.quizStar, lsInt(K.quizStar) + 1);
        awardStar(btn, true);
        updateQuizStars();
      } else {
        toast('찾았어요! 다음엔 별을 모아 봐요');
      }
      // 칭찬 + 단어 다시 들려주기
      Speech.stop();
      Speech.speakSeq([
        { text: firstTry ? 'Great job!' : 'Good try!', lang: 'en-US', rate: 0.95, gap: 260 },
        { text: cur.target.w.en, lang: 'en-US', rate: rate(), gap: 220 },
        { text: cur.target.w.ko, lang: 'ko-KR', rate: 0.95, gap: 80 }
      ]);
      const foot = $('#quizFoot');
      if (foot) {
        const last = qz.i >= qz.qs.length - 1;
        foot.innerHTML = '<button class="btn primary" data-action="quiz-next">' + (last ? '결과 보기 →' : '다음 문제 →') + '</button>';
      }
      return;
    }

    // 틀린 보기
    qz.tries++;
    qz.wrong++;
    btn.classList.add('wrong');
    if (qz.tries >= 2) {
      const tIdx = cur.options.indexOf(cur.target);
      const tb = document.querySelector('#quizOptions .choice[data-opt="' + tIdx + '"]');
      if (tb) tb.classList.add('reveal');
    }
    Speech.stop();
    quizRetryTimer = setTimeout(function () {
      quizRetryTimer = null;
      const q2 = state.quiz;
      if (q2 && q2 === qz && !q2.done && !q2.answered && qz.i === curIndex) replayQuizWord();
    }, 450);
  }

  function updateQuizStars() {
    const qz = state.quiz;
    if (!qz) return;
    $$('#view-quiz .q-stars i').forEach(function (el, k) { el.classList.toggle('on', k < qz.stars); });
    const wrap = $('#view-quiz .q-stars');
    if (wrap) wrap.setAttribute('aria-label', '이번에 모은 별 ' + qz.stars + '개');
  }

  function quizNext() {
    const qz = state.quiz;
    if (!qz || !qz.answered) return;
    clearQuizTimers();
    Speech.stop();
    qz.i++;
    qz.tries = 0;
    qz.answered = false;
    if (qz.i >= qz.qs.length) {
      qz.done = true;
      Speech.stop();
      lsSet(K.quizPlays, lsInt(K.quizPlays) + 1);
      lsSet(K.quizCorrect, lsInt(K.quizCorrect) + qz.correct);
      lsSet(K.quizWrong, lsInt(K.quizWrong) + qz.wrong);
      if (qz.correct > lsInt(K.quizBest)) lsSet(K.quizBest, qz.correct);
      renderQuiz();
      if (qz.stars > 0) fireStars(11);
      return;
    }
    renderQuiz();
    autoSpeakQuestion();
  }

  /* ───────────── 03 영어 그림책방 ───────────── */
  function renderBooks() {
    const v = $('#view-books');
    if (!v) return;
    const cards = BOOKS.map(function (b, i) {
      const done = lsGet(K.book(b.id)) === '1';
      const saved = lsInt(K.bookPage(b.id));
      let meta = '';
      if (done) meta += '<span class="badge star">' + STAR_GLYPH + ' 다 읽었어요</span>';
      else if (saved > 0) meta += '<span class="badge pink">' + (saved + 1) + '쪽까지 읽는 중</span>';
      return '<button class="book-card" data-action="open-book" data-book="' + b.id + '">' +
        '<div class="book-cover">' + Art.sceneArt(b.pages[0].scene) + '</div>' +
        '<div class="book-info">' +
          '<span class="book-num">' + (i + 1) + '번째 동화</span>' +
          '<h3 class="book-title">' + b.title + '</h3>' +
          '<span class="book-ko">' + b.koTitle + '</span>' +
          '<span class="book-blurb">' + b.blurb + '</span>' +
          '<div class="book-meta"><span class="badge">' + b.pages.length + '쪽</span><span class="badge green">주요 단어 ' + b.words.length + '개</span>' + meta + '</div>' +
        '</div>' +
        '</button>';
    }).join('');
    v.innerHTML = topbar({ back: '#home', backLabel: '놀이방으로', title: '영어 그림책방' }) +
      '<div class="section-lead">' +
        '<p class="lead-text">비니와 친구들의 창작 영어 동화 5편이에요.<br>그림을 보며 넘기고, 낭독 버튼으로 들어 보세요!</p>' +
        '<button class="btn green small" data-action="nav" data-to="#songs"><span aria-hidden="true">🎵</span> 동요·챈트</button>' +
      '</div>' +
      '<div class="books-grid">' + cards + '</div>';
  }

  function findBook(id) {
    for (let i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i];
    return null;
  }

  function renderBook(id) {
    const book = findBook(id);
    if (!book) { go('#books'); return; }
    if (readerState.id !== id) {
      readerState.id = id;
      readerState.auto = false;
      readerState.autoToken++;
      const done = lsGet(K.book(id)) === '1';
      const saved = lsInt(K.bookPage(id));
      readerState.page = (!done && saved > 0 && saved < book.pages.length) ? saved : 0;
    }
    drawBook();
  }

  function drawBook() {
    const book = findBook(readerState.id);
    if (!book) return;
    const v = $('#view-book');
    if (!v) return;
    const total = book.pages.length;
    const page = Math.max(0, Math.min(total - 1, readerState.page));
    const pg = book.pages[page];
    const isFirst = page === 0;
    const isLast = page === total - 1;

    const dots = book.pages.map(function (_, i) {
      return '<button class="dot-btn" data-action="book-page" data-page="' + i + '" aria-label="' + (i + 1) + '쪽 보기" aria-current="' + (i === page) + '"><i></i></button>';
    }).join('');

    const wordChips = book.words.map(function (w) {
      return '<button class="word-chip" data-action="book-word" data-en="' + w.en + '" data-ko="' + w.ko + '">' +
        '<span class="spk" aria-hidden="true">🔊</span>' +
        '<span class="txt"><span class="en">' + w.en + '</span><span class="ko">' + w.ko + '</span></span>' +
        '</button>';
    }).join('');

    v.innerHTML = topbar({ back: '#books', backLabel: '그림책방으로', title: book.koTitle }) +
      '<p class="reader-book-title"><span class="en">' + book.title + '</span><span class="sep">·</span>' + book.koTitle + '</p>' +
      '<div class="reader">' +
        '<div class="stage">' +
          '<div class="scene" id="sceneBox">' + Art.sceneArt(pg.scene) + '</div>' +
          '<div class="dots" role="group" aria-label="쪽 고르기">' + dots + '</div>' +
        '</div>' +
        '<div class="reader-side">' +
          '<div class="page-card">' +
            '<div class="page-top">' +
              '<span class="page-count">' + (page + 1) + ' / ' + total + ' 쪽</span>' +
              '<button class="ko-toggle" data-action="toggle-ko" aria-pressed="' + state.showKo + '">' + (state.showKo ? '🙈 한국어 뜻 숨기기' : '👀 한국어 뜻 보기') + '</button>' +
            '</div>' +
            '<p class="page-en" id="pageEn" lang="en">' + pg.en + '</p>' +
            '<p class="page-ko' + (state.showKo ? '' : ' is-hidden') + '" id="pageKo">' + pg.ko + '</p>' +
            '<div class="page-actions">' +
              '<button class="btn primary small" data-action="read-page" id="readPageBtn"><span aria-hidden="true">🔊</span> 이 페이지 읽기</button>' +
              '<button class="btn sky small" data-action="read-all" id="readAllBtn">' + (readerState.auto ? '■ 읽기 멈춤' : '▶ 처음부터 쭉 읽기') + '</button>' +
              speedSegHTML() +
            '</div>' +
          '</div>' +
          '<div class="reader-nav">' +
            '<button class="nav-btn prev" data-action="book-prev"' + (isFirst ? ' disabled' : '') + '>‹ 이전</button>' +
            '<button class="nav-btn next" data-action="book-next"' + (isLast ? ' disabled' : '') + '>다음 ›</button>' +
          '</div>' +
          '<div class="words-card">' +
            '<h3 class="words-title">주요 단어</h3>' +
            '<p class="words-sub">단어를 누르면 발음을 들려줘요.</p>' +
            '<div class="words-grid">' + wordChips + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    markBookProgress(book, page);
  }

  function markBookProgress(book, page) {
    lsSet(K.bookPage(book.id), page);
    if (page >= book.pages.length - 1 && lsGet(K.book(book.id)) !== '1') {
      lsSet(K.book(book.id), '1');
      lsSet(K.bookPage(book.id), page);
      const btn = $('.reader-nav .next') || $('.starchip');
      const chip = $('.starchip');
      if (chip) { chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop'); }
      fireStars(7, btn);
      updateStarChips();
      toast('동화를 끝까지 읽었어요! 별 +3 ★');
    }
  }

  function setBookPage(p) {
    const book = findBook(readerState.id);
    if (!book) return;
    p = Math.max(0, Math.min(book.pages.length - 1, p));
    readerState.auto = false;
    readerState.autoToken++;
    Speech.stop();
    readerState.page = p;
    drawBook();
  }

  function toggleKo() {
    state.showKo = !state.showKo;
    lsSet(K.showKo, state.showKo ? '1' : '0');
    const ko = $('#pageKo');
    if (ko) ko.classList.toggle('is-hidden', !state.showKo);
    const btn = $('.ko-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(state.showKo));
      btn.textContent = state.showKo ? '🙈 한국어 뜻 숨기기' : '👀 한국어 뜻 보기';
    }
  }

  function updateReaderButtons() {
    const all = $('#readAllBtn');
    if (all) all.textContent = readerState.auto ? '■ 읽기 멈춤' : '▶ 처음부터 쭉 읽기';
  }

  async function readPage() {
    const book = findBook(readerState.id);
    if (!book) return;
    readerState.auto = false;
    readerState.autoToken++;
    updateReaderButtons();
    const pg = book.pages[readerState.page];
    const btn = $('#readPageBtn');
    if (btn) btn.textContent = '🔊 읽는 중…';
    await Speech.speakSeq([
      { text: pg.en, lang: 'en-US', rate: rate(), gap: 380 },
      { text: pg.ko, lang: 'ko-KR', rate: 0.95, gap: 120 }
    ]);
    const b2 = $('#readPageBtn');
    if (b2) b2.innerHTML = '<span aria-hidden="true">🔊</span> 이 페이지 읽기';
  }

  function toggleAutoRead() {
    if (readerState.auto) {
      readerState.auto = false;
      readerState.autoToken++;
      Speech.stop();
      updateReaderButtons();
      return;
    }
    const book = findBook(readerState.id);
    if (!book) return;
    const token = ++readerState.autoToken;
    readerState.auto = true;
    updateReaderButtons();
    const startPage = readerState.page;
    (async function () {
      for (let p = startPage; p < book.pages.length; p++) {
        if (!readerState.auto || token !== readerState.autoToken) return;
        if (readerState.page !== p) { readerState.page = p; drawBook(); }
        const pg = book.pages[p];
        await Speech.speakSeq([
          { text: pg.en, lang: 'en-US', rate: rate(), gap: 420 },
          { text: pg.ko, lang: 'ko-KR', rate: 0.95, gap: 480 }
        ]);
        if (!readerState.auto || token !== readerState.autoToken) return;
        if (p < book.pages.length - 1) await wait(420);
      }
      readerState.auto = false;
      updateReaderButtons();
    })();
  }

  async function onBookWordTap(btn) {
    if (readerState.auto) { readerState.auto = false; readerState.autoToken++; updateReaderButtons(); }
    Speech.stop();
    btn.classList.add('playing');
    await Speech.speakSeq([
      { text: btn.dataset.en, lang: 'en-US', rate: rate(), gap: 380 },
      { text: btn.dataset.ko, lang: 'ko-KR', rate: 0.95, gap: 100 }
    ]);
    if (btn && btn.classList) btn.classList.remove('playing');
  }

  /* ───────────── 동요·챈트 ───────────── */
  function findChant(id) {
    for (let i = 0; i < CHANTS.length; i++) if (CHANTS[i].id === id) return CHANTS[i];
    return null;
  }

  function renderSongs() {
    const v = $('#view-songs');
    if (!v) return;
    if (!songState.id) songState.id = CHANTS[0].id;
    const c = findChant(songState.id) || CHANTS[0];
    const cards = CHANTS.map(function (ch) {
      return '<button class="song-card" data-action="pick-chant" data-chant="' + ch.id + '" aria-pressed="' + (ch.id === songState.id) + '">' +
        '<span class="t">' + ch.title + '</span>' +
        '<span class="k">' + ch.koTitle + '</span>' +
        '<span class="m">' + ch.mood + ' · ' + ch.lines.length + '줄</span>' +
        '</button>';
    }).join('');
    const lines = c.lines.map(function (l, i) {
      return '<button class="song-line' + (songState.line === i ? ' active' : '') + '" data-action="chant-line" data-line="' + i + '">' +
        '<span class="en">' + l.en + '</span><span class="ko">' + l.ko + '</span></button>';
    }).join('');
    const note = Melody.available()
      ? '이 기기에서는 목소리 낭독과 함께 간단한 멜로디 반주가 흘러요.'
      : '이 기기에서는 목소리 낭독만 들려요.';
    v.innerHTML = topbar({ back: '#books', backLabel: '그림책방으로', title: '동요·챈트' }) +
      '<div class="songs-list">' + cards + '</div>' +
      '<div class="song-player" id="songPlayer">' +
        '<div class="song-head">' +
          '<div><h3 class="song-title">' + c.title + '</h3><p class="song-sub">' + c.koTitle + ' · ' + c.mood + '</p></div>' +
          '<button class="btn primary" data-action="chant-toggle" id="chantToggleBtn">' + (songState.playing ? '■ 멈춰요' : '▶ 읽어 주기') + '</button>' +
        '</div>' +
        '<div class="song-lines">' + lines + '</div>' +
        '<div class="song-controls">' +
          '<button class="toggle" data-action="toggle-melody" aria-pressed="' + state.melody + '">🎹 반주 ' + (state.melody ? '켜짐' : '꺼짐') + '</button>' +
          '<span class="hint-line" style="margin:0">줄을 하나씩 누르면 그 줄만 들려줘요.</span>' +
        '</div>' +
        '<p class="song-note">' + note + '</p>' +
      '</div>';
  }

  function updateSongUI() {
    $$('.song-card').forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.dataset.chant === songState.id));
    });
    const btn = $('#chantToggleBtn');
    if (btn) btn.textContent = songState.playing ? '■ 멈춰요' : '▶ 읽어 주기';
    const tog = $('[data-action="toggle-melody"]');
    if (tog) {
      tog.setAttribute('aria-pressed', String(state.melody));
      tog.textContent = '🎹 반주 ' + (state.melody ? '켜짐' : '꺼짐');
    }
    updateSongLines();
  }
  function updateSongLines() {
    $$('.song-line').forEach(function (el, i) { el.classList.toggle('active', i === songState.line); });
  }

  function stopChant() {
    songState.token++;
    songState.playing = false;
    songState.line = -1;
    Speech.stop();
    if (songState.melodyHandle) { try { songState.melodyHandle.stop(); } catch (e) {} songState.melodyHandle = null; }
    updateSongUI();
  }

  function markChantHeard(id) {
    if (lsGet(K.chant(id)) === '1') return;
    lsSet(K.chant(id), '1');
    awardStar($('#chantToggleBtn') || $('.starchip'));
    toast('챈트를 끝까지 들었어요! 별 +1 ★');
  }

  async function toggleChant() {
    if (songState.playing) { stopChant(); return; }
    const c = findChant(songState.id) || CHANTS[0];
    if (!c) return;
    const token = ++songState.token;
    songState.playing = true;
    songState.line = -1;
    updateSongUI();
    if (state.melody && Melody.available()) {
      songState.melodyHandle = Melody.playLoop(c.notes, c.bpm, 0.045);
    }
    const items = c.lines.map(function (l) {
      return { text: l.en, lang: 'en-US', rate: state.speed === 'slow' ? 0.75 : 0.92, gap: 420 };
    });
    await Speech.speakSeq(items, {
      onStartLine: function (i) {
        if (token !== songState.token) return;
        songState.line = i;
        updateSongLines();
      }
    });
    if (token !== songState.token) return; // 멈추거나 다른 동작으로 바뀜
    stopChant();
    markChantHeard(c.id);
  }

  async function playChantLine(i) {
    const c = findChant(songState.id) || CHANTS[0];
    if (!c || !c.lines[i]) return;
    stopChant();
    const token = ++songState.token;
    songState.line = i;
    updateSongLines();
    await Speech.speakSeq([{ text: c.lines[i].en, lang: 'en-US', rate: state.speed === 'slow' ? 0.75 : 0.92, gap: 100 }]);
    if (token === songState.token) { songState.line = -1; updateSongLines(); }
  }

  function pickChant(id) {
    if (!findChant(id)) return;
    stopChant();   // 전체 읽기든 한 줄 듣기든 이전 소리를 먼저 멈춰요
    songState.id = id;
    songState.line = -1;
    renderSongs();
  }

  function toggleMelody() {
    state.melody = !state.melody;
    lsSet(K.melody, state.melody ? '1' : '0');
    if (songState.playing) {
      if (songState.melodyHandle) { try { songState.melodyHandle.stop(); } catch (e) {} songState.melodyHandle = null; }
      if (state.melody && Melody.available()) {
        const c = findChant(songState.id);
        if (c) songState.melodyHandle = Melody.playLoop(c.notes, c.bpm, 0.045);
      }
    }
    updateSongUI();
  }

  /* ───────────── 클릭 위임 ───────────── */
  function onClick(e) {
    const start = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!start) return;
    const act = start.dataset.action;
    switch (act) {
      case 'nav': {
        const to = start.dataset.to || '#home';
        if (to === '#opposites' && start.classList.contains('btn')) state.pairExample = null;
        go(to);
        break;
      }
      case 'speed': setSpeed(start.dataset.value); break;
      case 'word': onWordTap(start); break;
      case 'example': onExampleTap(start); break;
      case 'quiz-start': startQuiz(); break;
      case 'quiz-replay': replayQuizWord(); break;
      case 'quiz-pick': onQuizPick(start); break;
      case 'quiz-next': quizNext(); break;
      case 'open-book': go('#book/' + start.dataset.book); break;
      case 'book-page': setBookPage(Number(start.dataset.page)); break;
      case 'book-prev': setBookPage(readerState.page - 1); break;
      case 'book-next': setBookPage(readerState.page + 1); break;
      case 'toggle-ko': toggleKo(); break;
      case 'read-page': readPage(); break;
      case 'read-all': toggleAutoRead(); break;
      case 'book-word': onBookWordTap(start); break;
      case 'pick-chant': pickChant(start.dataset.chant); break;
      case 'chant-toggle': toggleChant(); break;
      case 'chant-line': playChantLine(Number(start.dataset.line)); break;
      case 'toggle-melody': toggleMelody(); break;
    }
  }

  function boot() {
    const app = $('#app');
    if (app) app.addEventListener('click', onClick);
    if (typeof window !== 'undefined') window.addEventListener('hashchange', render);
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) return;
        clearQuizTimers();
        Speech.stop();
        if (songState.playing || songState.melodyHandle) stopChant();
        if (readerState.auto) { readerState.auto = false; readerState.autoToken++; updateReaderButtons(); }
      });
    }
    render();
  }

  if (hasDOM) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }

  /* 테스트용 내보내기 (브라우저 동작에는 영향 없음) */
  if (typeof window !== 'undefined') {
    window.CE = {
      parseRoute: parseRoute, newQuiz: newQuiz, allWordItems: allWordItems, shuffle: shuffle,
      totalStars: totalStars, starsFromOpposites: starsFromOpposites, starsFromBooks: starsFromBooks, starsFromChants: starsFromChants,
      K: K, state: state, readerState: readerState, songState: songState, setSpeed: setSpeed, rate: rate,
      __test: { Speech: Speech, Melody: Melody }
    };
  }
})();
