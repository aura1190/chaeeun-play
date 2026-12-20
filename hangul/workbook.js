/* 채은이의 한글·두뇌 놀이터 — 06 한글 놀이 워크북 (빈칸 낱말 · 도안 색칠 · 자모 잇기 · 그림 소리) */
(function () {
  'use strict';
  var CE = window.CE;
  var $ = CE.$, $$ = CE.$$, esc = CE.esc, icon = CE.icon, shuffle = CE.shuffle, rnd = CE.rnd, pickN = CE.pickN;
  var store = CE.store, sfx = CE.sfx, speak = CE.speak, stopSpeak = CE.stopSpeak, toast = CE.toast, confetti = CE.confetti, addStar = CE.addStar;
  var ICONS = window.CE_ICONS || {};
  var WORDS = CE.WORDS, WORD_NAMES = CE.WORD_NAMES;

  // ---------- 낱말 글자 도우미 ----------
  function sylParts(ch) {
    var code = ch.codePointAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return null;
    return { cho: Math.floor(code / 588), jung: Math.floor((code % 588) / 28), jong: code % 28 };
  }
  function makeSyl(cho, jung, jong) {
    return String.fromCodePoint(0xAC00 + (cho * 21 + jung) * 28 + jong);
  }
  var SYL_POOL = (function () {
    var set = {};
    WORD_NAMES.forEach(function (w) { Array.from(w).forEach(function (ch) { set[ch] = 1; }); });
    ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차', '카', '타', '파', '하', '또', '뽀', '꼬', '쭈'].forEach(function (c) { set[c] = 1; });
    return Object.keys(set);
  })();

  var WB_TABS = [
    { id: 'fill', label: '빈칸 낱말', emoji: '🧩' },
    { id: 'color', label: '도안 색칠', emoji: '🎨' },
    { id: 'jamo', label: '자모 잇기', emoji: '🔤' },
    { id: 'sound', label: '그림 소리', emoji: '🔊' }
  ];

  var wb = {
    tab: 'fill',
    fill: { round: 0, total: 10, deck: null, cur: null, solved: false, cool: false },
    color: { design: 0, color: '#FF5A5F', tool: 'pen', undo: [], art: null, actx: null, outline: null, mask: null, display: null, dctx: null, dirty: false, drawing: false, last: null },
    jamo: { round: 0, total: 6, pairs: [], matched: [], sel: null, locked: false, rounds: null, orderL: [0, 1, 2], orderR: [0, 1, 2] },
    sound: { last: null }
  };
  var jamoTimer = null;

  // ======================================================================
  // 빈칸 낱말
  // ======================================================================
  function buildSyllableOptions(answer, n) {
    var set = {};
    set[answer] = 1;
    function add(x) { if (x && !set[x] && Object.keys(set).length < n) set[x] = 1; }
    var p = sylParts(answer);
    var pool = SYL_POOL.filter(function (s) { return s !== answer; });
    // 1) 낱말에 쓰인 글자 중 같은 첫소리 (예: 토끼의 '끼' -> 토, 타 ...)
    shuffle(pool.filter(function (s) { var q = sylParts(s); return p && q && q.cho === p.cho; })).forEach(add);
    // 2) 낱말에 쓰인 글자 중 같은 홀소리 (예: 꽃 -> 도, 모, 토, 공 ...)
    shuffle(pool.filter(function (s) { var q = sylParts(s); return p && q && q.jung === p.jung; })).forEach(add);
    // 3) 같은 첫소리·받침 없는 쉬운 글자 (예: 까, 꼬, 꺼, 끄)
    if (p) {
      var vowels = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].filter(function (j) { return j !== p.jung; }));
      for (var i = 0; i < vowels.length && Object.keys(set).length < n; i++) add(makeSyl(p.cho, vowels[i], 0));
      // 4) 같은 홀소리·받침 없는 글자 (예: 고, 도, 보, 소)
      var chos = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].filter(function (c) { return c !== p.cho; }));
      for (var j = 0; j < chos.length && Object.keys(set).length < n; j++) add(makeSyl(chos[j], p.jung, 0));
    }
    var guard = 0;
    while (Object.keys(set).length < n && guard < 200) { guard++; add(rnd(SYL_POOL)); }
    return Object.keys(set).slice(0, n);
  }
  function makeFillQ(word) {
    var syls = Array.from(word);
    var blank = Math.floor(Math.random() * syls.length);
    var answer = syls[blank];
    var opts = buildSyllableOptions(answer, 4);
    return { word: word, syls: syls, blank: blank, answer: answer, options: shuffle(opts) };
  }
  function startFillGame() {
    wb.fill.deck = shuffle(WORD_NAMES).slice(0, wb.fill.total);
    wb.fill.round = 0; wb.fill.solved = false; wb.fill.cool = false;
    wb.fill.cur = makeFillQ(wb.fill.deck[0]);
  }
  function renderWorkbookFill(body) {
    var f = wb.fill;
    if (!f.deck) startFillGame();
    if (f.round >= f.total) {
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS['사과'] + '</div>' +
          '<h3 class="result-title">빈칸 낱말 ' + f.total + '개를 모두 풀었어요!</h3>' +
          '<p class="result-sub">모르는 글자도 척척! 정말 잘했어요.</p>' +
          '<div class="result-acts"><button class="btn primary" data-fill-again>🔄 다시 하기</button></div>' +
        '</div>';
      return;
    }
    if (!f.cur) f.cur = makeFillQ(f.deck[f.round]);
    var q = f.cur;
    var tiles = q.syls.map(function (s, i) {
      if (i === q.blank) return '<span class="f-tile blank" data-blank>?</span>';
      return '<span class="f-tile">' + esc(s) + '</span>';
    }).join('');
    var opts = q.options.map(function (s) {
      return '<button class="fill-opt" data-fill-opt="' + esc(s) + '">' + esc(s) + '</button>';
    }).join('');
    body.innerHTML =
      '<div class="panel">' +
        '<div class="stage-bar"><span>빈칸 낱말 <b>' + (f.round + 1) + '</b> / ' + f.total + '</span><div class="dots" aria-hidden="true">' + dots(f.total, f.round) + '</div></div>' +
        '<div class="fill-card" id="fillCard" data-answer="' + esc(q.answer) + '">' +
          '<button class="fill-art" data-fill-say aria-label="' + esc(q.word) + ' 듣기">' + icon(q.word) + '</button>' +
          '<p class="prompt" style="margin:8px 0 0">빈칸에 들어갈 글자를 골라 봐!</p>' +
          '<div class="fill-word">' + tiles + '</div>' +
          '<div class="fill-opts">' + opts + '</div>' +
        '</div>' +
      '</div>';
  }
  function onFillOpt(btn) {
    var f = wb.fill; if (!f.cur || f.solved || f.cool) return;
    var q = f.cur; var pick = btn.dataset.fillOpt;
    if (pick === q.answer) {
      f.solved = true;
      btn.style.borderColor = 'var(--good)'; btn.style.background = 'var(--good-soft)'; btn.style.boxShadow = '0 5px 0 var(--good)';
      var blank = $('#fillCard [data-blank]');
      if (blank) { blank.classList.remove('blank'); blank.classList.add('solved'); blank.textContent = q.answer; }
      sfx.correct(); addStar('workbook', 1);
      store.set('ce_fill_solved', store.num('ce_fill_solved', 0) + 1);
      confetti($('#fillCard'));
      speak(q.word + '! 정답이야!', { rate: 0.82 });
      setTimeout(function () {
        f.round++; f.solved = false; f.cur = null;
        if (CE.state.screen === 'workbook' && wb.tab === 'fill') renderWorkbook();
      }, 1500);
    } else {
      f.cool = true;
      btn.classList.add('wrong'); sfx.wrong();
      speak('음, 다시 들어볼까?', { rate: 0.9 });
      setTimeout(function () { btn.classList.remove('wrong'); f.cool = false; }, 650);
    }
  }
  function dots(total, done) {
    var out = '';
    for (var i = 0; i < total; i++) out += '<span class="dot ' + (i < done ? 'on' : '') + (i === done ? ' now' : '') + '"></span>';
    return out;
  }

  // ======================================================================
  // 도안 색칠하기 — 선 그림(Path2D) + 물감통(flood fill)
  // ======================================================================
  var PW = 800, PH = 560;
  var COLOR_PAGES = [
    {
      id: 'rabbit', name: '토끼와 당근',
      shapes: [
        { e: [325, 108, 42, 105, -8] }, { e: [475, 108, 42, 105, 8] },
        { e: [325, 104, 18, 62, -8] }, { e: [475, 104, 18, 62, 8] },
        { e: [400, 452, 145, 105, 0] }, { e: [400, 470, 86, 68, 0] },
        { e: [318, 540, 52, 22, 0] }, { e: [482, 540, 52, 22, 0] },
        { e: [400, 238, 150, 118, 0] },
        { c: [352, 228, 14] }, { c: [448, 228, 14] },
        { e: [400, 262, 14, 10, 0] },
        'M400 272 V284 M400 284 Q388 298 374 290 M400 284 Q412 298 426 290',
        'M300 258 H250 M302 272 L254 284 M500 258 H550 M498 272 L546 284',
        { c: [318, 272, 20] }, { c: [482, 272, 20] },
        'M590 352 Q628 338 652 366 Q640 448 598 500 Q566 470 590 352 Z',
        'M604 396 L628 402 M600 428 L622 434 M592 458 L610 462',
        'M604 350 Q586 310 560 300 Q566 330 590 356 Z',
        'M610 348 Q614 304 640 286 Q644 322 622 350 Z',
        'M596 350 Q570 330 548 336 Q566 352 592 358 Z',
        'M128 540 Q120 480 132 440',
        'M128 500 Q100 480 86 492 Q104 512 128 504 Z',
        { c: [132, 410, 20] }, { c: [104, 430, 20] }, { c: [160, 430, 20] }, { c: [112, 458, 20] }, { c: [152, 458, 20] },
        { c: [132, 440, 18] }
      ]
    },
    {
      id: 'cat', name: '고양이',
      shapes: [
        'M268 190 L250 70 L368 138 Z', 'M532 190 L550 70 L432 138 Z',
        'M286 170 L276 102 L338 138 Z', 'M514 170 L524 102 L462 138 Z',
        { e: [400, 448, 118, 108, 0] },
        'M500 500 Q640 520 648 420 Q652 370 610 372 Q590 378 598 404 Q620 470 512 452 Z',
        { e: [400, 226, 140, 118, 0] },
        { e: [350, 222, 20, 24, 0] }, { e: [450, 222, 20, 24, 0] },
        'M386 262 H414 L400 278 Z',
        'M400 278 Q390 294 376 286 M400 278 Q410 294 424 286',
        'M300 270 L246 260 M300 284 L250 292 M500 270 L554 260 M500 284 L550 292',
        'M360 118 L368 146 M400 110 V140 M440 118 L432 146',
        { e: [352, 530, 44, 22, 0] }, { e: [448, 530, 44, 22, 0] },
        { c: [318, 268, 16] }, { c: [482, 268, 16] }
      ]
    },
    {
      id: 'fish', name: '물고기',
      shapes: [
        'M515 280 L680 175 Q635 280 680 385 Z',
        'M300 155 Q350 70 430 160 Z',
        'M330 405 Q360 470 430 405 Z',
        { e: [330, 280, 195, 130, 0] },
        { c: [250, 250, 22] }, { c: [250, 250, 9] },
        'M176 300 Q210 330 250 312',
        'M300 200 Q270 280 300 360',
        'M380 220 q20 20 0 40 M430 240 q20 20 0 40 M380 300 q20 20 0 40 M430 320 q20 20 0 40',
        { c: [130, 150, 26] }, { c: [86, 98, 16] }, { c: [152, 74, 12] },
        { c: [600, 520, 24] }, { c: [662, 530, 16] }, { c: [548, 534, 12] },
        'M84 540 Q112 468 84 410 Q62 474 98 540 Z',
        'M150 540 Q176 486 148 446 Q128 494 164 540 Z'
      ]
    },
    {
      id: 'butterfly', name: '나비',
      shapes: [
        'M390 150 Q360 80 320 70 M410 150 Q440 80 480 70',
        { c: [320, 70, 10] }, { c: [480, 70, 10] },
        'M380 230 Q260 60 130 120 Q70 160 110 250 Q150 330 380 300 Z',
        'M380 320 Q220 340 190 430 Q180 510 270 520 Q360 480 385 360 Z',
        'M420 230 Q540 60 670 120 Q730 160 690 250 Q650 330 420 300 Z',
        'M420 320 Q580 340 610 430 Q620 510 530 520 Q440 480 415 360 Z',
        { c: [210, 200, 28] }, { c: [590, 200, 28] }, { c: [250, 420, 22] }, { c: [550, 420, 22] },
        { c: [162, 204, 12] }, { c: [638, 204, 12] },
        { e: [400, 300, 24, 130, 0] },
        { c: [400, 168, 26] }
      ]
    },
    {
      id: 'car', name: '자동차',
      shapes: [
        { c: [90, 96, 46] },
        'M90 26 V6 M90 166 V186 M20 96 H2 M180 96 H158 M40 46 L26 32 M154 160 L140 146 M140 46 L154 32 M26 160 L40 146',
        'M600 90 Q600 60 630 60 Q640 40 668 46 Q696 40 700 66 Q724 70 720 92 Z',
        'M100 370 Q100 300 170 292 L300 286 Q340 190 440 182 L560 182 Q625 190 665 285 L706 302 Q744 322 744 372 L744 402 Q744 422 718 422 H130 Q100 422 100 395 Z',
        'M335 285 Q360 215 432 205 L432 285 Z',
        'M456 205 L552 205 Q592 225 612 285 L456 285 Z',
        { c: [252, 422, 62] }, { c: [612, 422, 62] }, { c: [252, 422, 26] }, { c: [612, 422, 26] },
        { e: [722, 340, 12, 18, 0] },
        'M445 290 V420 M465 320 H500'
      ]
    },
    {
      id: 'cake', name: '케이크',
      shapes: [
        { e: [400, 508, 265, 38, 0] },
        { r: [200, 348, 400, 142, 22] },
        { r: [272, 236, 256, 112, 20] },
        'M200 378 q25 26 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V348 H200 Z',
        'M272 268 q21 22 42 0 t43 0 t43 0 t43 0 t42 0 t43 0 V236 H272 Z',
        { r: [332, 140, 24, 96, 6] }, { r: [388, 124, 24, 112, 6] }, { r: [444, 140, 24, 96, 6] },
        'M344 118 Q362 94 344 62 Q326 94 344 118 Z',
        'M400 100 Q420 74 400 40 Q380 74 400 100 Z',
        'M456 118 Q474 94 456 62 Q438 94 456 118 Z',
        { c: [296, 218, 20] }, { c: [504, 218, 20] },
        'M296 198 Q292 180 306 170 M504 198 Q508 180 494 170',
        { c: [268, 432, 16] }, { c: [356, 452, 16] }, { c: [444, 452, 16] }, { c: [532, 432, 16] }, { c: [400, 414, 16] },
        { c: [330, 302, 12] }, { c: [400, 312, 12] }, { c: [470, 302, 12] }
      ]
    },
    {
      id: 'flower', name: '꽃',
      shapes: [
        { e: [518, 230, 112, 72, 0] },
        { e: [459, 332, 112, 72, 60] },
        { e: [341, 332, 112, 72, 120] },
        { e: [282, 230, 112, 72, 180] },
        { e: [341, 128, 112, 72, 240] },
        { e: [459, 128, 112, 72, 300] },
        { c: [400, 230, 74] },
        'M386 300 Q366 420 390 548 H412 Q394 420 416 300 Z',
        'M390 430 Q300 366 222 402 Q286 470 392 456 Z',
        'M410 470 Q500 410 578 444 Q512 512 408 498 Z',
        'M620 548 Q612 500 624 468',
        { c: [624, 442, 22] }, { c: [600, 458, 22] }, { c: [648, 458, 22] }, { c: [608, 480, 22] }, { c: [640, 480, 22] },
        { c: [624, 462, 18] }
      ]
    },
    {
      id: 'house', name: '집',
      shapes: [
        { c: [108, 104, 54] },
        'M108 30 V8 M108 178 V200 M34 104 H12 M182 104 H204 M54 50 L38 34 M162 158 L178 174 M162 50 L178 34 M54 158 L38 174',
        'M600 92 Q600 62 630 62 Q640 42 668 48 Q696 42 700 68 Q724 72 720 94 Z',
        'M0 520 Q400 462 800 520 V560 H0 Z',
        { r: [504, 146, 52, 96, 6] },
        { c: [530, 114, 20] }, { c: [556, 84, 16] }, { c: [578, 58, 12] },
        { r: [240, 270, 320, 250, 16] },
        'M186 282 L400 86 L614 282 Z',
        { r: [362, 390, 76, 130, 12] }, { c: [424, 460, 8] },
        { c: [318, 342, 44] }, 'M274 342 H362 M318 298 V386',
        { r: [452, 314, 78, 78, 8] }, 'M491 314 V392 M452 353 H530',
        { c: [150, 516, 40] }, { c: [202, 504, 44] }, { c: [212, 534, 34] },
        { c: [644, 516, 40] }, { c: [694, 506, 44] }
      ]
    }
  ];

  function traceShape(ctx, sh) {
    if (typeof sh === 'string') return;
    ctx.beginPath();
    if (sh.e) {
      ctx.ellipse(sh.e[0], sh.e[1], sh.e[2], sh.e[3], (sh.e[4] || 0) * Math.PI / 180, 0, Math.PI * 2);
    } else if (sh.c) {
      ctx.arc(sh.c[0], sh.c[1], sh.c[2], 0, Math.PI * 2);
    } else if (sh.r) {
      var x = sh.r[0], y = sh.r[1], w = sh.r[2], h = sh.r[3], r = Math.min(sh.r[4] || 0, w / 2, h / 2);
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }
  function drawColorOutline(ctx, idx, lw) {
    var page = COLOR_PAGES[idx]; if (!page) return;
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = '#5B4636';
    ctx.lineWidth = lw || 9;
    page.shapes.forEach(function (sh) {
      if (typeof sh === 'string') {
        var p = new Path2D(sh);
        ctx.stroke(p);
      } else {
        traceShape(ctx, sh);
        ctx.stroke();
      }
    });
    ctx.restore();
  }

  var PALETTE = ['#FF5A5F', '#FF9F43', '#FFD93D', '#8BD46B', '#39B97C', '#4FB8F0', '#4D6BE0', '#9B6BFF', '#FF8FB1', '#A9744F', '#3A3238', '#FFFFFF'];
  var TOOL_WIDTH = { pen: 15, eraser: 34 };

  function initPaintCanvas() {
    var display = $('#paintCanvas'); if (!display) return;
    display.width = PW; display.height = PH;
    var art = document.createElement('canvas'); art.width = PW; art.height = PH;
    var actx = art.getContext('2d', { willReadFrequently: true });
    actx.fillStyle = '#FFFFFF'; actx.fillRect(0, 0, PW, PH);
    var outline = document.createElement('canvas'); outline.width = PW; outline.height = PH;
    var octx = outline.getContext('2d', { willReadFrequently: true });
    drawColorOutline(octx, wb.color.design, 9);
    var data = octx.getImageData(0, 0, PW, PH).data;
    var mask = new Uint8Array(PW * PH);
    for (var i = 0; i < PW * PH; i++) { if (data[i * 4 + 3] > 60) mask[i] = 1; }
    var c = wb.color;
    c.art = art; c.actx = actx; c.outline = outline; c.mask = mask; c.display = display;
    c.dctx = display.getContext('2d'); c.undo = []; c.dirty = false; c.drawing = false; c.last = null;
    compositePaint();

    function pt(e) {
      var r = display.getBoundingClientRect();
      return { x: (e.clientX - r.left) * PW / r.width, y: (e.clientY - r.top) * PH / r.height };
    }
    display.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { display.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
      var p = pt(e);
      pushPaintUndo();
      c.dirty = true;
      if (c.tool === 'fill') {
        floodFill(p.x, p.y);
        compositePaint();
        sfx.tick();
        return;
      }
      c.drawing = true; c.last = p;
      var col = (c.tool === 'eraser') ? '#FFFFFF' : c.color;
      var lw = TOOL_WIDTH[c.tool] || 15;
      c.actx.strokeStyle = col; c.actx.fillStyle = col;
      c.actx.lineWidth = lw; c.actx.lineCap = 'round'; c.actx.lineJoin = 'round';
      c.actx.beginPath(); c.actx.arc(p.x, p.y, lw / 2, 0, Math.PI * 2); c.actx.fill();
      compositePaint();
    });
    display.addEventListener('pointermove', function (e) {
      if (!c.drawing) return;
      e.preventDefault();
      var p = pt(e);
      c.actx.strokeStyle = (c.tool === 'eraser') ? '#FFFFFF' : c.color;
      c.actx.lineWidth = TOOL_WIDTH[c.tool] || 15;
      c.actx.lineCap = 'round'; c.actx.lineJoin = 'round';
      c.actx.beginPath(); c.actx.moveTo(c.last.x, c.last.y); c.actx.lineTo(p.x, p.y); c.actx.stroke();
      c.last = p;
      compositePaint();
    });
    function up() { c.drawing = false; }
    display.addEventListener('pointerup', up);
    display.addEventListener('pointercancel', up);
  }
  function compositePaint() {
    var c = wb.color; if (!c.dctx || !c.art) return;
    c.dctx.save();
    c.dctx.fillStyle = '#FFFFFF'; c.dctx.fillRect(0, 0, PW, PH);
    c.dctx.drawImage(c.art, 0, 0);
    c.dctx.drawImage(c.outline, 0, 0);
    c.dctx.restore();
  }
  function pushPaintUndo() {
    var c = wb.color; if (!c.art) return;
    try { c.undo.push(c.art.toDataURL('image/png')); if (c.undo.length > 8) c.undo.shift(); } catch (e) { /* 무시 */ }
  }
  function undoPaint() {
    var c = wb.color;
    if (!c.art || !c.undo.length) { toast('되돌릴 게 없어요', 1300); return; }
    var url = c.undo.pop();
    var im = new Image();
    im.onload = function () {
      c.actx.save();
      c.actx.fillStyle = '#FFFFFF'; c.actx.fillRect(0, 0, PW, PH);
      c.actx.drawImage(im, 0, 0, PW, PH);
      c.actx.restore();
      compositePaint();
    };
    im.src = url;
    sfx.tick();
  }
  function clearPaint() {
    var c = wb.color; if (!c.art) return;
    pushPaintUndo();
    c.actx.fillStyle = '#FFFFFF'; c.actx.fillRect(0, 0, PW, PH);
    compositePaint();
    c.dirty = false;
    sfx.pop();
    toast('새 종이로 바꿨어요! 되돌리기로 살릴 수 있어요', 1900);
  }
  function hexToRgb(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function floodFill(sx, sy) {
    var c = wb.color; if (!c.art) return;
    sx = Math.max(0, Math.min(PW - 1, Math.floor(sx)));
    sy = Math.max(0, Math.min(PH - 1, Math.floor(sy)));
    var start = sy * PW + sx;
    if (c.mask[start]) return; // 선 위를 눌렀어요
    var img = c.actx.getImageData(0, 0, PW, PH);
    var d = img.data;
    var o = start * 4;
    var sr = d[o], sg = d[o + 1], sb = d[o + 2];
    var rgb = hexToRgb(c.color);
    var tr = rgb[0], tg = rgb[1], tb = rgb[2];
    if (Math.abs(sr - tr) + Math.abs(sg - tg) + Math.abs(sb - tb) < 20) return;
    var visited = new Uint8Array(PW * PH);
    var stack = new Int32Array(PW * PH);
    var sp = 0;
    stack[sp++] = start; visited[start] = 1;
    var tol = 72;
    while (sp > 0) {
      var p = stack[--sp];
      var po = p * 4;
      d[po] = tr; d[po + 1] = tg; d[po + 2] = tb; d[po + 3] = 255;
      var x = p % PW;
      if (x > 0) { var q1 = p - 1; if (!visited[q1] && !c.mask[q1] && closeColor(d, q1 * 4, sr, sg, sb, tol)) { visited[q1] = 1; stack[sp++] = q1; } }
      if (x < PW - 1) { var q2 = p + 1; if (!visited[q2] && !c.mask[q2] && closeColor(d, q2 * 4, sr, sg, sb, tol)) { visited[q2] = 1; stack[sp++] = q2; } }
      if (p >= PW) { var q3 = p - PW; if (!visited[q3] && !c.mask[q3] && closeColor(d, q3 * 4, sr, sg, sb, tol)) { visited[q3] = 1; stack[sp++] = q3; } }
      if (p < PW * (PH - 1)) { var q4 = p + PW; if (!visited[q4] && !c.mask[q4] && closeColor(d, q4 * 4, sr, sg, sb, tol)) { visited[q4] = 1; stack[sp++] = q4; } }
    }
    c.actx.putImageData(img, 0, 0);
  }
  function closeColor(d, o, r, g, b, tol) {
    return (Math.abs(d[o] - r) + Math.abs(d[o + 1] - g) + Math.abs(d[o + 2] - b)) <= tol;
  }

  function renderWorkbookColor(body) {
    var c = wb.color;
    body.innerHTML =
      '<div class="design-row" role="group" aria-label="색칠 도안 고르기">' +
        COLOR_PAGES.map(function (p, i) {
          return '<button class="design-btn ' + (i === c.design ? 'active' : '') + '" data-design="' + i + '"><canvas width="144" height="100" aria-hidden="true"></canvas><span>' + esc(p.name) + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="panel" style="padding:12px">' +
        '<div class="paint-stage"><canvas id="paintCanvas" aria-label="색칠하는 그림판"></canvas></div>' +
        '<div class="paint-tools">' +
          '<div class="palette" role="group" aria-label="색 고르기">' +
            PALETTE.map(function (col) {
              return '<button class="swatch ' + (c.tool !== 'eraser' && col === c.color ? 'active' : '') + '" data-color="' + col + '" style="background:' + (col === '#FFFFFF' ? '#fff' : col) + '" aria-label="색 ' + col + '"></button>';
            }).join('') +
          '</div>' +
          '<div class="tool-row">' +
            '<button class="tool-btn ' + (c.tool === 'pen' ? 'active' : '') + '" data-tool="pen">🖍 펜</button>' +
            '<button class="tool-btn ' + (c.tool === 'fill' ? 'active' : '') + '" data-tool="fill">🪣 물감통</button>' +
            '<button class="tool-btn ' + (c.tool === 'eraser' ? 'active' : '') + '" data-tool="eraser">🧽 지우개</button>' +
            '<button class="tool-btn" data-paint-act="undo">↩ 되돌리기</button>' +
            '<button class="tool-btn" data-paint-act="clear">🧹 전체 지우기</button>' +
          '</div>' +
          '<div class="paint-actions"><button class="btn primary" data-paint-act="finish">⭐ 다 그렸어요</button></div>' +
        '</div>' +
      '</div>';
    // 도안 그림 미리보기
    $$('#scr-workbook .design-btn canvas').forEach(function (cv, i) {
      var ctx = cv.getContext('2d'); if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.setTransform(cv.width / PW, 0, 0, cv.height / PH, 0, 0);
      drawColorOutline(ctx, i, 18);
    });
    initPaintCanvas();
  }

  // ======================================================================
  // 자모 잇기
  // ======================================================================
  var JAMO_GROUPS = {
    'ㄱ': ['강아지', '고양이', '기린', '귤', '기차', '가방', '공', '구름'],
    'ㄴ': ['나비', '나무', '눈'],
    'ㄷ': ['딸기', '달'],
    'ㅁ': ['물', '모자'],
    'ㅂ': ['바나나', '버스', '비행기', '배', '불', '빵'],
    'ㅅ': ['사자', '사과', '수박', '소방차', '신발', '시계'],
    'ㅇ': ['엄마', '아빠', '아기', '우산', '연필', '인형', '우유', '아이스크림'],
    'ㅈ': ['자동차', '집'],
    'ㅊ': ['책'],
    'ㅋ': ['코끼리', '케이크', '코'],
    'ㅌ': ['토끼'],
    'ㅍ': ['포도', '피자'],
    'ㅎ': ['해', '학교']
  };
  var JAMO_KEYS = Object.keys(JAMO_GROUPS);

  function startJamoGame() {
    clearTimeout(jamoTimer);
    wb.jamo.round = 0; wb.jamo.matched = []; wb.jamo.sel = null; wb.jamo.locked = false;
    startJamoRound();
  }
  function startJamoRound() {
    clearTimeout(jamoTimer);
    var keys = pickN(JAMO_KEYS, 3);
    wb.jamo.pairs = keys.map(function (k) { return { jamo: k, word: rnd(JAMO_GROUPS[k]) }; });
    wb.jamo.orderL = shuffle([0, 1, 2]);
    wb.jamo.orderR = shuffle([0, 1, 2]);
    wb.jamo.matched = [];
    wb.jamo.sel = null; wb.jamo.locked = false;
  }
  function renderWorkbookJamo(body) {
    var j = wb.jamo;
    if (!j.pairs || !j.pairs.length) startJamoGame();
    if (j.round >= j.total) {
      body.innerHTML =
        '<div class="panel result">' +
          '<div class="result-art">' + ICONS['학교'] + '</div>' +
          '<h3 class="result-title">첫소리 짝을 모두 이었어요!</h3>' +
          '<p class="result-sub">글자의 첫소리를 잘 찾았구나!</p>' +
          '<div class="result-acts"><button class="btn primary" data-jamo-again>🔄 한 번 더</button></div>' +
        '</div>';
      return;
    }
    var left = j.orderL.map(function (pi) {
      var p = j.pairs[pi];
      return '<button class="jamo-card jamo-left ' + (j.matched.indexOf(pi) !== -1 ? 'matched' : '') + (j.sel && j.sel.side === 'L' && j.sel.pi === pi ? ' sel' : '') + '" data-jamo-side="L" data-pair="' + pi + '" aria-label="첫소리 ' + p.jamo + '">' + p.jamo + '</button>';
    }).join('');
    var right = j.orderR.map(function (pi) {
      var p = j.pairs[pi];
      return '<button class="jamo-card jamo-right ' + (j.matched.indexOf(pi) !== -1 ? 'matched' : '') + (j.sel && j.sel.side === 'R' && j.sel.pi === pi ? ' sel' : '') + '" data-jamo-side="R" data-pair="' + pi + '" aria-label="' + esc(p.word) + '"><span class="ico jamo-pic">' + ICONS[p.word] + '</span><span class="jamo-word">' + esc(p.word) + '</span></button>';
    }).join('');
    body.innerHTML =
      '<div class="panel">' +
        '<div class="stage-bar"><span>자모 잇기 <b>' + (j.round + 1) + '</b> / ' + j.total + '</span><span>이은 짝 <b>' + j.matched.length + '</b> / 3</span></div>' +
        '<p class="prompt">첫소리 글자와 그림을 이어 줘!</p>' +
        '<div class="jamo-board" id="jamoBoard" data-answer="' + esc(j.pairs.map(function (p) { return p.jamo + ':' + p.word; }).join(',')) + '">' +
          '<svg class="jamo-lines" aria-hidden="true"></svg>' +
          '<div class="jamo-col">' + left + '</div>' +
          '<div class="jamo-col">' + right + '</div>' +
        '</div>' +
      '</div>';
    // 새 board가 그려진 뒤 선을 다시 그려요
    requestAnimationFrame(function () { if (CE.state.screen === 'workbook' && wb.tab === 'jamo') drawJamoLines(); });
  }
  function drawJamoLines() {
    var board = $('#jamoBoard'); if (!board) return;
    var svg = board.querySelector('.jamo-lines'); if (!svg) return;
    var br = board.getBoundingClientRect();
    var j = wb.jamo;
    var s = '';
    j.matched.forEach(function (pi) {
      var lb = board.querySelector('.jamo-card[data-jamo-side="L"][data-pair="' + pi + '"]');
      var rb = board.querySelector('.jamo-card[data-jamo-side="R"][data-pair="' + pi + '"]');
      if (!lb || !rb) return;
      var lr = lb.getBoundingClientRect(), rr = rb.getBoundingClientRect();
      var x1 = lr.right - br.left, y1 = lr.top + lr.height / 2 - br.top;
      var x2 = rr.left - br.left, y2 = rr.top + rr.height / 2 - br.top;
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#F2842B" stroke-width="7" stroke-linecap="round"/>';
      s += '<circle cx="' + x1 + '" cy="' + y1 + '" r="7" fill="#F2842B"/><circle cx="' + x2 + '" cy="' + y2 + '" r="7" fill="#F2842B"/>';
    });
    svg.innerHTML = s;
  }
  function onJamoCard(btn) {
    var j = wb.jamo; if (!j.pairs || j.locked) return;
    var side = btn.dataset.jamoSide; var pi = parseInt(btn.dataset.pair, 10);
    if (j.matched.indexOf(pi) !== -1) return;
    if (!j.sel) { j.sel = { side: side, pi: pi }; sfx.tap(); renderWorkbook(); return; }
    if (j.sel.side === side) {
      if (j.sel.pi === pi) { j.sel = null; sfx.tap(); renderWorkbook(); return; }
      j.sel = { side: side, pi: pi }; sfx.tap(); renderWorkbook(); return;
    }
    if (j.sel.pi === pi) {
      // 짝이 맞았어요!
      j.matched.push(pi);
      var p = j.pairs[pi];
      j.sel = null;
      sfx.correct(); addStar('workbook', 1);
      speak(p.word + '! 첫소리가 딱 맞았어!', { rate: 0.85 });
      if (j.matched.length >= 3) {
        j.locked = true;
        addStar('workbook', 1);
        confetti($('#jamoBoard'));
        sfx.fanfare();
        speak('세 짝을 모두 이었어요! 정말 잘했어!', { rate: 0.88 });
        renderWorkbook();
        requestAnimationFrame(drawJamoLines);
        clearTimeout(jamoTimer);
        jamoTimer = setTimeout(function () {
          if (CE.state.screen !== 'workbook' || wb.tab !== 'jamo') return;
          j.round++;
          if (j.round < j.total) startJamoRound();
          wb.jamo.locked = false;
          renderWorkbook();
        }, 1800);
      } else {
        renderWorkbook();
        requestAnimationFrame(drawJamoLines);
      }
    } else {
      // 다른 짝을 골랐어요
      j.locked = true;
      sfx.wrong();
      speak('음, 다시 해볼까?', { rate: 0.92 });
      var lsel = j.sel;
      var cards = $$('#jamoBoard .jamo-card[data-jamo-side="' + lsel.side + '"][data-pair="' + lsel.pi + '"], #jamoBoard .jamo-card[data-jamo-side="' + side + '"][data-pair="' + pi + '"]');
      cards.forEach(function (c) { c.classList.add('wrong'); });
      setTimeout(function () {
        j.sel = null; j.locked = false;
        if (CE.state.screen === 'workbook' && wb.tab === 'jamo') renderWorkbook();
      }, 560);
    }
  }

  // ======================================================================
  // 그림 소리
  // ======================================================================
  var SOUNDS = [
    { name: '소방차', ono: '삐뽀삐뽀!', say: '소방차! 삐뽀삐뽀!', fn: 'vehicle_fire' },
    { name: '자동차', ono: '부릉부릉!', say: '자동차! 부릉부릉!', fn: 'vehicle_car' },
    { name: '기차', ono: '칙칙폭폭!', say: '기차! 칙칙폭폭!', fn: 'vehicle_train' },
    { name: '비행기', ono: '슈우우웅~', say: '비행기! 슈우우웅!', fn: 'vehicle_plane' },
    { name: '버스', ono: '붕붕!', say: '버스! 붕붕!', fn: 'vehicle_bus' },
    { name: '배', ono: '뚜우 뚜우~', say: '배! 뚜우 뚜우!', fn: 'vehicle_ship' },
    { name: '강아지', ono: '멍멍!', say: '강아지! 멍멍!', fn: 'animal_dog' },
    { name: '고양이', ono: '야옹야옹~', say: '고양이! 야옹야옹!', fn: 'animal_cat' },
    { name: '사자', ono: '어흥!', say: '사자! 어흥!', fn: 'animal_lion' },
    { name: '코끼리', ono: '뿌우우~', say: '코끼리! 뿌우우!', fn: 'animal_elephant' },
    { name: '토끼', ono: '깡충깡충!', say: '토끼! 깡충깡충!', fn: 'animal_rabbit' },
    { name: '나비', ono: '파닥파닥~', say: '나비! 파닥파닥!', fn: 'animal_butterfly' },
    { name: '시계', ono: '째깍째깍', say: '시계! 째깍째깍!', fn: 'thing_clock' },
    { name: '물', ono: '졸졸졸~', say: '물! 졸졸졸!', fn: 'thing_water' },
    { name: '불', ono: '활활~', say: '불! 활활!', fn: 'thing_fire' },
    { name: '아기', ono: '응애응애~', say: '아기! 응애응애!', fn: 'thing_baby' }
  ];
  function soundHeard(name) { return store.get('ce_sound_heard_' + name, '0') === '1'; }
  function renderWorkbookSound(body) {
    var heard = SOUNDS.filter(function (s) { return soundHeard(s.name); }).length;
    var last = wb.sound.last;
    body.innerHTML =
      '<div class="sound-hero" id="soundHero">' +
        '<span class="ico sh-ico" id="soundHeroIco">' + (last ? ICONS[last] : '👂') + '</span>' +
        '<div class="sh-text" id="soundHeroText">' + (last ? '<b>' + esc(last) + '</b> ' + esc((SOUNDS.filter(function (s) { return s.name === last; })[0] || {}).ono || '') : '그림을 눌러 소리를 들어 봐!') +
          '<small>' + heard + ' / ' + SOUNDS.length + '가지 소리를 들어봤어요</small></div>' +
      '</div>' +
      '<div class="sound-grid">' +
        SOUNDS.map(function (s, i) {
          return '<button class="sound-card ' + (soundHeard(s.name) ? 'heard' : '') + '" data-sound-idx="' + i + '" aria-label="' + esc(s.name) + ' ' + esc(s.ono) + '">' +
            '<span class="heard-star">' + ICONS['별'] + '</span>' +
            '<span class="ico sc-ico">' + ICONS[s.name] + '</span>' +
            '<span class="sc-name">' + esc(s.name) + '</span>' +
            '<span class="sc-ono">' + esc(s.ono) + '</span>' +
            '</button>';
        }).join('') +
      '</div>';
  }
  function onSoundCard(btn) {
    var i = parseInt(btn.dataset.soundIdx, 10);
    var s = SOUNDS[i]; if (!s) return;
    wb.sound.last = s.name;
    var isNew = !soundHeard(s.name);
    if (isNew) {
      store.set('ce_sound_heard_' + s.name, '1');
      addStar('workbook', 1);
      btn.classList.add('heard');
    }
    if (typeof sfx[s.fn] === 'function') sfx[s.fn]();
    speak(s.say, { rate: 0.8, pitch: 1.2 });
    // 위쪽 말풍선 갱신
    var hero = $('#soundHero');
    if (hero) {
      var ico = $('#soundHeroIco'), txt = $('#soundHeroText');
      if (ico) ico.innerHTML = ICONS[s.name];
      var heard = SOUNDS.filter(function (x) { return soundHeard(x.name); }).length;
      if (txt) txt.innerHTML = '<b>' + esc(s.name) + '</b> ' + esc(s.ono) + '<small>' + heard + ' / ' + SOUNDS.length + '가지 소리를 들어봤어요</small>';
      hero.classList.remove('bounce'); void hero.offsetWidth; hero.classList.add('bounce');
    }
    btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
  }

  // ======================================================================
  // 워크북 전체 그리기 & 이벤트
  // ======================================================================
  function renderWorkbookSeg() {
    var seg = $('#workbookSeg'); if (!seg) return;
    seg.innerHTML = WB_TABS.map(function (t) {
      var on = wb.tab === t.id;
      return '<button class="seg-btn ' + (on ? 'active' : '') + '" role="tab" aria-selected="' + on + '" data-wtab="' + t.id + '"><span class="seg-emoji" aria-hidden="true">' + t.emoji + '</span>' + t.label + '</button>';
    }).join('');
  }
  function renderWorkbook() {
    if (CE.state.screen !== 'workbook') return;
    renderWorkbookSeg();
    var body = $('#workbookBody'); if (!body) return;
    if (wb.tab === 'fill') renderWorkbookFill(body);
    else if (wb.tab === 'color') renderWorkbookColor(body);
    else if (wb.tab === 'jamo') renderWorkbookJamo(body);
    else renderWorkbookSound(body);
  }

  var wbBound = false;
  function bindWorkbook() {
    if (wbBound) return; wbBound = true;
    var root = $('#scr-workbook');
    root.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-wtab]'))) {
        sfx.tap(); stopSpeak(); clearTimeout(jamoTimer);
        wb.tab = t.dataset.wtab; wb.jamo.locked = false;
        if (wb.tab === 'jamo' && (!wb.jamo.pairs || !wb.jamo.pairs.length)) startJamoGame();
        renderWorkbook(); return;
      }
      // 빈칸 낱말
      if ((t = e.target.closest('[data-fill-opt]'))) { onFillOpt(t); return; }
      if (e.target.closest('[data-fill-say]')) {
        var f = wb.fill; if (!f.cur) return;
        sfx.pop(); speak(f.cur.word, { rate: 0.68 }); return;
      }
      if (e.target.closest('[data-fill-again]')) { sfx.pop(); startFillGame(); renderWorkbook(); return; }
      // 색칠
      if ((t = e.target.closest('[data-design]'))) {
        sfx.tap(); stopSpeak(); wb.color.design = parseInt(t.dataset.design, 10); renderWorkbook(); return;
      }
      if ((t = e.target.closest('[data-color]'))) {
        sfx.tick(); wb.color.color = t.dataset.color; wb.color.tool = 'pen';
        $$('#scr-workbook .swatch').forEach(function (s) { s.classList.toggle('active', s.dataset.color === wb.color.color); });
        $$('#scr-workbook .tool-btn[data-tool]').forEach(function (b) { b.classList.toggle('active', b.dataset.tool === 'pen'); });
        return;
      }
      if ((t = e.target.closest('[data-tool]'))) {
        sfx.tick(); wb.color.tool = t.dataset.tool;
        $$('#scr-workbook .tool-btn[data-tool]').forEach(function (b) { b.classList.toggle('active', b === t); });
        $$('#scr-workbook .swatch').forEach(function (s) { s.classList.toggle('active', wb.color.tool !== 'eraser' && s.dataset.color === wb.color.color); });
        return;
      }
      if ((t = e.target.closest('[data-paint-act]'))) {
        var act = t.dataset.paintAct;
        if (act === 'undo') { undoPaint(); return; }
        if (act === 'clear') { clearPaint(); return; }
        if (act === 'finish') {
          var page = COLOR_PAGES[wb.color.design];
          addStar('workbook', 1);
          store.set('ce_color_' + page.id, '1');
          confetti($('#paintCanvas'));
          sfx.fanfare();
          speak('와! 멋진 ' + page.name + ' 그림이 완성됐어요!', { rate: 0.88 });
          toast('멋진 그림이에요! ⭐ +1', 1800);
          return;
        }
      }
      // 자모 잇기
      if ((t = e.target.closest('[data-jamo-side]'))) { onJamoCard(t); return; }
      if (e.target.closest('[data-jamo-again]')) { sfx.pop(); startJamoGame(); renderWorkbook(); return; }
      // 그림 소리
      if ((t = e.target.closest('[data-sound-idx]'))) { onSoundCard(t); return; }
    });
    window.addEventListener('resize', function () {
      if (CE.state.screen === 'workbook' && wb.tab === 'jamo') drawJamoLines();
    });
  }

  CE.register('workbook', {
    enter: function () { bindWorkbook(); if (wb.tab === 'jamo' && (!wb.jamo.pairs || !wb.jamo.pairs.length)) startJamoGame(); renderWorkbook(); }
  });

  // 테스트·다음 놀이를 위해 몇 가지를 내보내요
  CE.WB = { wb: wb, COLOR_PAGES: COLOR_PAGES, SOUNDS: SOUNDS, renderWorkbook: renderWorkbook };
})();
