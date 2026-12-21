/* 채은이의 한글·두뇌 놀이터 — 07 미로 찾기 · 08 뒤집기 보드게임 · 09 그림 스케치북 */
(function () {
  'use strict';
  var CE = window.CE;
  var $ = CE.$, $$ = CE.$$, esc = CE.esc, icon = CE.icon, shuffle = CE.shuffle, rnd = CE.rnd, pickN = CE.pickN;
  var store = CE.store, sfx = CE.sfx, speak = CE.speak, stopSpeak = CE.stopSpeak, toast = CE.toast, confetti = CE.confetti, addStar = CE.addStar;
  var ICONS = window.CE_ICONS || {};

  // ======================================================================
  // 07 미로 찾기
  // ======================================================================
  var MAZE_SIZES = { 1: 6, 2: 8, 3: 11 };
  var MZ = 800, MPAD = 36;
  var maze = {
    level: 1, cols: 6, rows: 6, walls: null,
    path: [], cur: null, tracing: false, lastValid: null, won: false
  };
  var mazeHintAt = 0;

  function genMaze(cols, rows) {
    var g = [];
    for (var r = 0; r < rows; r++) {
      g.push([]);
      for (var c = 0; c < cols; c++) g[r].push({ N: 1, E: 1, S: 1, W: 1 });
    }
    var vis = [];
    for (var rr = 0; rr < rows; rr++) { vis.push(new Array(cols).fill(false)); }
    var dirs = [['N', 0, -1, 'S'], ['E', 1, 0, 'W'], ['S', 0, 1, 'N'], ['W', -1, 0, 'E']];
    var stack = [[0, 0]];
    vis[0][0] = true;
    while (stack.length) {
      var top = stack[stack.length - 1];
      var c = top[0], r = top[1];
      var opts = [];
      for (var i = 0; i < dirs.length; i++) {
        var d = dirs[i];
        var nc = c + d[1], nr = r + d[2];
        if (nc >= 0 && nr >= 0 && nc < cols && nr < rows && !vis[nr][nc]) opts.push(d);
      }
      if (!opts.length) { stack.pop(); continue; }
      var pick = opts[Math.floor(Math.random() * opts.length)];
      var nc2 = c + pick[1], nr2 = r + pick[2];
      g[r][c][pick[0]] = 0;
      g[nr2][nc2][pick[3]] = 0;
      vis[nr2][nc2] = true;
      stack.push([nc2, nr2]);
    }
    return g;
  }
  function mazeGeom() {
    var cell = (MZ - MPAD * 2) / maze.cols;
    return { pad: MPAD, cell: cell };
  }
  function cellCenter(c, r) {
    var gm = mazeGeom();
    return { x: gm.pad + (c + 0.5) * gm.cell, y: gm.pad + (r + 0.5) * gm.cell };
  }
  function cellAt(x, y) {
    var gm = mazeGeom();
    var c = Math.floor((x - gm.pad) / gm.cell);
    var r = Math.floor((y - gm.pad) / gm.cell);
    if (c < 0 || r < 0 || c >= maze.cols || r >= maze.rows) return null;
    return { c: c, r: r };
  }
  function openNeighbor(a, b) {
    if (b.c === a.c && b.r === a.r - 1) return maze.walls[a.r][a.c].N === 0;
    if (b.c === a.c && b.r === a.r + 1) return maze.walls[a.r][a.c].S === 0;
    if (b.r === a.r && b.c === a.c + 1) return maze.walls[a.r][a.c].E === 0;
    if (b.r === a.r && b.c === a.c - 1) return maze.walls[a.r][a.c].W === 0;
    return false;
  }
  function setTok(el, x, y) {
    if (!el) return;
    el.style.left = (x / MZ * 100) + '%';
    el.style.top = (y / MZ * 100) + '%';
  }
  function makeMaze(level) {
    maze.level = level;
    maze.cols = MAZE_SIZES[level];
    maze.rows = MAZE_SIZES[level];
    maze.walls = genMaze(maze.cols, maze.rows);
    maze.path = []; maze.cur = null; maze.tracing = false; maze.lastValid = null; maze.won = false;
  }
  function drawMaze() {
    var cv = $('#mazeCanvas'); if (!cv || !maze.walls) return;
    var ctx = cv.getContext('2d'); if (!ctx) return;
    var gm = mazeGeom(), cell = gm.cell, pad = gm.pad;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, MZ, MZ);
    ctx.fillStyle = '#FFFBF0'; ctx.fillRect(0, 0, MZ, MZ);
    // 출발·도착 칸 살짝 색칠
    ctx.fillStyle = 'rgba(255, 210, 120, .25)';
    ctx.fillRect(pad, pad, cell, cell);
    ctx.fillRect(pad + (maze.cols - 1) * cell, pad + (maze.rows - 1) * cell, cell, cell);
    // 지나온 길
    if (maze.path.length > 1) {
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(255, 158, 77, 0.42)'; ctx.lineWidth = cell * 0.48;
      ctx.beginPath();
      for (var i = 0; i < maze.path.length; i++) { if (i === 0) ctx.moveTo(maze.path[i].x, maze.path[i].y); else ctx.lineTo(maze.path[i].x, maze.path[i].y); }
      ctx.stroke();
      ctx.strokeStyle = '#F2842B'; ctx.lineWidth = cell * 0.13;
      ctx.beginPath();
      for (var j = 0; j < maze.path.length; j++) { if (j === 0) ctx.moveTo(maze.path[j].x, maze.path[j].y); else ctx.lineTo(maze.path[j].x, maze.path[j].y); }
      ctx.stroke();
      ctx.restore();
    }
    // 울타리(벽)
    var g = maze.walls;
    ctx.save();
    ctx.strokeStyle = '#58B27A'; ctx.lineWidth = Math.max(9, cell * 0.16);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (var r = 0; r < maze.rows; r++) {
      for (var c = 0; c < maze.cols; c++) {
        var x = pad + c * cell, y = pad + r * cell, w = g[r][c];
        if (w.N) { ctx.moveTo(x, y); ctx.lineTo(x + cell, y); }
        if (w.W) { ctx.moveTo(x, y); ctx.lineTo(x, y + cell); }
        if (r === maze.rows - 1 && w.S) { ctx.moveTo(x, y + cell); ctx.lineTo(x + cell, y + cell); }
        if (c === maze.cols - 1 && w.E) { ctx.moveTo(x + cell, y); ctx.lineTo(x + cell, y + cell); }
      }
    }
    ctx.stroke();
    ctx.restore();
  }
  function renderMazeDom() {
    var body = $('#mazeBody'); if (!body) return;
    var clears = store.num('ce_maze_clears_' + maze.level, 0);
    body.innerHTML =
      '<div class="maze-layout">' +
        '<div class="chips" role="group" aria-label="미로 단계 고르기" style="justify-content:center">' +
          [1, 2, 3].map(function (n) {
            return '<button class="chip ' + (maze.level === n ? 'active' : '') + '" data-maze-lv="' + n + '">' + n + '단계 <span class="chip-sub">' + MAZE_SIZES[n] + '×' + MAZE_SIZES[n] + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="maze-stage" id="mazeStage" data-cols="' + maze.cols + '" data-answer="' + esc(JSON.stringify(maze.walls)) + '">' +
          '<canvas id="mazeCanvas" width="800" height="800" aria-label="미로 그림판"></canvas>' +
          '<div class="maze-tokens" aria-hidden="true">' +
            '<div class="maze-tok rabbit" id="tokRabbit">' + ICONS['토끼'] + '</div>' +
            '<div class="maze-tok goal" id="tokGoal">' + ICONS['당근'] + '</div>' +
          '</div>' +
        '</div>' +
        '<p class="maze-hint" id="mazeHint">토토를 콕 누르고, 손가락을 떼지 말고 길을 그어 봐!</p>' +
        '<div class="maze-controls">' +
          '<button class="btn soft small" data-maze-act="redraw">🧹 다시 그리기</button>' +
          '<button class="btn primary" data-maze-act="new">🎲 새 미로</button>' +
        '</div>' +
        '<p class="maze-hint">이 미로를 ' + clears + '번 통과했어요 ⭐</p>' +
      '</div>';
    var gm = mazeGeom();
    var tokPct = (gm.cell * 0.84 / MZ * 100).toFixed(2) + '%';
    var rt = $('#tokRabbit'), gt = $('#tokGoal');
    [rt, gt].forEach(function (el) { if (el) { el.style.width = tokPct; el.style.height = tokPct; } });
    if (rt) rt.style.transition = 'none';
    // 화면을 나갔다 돌아온 경우: 그어 둔 길이 있으면 마지막 위치에서 이어서 시작해요
    var s = (maze.path.length && maze.lastValid) ? maze.lastValid : cellCenter(0, 0);
    var e = cellCenter(maze.cols - 1, maze.rows - 1);
    setTok(rt, s.x, s.y); setTok(gt, e.x, e.y);
    if (rt) { void rt.offsetWidth; rt.style.transition = ''; }
    bindMazeCanvas();
    drawMaze();
  }
  function bindMazeCanvas() {
    var cv = $('#mazeCanvas'); if (!cv) return;
    function pt(e) {
      var r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * MZ / r.width, y: (e.clientY - r.top) * MZ / r.height };
    }
    cv.addEventListener('pointerdown', function (e) {
      if (maze.won) return;
      e.preventDefault();
      var p = pt(e);
      var gm = mazeGeom();
      var start = cellCenter(0, 0);
      var dStart = Math.hypot(p.x - start.x, p.y - start.y);
      var canResume = maze.path.length > 0 && maze.lastValid && Math.hypot(p.x - maze.lastValid.x, p.y - maze.lastValid.y) < gm.cell * 1.3;
      if (!maze.path.length && dStart <= gm.cell * 0.95) {
        maze.path = [{ x: start.x, y: start.y }];
        maze.cur = { c: 0, r: 0 };
        maze.lastValid = { x: start.x, y: start.y };
        maze.tracing = true;
        try { cv.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
        setTok($('#tokRabbit'), start.x, start.y);
        sfx.tap();
        drawMaze();
        advanceMaze(p.x, p.y);
      } else if (canResume) {
        maze.tracing = true;
        try { cv.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
        advanceMaze(p.x, p.y);
      } else {
        var now = Date.now();
        if (now - mazeHintAt > 1200) {
          mazeHintAt = now;
          var rt = $('#tokRabbit');
          if (rt) { rt.classList.remove('wiggle'); void rt.offsetWidth; rt.classList.add('wiggle'); }
          var hint = $('#mazeHint');
          if (hint) hint.textContent = '토토를 콕 누르고 출발해 볼까?';
          sfx.pop();
        }
      }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!maze.tracing || maze.won) return;
      e.preventDefault();
      var p = pt(e);
      advanceMaze(p.x, p.y);
    });
    function end() { maze.tracing = false; }
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
  }
  function advanceMaze(tx, ty) {
    if (!maze.tracing || maze.won || !maze.lastValid) return;
    var gm = mazeGeom(), cell = gm.cell;
    var lx = maze.lastValid.x, ly = maze.lastValid.y;
    var dist = Math.hypot(tx - lx, ty - ly);
    if (dist < 0.5) return;
    var steps = Math.max(1, Math.ceil(dist / (cell * 0.1)));
    var dx = (tx - lx) / steps, dy = (ty - ly) / steps;
    var x = lx, y = ly;
    for (var i = 0; i < steps; i++) {
      var nx = x + dx, ny = y + dy;
      var cc = cellAt(nx, ny);
      if (!cc) break;
      if (cc.c === maze.cur.c && cc.r === maze.cur.r) { x = nx; y = ny; }
      else if (openNeighbor(maze.cur, cc)) { maze.cur = cc; x = nx; y = ny; }
      else break;
    }
    if (x !== lx || y !== ly) {
      maze.lastValid = { x: x, y: y };
      maze.path.push({ x: x, y: y });
      setTok($('#tokRabbit'), x, y);
      drawMaze();
      if (maze.cur.c === maze.cols - 1 && maze.cur.r === maze.rows - 1) winMaze();
    }
  }
  function winMaze() {
    if (maze.won) return;
    maze.won = true; maze.tracing = false;
    var goal = cellCenter(maze.cols - 1, maze.rows - 1);
    setTok($('#tokRabbit'), goal.x, goal.y);
    var rt = $('#tokRabbit'); if (rt) rt.classList.add('hop');
    var gt = $('#tokGoal'); if (gt) gt.classList.add('reached');
    addStar('maze', 1);
    var key = 'ce_maze_clears_' + maze.level;
    store.set(key, store.num(key, 0) + 1);
    sfx.fanfare(); confetti($('#mazeStage'));
    speak('도착! 토토가 당근을 찾았어요! 정말 잘했어요!', { rate: 0.9 });
    var stage = $('#mazeStage'); if (!stage) return;
    var ov = document.createElement('div');
    ov.className = 'maze-win'; ov.id = 'mazeWin';
    var stars = '';
    for (var i = 0; i < 3; i++) stars += '<span class="ico" style="width:34px;height:34px;animation:pop .4s backwards;animation-delay:' + (i * 0.12) + 's">' + ICONS['별'] + '</span>';
    ov.innerHTML =
      '<div class="maze-win-card">' +
        '<div class="mw-emoji">도착했어요! 🎉</div>' +
        '<div class="mw-stars">' + stars + '</div>' +
        '<div class="mw-acts">' +
          '<button class="btn primary small" data-maze-act="new">🎲 새 미로</button>' +
          '<button class="btn soft small" data-maze-act="redraw">🧹 다시 그리기</button>' +
        '</div>' +
      '</div>';
    stage.appendChild(ov);
    var hint = $('#mazeHint'); if (hint) hint.textContent = '토토가 당근을 찾았어요! 또 놀아볼까?';
  }
  function resetMazeSame() {
    var ov = $('#mazeWin'); if (ov) ov.remove();
    var rt = $('#tokRabbit'); if (rt) rt.classList.remove('hop');
    var gt = $('#tokGoal'); if (gt) gt.classList.remove('reached');
    maze.path = []; maze.cur = null; maze.tracing = false; maze.lastValid = null; maze.won = false;
    var s = cellCenter(0, 0);
    if (rt) { rt.style.transition = 'none'; setTok(rt, s.x, s.y); void rt.offsetWidth; rt.style.transition = ''; }
    var hint = $('#mazeHint'); if (hint) hint.textContent = '토토를 콕 누르고, 손가락을 떼지 말고 길을 그어 봐!';
    drawMaze();
  }
  var mazeBound = false;
  function bindMaze() {
    if (mazeBound) return; mazeBound = true;
    $('#scr-maze').addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-maze-lv]'))) {
        sfx.tap(); stopSpeak();
        makeMaze(parseInt(t.dataset.mazeLv, 10));
        renderMazeDom(); return;
      }
      if ((t = e.target.closest('[data-maze-act]'))) {
        var act = t.dataset.mazeAct;
        if (act === 'new') { sfx.pop(); stopSpeak(); makeMaze(maze.level); renderMazeDom(); return; }
        if (act === 'redraw') { sfx.tap(); stopSpeak(); resetMazeSame(); return; }
      }
    });
  }
  CE.register('maze', {
    enter: function () {
      bindMaze();
      if (!maze.walls) makeMaze(maze.level);
      else if (maze.won) {
        // 다 통과한 뒤 다시 들어오면 같은 미로를 처음부터 다시 놀 수 있게 정리해요
        maze.path = []; maze.cur = null; maze.tracing = false; maze.lastValid = null; maze.won = false;
      }
      renderMazeDom();
    }
  });

  // ======================================================================
  // 08 뒤집기 보드게임
  // ======================================================================
  var BOARD_ICONS = ['토끼', '강아지', '고양이', '사자', '코끼리', '기린', '나비', '사과', '바나나', '딸기', '수박', '포도', '귤', '자동차', '버스', '기차', '비행기', '배', '소방차', '해', '달', '별', '꽃', '케이크'];
  var BACK_SVG = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<ellipse cx="36" cy="30" rx="9" ry="20" fill="#FFF3E0" transform="rotate(-8 36 30)"/>' +
    '<ellipse cx="64" cy="30" rx="9" ry="20" fill="#FFF3E0" transform="rotate(8 64 30)"/>' +
    '<circle cx="50" cy="62" r="26" fill="#FFF3E0"/>' +
    '<circle cx="41" cy="60" r="3.4" fill="#F2842B"/><circle cx="59" cy="60" r="3.4" fill="#F2842B"/>' +
    '<ellipse cx="50" cy="69" rx="4.4" ry="3.2" fill="#F2842B"/>' +
    '<path d="M50 72 q-4 4 -7 1 M50 72 q4 4 7 1" stroke="#F2842B" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '</svg>';
  var board = {
    phase: 'setup', size: 12, mode: 'solo',
    cards: [], matched: {}, first: null, second: null, lock: false, turn: 1, scores: { 1: 0, 2: 0 }, attempts: 0, pairs: 0
  };
  var flipTimer = null;

  function matchedCount() { return Object.keys(board.matched).length / 2; }
  function hudHtml() {
    if (board.mode === 'solo') {
      return '<div class="hud-solo"><span>남은 짝 <b>' + (board.pairs - matchedCount()) + '</b></span><span>뒤집은 횟수 <b>' + board.attempts + '</b></span></div>';
    }
    return '<div class="hud-duo">' +
      '<div class="player-card ' + (board.turn === 1 ? 'active' : '') + '" data-player="1"><span class="turn-pill">차례!</span><span class="ico p-ico">' + ICONS['토끼'] + '</span><span class="p-name">채은이</span><span class="p-score">' + board.scores[1] + '</span></div>' +
      '<div class="player-card ' + (board.turn === 2 ? 'active' : '') + '" data-player="2"><span class="turn-pill">차례!</span><span class="ico p-ico">' + ICONS['곰'] + '</span><span class="p-name">엄마·아빠</span><span class="p-score">' + board.scores[2] + '</span></div>' +
      '</div>';
  }
  function renderBoardSetup(body) {
    var bestLine = '';
    var best = store.num('ce_board_best_' + board.size, 0);
    if (best) bestLine = '<p class="setup-label" style="margin-top:10px;text-align:center">' + board.size + '장 최고 기록: <b>' + best + '번</b> 만에 찾았어요!</p>';
    body.innerHTML =
      '<div class="panel">' +
        '<div class="setup-group">' +
          '<p class="setup-label">카드 수를 골라 봐</p>' +
          '<div class="opt-grid">' +
            '<button class="opt-card ' + (board.size === 6 ? 'active' : '') + '" data-bsize="6"><span class="opt-ico">🐣</span><span class="opt-title">6장</span><span class="opt-sub">3쌍 · 아주 쉬워요</span></button>' +
            '<button class="opt-card ' + (board.size === 12 ? 'active' : '') + '" data-bsize="12"><span class="opt-ico">🐰</span><span class="opt-title">12장</span><span class="opt-sub">6쌍 · 재미있어요</span></button>' +
            '<button class="opt-card ' + (board.size === 16 ? 'active' : '') + '" data-bsize="16"><span class="opt-ico">🦁</span><span class="opt-title">16장</span><span class="opt-sub">8쌍 · 도전!</span></button>' +
          '</div>' +
        '</div>' +
        '<div class="setup-group">' +
          '<p class="setup-label">누구랑 놀까?</p>' +
          '<div class="opt-grid two">' +
            '<button class="opt-card ' + (board.mode === 'solo' ? 'active' : '') + '" data-bmode="solo"><span class="opt-ico">🐰</span><span class="opt-title">혼자 하기</span><span class="opt-sub">토토와 함께</span></button>' +
            '<button class="opt-card ' + (board.mode === 'duo' ? 'active' : '') + '" data-bmode="duo"><span class="opt-ico">🐻</span><span class="opt-title">1대1 대결</span><span class="opt-sub">엄마·아빠와 함께</span></button>' +
          '</div>' +
        '</div>' +
        bestLine +
        '<div class="paint-actions" style="margin-top:14px"><button class="btn primary" data-board-start>🎴 놀이 시작!</button></div>' +
      '</div>';
  }
  function renderBoardPlay(body) {
    var cols = board.size === 6 ? 'cols-3' : 'cols-4';
    var cardsHtml = board.cards.map(function (c, i) {
      var on = !!c.matched;
      var up = on || board.first === i || board.second === i;
      return '<button class="mcard ' + (on ? 'flipped matched' : (up ? 'flipped' : '')) + '" data-card="' + i + '" data-pair-icon="' + esc(c.icon) + '" aria-label="카드 ' + (i + 1) + '"' + (on ? ' disabled' : '') + '>' +
        '<span class="mcard-in">' +
          '<span class="mface back">' + BACK_SVG + '</span>' +
          '<span class="mface front">' + ICONS[c.icon] + '<span class="mf-name">' + esc(c.icon) + '</span></span>' +
        '</span>' +
      '</button>';
    }).join('');
    body.innerHTML =
      '<div class="board-hud" id="boardHud">' + hudHtml() + '</div>' +
      '<div class="board-grid ' + cols + '" id="boardGrid" data-board-size="' + board.size + '" data-board-mode="' + board.mode + '">' + cardsHtml + '</div>' +
      '<div class="maze-controls" style="margin-top:16px">' +
        '<button class="btn soft small" data-board-new>🔄 새 게임</button>' +
        '<button class="btn ghost small" data-board-setup>⚙️ 놀이 선택</button>' +
      '</div>';
  }
  function renderBoardDom() {
    var body = $('#boardBody'); if (!body) return;
    if (board.phase === 'setup') renderBoardSetup(body);
    else renderBoardPlay(body);
  }
  function startBoardGame() {
    clearTimeout(flipTimer);
    board.pairs = board.size / 2;
    var chosen = shuffle(BOARD_ICONS).slice(0, board.pairs);
    var deck = [];
    chosen.forEach(function (ic, k) {
      deck.push({ icon: ic, matched: false });
      deck.push({ icon: ic, matched: false });
    });
    board.cards = shuffle(deck);
    board.matched = {}; board.first = null; board.second = null; board.lock = false; board.turn = 1;
    board.scores = { 1: 0, 2: 0 }; board.attempts = 0;
    board.phase = 'play';
    var old = $('#boardWin'); if (old) old.remove();
    renderBoardDom();
  }
  function flipCard(idx, up) {
    var el = $('#boardGrid .mcard[data-card="' + idx + '"]');
    if (el) el.classList.toggle('flipped', !!up);
  }
  function updateBoardHud() {
    var hud = $('#boardHud'); if (hud) hud.innerHTML = hudHtml();
  }
  function onBoardCard(idx) {
    if (board.phase !== 'play' || board.lock) return;
    var c = board.cards[idx]; if (!c || c.matched || board.first === idx) return;
    flipCard(idx, true); sfx.flip();
    if (board.first === null) { board.first = idx; return; }
    board.attempts++;
    var f = board.first, a = board.cards[f], b = c;
    if (a.icon === b.icon) {
      a.matched = true; b.matched = true;
      board.matched[f] = 1; board.matched[idx] = 1;
      board.scores[board.turn]++;
      board.first = null;
      sfx.correct();
      speak(rnd(['짝! 찾았어요!', '또 짝! 멋지다!', '기억력이 정말 좋아!']), { rate: 0.95 });
      var fa = $('#boardGrid .mcard[data-card="' + f + '"]'), fb = $('#boardGrid .mcard[data-card="' + idx + '"]');
      [fa, fb].forEach(function (el) { if (el) { el.classList.add('matched'); el.disabled = true; } });
      updateBoardHud();
      if (Object.keys(board.matched).length === board.cards.length) finishBoard();
    } else {
      board.lock = true;
      board.second = idx;
      sfx.wrong();
      flipTimer = setTimeout(function () {
        flipCard(f, false); flipCard(idx, false);
        board.lock = false; board.first = null; board.second = null;
        if (board.mode === 'duo') board.turn = board.turn === 1 ? 2 : 1;
        updateBoardHud();
      }, 950);
    }
  }
  function finishBoard() {
    board.phase = 'done';
    var info = null;
    addStar('board', 3);
    if (board.mode === 'solo') {
      var key = 'ce_board_best_' + board.size;
      var prev = store.num(key, 0);
      var isBest = (prev === 0 || board.attempts < prev);
      if (isBest) store.set(key, board.attempts);
      confetti($('#boardGrid'));
      sfx.fanfare();
      speak('짝을 모두 찾았어요! 정말 기억력이 좋은데?', { rate: 0.9 });
      info = {
        art: '토끼', title: '다 찾았어요! 🎉',
        sub: board.attempts + '번 만에 모든 짝을 찾았어요!' + (isBest ? ' 최고 기록이에요!' : ''),
        acts: '<button class="btn primary small" data-board-act="again">🔄 한 판 더</button><button class="btn soft small" data-board-act="setup">⚙️ 놀이 선택</button>'
      };
    } else {
      var p1 = board.scores[1], p2 = board.scores[2];
      var title, art;
      if (p1 > p2) {
        title = '채은이 우승! 🏆'; art = '토끼';
        store.set('ce_board_wins_chaeun', store.num('ce_board_wins_chaeun', 0) + 1);
      } else if (p2 > p1) {
        title = '엄마·아빠 우승! 🏆'; art = '곰';
        store.set('ce_board_wins_family', store.num('ce_board_wins_family', 0) + 1);
      } else {
        title = '둘 다 최고! 🤝'; art = '토끼';
      }
      confetti($('#boardGrid'));
      sfx.fanfare();
      speak(title.replace(/[^\w가-힣\s]/g, ' ').replace(/\s+/g, ' ').trim() + '! 정말 재미있었어요!', { rate: 0.92 });
      info = {
        art: art, title: title,
        sub: '채은이 ' + p1 + '점 · 엄마·아빠 ' + p2 + '점',
        acts: '<button class="btn primary small" data-board-act="again">🔄 한 판 더</button><button class="btn soft small" data-board-act="setup">⚙️ 놀이 선택</button>'
      };
    }
    var win = document.createElement('div');
    win.className = 'board-win'; win.id = 'boardWin';
    var stars = '';
    for (var i = 0; i < 3; i++) stars += '<span class="ico" style="width:36px;height:36px;animation:pop .4s backwards;animation-delay:' + (i * 0.12) + 's">' + ICONS['별'] + '</span>';
    win.innerHTML =
      '<div class="board-win-card">' +
        '<div class="bw-art">' + ICONS[info.art] + '</div>' +
        '<h3 class="bw-title">' + esc(info.title) + '</h3>' +
        '<p class="bw-sub">' + esc(info.sub) + '</p>' +
        '<div class="bw-stars">' + stars + '</div>' +
        '<div class="bw-acts">' + info.acts + '</div>' +
      '</div>';
    var body = $('#boardBody'); if (body) body.appendChild(win);
  }
  var boardBound = false;
  function bindBoard() {
    if (boardBound) return; boardBound = true;
    $('#scr-board').addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-bsize]'))) {
        sfx.tap(); board.size = parseInt(t.dataset.bsize, 10); renderBoardDom(); return;
      }
      if ((t = e.target.closest('[data-bmode]'))) {
        sfx.tap(); board.mode = t.dataset.bmode; renderBoardDom(); return;
      }
      if (e.target.closest('[data-board-start]')) { sfx.pop(); stopSpeak(); startBoardGame(); return; }
      if ((t = e.target.closest('[data-card]'))) { onBoardCard(parseInt(t.dataset.card, 10)); return; }
      if (e.target.closest('[data-board-new]')) { sfx.pop(); stopSpeak(); startBoardGame(); return; }
      if (e.target.closest('[data-board-setup]')) {
        sfx.tap(); stopSpeak(); clearTimeout(flipTimer);
        var old = $('#boardWin'); if (old) old.remove();
        board.phase = 'setup'; board.lock = false; board.first = null; board.second = null; renderBoardDom(); return;
      }
      if ((t = e.target.closest('[data-board-act]'))) {
        var act = t.dataset.boardAct;
        var w = $('#boardWin'); if (w) w.remove();
        if (act === 'again') { sfx.pop(); stopSpeak(); startBoardGame(); }
        else { sfx.tap(); stopSpeak(); board.phase = 'setup'; renderBoardDom(); }
        return;
      }
    });
  }
  CE.register('board', {
    enter: function () {
      bindBoard();
      if (board.phase === 'done') {
        board.phase = 'setup'; board.lock = false; board.first = null; board.second = null;
      }
      var old = $('#boardWin'); if (old) old.remove();
      renderBoardDom();
    }
  });

  // ======================================================================
  // 09 그림 스케치북
  // ======================================================================
  var SKETCH_COLORS = ['#FF5A5F', '#FF9F43', '#FFD93D', '#8BD46B', '#39B97C', '#4FB8F0', '#4D6BE0', '#9B6BFF', '#FF8FB1', '#A9744F', '#3A3238', '#FFFFFF'];
  var SKETCH_SIZES = [5, 12, 22];
  var sk = { color: '#FF5A5F', sizeIdx: 1, eraser: false, drawing: false, last: null, undo: [], hasInk: false, dpr: 1, scale: 1, inited: false, ctx: null };

  function initSketchDom() {
    var body = $('#sketchBody'); if (!body) return;
    body.innerHTML =
      '<div class="sketch-wrap">' +
        '<div class="sketch-board" id="sketchBoard">' +
          '<canvas id="sketchCanvas" aria-label="그림 그리는 캔버스"></canvas>' +
          '<div class="sketch-hint" id="sketchHint">손가락으로 마음껏 그려 봐!</div>' +
        '</div>' +
        '<div class="sketch-tools">' +
          '<div class="sketch-palette" role="group" aria-label="크레용 색 고르기">' +
            SKETCH_COLORS.map(function (col) {
              return '<button class="swatch ' + (col === sk.color ? 'active' : '') + '" data-skcolor="' + col + '" style="background:' + (col === '#FFFFFF' ? '#fff' : col) + '" aria-label="크레용 색 ' + col + '"></button>';
            }).join('') +
          '</div>' +
          '<div class="sketch-row">' +
            '<button class="size-btn" data-size="0" aria-label="얇게"><span class="size-dot"></span></button>' +
            '<button class="size-btn active" data-size="1" aria-label="보통"><span class="size-dot"></span></button>' +
            '<button class="size-btn" data-size="2" aria-label="굵게"><span class="size-dot"></span></button>' +
            '<button class="tool-btn" data-sketch-eraser aria-pressed="false">🧽 지우개</button>' +
            '<button class="tool-btn" data-sketch-act="undo">↩ 되돌리기</button>' +
            '<button class="tool-btn" data-sketch-act="clear">🧹 전체 지우기</button>' +
            '<button class="btn primary small" data-sketch-act="save">💾 PNG 저장</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    var cv = $('#sketchCanvas'); if (!cv) return;
    function pt(e) {
      var r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height };
    }
    cv.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
      if (!sk.ctx) return;
      try { sk.undo.push(cv.toDataURL('image/png')); if (sk.undo.length > 10) sk.undo.shift(); } catch (er2) { /* 무시 */ }
      sk.drawing = true;
      sk.last = pt(e);
      sk.mid = { x: sk.last.x, y: sk.last.y };
      var ctx = sk.ctx;
      var drawCol = sk.eraser ? '#FFFFFF' : sk.color;
      ctx.strokeStyle = drawCol; ctx.fillStyle = drawCol;
      ctx.lineWidth = SKETCH_SIZES[sk.sizeIdx] * sk.scale;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.arc(sk.last.x, sk.last.y, ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill();
      sk.hasInk = true;
      var hint = $('#sketchHint'); if (hint) hint.classList.add('gone');
      sfx.tick();
    });
    cv.addEventListener('pointermove', function (e) {
      if (!sk.drawing || !sk.ctx) return;
      e.preventDefault();
      var p = pt(e);
      var ctx = sk.ctx;
      ctx.strokeStyle = sk.eraser ? '#FFFFFF' : sk.color;
      ctx.lineWidth = SKETCH_SIZES[sk.sizeIdx] * sk.scale;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var mid = { x: (sk.last.x + p.x) / 2, y: (sk.last.y + p.y) / 2 };
      ctx.beginPath();
      ctx.moveTo(sk.mid.x, sk.mid.y);
      ctx.quadraticCurveTo(sk.last.x, sk.last.y, mid.x, mid.y);
      ctx.stroke();
      sk.mid = mid;
      sk.last = p;
    });
    function end() { sk.drawing = false; }
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    sk.inited = false;
  }
  function resizeSketchCanvas() {
    var cv = $('#sketchCanvas'), wrap = $('#sketchBoard');
    if (!cv || !wrap) return;
    var w = wrap.clientWidth, h = wrap.clientHeight;
    if (w < 10 || h < 10) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var nw = Math.round(w * dpr), nh = Math.round(h * dpr);
    if (sk.inited && cv.width === nw && cv.height === nh) return;
    var old = null;
    if (sk.inited && cv.width > 0 && cv.height > 0) {
      old = document.createElement('canvas'); old.width = cv.width; old.height = cv.height;
      old.getContext('2d').drawImage(cv, 0, 0);
    }
    cv.width = nw; cv.height = nh;
    var ctx = cv.getContext('2d'); if (!ctx) return;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, nw, nh);
    if (old) ctx.drawImage(old, 0, 0, nw, nh);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    sk.ctx = ctx; sk.dpr = dpr; sk.scale = nw / w; sk.undo = []; sk.inited = true;
  }
  function sketchUndo() {
    var cv = $('#sketchCanvas');
    if (!cv || !sk.undo.length) { toast('되돌릴 게 없어요', 1300); return; }
    var url = sk.undo.pop();
    var im = new Image();
    im.onload = function () {
      var ctx = sk.ctx; if (!ctx) return;
      ctx.save();
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(im, 0, 0, cv.width, cv.height);
      ctx.restore();
    };
    im.src = url;
    sfx.tick();
  }
  function sketchClear() {
    var cv = $('#sketchCanvas'); if (!cv || !sk.ctx) return;
    try { sk.undo.push(cv.toDataURL('image/png')); if (sk.undo.length > 10) sk.undo.shift(); } catch (e) { /* 무시 */ }
    var ctx = sk.ctx;
    ctx.save();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.restore();
    sk.hasInk = false;
    var hint = $('#sketchHint'); if (hint) hint.classList.remove('gone');
    sfx.pop();
    toast('새 종이로 바꿨어요! 되돌리기로 살릴 수 있어요', 1900);
  }
  function sketchSave() {
    var cv = $('#sketchCanvas'); if (!cv) return;
    var url;
    try { url = cv.toDataURL('image/png'); } catch (e) { toast('저장이 잘 안 됐어요. 다시 해볼까?', 1800); return; }
    var now = new Date();
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    var name = '채은이_그림_' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '_' + pad(now.getHours()) + pad(now.getMinutes()) + '.png';
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a);
    try { a.click(); } catch (e) { /* 무시 */ }
    setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 200);
    store.set('ce_sketch_saves', store.num('ce_sketch_saves', 0) + 1);
    addStar('sketch', 1);
    sfx.fanfare();
    speak('그림을 저장했어요! 멋진 그림이에요!', { rate: 0.9 });
    toast('그림을 저장했어요! ⭐ +1', 1800);
  }
  var sketchBound = false;
  function bindSketch() {
    if (sketchBound) return; sketchBound = true;
    $('#scr-sketch').addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-skcolor]'))) {
        sfx.tick(); sk.color = t.dataset.skcolor; sk.eraser = false;
        $$('#sketchBody .swatch').forEach(function (s) { s.classList.toggle('active', s.dataset.skcolor === sk.color); });
        var eb0 = $('#sketchBody [data-sketch-eraser]');
        if (eb0) { eb0.classList.remove('active'); eb0.setAttribute('aria-pressed', 'false'); }
        return;
      }
      if ((t = e.target.closest('[data-sketch-eraser]'))) {
        sfx.tick(); sk.eraser = !sk.eraser;
        t.classList.toggle('active', sk.eraser);
        t.setAttribute('aria-pressed', String(sk.eraser));
        $$('#sketchBody .swatch').forEach(function (s) { s.classList.toggle('active', !sk.eraser && s.dataset.skcolor === sk.color); });
        return;
      }
      if ((t = e.target.closest('[data-size]'))) {
        sfx.tick(); sk.sizeIdx = parseInt(t.dataset.size, 10);
        $$('#sketchBody .size-btn').forEach(function (b) { b.classList.toggle('active', b === t); });
        return;
      }
      if ((t = e.target.closest('[data-sketch-act]'))) {
        var act = t.dataset.sketchAct;
        if (act === 'undo') { sketchUndo(); return; }
        if (act === 'clear') { sketchClear(); return; }
        if (act === 'save') { sketchSave(); return; }
      }
    });
    var rzTimer = null;
    window.addEventListener('resize', function () {
      if (CE.state.screen !== 'sketch') return;
      clearTimeout(rzTimer);
      rzTimer = setTimeout(resizeSketchCanvas, 160);
    });
  }
  CE.register('sketch', {
    enter: function () {
      bindSketch();
      if (!$('#sketchCanvas')) initSketchDom();
      resizeSketchCanvas();
      window.scrollTo(0, 0);
    }
  });

  CE.GAMES = { maze: maze, board: board, sk: sk, genMaze: genMaze, SKETCH_COLORS: SKETCH_COLORS };
})();
