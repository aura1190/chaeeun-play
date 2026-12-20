/* 채은이의 영어 놀이방 — 자체 인라인 SVG 일러스트 (외부 이미지 없음)
   비니(Bini) 토끼와 친구들: 반대말 단어 그림 60개 + 동화 장면 30개 + 홈 히어로 */
(function (global) {
  'use strict';

  const P = {
    white: '#FFFDF7', ink: '#4B3629', blush: '#FFB3C4',
    carrot: '#F98A3B', carrotD: '#C95F1F', orange: '#F26B3A',
    leaf: '#5BA85F', leafD: '#3E7F45', leafL: '#7FC46A', grass: '#A8DB8A', grassD: '#8FCB75',
    sky: '#BFE7FA', skyD: '#79C3EA', blueD: '#3F8FCB', pink: '#F58AA4', pinkD: '#D37591',
    gold: '#FFD452', goldD: '#D8A72E', brown: '#D9A066', brownD: '#8B5E3C', red: '#EC5B5B', redD: '#A83232'
  };

  /* ───────────── 작은 도형 도우미 ───────────── */
  function box(fill, rx) { return `<rect x="3" y="3" width="114" height="114" rx="${rx || 26}" fill="${fill}"/>`; }
  function txt(x, y, t, size, fill, anchor, extra) {
    return `<text x="${x}" y="${y}" font-family="Jua, Pretendard, sans-serif" font-size="${size || 14}" fill="${fill || P.ink}" text-anchor="${anchor || 'middle'}"${extra ? ' ' + extra : ''}>${t}</text>`;
  }
  function starPath(cx, cy, r, inner) {
    const k = inner || 0.48; let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const rr = i % 2 ? r * k : r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) + ' ';
    }
    return d + 'Z';
  }
  function star(cx, cy, r, c) {
    c = c || '#FFE58A';
    return `<path d="${starPath(cx, cy, r)}" fill="${c}" stroke="${c}" stroke-width="${(r * 0.36).toFixed(1)}" stroke-linejoin="round"/>`;
  }
  function sparkle(x, y, s, c) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 -10 Q 1.6 -1.6 10 0 Q 1.6 1.6 0 10 Q -1.6 1.6 -10 0 Q -1.6 -1.6 0 -10 Z" fill="${c || P.gold}"/>`;
  }
  function heart(x, y, s, c) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 7 C -12 -2 -12 -13 -4 -13 C -1 -13 0 -11 0 -8 C 0 -11 1 -13 4 -13 C 12 -13 12 -2 0 7 Z" fill="${c || '#F06C8C'}"/>`;
  }
  function drop(x, y, s, c) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 -9 Q -7 2 0 8 Q 7 2 0 -9 Z" fill="${c || '#79C3EA'}"/>`;
  }
  function snow(x, y, r, c) {
    c = c || '#5FB2E5';
    let s = '';
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI / 3;
      const dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s += `<line x1="${(x - dx).toFixed(1)}" y1="${(y - dy).toFixed(1)}" x2="${(x + dx).toFixed(1)}" y2="${(y + dy).toFixed(1)}" stroke="${c}" stroke-width="${(r * 0.26).toFixed(1)}" stroke-linecap="round"/>`;
    }
    return `<g>${s}<circle cx="${x}" cy="${y}" r="${(r * 0.24).toFixed(1)}" fill="${c}"/></g>`;
  }
  function sun(cx, cy, r) {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const r1 = r + 4, r2 = r + (i % 2 ? 9 : 13);
      rays += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="#FFB93E" stroke-width="3.4" stroke-linecap="round"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFD452" stroke="#F5B236" stroke-width="2"/><circle cx="${(cx - r * 0.22).toFixed(1)}" cy="${(cy - r * 0.26).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#FFE58A" opacity=".8"/>` + rays;
  }
  function cloud(x, y, s, c) {
    s = s || 1; c = c || '#FFFFFF';
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-22" cy="2" r="14"/><circle cx="-4" cy="-8" r="18"/><circle cx="18" cy="0" r="14"/><rect x="-34" y="2" width="68" height="14" rx="7"/></g>`;
  }
  function moonS(x, y, r, skyc, c) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || '#FFE58A'}"/><circle cx="${(x + r * 0.42).toFixed(1)}" cy="${(y - r * 0.28).toFixed(1)}" r="${(r * 0.86).toFixed(1)}" fill="${skyc || '#2E3A6E'}"/>`;
  }
  function carrot(x, y, s, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})">
      <path d="M 0 26 Q -11 2 -8 -12 Q 0 -18 8 -12 Q 11 2 0 26 Z" fill="#F98A3B" stroke="#C95F1F" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M -4 -7 L 3 -3 M -4 1 L 3 5 M -3 9 L 1 12" stroke="#C95F1F" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M -2 -16 Q -10 -28 -14 -24 Q -8 -20 -4 -16 Z M 0 -17 Q 0 -30 4 -32 Q 6 -24 3 -16 Z M 3 -16 Q 12 -24 16 -20 Q 10 -16 5 -14 Z" fill="#5BA85F" stroke="#3E7F45" stroke-width="1.8" stroke-linejoin="round"/>
    </g>`;
  }
  function flower(x, y, s, c, center) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})"><line x1="0" y1="0" x2="0" y2="18" stroke="#5BA85F" stroke-width="3"/><circle cx="0" cy="-4" r="6" fill="${c || '#FF9DB4'}"/><circle cx="-8" cy="-8" r="5" fill="${c || '#FF9DB4'}"/><circle cx="8" cy="-8" r="5" fill="${c || '#FF9DB4'}"/><circle cx="-4" cy="-14" r="5" fill="${c || '#FF9DB4'}"/><circle cx="4" cy="-14" r="5" fill="${c || '#FF9DB4'}"/><circle cx="0" cy="-9" r="3.4" fill="${center || '#FFD452'}"/></g>`;
  }

  /* ───────────── 비니 토끼 ─────────────
     기준: x,y = 머리 중심. 몸통 포함 높이 약 99 (s=1).
     ear: up | down | flop · eyes: open|happy|closed|sleep|wide|sad · mouth: smile|open|sad|o · pose: stand|sit · arms: side|none|up */
  function bunny(o) {
    o = o || {};
    const x = o.x != null ? o.x : 60, y = o.y != null ? o.y : 62, s = o.s != null ? o.s : 1;
    const color = o.color || P.white, line = o.line || P.ink, blush = o.blush || P.blush;
    const ear = o.ear || 'up', eyes = o.eyes || 'open', mouth = o.mouth || 'smile';
    const body = o.body !== false, pose = o.pose || 'stand', arms = o.arms || 'side', flip = !!o.flip;
    const sw = 2.4;
    let g = '';

    /* 귀 */
    if (ear === 'down') {
      g += `<g stroke="${line}" stroke-width="${sw}" fill="${color}"><ellipse cx="-25" cy="-6" rx="7" ry="19" transform="rotate(-60 -25 -6)"/><ellipse cx="25" cy="-6" rx="7" ry="19" transform="rotate(60 25 -6)"/></g>
        <ellipse cx="-27" cy="-3" rx="3" ry="12" fill="${blush}" transform="rotate(-60 -27 -3)"/><ellipse cx="27" cy="-3" rx="3" ry="12" fill="${blush}" transform="rotate(60 27 -3)"/>`;
    } else if (ear === 'flop') {
      g += `<g stroke="${line}" stroke-width="${sw}" fill="${color}"><ellipse cx="-11" cy="-38" rx="7" ry="20" transform="rotate(-8 -11 -38)"/><path d="M 8 -50 Q 28 -48 31 -20 Q 24 -24 20 -32 Q 14 -40 6 -34 Z"/></g>
        <ellipse cx="-11" cy="-38" rx="3.2" ry="13" fill="${blush}" transform="rotate(-8 -11 -38)"/>`;
    } else {
      g += `<g stroke="${line}" stroke-width="${sw}" fill="${color}"><ellipse cx="-11" cy="-38" rx="7" ry="20" transform="rotate(-8 -11 -38)"/><ellipse cx="11" cy="-38" rx="7" ry="20" transform="rotate(8 11 -38)"/></g>
        <ellipse cx="-11" cy="-38" rx="3.2" ry="13" fill="${blush}" transform="rotate(-8 -11 -38)"/><ellipse cx="11" cy="-38" rx="3.2" ry="13" fill="${blush}" transform="rotate(8 11 -38)"/>`;
    }

    /* 몸통 */
    if (body) {
      if (pose === 'sit') {
        g += `<ellipse cx="0" cy="25" rx="21" ry="15" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
        g += `<ellipse cx="0" cy="27" rx="11" ry="8" fill="#FFF3E2"/>`;
        g += `<ellipse cx="-12" cy="33" rx="8.5" ry="5.5" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
        g += `<ellipse cx="12" cy="33" rx="8.5" ry="5.5" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
      } else {
        g += `<ellipse cx="0" cy="20" rx="18" ry="17" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
        g += `<ellipse cx="0" cy="24" rx="10" ry="11" fill="#FFF3E2"/>`;
        g += `<ellipse cx="-11" cy="36" rx="8" ry="5" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
        g += `<ellipse cx="11" cy="36" rx="8" ry="5" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
      }
      if (arms === 'side') {
        g += `<ellipse cx="-19" cy="15" rx="5.5" ry="9" fill="${color}" stroke="${line}" stroke-width="${sw}" transform="rotate(20 -19 15)"/>`;
        g += `<ellipse cx="19" cy="15" rx="5.5" ry="9" fill="${color}" stroke="${line}" stroke-width="${sw}" transform="rotate(-20 19 15)"/>`;
      } else if (arms === 'up') {
        g += `<ellipse cx="-25" cy="-4" rx="5.5" ry="10" fill="${color}" stroke="${line}" stroke-width="${sw}" transform="rotate(-35 -25 -4)"/>`;
        g += `<ellipse cx="25" cy="-4" rx="5.5" ry="10" fill="${color}" stroke="${line}" stroke-width="${sw}" transform="rotate(35 25 -4)"/>`;
      }
    }

    /* 머리 */
    g += `<ellipse cx="0" cy="0" rx="24" ry="21" fill="${color}" stroke="${line}" stroke-width="${sw}"/>`;
    g += `<ellipse cx="-15" cy="5" rx="5" ry="3" fill="${blush}" opacity=".8"/><ellipse cx="15" cy="5" rx="5" ry="3" fill="${blush}" opacity=".8"/>`;

    if (eyes === 'happy') {
      g += `<path d="M -12 -1 Q -8.5 -6.5 -5 -1 M 5 -1 Q 8.5 -6.5 12 -1" fill="none" stroke="${line}" stroke-width="2.6" stroke-linecap="round"/>`;
    } else if (eyes === 'closed' || eyes === 'sleep') {
      g += `<path d="M -12 -2 Q -8.5 2.5 -5 -2 M 5 -2 Q 8.5 2.5 12 -2" fill="none" stroke="${line}" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (eyes === 'wide') {
      g += `<circle cx="-8.5" cy="-2" r="4.4" fill="#FFFFFF" stroke="${line}" stroke-width="2"/><circle cx="8.5" cy="-2" r="4.4" fill="#FFFFFF" stroke="${line}" stroke-width="2"/><circle cx="-8.5" cy="-1.4" r="2.4" fill="${line}"/><circle cx="8.5" cy="-1.4" r="2.4" fill="${line}"/>`;
    } else if (eyes === 'sad') {
      g += `<circle cx="-8.5" cy="-1" r="3" fill="${line}"/><circle cx="8.5" cy="-1" r="3" fill="${line}"/><path d="M -13 -6.5 L -6 -8.5 M 13 -6.5 L 6 -8.5" stroke="${line}" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      g += `<circle cx="-8.5" cy="-2" r="3.1" fill="${line}"/><circle cx="8.5" cy="-2" r="3.1" fill="${line}"/><circle cx="-7.4" cy="-3.2" r="1" fill="#FFFFFF"/><circle cx="9.6" cy="-3.2" r="1" fill="#FFFFFF"/>`;
    }

    g += `<ellipse cx="0" cy="3.4" rx="2.6" ry="2" fill="#F07C90"/>`;
    if (mouth === 'open') g += `<path d="M -5 5.6 Q 0 14.4 5 5.6 Z" fill="#E7627B" stroke="${line}" stroke-width="1.8" stroke-linejoin="round"/>`;
    else if (mouth === 'sad') g += `<path d="M -4 9 Q 0 5 4 9" fill="none" stroke="${line}" stroke-width="2" stroke-linecap="round"/>`;
    else if (mouth === 'o') g += `<circle cx="0" cy="8.4" r="2.5" fill="#E7627B" stroke="${line}" stroke-width="1.4"/>`;
    else g += `<path d="M -4.5 6 Q -2.2 9.5 0 6.6 Q 2.2 9.5 4.5 6" fill="none" stroke="${line}" stroke-width="2" stroke-linecap="round"/>`;

    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${g}</g>`;
  }

  /* ───────────── 반대말 단어 그림 60개 ───────────── */
  const WORD = {
    big: () => box('#FFF1C9') + `<ellipse cx="62" cy="108" rx="44" ry="6" fill="#E6C27E" opacity=".55"/>` + bunny({ x: 64, y: 62, s: 1.0 }) +
      `<g transform="translate(15 95)"><circle r="6" fill="#B9BEC8"/><circle cx="-4.4" cy="-4.6" r="3.6" fill="#B9BEC8"/><circle cx="4.4" cy="-4.6" r="3.6" fill="#B9BEC8"/><circle cx="-2" cy="-1" r="1" fill="#3A2A22"/><circle cx="2" cy="-1" r="1" fill="#3A2A22"/><circle cx="0" cy="2.4" r="1" fill="#F07C90"/></g>`,

    small: () => box('#D6EFFC') + `<ellipse cx="40" cy="106" rx="18" ry="4" fill="#A9D5EE" opacity=".7"/>` + flower(20, 96, 1.05, '#FF9DB4') + bunny({ x: 80, y: 92, s: 0.42 }) + sparkle(102, 28, 0.6, '#FFD452'),

    happy: () => box('#FFE1EB') + sparkle(18, 26, 0.8, '#FFD452') + sparkle(104, 28, 0.7, '#FFD452') + bunny({ x: 60, y: 70, s: 0.92, eyes: 'happy', mouth: 'open' }) + heart(22, 48, 0.7) + heart(99, 52, 0.55),

    sad: () => box('#E2E6F8') + cloud(28, 22, 0.55) + bunny({ x: 60, y: 68, s: 0.92, ear: 'down', eyes: 'sad', mouth: 'sad' }) + `<path transform="translate(67 72)" d="M 0 0 Q -4 7 0 10 Q 4 7 0 0 Z" fill="#79C3EA"/>`,

    hot: () => box('#FFE3C6') + sun(84, 30, 17) + `<path d="M 62 100 q 6 -8 12 0 t 12 0 t 12 0" fill="none" stroke="#F26B3A" stroke-width="3" stroke-linecap="round" opacity=".6"/>` + bunny({ x: 46, y: 66, s: 0.82, mouth: 'o' }) + `<path transform="translate(86 60)" d="M 0 0 Q -4 7 0 10 Q 4 7 0 0 Z" fill="#79C3EA"/>`,

    cold: () => box('#D3ECFA') + snow(20, 24, 9) + snow(102, 26, 8) + snow(102, 96, 7) + snow(20, 84, 6) + `<ellipse cx="60" cy="108" rx="40" ry="6" fill="#FFFFFF" opacity=".85"/>` + bunny({ x: 60, y: 64, s: 0.86, mouth: 'o' }),

    fast: () => box('#D6EFFC') + `<ellipse cx="70" cy="106" rx="30" ry="5" fill="#A9D5EE" opacity=".7"/>` + `<path d="M 6 46 H 34 M 2 62 H 30 M 8 78 H 30" stroke="#79C3EA" stroke-width="4" stroke-linecap="round"/>` + bunny({ x: 72, y: 62, s: 0.9, eyes: 'happy', mouth: 'open' }) + `<circle cx="20" cy="98" r="6" fill="#FFFFFF" opacity=".9"/><circle cx="32" cy="100" r="4" fill="#FFFFFF" opacity=".8"/>`,

    slow: () => box('#DCF3DA') + `
      <ellipse cx="56" cy="105" rx="40" ry="5" fill="#9ED08C" opacity=".7"/>
      <g stroke="#3E7F45" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <path d="M 27 84 L 16 88 L 27 92 Z" fill="#9EE08A"/>
        <ellipse cx="34" cy="99" rx="8" ry="5.5" fill="#9EE08A"/>
        <ellipse cx="68" cy="99" rx="8" ry="5.5" fill="#9EE08A"/>
        <ellipse cx="56" cy="83" rx="30" ry="18" fill="#9EE08A"/>
        <path d="M 27 82 Q 36 58 56 58 Q 76 58 85 82 Z" fill="#5BA85F"/>
        <path d="M 46 66 L 56 61 L 66 68 L 62 78 L 48 78 Z" fill="none" stroke="#3E7F45" stroke-width="2"/>
      </g>
      <circle cx="95" cy="74" r="11" fill="#A8E896" stroke="#3E7F45" stroke-width="2.4"/>
      <circle cx="99" cy="71" r="1.9" fill="#3E7F45"/>
      <path d="M 98 78 q 3 2 6 -1" fill="none" stroke="#3E7F45" stroke-width="2" stroke-linecap="round"/>
      ${txt(102, 28, 'z', 13, '#3E7F45')}${txt(110, 16, 'z', 10, '#3E7F45')}`,

    up: () => box('#CFEBFB') + cloud(24, 98, 0.6) + `
      <line x1="60" y1="76" x2="60" y2="98" stroke="#8B5E3C" stroke-width="2.2" stroke-dasharray="4 4"/>
      <ellipse cx="60" cy="44" rx="22" ry="26" fill="#F06C8C" stroke="#B23A5C" stroke-width="2.6"/>
      <path d="M 52 70 L 60 78 L 68 70 Z" fill="#F06C8C" stroke="#B23A5C" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="51" cy="34" rx="4.6" ry="8" fill="#FFFFFF" opacity=".55" transform="rotate(25 51 34)"/>
      <circle cx="54" cy="44" r="2.4" fill="#3A2A22"/><circle cx="66" cy="44" r="2.4" fill="#3A2A22"/>
      <path d="M 55 51 Q 60 56 65 51" fill="none" stroke="#3A2A22" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 100 86 V 40 M 100 40 L 88 52 M 100 40 L 112 52" fill="none" stroke="#4F9A57" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

    down: () => box('#FFE3C6') + `
      <line x1="60" y1="12" x2="60" y2="34" stroke="#F26B3A" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <line x1="48" y1="16" x2="48" y2="30" stroke="#F26B3A" stroke-width="4" stroke-linecap="round" opacity=".32"/>
      <line x1="72" y1="16" x2="72" y2="30" stroke="#F26B3A" stroke-width="4" stroke-linecap="round" opacity=".32"/>
      <ellipse cx="58" cy="105" rx="24" ry="5" fill="#E8B48A" opacity=".7"/>
      <circle cx="58" cy="72" r="20" fill="#F26B3A" stroke="#C24A1C" stroke-width="2.6"/>
      <path d="M 40 66 Q 58 78 76 66" fill="none" stroke="#FFD452" stroke-width="4" stroke-linecap="round"/>
      <path d="M 100 38 V 84 M 100 84 L 88 72 M 100 84 L 112 72" fill="none" stroke="#C95F1F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

    day: () => box('#BFE7FA') + sun(92, 26, 14) + cloud(30, 30, 0.7) + `<path d="M 0 94 Q 60 74 120 94 L 120 120 L 0 120 Z" fill="#A8DB8A"/>` + flower(18, 100, 0.8, '#FF9DB4') + flower(102, 102, 0.7, '#FFD452', '#F26B3A') + bunny({ x: 56, y: 70, s: 0.55 }),

    night: () => box('#2E3A6E') + `<circle cx="86" cy="32" r="15" fill="#FFE58A"/><circle cx="93" cy="27" r="12" fill="#2E3A6E"/>` + star(20, 22, 6) + star(48, 14, 4) + star(108, 58, 4.5, '#FFFFFF') + sparkle(30, 50, 0.6, '#FFE58A') + `<path d="M 0 100 Q 60 84 120 100 L 120 120 L 0 120 Z" fill="#3B7A58"/>` + bunny({ x: 50, y: 70, s: 0.6, eyes: 'sleep', mouth: 'smile' }) + txt(76, 64, 'z', 13, '#FFE58A') + txt(87, 51, 'z', 10, '#FFE58A'),

    open: () => box('#FFF1C9') + `
      <rect x="40" y="16" width="52" height="92" rx="8" fill="#FFE27A" stroke="#8B5E3C" stroke-width="3"/>
      <path d="M 40 16 L 18 28 V 100 L 40 108 Z" fill="#C98A52" stroke="#8B5E3C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="24" y="38" width="10" height="28" rx="3" fill="#B4793F" opacity=".7"/>
      <circle cx="36" cy="66" r="3" fill="#FFD452" stroke="#8B5E3C" stroke-width="1.6"/>
      <path d="M 58 42 L 76 32 M 58 62 L 82 62 M 58 82 L 76 92" stroke="#F5B93E" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="68" cy="108" rx="26" ry="5" fill="#E8C27E"/>`,

    close: () => box('#FFE1CC') + `
      <rect x="34" y="16" width="52" height="92" rx="8" fill="#C98A52" stroke="#8B5E3C" stroke-width="3"/>
      <rect x="42" y="26" width="36" height="30" rx="5" fill="#B4793F" opacity=".55"/>
      <rect x="42" y="66" width="36" height="32" rx="5" fill="#B4793F" opacity=".55"/>
      <circle cx="78" cy="64" r="3.4" fill="#FFD452" stroke="#8B5E3C" stroke-width="1.6"/>` + heart(60, 40, 0.7, '#FFFDF7'),

    tall: () => box('#DCF3DA') + `
      <ellipse cx="58" cy="106" rx="46" ry="5" fill="#9ED08C" opacity=".6"/>
      <g stroke="#8B5E3C" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <line x1="49" y1="20" x2="46" y2="9"/><line x1="62" y1="20" x2="65" y2="9"/>
        <circle cx="46" cy="8" r="3" fill="#8B5E3C"/><circle cx="65" cy="8" r="3" fill="#8B5E3C"/>
        <rect x="47" y="34" width="14" height="56" rx="7" fill="#FFD452"/>
        <ellipse cx="58" cy="90" rx="19" ry="12" fill="#FFD452"/>
        <rect x="43" y="95" width="6" height="12" rx="3" fill="#FFD452"/>
        <rect x="63" y="95" width="6" height="12" rx="3" fill="#FFD452"/>
        <ellipse cx="56" cy="26" rx="15" ry="10" fill="#FFD452"/>
      </g>
      <circle cx="51" cy="24" r="2" fill="#4B3629"/><circle cx="62" cy="24" r="2" fill="#4B3629"/>
      <path d="M 53 31 q 3 2 6 0" stroke="#4B3629" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="54" cy="50" r="3.4" fill="#E8A93A"/><circle cx="56" cy="67" r="3.4" fill="#E8A93A"/><circle cx="57" cy="84" r="3.2" fill="#E8A93A"/>
      ${bunny({ x: 100, y: 90, s: 0.34 })}`,

    short: () => box('#FFF1C9') + `
      <ellipse cx="60" cy="107" rx="44" ry="5" fill="#E8C27E" opacity=".6"/>
      <g stroke="#A34A72" stroke-width="2.4" stroke-linejoin="round">
        <rect x="20" y="80" width="12" height="26" rx="5" fill="#FFF4E0"/>
        <path d="M 6 82 Q 26 46 46 82 Z" fill="#EC5B5B"/>
      </g>
      <circle cx="18" cy="72" r="3.4" fill="#FFFDF7"/><circle cx="28" cy="60" r="3.8" fill="#FFFDF7"/><circle cx="38" cy="72" r="3.4" fill="#FFFDF7"/>
      ${bunny({ x: 78, y: 80, s: 0.62 })}
      <line x1="8" y1="41" x2="112" y2="41" stroke="#B98256" stroke-width="2" stroke-dasharray="5 5"/>
      <line x1="8" y1="35" x2="8" y2="47" stroke="#B98256" stroke-width="2.4"/>`,

    heavy: () => box('#FFE1CC') + `
      <ellipse cx="62" cy="105" rx="44" ry="5" fill="#E8B48A" opacity=".6"/>
      <rect x="36" y="48" width="58" height="54" rx="8" fill="#D9A066" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M 65 48 V 102 M 36 66 H 94" stroke="#B98256" stroke-width="2.4"/>
      <path d="M 84 22 V 36 M 76 29 L 84 36 L 92 29" stroke="#C95F1F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${txt(65, 86, 'kg', 15, '#8B5E3C')}
      ${bunny({ x: 20, y: 82, s: 0.4, eyes: 'closed', mouth: 'o' })}
      <path transform="translate(30 58)" d="M 0 0 Q -4 6 0 9 Q 4 6 0 0 Z" fill="#79C3EA"/>`,

    light: () => box('#CFEBFB') + sparkle(24, 30, 0.8, '#FFD452') + sparkle(100, 84, 0.6, '#FFFFFF') + `
      <path d="M 62 24 Q 88 44 78 72 Q 66 98 50 90 Q 42 74 54 50 Q 58 38 62 24 Z" fill="#FFFDF7" stroke="#8FB8D4" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 64 30 Q 74 58 58 88" fill="none" stroke="#8FB8D4" stroke-width="2"/>
      <path d="M 8 82 q 10 -8 20 0 M 2 66 q 8 -6 16 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".9"/>`,

    full: () => box('#FFF1C9') + `
      <ellipse cx="60" cy="104" rx="26" ry="5" fill="#E8C27E" opacity=".6"/>
      <rect x="40" y="38" width="40" height="58" rx="10" fill="#EAF6FA" stroke="#8B5E3C" stroke-width="2.6"/>
      <rect x="43" y="44" width="34" height="49" rx="8" fill="#F98A3B"/>
      <path d="M 43 52 Q 60 46 77 52" fill="none" stroke="#FFD9A8" stroke-width="3"/>
      <circle cx="52" cy="66" r="3.4" fill="#FFE1B8"/><circle cx="66" cy="80" r="3" fill="#FFE1B8"/><circle cx="60" cy="60" r="2.4" fill="#FFE1B8"/>
      <path d="M 68 34 L 76 14" stroke="#EC5B5B" stroke-width="5" stroke-linecap="round"/>
      <path d="M 16 28 l 6 6 M 16 34 l 6 -6" stroke="#F26B3A" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 100 22 l 6 6 M 100 28 l 6 -6" stroke="#F26B3A" stroke-width="2.8" stroke-linecap="round"/>`,

    empty: () => box('#D6EFFC') + `
      <ellipse cx="60" cy="104" rx="26" ry="5" fill="#A9D5EE" opacity=".7"/>
      <rect x="40" y="38" width="40" height="58" rx="10" fill="#F4FBFE" stroke="#8B5E3C" stroke-width="2.6"/>
      <rect x="45" y="46" width="30" height="42" rx="7" fill="none" stroke="#C9E3F2" stroke-width="2" stroke-dasharray="4 4"/>
      <path d="M 68 34 L 76 14" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round" opacity=".35"/>
      <path d="M 20 70 q 6 -6 12 0 M 84 60 q 6 -6 12 0" fill="none" stroke="#79C3EA" stroke-width="3" stroke-linecap="round"/>
      ${txt(60, 76, '…', 22, '#79C3EA')}`,

    clean: () => box('#D6EFFC') + `<ellipse cx="60" cy="106" rx="36" ry="5" fill="#A9D5EE" opacity=".7"/>` + bunny({ x: 60, y: 68, s: 0.8, eyes: 'happy', mouth: 'smile' }) + `
      <circle cx="22" cy="36" r="9" fill="#FFFFFF" opacity=".9" stroke="#8FD0F2" stroke-width="2"/>
      <circle cx="98" cy="42" r="7" fill="#FFFFFF" opacity=".9" stroke="#8FD0F2" stroke-width="2"/>
      <circle cx="102" cy="82" r="5" fill="#FFFFFF" opacity=".9" stroke="#8FD0F2" stroke-width="2"/>
      <circle cx="18" cy="72" r="5" fill="#FFFFFF" opacity=".9" stroke="#8FD0F2" stroke-width="2"/>
      ${sparkle(86, 18, 0.8, '#FFFFFF')}${sparkle(30, 56, 0.5, '#FFD452')}`,

    dirty: () => box('#E3EFD0') + `
      <ellipse cx="60" cy="105" rx="46" ry="7" fill="#B98256"/>
      <g stroke="#A34A72" stroke-width="2.4" stroke-linejoin="round">
        <ellipse cx="58" cy="78" rx="30" ry="23" fill="#FFB6C8"/>
        <circle cx="58" cy="52" r="20" fill="#FFC2D2"/>
        <path d="M 42 38 L 33 26 L 52 32 Z" fill="#FF9DB4"/>
        <path d="M 74 38 L 83 26 L 64 32 Z" fill="#FF9DB4"/>
        <ellipse cx="58" cy="58" rx="11" ry="8" fill="#FF9DB4"/>
      </g>
      <circle cx="54" cy="58" r="1.8" fill="#8E3B5F"/><circle cx="62" cy="58" r="1.8" fill="#8E3B5F"/>
      <circle cx="50" cy="46" r="2.2" fill="#4B3629"/><circle cx="66" cy="46" r="2.2" fill="#4B3629"/>
      <ellipse cx="42" cy="82" rx="8" ry="5" fill="#A26B3F"/><ellipse cx="68" cy="90" rx="7" ry="4.4" fill="#A26B3F"/>
      <ellipse cx="74" cy="72" rx="5" ry="3.6" fill="#A26B3F"/><ellipse cx="46" cy="68" rx="4" ry="3" fill="#A26B3F"/>
      <circle cx="24" cy="40" r="2.4" fill="#4B3629"/><circle cx="94" cy="44" r="2.4" fill="#4B3629"/>
      <path d="M 20 36 q 4 -4 8 0 M 90 40 q 4 -4 8 0" stroke="#C9CED6" stroke-width="2" fill="none"/>`,

    loud: () => box('#FFE1EB') + `
      <ellipse cx="60" cy="107" rx="40" ry="5" fill="#F2B7C8" opacity=".6"/>
      <path d="M 30 44 L 14 30 M 90 44 L 106 30" stroke="#B98256" stroke-width="5" stroke-linecap="round"/>
      <circle cx="13" cy="29" r="5.5" fill="#FFD452"/><circle cx="107" cy="29" r="5.5" fill="#FFD452"/>
      <rect x="30" y="52" width="60" height="42" rx="10" fill="#EC5B5B" stroke="#A83232" stroke-width="2.6"/>
      <ellipse cx="60" cy="52" rx="30" ry="9" fill="#FFF4E0" stroke="#A83232" stroke-width="2.6"/>
      <path d="M 40 62 L 50 90 M 52 60 L 62 92 M 66 60 L 72 92 M 80 62 L 86 88" stroke="#FFD452" stroke-width="2.6" fill="none"/>
      <path d="M 8 62 q -6 10 0 20 M 112 62 q 6 10 0 20" fill="none" stroke="#EC5B5B" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
      ${txt(60, 26, '!', 20, '#EC5B5B')}`,

    quiet: () => box('#E8E1F8') + bunny({ x: 60, y: 64, s: 0.8, eyes: 'closed', mouth: 'o' }) + `
      <rect x="56.4" y="69" width="7.2" height="19" rx="3.6" fill="#FFFDF7" stroke="#4B3629" stroke-width="2.2"/>
      ${txt(96, 30, 'shh', 15, '#7B6BB5')}
      ${sparkle(22, 30, 0.6, '#FFFFFF')}${sparkle(100, 92, 0.5, '#FFFFFF')}`,

    front: () => box('#DCF3DA') + `<ellipse cx="60" cy="108" rx="46" ry="5" fill="#9ED08C" opacity=".7"/>` + sceneTree(90, 108, 0.68) + bunny({ x: 44, y: 72, s: 0.8 }),

    back: () => box('#DCF3DA') + `<ellipse cx="60" cy="108" rx="46" ry="5" fill="#9ED08C" opacity=".7"/>` + bunny({ x: 70, y: 90, s: 0.72 }) + sceneTree(46, 110, 0.72),

    in: () => box('#FFF1C9') + bunny({ x: 60, y: 54, s: 0.62 }) + `
      <rect x="24" y="68" width="72" height="38" rx="8" fill="#D9A066" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M 24 68 L 12 54 L 36 54 Z M 96 68 L 108 54 L 84 54 Z" fill="#C98A52" stroke="#8B5E3C" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 48 86 H 72" stroke="#B98256" stroke-width="3" stroke-linecap="round"/>`,

    out: () => box('#D6EFFC') + `<ellipse cx="60" cy="108" rx="46" ry="5" fill="#A9D5EE" opacity=".7"/>` + `
      <rect x="12" y="70" width="38" height="36" rx="7" fill="#D9A066" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M 12 70 L 4 58 L 26 58 Z M 50 70 L 58 58 L 36 58 Z" fill="#C98A52" stroke="#8B5E3C" stroke-width="2.4" stroke-linejoin="round"/>` + bunny({ x: 82, y: 66, s: 0.78 }) + `
      <path d="M 50 46 Q 60 32 72 42" fill="none" stroke="#4F9A57" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>
      <path d="M 72 42 L 64 42 M 72 42 L 70 34" stroke="#4F9A57" stroke-width="4" stroke-linecap="round" fill="none"/>`,

    wet: () => box('#D6EFFC') + `
      <line x1="20" y1="24" x2="100" y2="24" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/>
      <path d="M 34 28 H 86 V 70 Q 73 78 60 70 Q 47 78 34 70 Z" fill="#8FC8EA" stroke="#3F8FCB" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 48 30 v 34 M 68 30 v 34" stroke="#BFE3F7" stroke-width="2.4" stroke-linecap="round"/>
      ${drop(48, 88, 1.1)}${drop(66, 96, 1)}${drop(82, 86, 0.8)}
      <ellipse cx="62" cy="106" rx="34" ry="5" fill="#79C3EA" opacity=".65"/>`,

    dry: () => box('#FFF6D2') + `
      <line x1="20" y1="24" x2="100" y2="24" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/>
      <path d="M 34 28 H 86 V 70 Q 73 78 60 70 Q 47 78 34 70 Z" fill="#FFD452" stroke="#D8A72E" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 48 30 v 34 M 68 30 v 34" stroke="#FFE996" stroke-width="2.4" stroke-linecap="round"/>
      ${sparkle(24, 88, 0.9, '#FFD452')}${sparkle(100, 92, 0.7, '#FFD452')}${sparkle(98, 48, 0.6, '#FFD452')}
      <path d="M 16 42 q 0 -10 10 -10 M 104 42 q 0 -10 -10 -10" stroke="#F5B93E" stroke-width="3" fill="none" stroke-linecap="round"/>`,

    hard: () => box('#ECEFF4') + `
      <ellipse cx="60" cy="104" rx="42" ry="5" fill="#C9CED6" opacity=".8"/>
      <path d="M 22 98 Q 18 68 40 58 Q 56 40 78 54 Q 102 62 98 98 Z" fill="#B9BEC8" stroke="#5F6672" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 40 58 L 52 76 L 78 54 M 52 76 L 58 96" fill="none" stroke="#8A919D" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 30 34 L 24 24 M 44 30 L 42 18 M 58 32 L 62 20" stroke="#5F6672" stroke-width="2.6" stroke-linecap="round"/>`,

    soft: () => box('#FFE1EB') + `
      <ellipse cx="60" cy="106" rx="40" ry="5" fill="#F2B7C8" opacity=".6"/>
      <path d="M 24 44 Q 60 34 96 44 Q 102 72 96 100 Q 60 110 24 100 Q 18 72 24 44 Z" fill="#FFD6E0" stroke="#D37591" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 34 52 Q 60 45 86 52" fill="none" stroke="#F2A9BE" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 5"/>
      <path d="M 40 30 Q 50 14 64 20 Q 56 28 46 30 Z" fill="#FFFDF7" stroke="#D37591" stroke-width="2" stroke-linejoin="round"/>
      ${heart(92, 26, 0.55)}${heart(22, 32, 0.4)}`,

    sweet: () => box('#FFE1EB') + `
      <line x1="60" y1="66" x2="60" y2="104" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round"/>
      <circle cx="60" cy="46" r="26" fill="#FF9DB4" stroke="#D35479" stroke-width="2.6"/>
      <path d="M 60 46 m 0 -4 a 4 4 0 1 0 4 4 a 9 9 0 1 1 -9 -9 a 15 15 0 1 1 15 15 a 21 21 0 1 1 -21 -21" fill="none" stroke="#FFFDF7" stroke-width="3.4" stroke-linecap="round"/>
      ${heart(22, 28, 0.55)}${heart(100, 34, 0.45)}
      ${sparkle(96, 78, 0.6, '#FFD452')}${sparkle(20, 72, 0.5, '#FFD452')}`,

    sour: () => box('#FFF6D2') + `
      <ellipse cx="60" cy="64" rx="32" ry="25" fill="#FFE14D" stroke="#C9A227" stroke-width="2.6"/>
      <path d="M 28 64 q -8 0 -8 -6 q 6 -2 10 2 M 92 64 q 8 0 8 -6 q -6 -2 -10 2" fill="#FFE14D" stroke="#C9A227" stroke-width="2.4"/>
      <path d="M 42 56 l 8 6 l -8 6 M 78 56 l -8 6 l 8 6" fill="none" stroke="#4B3629" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 52 76 q 4 -5 8 0 q 4 5 8 0" fill="none" stroke="#4B3629" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 14 24 l 6 6 M 20 24 l -6 6 M 100 22 l 6 6 M 106 22 l -6 6" stroke="#F5B93E" stroke-width="2.6" stroke-linecap="round"/>`,

    new: () => box('#DCF3DA') + `
      <ellipse cx="60" cy="102" rx="42" ry="5" fill="#9ED08C" opacity=".6"/>
      <path d="M 22 88 Q 22 70 40 70 L 52 56 Q 74 54 86 74 Q 98 78 98 88 Z" fill="#EC5B5B" stroke="#A83232" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 22 88 h 76 v 8 q 0 6 -6 6 h -64 q -6 0 -6 -6 z" fill="#FFFDF7" stroke="#A83232" stroke-width="2.4"/>
      <path d="M 52 62 L 62 66 M 48 68 L 60 72 M 46 76 L 58 80" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      ${sparkle(24, 40, 0.9, '#FFD452')}${sparkle(100, 44, 0.7, '#FFD452')}${sparkle(86, 26, 0.6, '#FFFFFF')}`,

    'old-shoe': () => box('#F6E4C8') + `
      <ellipse cx="58" cy="102" rx="42" ry="5" fill="#D9BE96" opacity=".6"/>
      <path d="M 26 86 Q 28 66 44 66 L 50 50 Q 70 50 78 68 Q 96 74 96 88 Z" fill="#A67B54" stroke="#6B4A2E" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 26 88 h 70 v 8 q 0 6 -6 6 h -58 q -6 0 -6 -6 z" fill="#8B6A48" stroke="#6B4A2E" stroke-width="2.4"/>
      <rect x="56" y="70" width="16" height="12" rx="2" fill="#C9A97E" stroke="#6B4A2E" stroke-width="1.8"/>
      <path d="M 60 70 v 12 M 64 70 v 12 M 68 70 v 12" stroke="#6B4A2E" stroke-width="1.2"/>
      <ellipse cx="34" cy="80" rx="5" ry="3.5" fill="#5B3D24"/>
      <path d="M 92 30 q 5 -5 10 0 M 100 38 q 5 -5 10 0" fill="none" stroke="#B9A58A" stroke-width="2.4" stroke-linecap="round"/>
      ${sparkle(22, 30, 0.5, '#D9BE96')}`,

    young: () => box('#FFE7EF') + bunny({ x: 60, y: 58, s: 0.56, eyes: 'wide', mouth: 'o' }) + `
      <path d="M 26 84 Q 60 68 94 84 Q 92 106 60 108 Q 28 106 26 84 Z" fill="#FFD6E0" stroke="#D37591" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 40 92 Q 60 84 80 92" fill="none" stroke="#F2A9BE" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="97" cy="32" r="8" fill="#FFFDF7" stroke="#D37591" stroke-width="2.2"/>
      <line x1="97" y1="40" x2="97" y2="56" stroke="#D37591" stroke-width="3" stroke-linecap="round"/>
      <circle cx="18" cy="28" r="4" fill="#FFD452"/><circle cx="104" cy="56" r="3" fill="#FFD452"/>`,

    'old-man': () => box('#FFF1C9') + bunny({ x: 56, y: 60, s: 0.8, eyes: 'open', mouth: 'smile' }) + `
      <g fill="#FFFFFF" fill-opacity=".25" stroke="#5F6672" stroke-width="2.4">
        <circle cx="49.2" cy="58.4" r="6.4"/><circle cx="62.8" cy="58.4" r="6.4"/><line x1="55.4" y1="58.4" x2="56.6" y2="58.4"/>
      </g>
      <path d="M 44 69 Q 56 78 68 69" fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 92 66 V 104 M 92 66 Q 92 58 100 58" fill="none" stroke="#8B5E3C" stroke-width="4.6" stroke-linecap="round"/>
      ${sparkle(20, 88, 0.5, '#FFD452')}`,

    bright: () => box('#FFF6C4') + `
      <g stroke="#FFB93E" stroke-width="4" stroke-linecap="round">
        <line x1="60" y1="6" x2="60" y2="15"/><line x1="24" y1="20" x2="32" y2="28"/><line x1="96" y1="20" x2="88" y2="28"/>
        <line x1="10" y1="52" x2="20" y2="52"/><line x1="110" y1="52" x2="100" y2="52"/>
        <line x1="18" y1="86" x2="28" y2="78"/><line x1="102" y1="86" x2="92" y2="78"/>
      </g>
      <circle cx="60" cy="52" r="26" fill="#FFE14D" stroke="#D8A72E" stroke-width="2.6"/>
      <path d="M 52 66 L 56 52 L 60 60 L 64 52 L 68 66" fill="none" stroke="#D8A72E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="49" y="74" width="22" height="16" rx="4" fill="#B9BEC8" stroke="#5F6672" stroke-width="2.4"/>
      <path d="M 50 80 H 70 M 50 86 H 70" stroke="#5F6672" stroke-width="2"/>
      <path d="M 45 34 Q 50 26 58 24" fill="none" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity=".9"/>`,

    dark: () => box('#2B3054') + `
      <rect x="66" y="12" width="40" height="38" rx="6" fill="#1C2040" stroke="#556095" stroke-width="2.4"/>
      <circle cx="86" cy="28" r="7" fill="#FFE58A"/><circle cx="90" cy="26" r="6" fill="#1C2040"/>
      <circle cx="97" cy="42" r="1.4" fill="#FFE58A"/><circle cx="74" cy="44" r="1.2" fill="#FFFFFF"/>
      <line x1="86" y1="12" x2="86" y2="50" stroke="#556095" stroke-width="2.2"/>
      <rect x="18" y="96" width="34" height="7" rx="3.5" fill="#59639A"/>
      <line x1="35" y1="96" x2="35" y2="62" stroke="#59639A" stroke-width="5"/>
      <path d="M 20 62 L 50 62 L 58 82 L 12 82 Z" fill="#6B74A8" stroke="#3E4677" stroke-width="2.4" stroke-linejoin="round"/>
      ${bunny({ x: 88, y: 82, s: 0.48, color: '#4A5290', line: '#2E3562', eyes: 'closed', mouth: 'smile' })}
      ${txt(44, 40, '…', 16, '#8E97C9')}`,

    push: () => box('#FFE1CC') + `<ellipse cx="60" cy="107" rx="44" ry="5" fill="#E8B48A" opacity=".6"/>` + `
      <path d="M 64 24 H 100 M 100 24 L 90 14 M 100 24 L 90 34" fill="none" stroke="#C95F1F" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="62" y="56" width="46" height="48" rx="8" fill="#D9A066" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M 85 56 V 104 M 62 72 H 108" stroke="#B98256" stroke-width="2.4"/>` + bunny({ x: 40, y: 68, s: 0.68 }) + `
      <path d="M 51 50 L 60 46 M 51 66 L 61 66 M 51 82 L 60 86" stroke="#C95F1F" stroke-width="3" stroke-linecap="round" opacity=".65"/>`,

    pull: () => box('#D6EFFC') + `<ellipse cx="60" cy="107" rx="44" ry="5" fill="#A9D5EE" opacity=".7"/>` + `
      <path d="M 26 20 H 74 M 26 20 L 36 10 M 26 20 L 36 30" fill="none" stroke="#3F8FCB" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>` + bunny({ x: 34, y: 70, s: 0.64 }) + `
      <path d="M 48 78 Q 60 84 72 88" fill="none" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/>
      <rect x="70" y="70" width="38" height="22" rx="5" fill="#EC5B5B" stroke="#A83232" stroke-width="2.6"/>
      <circle cx="79" cy="96" r="6.5" fill="#4B3629" stroke="#2E2118" stroke-width="2"/>
      <circle cx="99" cy="96" r="6.5" fill="#4B3629" stroke="#2E2118" stroke-width="2"/>
      <circle cx="79" cy="96" r="2.2" fill="#D9A066"/><circle cx="99" cy="96" r="2.2" fill="#D9A066"/>`,

    laugh: () => box('#FFF1C9') + bunny({ x: 60, y: 66, s: 0.86, eyes: 'happy', mouth: 'open' }) + `
      ${txt(99, 30, 'ha', 15, '#F26B3A', 'middle', 'transform="rotate(14 99 30)"')}
      ${txt(17, 34, 'ha', 13, '#F26B3A', 'middle', 'transform="rotate(-16 17 34)"')}
      ${txt(104, 54, 'ha', 11, '#F26B3A', 'middle')}
      ${heart(24, 94, 0.5)}${heart(100, 94, 0.45)}`,

    cry: () => box('#E2E6F8') + bunny({ x: 60, y: 64, s: 0.86, ear: 'down', eyes: 'sad', mouth: 'sad' }) + `
      <path d="M 52 72 Q 48 84 50 92" fill="none" stroke="#5FAAE0" stroke-width="4" stroke-linecap="round"/>
      <path d="M 68 72 Q 72 84 70 92" fill="none" stroke="#5FAAE0" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="60" cy="104" rx="30" ry="6" fill="#79C3EA" opacity=".7"/>
      <ellipse cx="50" cy="104" rx="10" ry="3" fill="#BFE3F7"/>`,

    awake: () => box('#CFEBFB') + bunny({ x: 56, y: 70, s: 0.82, eyes: 'wide', mouth: 'o' }) + `
      <circle cx="98" cy="26" r="12" fill="#FFD452" stroke="#D8A72E" stroke-width="2.4"/>
      ${txt(98, 32, '!', 18, '#8B5E3C')}
      <path d="M 20 24 L 26 34 M 32 18 L 34 30 M 44 22 L 42 32" stroke="#F26B3A" stroke-width="3" stroke-linecap="round"/>`,

    asleep: () => box('#3A3F7A') + star(20, 24, 5) + star(104, 20, 4, '#FFFFFF') + `<circle cx="92" cy="30" r="12" fill="#FFE58A"/><circle cx="97" cy="26" r="10" fill="#3A3F7A"/>` + `
      <ellipse cx="56" cy="98" rx="38" ry="11" fill="#FFD6E0" stroke="#D37591" stroke-width="2.4"/>` + bunny({ x: 52, y: 70, s: 0.68, eyes: 'sleep', mouth: 'smile' }) + `
      ${txt(88, 64, 'z', 14, '#FFE58A')}${txt(98, 50, 'z', 11, '#FFE58A')}${txt(107, 38, 'z', 8, '#FFE58A')}`,

    stand: () => box('#DCF3DA') + `<ellipse cx="60" cy="108" rx="34" ry="5" fill="#9ED08C" opacity=".7"/>` + bunny({ x: 56, y: 62, s: 0.86 }) + `
      <path d="M 96 94 V 44 M 96 44 L 88 54 M 96 44 L 104 54" fill="none" stroke="#4F9A57" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`,

    sit: () => box('#DCF3DA') + `<ellipse cx="60" cy="108" rx="40" ry="5" fill="#9ED08C" opacity=".7"/>` + `<rect x="26" y="94" width="68" height="16" rx="8" fill="#FFD6E0" stroke="#D37591" stroke-width="2.6"/>` + bunny({ x: 60, y: 60, s: 0.84, pose: 'sit' }) + `<path d="M 34 102 H 86" stroke="#F2A9BE" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`,

    near: () => box('#DCF3DA') + `<ellipse cx="60" cy="108" rx="46" ry="5" fill="#9ED08C" opacity=".7"/>` + bunny({ x: 40, y: 64, s: 0.62 }) + carrot(84, 72, 1.3, -10) + sparkle(102, 30, 0.6, '#FFD452'),

    far: () => box('#CFEBFB') + `<circle cx="98" cy="30" r="11" fill="#FFE58A"/><circle cx="103" cy="27" r="9" fill="#CFEBFB"/>` + star(20, 22, 4) + star(58, 16, 3) + `
      <path d="M 0 98 Q 50 82 100 94 T 120 92 L 120 120 L 0 120 Z" fill="#A8DB8A"/>
      <path d="M 36 92 Q 56 78 74 60" fill="none" stroke="#8B5E3C" stroke-width="2.8" stroke-dasharray="2 7" stroke-linecap="round"/>` + bunny({ x: 24, y: 82, s: 0.5 }),

    more: () => box('#FFF1C9') + carrot(38, 58, 0.95, -18) + carrot(60, 48, 0.95, 6) + carrot(82, 62, 0.95, 20) + carrot(50, 82, 0.95, -4) + carrot(74, 86, 0.95, 12) + `
      <circle cx="104" cy="102" r="14" fill="#4F9A57"/>
      <path d="M 96 102 H 112 M 104 94 V 110" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round"/>`,

    less: () => box('#FFF1C9') + `<ellipse cx="56" cy="104" rx="36" ry="5" fill="#E8C27E" opacity=".6"/>` + carrot(58, 68, 0.9, 0) + `
      <circle cx="100" cy="100" r="13" fill="#79C3EA"/>
      <path d="M 93 100 H 107" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round"/>
      ${sparkle(24, 30, 0.5, '#FFD452')}`,

    same: () => box('#FFE1EB') + bunny({ x: 36, y: 76, s: 0.56 }) + bunny({ x: 84, y: 76, s: 0.56 }) + `
      <circle cx="60" cy="26" r="14" fill="#FFFDF7" stroke="#D37591" stroke-width="2.4"/>
      ${txt(60, 33, '=', 20, '#D37591')}`,

    different: () => box('#E8E1F8') + bunny({ x: 36, y: 76, s: 0.56 }) + bunny({ x: 84, y: 76, s: 0.56, color: '#D9A066', ear: 'flop', line: '#6B4A2E' }) + `
      <circle cx="60" cy="26" r="14" fill="#FFFDF7" stroke="#7B6BB5" stroke-width="2.4"/>
      ${txt(60, 33, '≠', 20, '#7B6BB5')}`,

    early: () => box('#FFE9C7') + `
      <path d="M 30 102 A 30 30 0 0 1 90 102" fill="#FFB93E"/>
      <path d="M 60 64 V 54 M 36 72 L 29 64 M 84 72 L 91 64 M 22 88 L 12 86 M 98 88 L 108 86" stroke="#FFB93E" stroke-width="4" stroke-linecap="round"/>
      <path d="M 0 102 Q 60 94 120 102 L 120 120 L 0 120 Z" fill="#A8DB8A"/>
      <circle cx="94" cy="34" r="15" fill="#FFFDF7" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M 94 34 V 24 M 94 34 L 101 38" stroke="#4B3629" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 12 30 q 5 -5 10 0 M 24 30 q 5 -5 10 0" fill="none" stroke="#8B5E3C" stroke-width="2.2" stroke-linecap="round"/>
      ${flower(20, 98, 0.7, '#FF9DB4')}${flower(106, 100, 0.6, '#FFD452', '#F26B3A')}`,

    late: () => box('#DCD9F2') + `
      <circle cx="60" cy="36" r="22" fill="#FFFDF7" stroke="#EC5B5B" stroke-width="4"/>
      <path d="M 60 36 V 21 M 60 36 L 75 42" stroke="#4B3629" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="36" r="2.4" fill="#4B3629"/>
      <ellipse cx="60" cy="107" rx="38" ry="5" fill="#B9B4DA" opacity=".8"/>` + bunny({ x: 60, y: 88, s: 0.48, eyes: 'wide', mouth: 'o' }) + `
      <path d="M 16 82 H 34 M 12 94 H 30 M 88 80 H 106" stroke="#7B6BB5" stroke-width="3.4" stroke-linecap="round"/>
      <path transform="translate(82 68)" d="M 0 0 Q -4 6 0 9 Q 4 6 0 0 Z" fill="#79C3EA"/>
      <path d="M 36 56 L 30 48 M 84 56 L 90 48" stroke="#EC5B5B" stroke-width="3" stroke-linecap="round"/>`,

    strong: () => box('#FFE1CC') + `
      <g transform="translate(60 62)">
        <circle r="40" fill="#F59A3E" stroke="#D9781F" stroke-width="2.6"/>
        <circle r="31" fill="none" stroke="#D9781F" stroke-width="2.4" stroke-dasharray="8 5"/>
        <circle cx="-23" cy="-21" r="9" fill="#FFD452" stroke="#D9781F" stroke-width="2.4"/>
        <circle cx="23" cy="-21" r="9" fill="#FFD452" stroke="#D9781F" stroke-width="2.4"/>
        <circle r="26" fill="#FFD452" stroke="#D9781F" stroke-width="2.4"/>
        <circle cx="-9" cy="-5" r="3.2" fill="#4B3629"/><circle cx="9" cy="-5" r="3.2" fill="#4B3629"/>
        <path d="M -6 4 L 0 8 L 6 4 Z" fill="#C95F1F" stroke="#C95F1F" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M 0 8 Q -4 14 -9 11 M 0 8 Q 4 14 9 11" fill="none" stroke="#4B3629" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <circle cx="14" cy="108" r="5.5" fill="#B9BEC8" stroke="#5F6672" stroke-width="2"/><circle cx="36" cy="108" r="5.5" fill="#B9BEC8" stroke="#5F6672" stroke-width="2"/><rect x="14" y="105.5" width="22" height="5" rx="2.5" fill="#8A919D"/>`,

    weak: () => box('#EAF4E0') + `
      <ellipse cx="60" cy="105" rx="28" ry="5" fill="#BFD9A8" opacity=".7"/>
      <g stroke="#C9A227" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <line x1="50" y1="96" x2="50" y2="103"/><line x1="70" y1="96" x2="70" y2="103"/>
        <ellipse cx="60" cy="76" rx="24" ry="21" fill="#FFE14D"/>
        <circle cx="60" cy="52" r="17" fill="#FFE98A"/>
        <path d="M 60 35 q -4 -8 2 -12 q 2 6 -2 12" fill="#FFD452"/>
      </g>
      <path d="M 48 72 q 10 7 20 2 q -6 11 -20 -2 Z" fill="#FFE98A" stroke="#C9A227" stroke-width="2"/>
      <path d="M 51 50 q 4 4 7 0 M 62 50 q 4 4 7 0" fill="none" stroke="#4B3629" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 55 59 L 60 64 L 65 59 Z" fill="#F59A3E" stroke="#C9A227" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="70" y="38" width="16" height="8" rx="4" fill="#FFFDF7" stroke="#C9A227" stroke-width="1.8" transform="rotate(24 70 38)"/>
      <path d="M 20 62 q 4 -6 8 0 M 24 76 q 4 -6 8 0" fill="none" stroke="#A8C48E" stroke-width="2.4" stroke-linecap="round"/>`,

    left: () => box('#D6EFFC') + `
      <path d="M 104 28 H 46 L 18 60 L 46 92 H 104 Q 112 92 112 84 V 36 Q 112 28 104 28 Z" fill="#79C3EA" stroke="#3F8FCB" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 96 60 H 62 M 62 60 L 76 44 M 62 60 L 76 76" fill="none" stroke="#FFFDF7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      ${txt(60, 108, 'left', 15, '#3F8FCB')}`,

    right: () => box('#FFE1EB') + `
      <path d="M 16 28 H 74 L 102 60 L 74 92 H 16 Q 8 92 8 84 V 36 Q 8 28 16 28 Z" fill="#F58AA4" stroke="#C24A6C" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 24 60 H 58 M 58 60 L 44 44 M 58 60 L 44 76" fill="none" stroke="#FFFDF7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      ${txt(60, 108, 'right', 15, '#C24A6C')}`
  };

  /* ───────────── 동화 장면 도우미 (400×240) ───────────── */
  function skyBg(c) { return `<rect width="400" height="240" fill="${c}"/>`; }
  function groundS(y, c, c2) {
    y = y || 184; c = c || '#A8DB8A'; c2 = c2 || '#8FCB75';
    return `<path d="M 0 ${y} Q 100 ${y - 18} 200 ${y - 4} T 400 ${y - 8} L 400 240 L 0 240 Z" fill="${c}"/><path d="M 0 ${y + 28} Q 130 ${y + 12} 260 ${y + 28} T 400 ${y + 22} L 400 240 L 0 240 Z" fill="${c2}" opacity=".5"/>`;
  }
  function sceneTree(x, y, s, leaf, leaf2) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})">
      <rect x="-9" y="-78" width="18" height="78" rx="8" fill="#B98256" stroke="#8B5E3C" stroke-width="2.4"/>
      <circle cx="-30" cy="-88" r="28" fill="${leaf2 || P.leafL}"/>
      <circle cx="28" cy="-86" r="26" fill="${leaf || P.leaf}"/>
      <circle cx="0" cy="-116" r="36" fill="${leaf || P.leaf}"/>
      <circle cx="-16" cy="-104" r="13" fill="${leaf2 || P.leafL}" opacity=".75"/>
      <circle cx="16" cy="-118" r="9" fill="${leaf2 || P.leafL}" opacity=".6"/>
    </g>`;
  }
  function bush(x, y, s, c) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})" fill="${c || '#6DB866'}"><circle cx="-20" cy="0" r="18"/><circle cx="0" cy="-8" r="22"/><circle cx="22" cy="0" r="18"/><rect x="-36" y="0" width="72" height="14" rx="7"/></g>`;
  }
  function hatS(x, y, s, c, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})">
      <path d="M -26 0 Q -24 -30 0 -30 Q 24 -30 26 0 Z" fill="${c || P.red}" stroke="${P.redD}" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="-30" y="-4" width="60" height="10" rx="5" fill="${c || P.red}" stroke="${P.redD}" stroke-width="2.4"/>
      <rect x="-25" y="-11" width="50" height="7" fill="#FFD452" opacity=".9"/>
      <circle cx="0" cy="-30" r="5" fill="#FFD452"/>
    </g>`;
  }
  function bubble(x, y, w, h, text, fill, stroke, size, color) {
    const r = Math.min(w, h) / 2;
    return `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${r * 0.7}" fill="${fill || '#FFFFFF'}" stroke="${stroke || '#8B5E3C'}" stroke-width="3"/>
      <path d="M ${x - 12} ${y + h / 2 - 2} L ${x - 4} ${y + h / 2 + 14} L ${x + 6} ${y + h / 2 - 2} Z" fill="${fill || '#FFFFFF'}" stroke="${stroke || '#8B5E3C'}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="${x - 10}" y="${y + h / 2 - 6}" width="18" height="6" fill="${fill || '#FFFFFF'}"/>
      ${txt(x, y + (size || 30) * 0.36, text, size || 30, color || '#4B3629')}</g>`;
  }
  function umbrella(x, y, s, c) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})">
      <path d="M -70 0 Q -60 -56 0 -56 Q 60 -56 70 0 Q 50 -8 35 0 Q 18 -8 0 0 Q -18 -8 -35 0 Q -50 -8 -70 0 Z" fill="${c || P.red}" stroke="${P.redD}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 0 -56 Q -22 -28 -35 0 M 0 -56 Q 22 -28 35 0" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity=".65"/>
      <rect x="-2.5" y="-56" width="5" height="84" rx="2.5" fill="#8B5E3C"/>
      <path d="M 0 26 q 0 12 12 12 q 8 0 8 -8" fill="none" stroke="#8B5E3C" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  }
  function basket(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})">
      <path d="M -26 0 Q 0 -30 26 0" fill="none" stroke="#8B5E3C" stroke-width="5" stroke-linecap="round"/>
      <path d="M -40 0 H 40 L 32 34 H -32 Z" fill="#D9A066" stroke="#8B5E3C" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M -34 12 H 34 M -36 24 H 36 M -18 0 V 34 M 0 0 V 34 M 18 0 V 34" stroke="#B98256" stroke-width="2.2" fill="none"/>
    </g>`;
  }
  function birdS(x, y, s, c, flip) {
    return `<g transform="translate(${x} ${y}) scale(${flip ? -(s || 1) : (s || 1)} ${s || 1})">
      <path d="M -12 2 Q -22 0 -26 10 Q -18 10 -12 6 Z" fill="${c || '#FFD452'}" stroke="#C9A227" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="-2" cy="2" rx="16" ry="13" fill="${c || '#FFD452'}" stroke="#C9A227" stroke-width="2.4"/>
      <path d="M -10 2 q 8 -8 16 0 q -8 6 -16 0 Z" fill="#FFFFFF" opacity=".75"/>
      <circle cx="8" cy="-12" r="10" fill="${c || '#FFD452'}" stroke="#C9A227" stroke-width="2.4"/>
      <path d="M 17 -12 L 26 -9 L 17 -6 Z" fill="#F59A3E" stroke="#C9A227" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="10" cy="-14" r="1.8" fill="#4B3629"/>
      <path d="M -4 14 V 21 M 4 14 V 21" stroke="#C9A227" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  function catS(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})">
      <path d="M -32 0 Q -48 16 -26 22" fill="none" stroke="#B9BEC8" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="0" cy="8" rx="34" ry="22" fill="#B9BEC8" stroke="#5F6672" stroke-width="2.6"/>
      <circle cx="26" cy="-6" r="16" fill="#C9CED6" stroke="#5F6672" stroke-width="2.6"/>
      <path d="M 14 -18 L 16 -31 L 27 -22 Z M 38 -18 L 36 -31 L 25 -22 Z" fill="#C9CED6" stroke="#5F6672" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 20 -6 q 3 3 6 0 M 30 -6 q 3 3 6 0" stroke="#5F6672" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="28" cy="-1" r="2" fill="#F07C90"/>
      <path d="M -14 4 q 8 6 16 0 M -20 14 q 10 6 20 0" stroke="#8A919D" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  function fish(x, y, s, c, flip) {
    return `<g transform="translate(${x} ${y}) scale(${flip ? -(s || 1) : (s || 1)} ${s || 1})" stroke-linejoin="round">
      <path d="M -18 0 L -32 -10 L -32 10 Z" fill="${c || '#FFD452'}" stroke="#C9A227" stroke-width="2"/>
      <ellipse cx="0" cy="0" rx="20" ry="12" fill="${c || '#FFD452'}" stroke="#C9A227" stroke-width="2.2"/>
      <circle cx="9" cy="-3" r="2.2" fill="#4B3629"/>
      <path d="M 11 6 q 3 2 6 0" fill="none" stroke="#4B3629" stroke-width="1.8" stroke-linecap="round"/>
    </g>`;
  }
  function carrotHouse(x, y) {
    return `<g transform="translate(${x} ${y})">
      <path d="M -70 0 Q -82 -70 -40 -110 Q 0 -130 40 -110 Q 82 -70 70 0 Z" fill="#F98A3B" stroke="#C95F1F" stroke-width="3" stroke-linejoin="round"/>
      <path d="M -52 -40 q 20 8 40 0 M -56 -76 q 30 10 56 -2" fill="none" stroke="#C95F1F" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M -16 -112 Q -40 -150 -14 -160 Q -2 -138 -8 -112 Z" fill="#5BA85F" stroke="#3E7F45" stroke-width="2.6"/>
      <path d="M 2 -114 Q 6 -156 30 -160 Q 26 -134 14 -112 Z" fill="#5BA85F" stroke="#3E7F45" stroke-width="2.6"/>
      <path d="M 16 -112 Q 44 -140 56 -128 Q 40 -118 26 -104 Z" fill="#7FC46A" stroke="#3E7F45" stroke-width="2.6"/>
      <rect x="-16" y="-56" width="32" height="56" rx="14" fill="#B98256" stroke="#8B5E3C" stroke-width="2.6"/>
      <circle cx="8" cy="-28" r="2.6" fill="#FFD452"/>
      <circle cx="-38" cy="-62" r="11" fill="#FFE58A" stroke="#8B5E3C" stroke-width="2.6"/>
      <circle cx="38" cy="-62" r="11" fill="#FFE58A" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M -38 -73 v 22 M -49 -62 h 22 M 38 -73 v 22 M 27 -62 h 22" stroke="#8B5E3C" stroke-width="2"/>
    </g>`;
  }
  function swing(x, y, s, seat) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})" stroke-linejoin="round">
      <path d="M -70 0 L -50 -120 M 70 0 L 50 -120" stroke="#8B5E3C" stroke-width="7" stroke-linecap="round"/>
      <line x1="-58" y1="-120" x2="58" y2="-120" stroke="#B98256" stroke-width="9" stroke-linecap="round"/>
      <line x1="-22" y1="-120" x2="-22" y2="-34" stroke="#D9A066" stroke-width="3.4"/>
      <line x1="22" y1="-120" x2="22" y2="-34" stroke="#D9A066" stroke-width="3.4"/>
      <rect x="-34" y="-36" width="68" height="12" rx="6" fill="${seat || P.orange}" stroke="#A83232" stroke-width="2.4"/>
    </g>`;
  }
  function swingDouble(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})" stroke-linejoin="round">
      <path d="M -110 0 L -86 -126 M 110 0 L 86 -126" stroke="#8B5E3C" stroke-width="7" stroke-linecap="round"/>
      <line x1="-96" y1="-126" x2="96" y2="-126" stroke="#B98256" stroke-width="9" stroke-linecap="round"/>
      <g stroke="#D9A066" stroke-width="3.4"><line x1="-76" y1="-126" x2="-76" y2="-40"/><line x1="-44" y1="-126" x2="-44" y2="-40"/><line x1="44" y1="-126" x2="44" y2="-40"/><line x1="76" y1="-126" x2="76" y2="-40"/></g>
      <rect x="-88" y="-42" width="56" height="12" rx="6" fill="${P.orange}" stroke="#A83232" stroke-width="2.4"/>
      <rect x="32" y="-42" width="56" height="12" rx="6" fill="${P.skyD}" stroke="${P.blueD}" stroke-width="2.4"/>
    </g>`;
  }
  function bedS(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})" stroke-linejoin="round">
      <rect x="0" y="-58" width="14" height="58" rx="5" fill="#B98256" stroke="#8B5E3C" stroke-width="2.6"/>
      <rect x="206" y="-38" width="14" height="38" rx="5" fill="#B98256" stroke="#8B5E3C" stroke-width="2.6"/>
      <rect x="8" y="-46" width="204" height="26" rx="10" fill="#FFFDF7" stroke="#8B5E3C" stroke-width="2.6"/>
      <rect x="96" y="-62" width="116" height="40" rx="12" fill="#F58AA4" stroke="#B23A5C" stroke-width="2.6"/>
      <rect x="16" y="-72" width="60" height="30" rx="12" fill="#FFE58A" stroke="#8B5E3C" stroke-width="2.6"/>
      <path d="M 100 -56 q 22 10 44 0 q 22 -10 44 0" fill="none" stroke="#FFD1DC" stroke-width="3"/>
    </g>`;
  }
  function windowNight(x, y, w, h) {
    return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#2E3A6E" stroke="#8B7CC0" stroke-width="4"/>
      ${moonS(x + w * 0.68, y + h * 0.34, Math.min(w, h) * 0.18, '#2E3A6E')}
      ${star(x + w * 0.26, y + h * 0.3, Math.min(w, h) * 0.07)}
      ${star(x + w * 0.3, y + h * 0.68, Math.min(w, h) * 0.05, '#FFFFFF')}
      <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#8B7CC0" stroke-width="3"/>
      <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="#8B7CC0" stroke-width="3"/>
    </g>`;
  }
  function rainDrops(y0, y1) {
    let s = '';
    const cols = ['#5FAAE0', '#8FC8EE', '#5FAAE0', '#79C3EA'];
    for (let i = 0; i < 14; i++) {
      const x = 60 + i * 22 + (i % 2) * 6;
      const y = (y0 || 90) + (i * 17) % ((y1 || 180) - (y0 || 90));
      s += `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 16}" stroke="${cols[i % 4]}" stroke-width="4" stroke-linecap="round"/>`;
    }
    return s;
  }
  function rainbowS(cx, cy, r, w) {
    const cols = ['#F26B6B', '#F9A03F', '#FFD452', '#7FC46A', '#79C3EA', '#8C7BE0'];
    return cols.map(function (c, i) {
      const rr = r - i * w;
      return `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" fill="none" stroke="${c}" stroke-width="${w + 1}" stroke-linecap="round"/>`;
    }).join('');
  }

  /* ───────────── 동화 장면 30개 ───────────── */
  const SCENE = {
    /* 1. Bini the Bunny's Red Hat */
    'hat-1': () => skyBg('#BFE7FA') + sun(52, 46, 22) + cloud(322, 50, 1.1) + cloud(126, 30, 0.8) + groundS(188) +
      flower(66, 216, 1.1, '#FF9DB4') + flower(334, 220, 1.0, '#FFD452', '#F26B3A') + flower(24, 222, 0.8, '#FFFFFF', '#FFD452') +
      bunny({ x: 200, y: 150, s: 1.0 }) + hatS(200, 122, 1.15, P.red) +
      `<ellipse cx="158" cy="110" rx="7" ry="18" fill="#FFFDF7" stroke="#4B3629" stroke-width="2.6" transform="rotate(-34 158 110)"/><ellipse cx="158" cy="110" rx="3" ry="11" fill="#FFB3C4" transform="rotate(-34 158 110)"/>
       <ellipse cx="242" cy="110" rx="7" ry="18" fill="#FFFDF7" stroke="#4B3629" stroke-width="2.6" transform="rotate(34 242 110)"/><ellipse cx="242" cy="110" rx="3" ry="11" fill="#FFB3C4" transform="rotate(34 242 110)"/>` +
      sparkle(118, 96, 0.9, '#FFD452') + sparkle(286, 84, 0.8, '#FFD452'),

    'hat-2': () => skyBg('#C6E9FA') + cloud(60, 46, 1.0) + cloud(334, 42, 1.2) + cloud(200, 24, 0.8) + groundS(192) +
      `<path d="M 132 106 q 26 -20 54 -2 q 22 15 46 -4" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".9"/>
       <path d="M 150 152 q 30 -16 60 0 q 22 12 44 -4" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".75"/>
       <path d="M 226 70 q 22 -14 44 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>` +
      hatS(262, 122, 1.0, P.red, 26) + bunny({ x: 94, y: 164, s: 0.9, eyes: 'wide', mouth: 'o' }) + sparkle(316, 96, 0.6, '#FFD452') +
      `<ellipse cx="200" cy="128" rx="10" ry="4" fill="#7FC46A" transform="rotate(-24 200 128)"/>`,

    'hat-3': () => skyBg('#BFE7FA') + sun(346, 42, 20) + cloud(70, 44, 0.9) + groundS(198) +
      sceneTree(262, 204, 1.15) +
      `<circle cx="222" cy="92" r="9" fill="#EC5B5B" stroke="#A83232" stroke-width="2.2"/><path d="M 222 82 q 3 -6 6 -7" stroke="#8B5E3C" stroke-width="2" fill="none"/>` +
      `<circle cx="252" cy="52" r="9" fill="#EC5B5B" stroke="#A83232" stroke-width="2.2"/><path d="M 252 42 q 3 -6 6 -7" stroke="#8B5E3C" stroke-width="2" fill="none"/>` +
      hatS(306, 138, 0.9, P.red, 12) +
      bunny({ x: 96, y: 176, s: 0.62, eyes: 'wide', mouth: 'o' }) + flower(30, 220, 0.9, '#FF9DB4') + flower(372, 222, 0.9, '#FFFFFF', '#FFD452'),

    'hat-4': () => skyBg('#BFE7FA') + cloud(64, 40, 0.9) + cloud(340, 34, 0.8) + groundS(202) +
      sceneTree(304, 210, 1.2) + hatS(300, 90, 0.8, P.red, -8) +
      bunny({ x: 138, y: 120, s: 1.05, eyes: 'happy', mouth: 'open', arms: 'up' }) +
      `<path d="M 104 200 q 34 -10 68 0 M 120 218 q 18 -6 36 0" stroke="#7FC46A" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      sparkle(96, 62, 0.9, '#FFD452') + sparkle(196, 56, 0.7, '#FFD452') + flower(40, 226, 1.0, '#FF9DB4'),

    'hat-5': () => skyBg('#BFE7FA') + sun(50, 42, 20) + cloud(330, 44, 0.9) + groundS(202) +
      sceneTree(282, 208, 1.25) + hatS(262, 122, 1.0, P.red) + birdS(262, 98, 0.85, '#FFD452') +
      bunny({ x: 112, y: 162, s: 0.95, eyes: 'happy', mouth: 'open', arms: 'up' }) +
      heart(152, 92, 0.5) + heart(206, 64, 0.4) + sparkle(70, 96, 0.7, '#FFD452') + flower(36, 222, 1.0, '#FFD452', '#F26B3A'),

    'hat-6': () => skyBg('#FFE9C7') + sun(66, 50, 24) + cloud(318, 46, 1.0) + groundS(200, '#A8DB8A', '#8FCB75') +
      sceneTree(272, 206, 1.2) + hatS(252, 122, 1.0, P.red) + birdS(252, 100, 0.8, '#FFD452', true) +
      bunny({ x: 160, y: 162, s: 0.98, eyes: 'happy', mouth: 'smile' }) +
      heart(226, 74, 0.55) + heart(104, 84, 0.45) + sparkle(330, 112, 0.7, '#FFD452') + flower(44, 222, 1.0, '#FF9DB4'),

    /* 2. Two Little Rabbits */
    'two-1': () => skyBg('#BFE7FA') + sun(50, 42, 20) + cloud(330, 44, 1) + groundS(200) +
      carrotHouse(200, 198) +
      bunny({ x: 108, y: 174, s: 0.62 }) + bunny({ x: 292, y: 174, s: 0.62, color: '#D9A066', line: '#6B4A2E' }) +
      flower(42, 222, 1.0, '#FF9DB4') + flower(356, 222, 1.0, '#FFD452', '#F26B3A') + sparkle(118, 132, 0.7, '#FFD452'),

    'two-2': () => skyBg('#FFE9F0') + groundS(202) +
      bunny({ x: 128, y: 152, s: 0.9 }) +
      `<path d="M 118 104 L 102 94 L 104 114 Z M 118 104 L 134 94 L 132 114 Z" fill="#EC5B5B" stroke="#A83232" stroke-width="2" stroke-linejoin="round"/><circle cx="118" cy="104" r="5" fill="#EC5B5B" stroke="#A83232" stroke-width="2"/>` +
      bunny({ x: 272, y: 152, s: 0.9, color: '#D9A066', line: '#6B4A2E' }) +
      `<rect x="238" y="168" width="66" height="13" rx="6.5" fill="#79C3EA" stroke="#3F8FCB" stroke-width="2.4"/><path d="M 286 180 l 16 20 l -4 -20 Z" fill="#79C3EA" stroke="#3F8FCB" stroke-width="2.2" stroke-linejoin="round"/>` +
      heart(62, 68, 0.8) + heart(342, 68, 0.8, '#79C3EA') + sparkle(200, 44, 0.9, '#FFD452') + flower(30, 224, 1.0, '#FF9DB4') + flower(372, 224, 1.0, '#FF9DB4'),

    'two-3': () => skyBg('#BFE7FA') + sun(60, 42, 20) + cloud(330, 40, 1) + groundS(200) +
      swing(200, 198, 1.0) + bunny({ x: 72, y: 174, s: 0.64 }) + bunny({ x: 328, y: 174, s: 0.64, color: '#D9A066', line: '#6B4A2E' }) +
      flower(28, 222, 0.9) + flower(374, 222, 0.9, '#FFD452', '#F26B3A'),

    'two-4': () => skyBg('#FFE9D6') + groundS(202) +
      bunny({ x: 140, y: 172, s: 0.72, mouth: 'open' }) +
      bunny({ x: 260, y: 172, s: 0.72, color: '#D9A066', line: '#6B4A2E', mouth: 'open' }) +
      bubble(118, 78, 108, 48, 'Mine!', '#FFFFFF', '#F06C8C', 26, '#D35479') +
      bubble(282, 78, 108, 48, 'Mine!', '#FFFFFF', '#3F8FCB', 26, '#2F74B0') +
      `<path d="M 198 96 l -8 10 l 12 -2 Z" fill="#FFD452"/><path d="M 202 96 l 8 10 l -12 -2 Z" fill="#FFD452"/>`,

    'two-5': () => skyBg('#BFE7FA') + sun(52, 42, 20) + cloud(340, 44, 1) + groundS(202) +
      `<rect x="146" y="118" width="108" height="84" rx="10" fill="#D9A066" stroke="#8B5E3C" stroke-width="3"/>
       <path d="M 200 118 V 202 M 146 144 H 254" stroke="#B98256" stroke-width="2.8"/>
       <path d="M 146 118 L 124 100 L 162 100 Z M 254 118 L 276 100 L 238 100 Z" fill="#C98A52" stroke="#8B5E3C" stroke-width="2.6" stroke-linejoin="round"/>` +
      bunny({ x: 116, y: 162, s: 0.72 }) + bunny({ x: 284, y: 162, s: 0.72, flip: true, color: '#D9A066', line: '#6B4A2E' }) +
      `<path d="M 138 132 l -12 -8 M 138 170 l -14 2 M 262 132 l 12 -8 M 262 170 l 14 2" stroke="#C95F1F" stroke-width="3.4" stroke-linecap="round" opacity=".6"/>` +
      heart(200, 86, 0.5) + flower(28, 224, 0.9) + flower(374, 224, 0.9, '#FFD452', '#F26B3A'),

    'two-6': () => skyBg('#BFE7FA') + sun(50, 42, 20) + cloud(342, 42, 1) + groundS(200) +
      swingDouble(200, 200, 1.0) +
      bunny({ x: 140, y: 128, s: 0.6, pose: 'sit', eyes: 'happy', mouth: 'open' }) +
      bunny({ x: 260, y: 128, s: 0.6, pose: 'sit', eyes: 'happy', mouth: 'open', color: '#D9A066', line: '#6B4A2E' }) +
      heart(86, 66, 0.6) + heart(318, 70, 0.6, '#79C3EA') + sparkle(200, 50, 0.9, '#FFD452') + sparkle(120, 96, 0.6, '#FFD452') + sparkle(292, 100, 0.6, '#FF9DB4') +
      flower(28, 224, 0.9) + flower(372, 224, 0.9),

    /* 3. Where Is the Carrot? */
    'carrot-1': () => `<rect width="400" height="240" fill="#FFF4DE"/><rect y="188" width="400" height="52" fill="#EAD3B0"/>` +
      `<rect x="20" y="30" width="100" height="70" rx="10" fill="#FFE9C7" stroke="#D9BE96" stroke-width="4"/><line x1="70" y1="30" x2="70" y2="100" stroke="#D9BE96" stroke-width="4"/><line x1="20" y1="65" x2="120" y2="65" stroke="#D9BE96" stroke-width="4"/>` +
      bunny({ x: 128, y: 146, s: 0.92, eyes: 'open', mouth: 'o' }) +
      `<circle cx="190" cy="140" r="20" fill="#CFEBFB" stroke="#8B5E3C" stroke-width="5" opacity=".95"/><line x1="205" y1="155" x2="224" y2="174" stroke="#8B5E3C" stroke-width="7" stroke-linecap="round"/>` +
      bubble(300, 84, 92, 92, '?', '#FFFFFF', '#F26B3A', 56, '#F26B3A') +
      carrot(342, 176, 0.7, 24) + `<text x="346" y="136" font-family="Jua, sans-serif" font-size="22" fill="#F26B3A">?</text>`,

    'carrot-2': () => `<rect width="400" height="240" fill="#FFEFD6"/><rect y="200" width="400" height="40" fill="#E6CBA4"/>` +
      bedS(118, 202, 1.0) +
      `<circle cx="236" cy="190" r="8" fill="#C9CED6"/><circle cx="222" cy="192" r="6" fill="#DDE1E7"/><circle cx="252" cy="193" r="6" fill="#DDE1E7"/>` +
      bunny({ x: 78, y: 170, s: 0.58, eyes: 'wide', mouth: 'o' }) +
      `<path d="M 104 150 q 10 6 20 2" fill="none" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/>` +
      bubble(322, 74, 76, 56, '?', '#FFFFFF', '#F26B3A', 34, '#F26B3A'),

    'carrot-3': () => skyBg('#BFE7FA') + cloud(72, 44, 1) + groundS(198) +
      sceneTree(282, 206, 1.15) + bush(146, 208, 1.0) + bush(360, 214, 0.8) +
      bunny({ x: 140, y: 170, s: 0.72, eyes: 'open', mouth: 'o' }) +
      bubble(96, 86, 76, 60, '?', '#FFFFFF', '#F26B3A', 36, '#F26B3A') + flower(44, 224, 0.9, '#FF9DB4') + flower(232, 222, 0.8, '#FFD452', '#F26B3A'),

    'carrot-4': () => `<rect width="400" height="240" fill="#FFF1D8"/><rect y="200" width="400" height="40" fill="#E6CBA4"/>` +
      basket(238, 150, 1.55) +
      `<circle cx="226" cy="126" r="15" fill="#FFFDF7" stroke="#C9CED6" stroke-width="2.6"/><circle cx="244" cy="120" r="13" fill="#FFFDF7" stroke="#C9CED6" stroke-width="2.6"/><circle cx="212" cy="114" r="11" fill="#FFFDF7" stroke="#C9CED6" stroke-width="2.6"/>` +
      bunny({ x: 104, y: 158, s: 0.85, eyes: 'wide', mouth: 'o' }) + sparkle(300, 100, 0.8, '#FFD452') + sparkle(88, 104, 0.6, '#FFD452'),

    'carrot-5': () => `<rect width="400" height="240" fill="#FFF1D8"/><rect y="200" width="400" height="40" fill="#E6CBA4"/>` +
      basket(204, 158, 1.6) + catS(204, 126, 1.15) +
      bunny({ x: 80, y: 170, s: 0.72, eyes: 'wide', mouth: 'o' }) +
      bubble(328, 74, 72, 56, '!', '#FFFFFF', '#EC5B5B', 36, '#EC5B5B') +
      txt(334, 148, 'z', 18, '#8A919D') + txt(352, 128, 'z', 14, '#8A919D'),

    'carrot-6': () => `<rect width="400" height="240" fill="#FFF1D8"/><rect y="200" width="400" height="40" fill="#E6CBA4"/>` +
      bunny({ x: 190, y: 140, s: 1.0, eyes: 'happy', mouth: 'open' }) + carrot(232, 152, 0.8, 90) +
      bubble(322, 74, 118, 46, 'Crunch!', '#FFFFFF', '#F26B3A', 24, '#F26B3A') +
      heart(84, 78, 0.6) + heart(300, 148, 0.5) + sparkle(286, 108, 0.6, '#FFD452') +
      `<circle cx="150" cy="214" r="5" fill="#F98A3B"/><circle cx="236" cy="222" r="4" fill="#F98A3B"/><circle cx="262" cy="212" r="3.4" fill="#F98A3B"/>`,

    /* 4. Rainy Day Picnic */
    'rain-1': () => skyBg('#BFE7FA') + sun(56, 46, 20) + cloud(318, 54, 1.5, '#C9CED6') + cloud(242, 30, 0.9, '#DDE1E7') + groundS(198) +
      basket(120, 178, 1.0) +
      `<path d="M 100 158 q 14 -20 28 -2 M 114 150 q 8 -14 18 -4" fill="none" stroke="#F98A3B" stroke-width="5" stroke-linecap="round"/>` +
      bunny({ x: 204, y: 160, s: 0.82, eyes: 'wide', mouth: 'o' }) + flower(356, 224, 1.0, '#FF9DB4') + flower(40, 222, 0.9, '#FFFFFF', '#FFD452'),

    'rain-2': () => skyBg('#9CC9E8') + cloud(200, 50, 2.2, '#8E99AD') + cloud(80, 40, 1.0, '#A7B0C0') + cloud(330, 42, 1.1, '#A7B0C0') + rainDrops(96, 176) + groundS(198, '#7FC46A', '#6BB15C') +
      `<ellipse cx="120" cy="212" rx="46" ry="9" fill="#79C3EA" opacity=".8"/><ellipse cx="292" cy="218" rx="52" ry="9" fill="#79C3EA" opacity=".8"/>` +
      bunny({ x: 200, y: 158, s: 0.85, ear: 'down', eyes: 'closed', mouth: 'sad' }),

    'rain-3': () => skyBg('#9CC9E8') + cloud(72, 44, 1.3, '#8E99AD') + cloud(330, 46, 1.2, '#8E99AD') + rainDrops(90, 150) + groundS(200, '#7FC46A', '#6BB15C') +
      `<ellipse cx="200" cy="214" rx="86" ry="14" fill="#79C3EA"/><ellipse cx="200" cy="212" rx="64" ry="8" fill="#A9DCF4" opacity=".7"/>` +
      bunny({ x: 200, y: 112, s: 0.95, eyes: 'happy', mouth: 'open' }) +
      `<path d="M 162 138 Q 200 130 238 138 L 248 180 Q 200 192 152 180 Z" fill="#FFD452" stroke="#C9A227" stroke-width="2.8" stroke-linejoin="round"/>` +
      `<path d="M 200 134 V 184" stroke="#C9A227" stroke-width="2.4"/>` +
      `<rect x="166" y="176" width="30" height="26" rx="8" fill="#FFD452" stroke="#C9A227" stroke-width="2.8"/><rect x="204" y="176" width="30" height="26" rx="8" fill="#FFD452" stroke="#C9A227" stroke-width="2.8"/>` +
      `<path d="M 150 202 q -14 -12 -28 -8 M 250 202 q 14 -12 28 -8" fill="none" stroke="#BFE7FA" stroke-width="5" stroke-linecap="round"/>` + drop(154, 190, 0.9, '#BFE7FA') + drop(248, 188, 0.9, '#BFE7FA'),

    'rain-4': () => skyBg('#9CC9E8') + cloud(84, 40, 1.3, '#8E99AD') + cloud(330, 44, 1.2, '#8E99AD') + rainDrops(88, 140) + groundS(202, '#7FC46A', '#6BB15C') +
      umbrella(220, 120, 1.5, P.red) +
      bunny({ x: 152, y: 176, s: 0.62, eyes: 'happy' }) + birdS(236, 172, 1.0, '#FFD452') + bunny({ x: 300, y: 178, s: 0.55, color: '#D9A066', line: '#6B4A2E' }) +
      heart(120, 100, 0.5) + heart(324, 104, 0.45),

    'rain-5': () => skyBg('#9CC9E8') + rainDrops(70, 120) + groundS(200, '#7FC46A', '#6BB15C') +
      `<ellipse cx="200" cy="212" rx="150" ry="26" fill="#FFD6E0" stroke="#D37591" stroke-width="3"/>` +
      umbrella(200, 100, 1.42, P.red) +
      basket(112, 178, 0.82) +
      carrot(232, 206, 0.45, 70) + carrot(256, 214, 0.42, 100) +
      bunny({ x: 170, y: 168, s: 0.6, eyes: 'happy', mouth: 'open' }) + birdS(246, 168, 0.9, '#FFD452') + bunny({ x: 292, y: 172, s: 0.55, color: '#D9A066', line: '#6B4A2E', eyes: 'happy' }) +
      heart(154, 108, 0.45) + sparkle(280, 96, 0.6, '#FFD452'),

    'rain-6': () => skyBg('#BFE7FA') + sun(338, 58, 26) + cloud(70, 54, 1.1) + cloud(320, 112, 0.8) + rainbowS(200, 202, 152, 9) + groundS(196) +
      `<ellipse cx="96" cy="218" rx="48" ry="9" fill="#79C3EA" opacity=".8"/><ellipse cx="318" cy="222" rx="40" ry="8" fill="#79C3EA" opacity=".8"/>` +
      bunny({ x: 180, y: 168, s: 0.8, eyes: 'happy', mouth: 'open', arms: 'up' }) + birdS(254, 128, 0.8, '#FFD452') +
      flower(36, 224, 1.0, '#FF9DB4') + flower(372, 224, 0.9, '#FFD452', '#F26B3A'),

    /* 5. Goodnight, Little Bunny */
    'good-1': () => skyBg('#F7B6A0') + `<rect y="70" width="400" height="96" fill="#F9C7A6" opacity=".7"/>` +
      `<circle cx="120" cy="194" r="54" fill="#FFB93E"/><circle cx="120" cy="194" r="38" fill="#FFD452"/>` +
      `<path d="M 120 132 V 118 M 62 158 L 50 148 M 178 158 L 190 148 M 46 194 H 32 M 208 194 H 222" stroke="#FFD452" stroke-width="5" stroke-linecap="round"/>` +
      moonS(322, 56, 22, '#F7B6A0') + star(236, 38, 6) + star(372, 96, 4.5, '#FFFFFF') + star(176, 64, 4) +
      groundS(192, '#7FA85C', '#6A9550') +
      bunny({ x: 238, y: 170, s: 0.72, eyes: 'open', mouth: 'smile' }) + flower(60, 224, 0.9, '#FFE58A', '#F26B3A'),

    'good-2': () => skyBg('#2E3A6E') + moonS(78, 54, 24, '#2E3A6E') + star(160, 34, 5) + star(232, 56, 4, '#FFFFFF') + star(360, 40, 5) + sparkle(132, 86, 0.5, '#FFE58A') +
      groundS(206, '#3B7A58', '#2F6A4C') +
      sceneTree(304, 212, 1.15, '#2F7A5B', '#3E8F6B') +
      `<line x1="298" y1="150" x2="238" y2="136" stroke="#8B5E3C" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M 212 132 Q 240 158 268 132 Z" fill="#B98256" stroke="#8B5E3C" stroke-width="2.6" stroke-linejoin="round"/>` +
      birdS(240, 116, 0.82, '#FFD452') +
      bunny({ x: 122, y: 172, s: 0.85, eyes: 'happy', mouth: 'smile', arms: 'up' }),

    'good-3': () => skyBg('#2E3A6E') + moonS(330, 50, 22, '#2E3A6E') + star(70, 40, 5) + star(150, 28, 4, '#FFFFFF') + star(250, 44, 4) +
      groundS(172, '#3B7A58', '#2F6A4C') +
      `<ellipse cx="210" cy="206" rx="160" ry="40" fill="#3F6FB0"/><ellipse cx="210" cy="202" rx="136" ry="30" fill="#5A8FD4" opacity=".85"/>` +
      `<ellipse cx="268" cy="196" rx="22" ry="6" fill="#FFE58A" opacity=".55"/>` +
      fish(214, 200, 1.2, '#FFD452') + fish(146, 214, 0.8, '#F58AA4', true) + fish(292, 222, 0.7, '#8FE0D0', true) +
      `<circle cx="228" cy="184" r="5" fill="#BFE3F7" opacity=".8"/><circle cx="240" cy="176" r="3" fill="#BFE3F7" opacity=".8"/>` +
      bunny({ x: 66, y: 158, s: 0.64 }) + sparkle(110, 100, 0.5, '#FFE58A'),

    'good-4': () => `<rect width="400" height="240" fill="#4A4278"/><rect y="200" width="400" height="40" fill="#3A3360"/>` +
      windowNight(38, 28, 112, 92) +
      `<ellipse cx="200" cy="220" rx="150" ry="26" fill="#5A5290"/>` +
      bunny({ x: 226, y: 118, s: 0.95, eyes: 'closed', mouth: 'o' }) +
      `<path d="M 132 160 Q 228 128 324 160 Q 338 194 326 214 Q 228 232 130 214 Q 118 194 132 160 Z" fill="#FFD6E0" stroke="#D37591" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M 160 178 Q 228 162 296 178" fill="none" stroke="#F2A9BE" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 6"/>` +
      heart(330, 96, 0.6) + heart(80, 150, 0.45) + txt(330, 148, 'haa…', 18, '#FFD6E0') + sparkle(300, 60, 0.5, '#FFE58A'),

    'good-5': () => `<rect width="400" height="240" fill="#4A4278"/><rect y="204" width="400" height="36" fill="#3A3360"/>` +
      windowNight(282, 28, 96, 84) +
      bunny({ x: 152, y: 120, s: 1.0, eyes: 'happy', mouth: 'open' }) +
      `<path d="M 122 146 Q 152 136 182 146 L 190 198 Q 152 208 114 198 Z" fill="#F58AA4" stroke="#B23A5C" stroke-width="2.8" stroke-linejoin="round"/>` +
      `<path d="M 136 162 Q 152 170 168 162" fill="none" stroke="#FFD1DC" stroke-width="2.6" stroke-linecap="round"/>` +
      bunny({ x: 262, y: 174, s: 0.58, eyes: 'open', mouth: 'smile' }) +
      txt(96, 76, '♪', 34, '#FFE58A') + txt(210, 56, '♪', 28, '#FFD6E0') + txt(64, 124, '♪', 24, '#8FE0D0') +
      heart(236, 110, 0.5) + sparkle(120, 52, 0.5, '#FFE58A'),

    'good-6': () => `<rect width="400" height="240" fill="#2E2A56"/><rect y="210" width="400" height="30" fill="#252148"/>` +
      windowNight(286, 24, 92, 80) +
      bedS(56, 224, 1.15) +
      bunny({ x: 128, y: 158, s: 0.72, eyes: 'sleep', mouth: 'smile' }) +
      `<path d="M 106 146 Q 116 112 150 122 Q 134 132 134 146 Z" fill="#F58AA4" stroke="#B23A5C" stroke-width="2.6" stroke-linejoin="round"/><circle cx="152" cy="120" r="7" fill="#FFFDF7" stroke="#B23A5C" stroke-width="2.2"/>` +
      `<rect x="148" y="164" width="112" height="44" rx="16" fill="#7FA6E8" stroke="#4A6DB5" stroke-width="3"/>` +
      `<path d="M 168 176 Q 204 184 240 176" fill="none" stroke="#B9D0F5" stroke-width="2.6" stroke-linecap="round"/>` +
      txt(232, 116, 'z', 20, '#FFE58A') + txt(252, 96, 'z', 16, '#FFE58A') + txt(272, 78, 'z', 12, '#FFE58A') +
      star(48, 40, 6) + sparkle(64, 90, 0.5, '#FFE58A')
  };

  /* ───────────── 홈 히어로 ───────────── */
  function heroArt() {
    return `<svg viewBox="0 0 200 200" class="svg-art" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="96" fill="#FFE9C7"/>
      <circle cx="100" cy="100" r="92" fill="none" stroke="#FFD08A" stroke-width="3.4" stroke-dasharray="1 11" stroke-linecap="round"/>
      <circle cx="52" cy="48" r="14" fill="#FFFFFF" opacity=".9"/><circle cx="70" cy="40" r="17" fill="#FFFFFF" opacity=".9"/><circle cx="90" cy="48" r="12" fill="#FFFFFF" opacity=".9"/>
      <ellipse cx="100" cy="180" rx="66" ry="11" fill="#A8DB8A"/>
      <circle cx="46" cy="120" r="10" fill="#FFD452"/><circle cx="154" cy="126" r="12" fill="#FFD452"/>
      ${bunny({ x: 100, y: 106, s: 1.05 })}
      ${carrot(158, 152, 0.62, -18)}
      ${star(36, 72, 7)}${star(166, 66, 5, '#FFFFFF')}
      ${sparkle(42, 152, 0.9, '#F26B3A')}${sparkle(168, 108, 0.7, '#F26B3A')}
    </svg>`;
  }

  function wordArt(id) {
    const f = WORD[id];
    const inner = f ? f() : box('#FFF1C9') + star(60, 60, 30, '#FFD452');
    return `<svg viewBox="0 0 120 120" class="svg-art" aria-hidden="true" focusable="false">${inner}</svg>`;
  }
  function sceneArt(id) {
    const f = SCENE[id];
    const inner = f ? f() : skyBg('#BFE7FA') + groundS(190) + bunny({ x: 200, y: 150, s: 1.0 });
    return `<svg viewBox="0 0 400 240" class="svg-scene" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`;
  }

  global.Art = { wordArt: wordArt, sceneArt: sceneArt, heroArt: heroArt, bunnySvg: bunny, hasWord: function (id) { return !!WORD[id]; }, hasScene: function (id) { return !!SCENE[id]; } };
})(typeof window !== 'undefined' ? window : globalThis);
