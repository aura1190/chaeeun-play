/* 채은이의 한글·두뇌 놀이터 — 인라인 SVG 그림 모음 (외부 이미지 없음)
   모든 그림은 viewBox 0 0 100 100, id 없는 평면 일러스트라 여러 번 그려도 안전합니다. */
(function () {
  'use strict';

  var V = 'viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"';
  var I = {};

  I['토끼'] = '<svg ' + V + '>' +
    '<ellipse cx="35" cy="25" rx="9" ry="21" fill="#fff" stroke="#E6D6C2" stroke-width="2.5" transform="rotate(-8 35 25)"/>' +
    '<ellipse cx="65" cy="25" rx="9" ry="21" fill="#fff" stroke="#E6D6C2" stroke-width="2.5" transform="rotate(8 65 25)"/>' +
    '<ellipse cx="35" cy="28" rx="4.4" ry="13.5" fill="#FFB7CB" transform="rotate(-8 35 28)"/>' +
    '<ellipse cx="65" cy="28" rx="4.4" ry="13.5" fill="#FFB7CB" transform="rotate(8 65 28)"/>' +
    '<ellipse cx="50" cy="64" rx="30" ry="26" fill="#fff" stroke="#E6D6C2" stroke-width="2.5"/>' +
    '<circle cx="38" cy="60" r="3.8" fill="#4A3A2A"/><circle cx="62" cy="60" r="3.8" fill="#4A3A2A"/>' +
    '<circle cx="39.3" cy="58.6" r="1.3" fill="#fff"/><circle cx="63.3" cy="58.6" r="1.3" fill="#fff"/>' +
    '<ellipse cx="29" cy="70" rx="6.5" ry="4.2" fill="#FFC2D1"/><ellipse cx="71" cy="70" rx="6.5" ry="4.2" fill="#FFC2D1"/>' +
    '<ellipse cx="50" cy="68" rx="4.6" ry="3.4" fill="#FF8FAB"/>' +
    '<path d="M50 71 v4 M50 75 q-4.5 4.5 -8.5 1.2 M50 75 q4.5 4.5 8.5 1.2" stroke="#4A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['강아지'] = '<svg ' + V + '>' +
    '<ellipse cx="20" cy="48" rx="10" ry="20" fill="#A9744F" transform="rotate(20 20 48)"/>' +
    '<ellipse cx="80" cy="48" rx="10" ry="20" fill="#A9744F" transform="rotate(-20 80 48)"/>' +
    '<ellipse cx="50" cy="56" rx="28" ry="26" fill="#F3CFA2"/>' +
    '<ellipse cx="50" cy="71" rx="16" ry="11" fill="#FFF1DC"/>' +
    '<circle cx="39" cy="52" r="3.8" fill="#4A3A2A"/><circle cx="61" cy="52" r="3.8" fill="#4A3A2A"/>' +
    '<circle cx="40.3" cy="50.6" r="1.3" fill="#fff"/><circle cx="62.3" cy="50.6" r="1.3" fill="#fff"/>' +
    '<ellipse cx="50" cy="64" rx="5.6" ry="4" fill="#4A3A2A"/>' +
    '<path d="M50 67 v3 M50 70 q-4.5 5 -8.5 1.2 M50 70 q4.5 5 8.5 1.2" stroke="#4A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M45.5 74 q4.5 8 9 0 q-4.5 2.6 -9 0z" fill="#FF8FAB"/>' +
    '<ellipse cx="29" cy="63" rx="5.5" ry="3.6" fill="#FFB7CB"/><ellipse cx="71" cy="63" rx="5.5" ry="3.6" fill="#FFB7CB"/>' +
    '</svg>';

  I['고양이'] = '<svg ' + V + '>' +
    '<path d="M20 42 L22 12 L44 28 Z" fill="#FFB25C"/><path d="M80 42 L78 12 L56 28 Z" fill="#FFB25C"/>' +
    '<path d="M26 35 L27 20 L38 28 Z" fill="#FFC7D6"/><path d="M74 35 L73 20 L62 28 Z" fill="#FFC7D6"/>' +
    '<ellipse cx="50" cy="58" rx="30" ry="26" fill="#FFC070"/>' +
    '<path d="M37 36 v8 M50 33 v9 M63 36 v8" stroke="#EF9A3E" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="38" cy="56" rx="4" ry="4.6" fill="#4A3A2A"/><ellipse cx="62" cy="56" rx="4" ry="4.6" fill="#4A3A2A"/>' +
    '<circle cx="39.3" cy="54.4" r="1.3" fill="#fff"/><circle cx="63.3" cy="54.4" r="1.3" fill="#fff"/>' +
    '<path d="M46 64 L54 64 L50 68 Z" fill="#FF8FAB"/>' +
    '<path d="M50 68 v3 M50 71 q-4 4.5 -8 1.2 M50 71 q4 4.5 8 1.2" stroke="#4A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M22 62 l10 2 M23 70 l9 -1 M78 62 l-10 2 M77 70 l-9 -1" stroke="#B07A45" stroke-width="2" stroke-linecap="round"/>' +
    '<ellipse cx="29" cy="67" rx="5" ry="3.4" fill="#FFB7CB"/><ellipse cx="71" cy="67" rx="5" ry="3.4" fill="#FFB7CB"/>' +
    '</svg>';

  I['사자'] = '<svg ' + V + '>' +
    '<g fill="#F2953A">' +
    '<circle cx="50" cy="28" r="10"/><circle cx="65.9" cy="33.2" r="10"/><circle cx="75.7" cy="46.7" r="10"/><circle cx="75.7" cy="63.3" r="10"/><circle cx="65.9" cy="76.8" r="10"/>' +
    '<circle cx="50" cy="82" r="10"/><circle cx="34.1" cy="76.8" r="10"/><circle cx="24.3" cy="63.3" r="10"/><circle cx="24.3" cy="46.7" r="10"/><circle cx="34.1" cy="33.2" r="10"/></g>' +
    '<circle cx="50" cy="55" r="26" fill="#FFD08A"/>' +
    '<circle cx="31" cy="37" r="6" fill="#FFD08A"/><circle cx="69" cy="37" r="6" fill="#FFD08A"/>' +
    '<ellipse cx="40" cy="52" rx="3.6" ry="4.2" fill="#4A3A2A"/><ellipse cx="60" cy="52" rx="3.6" ry="4.2" fill="#4A3A2A"/>' +
    '<circle cx="41.2" cy="50.8" r="1.2" fill="#fff"/><circle cx="61.2" cy="50.8" r="1.2" fill="#fff"/>' +
    '<ellipse cx="50" cy="65" rx="14" ry="10" fill="#FFF1DC"/>' +
    '<path d="M44 61 h12 l-6 6 z" fill="#7A4A2A"/>' +
    '<path d="M50 67 v3 M50 70 q-4 4.5 -7.5 1.2 M50 70 q4 4.5 7.5 1.2" stroke="#4A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="29" cy="62" rx="5" ry="3.2" fill="#FFAFA0"/><ellipse cx="71" cy="62" rx="5" ry="3.2" fill="#FFAFA0"/>' +
    '</svg>';

  I['코끼리'] = '<svg ' + V + '>' +
    '<ellipse cx="19" cy="54" rx="16" ry="22" fill="#9FB0C8"/><ellipse cx="81" cy="54" rx="16" ry="22" fill="#9FB0C8"/>' +
    '<ellipse cx="50" cy="50" rx="27" ry="26" fill="#BAC8DA"/>' +
    '<path d="M46 62 q-5 20 6 27 q8 4 12 -3" fill="none" stroke="#BAC8DA" stroke-width="15" stroke-linecap="round"/>' +
    '<path d="M46 62 q-5 20 6 27 q8 4 12 -3" fill="none" stroke="#9FB0C8" stroke-width="2" stroke-linecap="round" opacity=".0"/>' +
    '<ellipse cx="39" cy="46" rx="4" ry="4.6" fill="#4A3A2A"/><ellipse cx="61" cy="46" rx="4" ry="4.6" fill="#4A3A2A"/>' +
    '<circle cx="40.2" cy="44.5" r="1.3" fill="#fff"/><circle cx="62.2" cy="44.5" r="1.3" fill="#fff"/>' +
    '<ellipse cx="30" cy="56" rx="5.5" ry="3.6" fill="#FFB7CB"/><ellipse cx="70" cy="56" rx="5.5" ry="3.6" fill="#FFB7CB"/>' +
    '<path d="M42 64 q4 6 8 1" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '</svg>';

  I['기린'] = '<svg ' + V + '>' +
    '<path d="M36 44 L36 22 M64 44 L64 22" stroke="#E5A93A" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="36" cy="19" r="5" fill="#8A5A3A"/><circle cx="64" cy="19" r="5" fill="#8A5A3A"/>' +
    '<ellipse cx="23" cy="34" rx="9" ry="5" fill="#F7C94B" transform="rotate(-25 23 34)"/>' +
    '<ellipse cx="77" cy="34" rx="9" ry="5" fill="#F7C94B" transform="rotate(25 77 34)"/>' +
    '<rect x="40" y="46" width="20" height="50" rx="10" fill="#FFD35C"/>' +
    '<circle cx="47" cy="70" r="5" fill="#F0A63A"/><circle cx="54" cy="84" r="4" fill="#F0A63A"/>' +
    '<ellipse cx="50" cy="38" rx="23" ry="19" fill="#FFD35C"/>' +
    '<ellipse cx="50" cy="47" rx="14" ry="10" fill="#FFE9B8"/>' +
    '<circle cx="40" cy="34" r="3.6" fill="#4A3A2A"/><circle cx="60" cy="34" r="3.6" fill="#4A3A2A"/>' +
    '<circle cx="41.2" cy="32.8" r="1.2" fill="#fff"/><circle cx="61.2" cy="32.8" r="1.2" fill="#fff"/>' +
    '<circle cx="45" cy="47" r="1.8" fill="#B07A45"/><circle cx="55" cy="47" r="1.8" fill="#B07A45"/>' +
    '<ellipse cx="31" cy="43" rx="5" ry="3.2" fill="#FFB7CB"/><ellipse cx="69" cy="43" rx="5" ry="3.2" fill="#FFB7CB"/>' +
    '</svg>';

  I['나비'] = '<svg ' + V + '>' +
    '<path d="M47 50 C22 18 6 40 26 54 C8 62 22 88 47 64 Z" fill="#FF8FB1"/>' +
    '<path d="M53 50 C78 18 94 40 74 54 C92 62 78 88 53 64 Z" fill="#FF8FB1"/>' +
    '<circle cx="27" cy="42" r="7" fill="#FFD166"/><circle cx="73" cy="42" r="7" fill="#FFD166"/>' +
    '<circle cx="30" cy="70" r="5" fill="#B085F5"/><circle cx="70" cy="70" r="5" fill="#B085F5"/>' +
    '<rect x="45.5" y="38" width="9" height="34" rx="4.5" fill="#5B4636"/>' +
    '<path d="M47 40 Q40 24 32 22 M53 40 Q60 24 68 22" stroke="#5B4636" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="32" cy="22" r="3" fill="#5B4636"/><circle cx="68" cy="22" r="3" fill="#5B4636"/>' +
    '<circle cx="47" cy="44" r="1.8" fill="#fff"/><circle cx="53" cy="44" r="1.8" fill="#fff"/>' +
    '</svg>';

  I['사과'] = '<svg ' + V + '>' +
    '<path d="M50 29 C37 17 14 25 15 50 C16 74 35 89 50 81 C65 89 84 74 85 50 C86 25 63 17 50 29 Z" fill="#FF5A5F"/>' +
    '<path d="M50 29 q1 -11 8 -15" stroke="#8A5A3A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M54 22 q14 -12 24 0 q-12 10 -24 0z" fill="#58B368"/>' +
    '<ellipse cx="33" cy="46" rx="6" ry="11" fill="#fff" opacity=".38" transform="rotate(20 33 46)"/>' +
    '<path d="M40 68 q10 6 20 0" stroke="#C93B45" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".5"/>' +
    '</svg>';

  I['바나나'] = '<svg ' + V + '>' +
    '<path d="M24 24 C20 62 46 86 82 72 C87 70 87 63 82 64 C54 73 36 56 34 26 C34 19 24 19 24 24 Z" fill="#FFDD55"/>' +
    '<path d="M26 22 q-3 -8 4 -10 q5 1 6 8" fill="#9C7A3A"/>' +
    '<path d="M80 64 l8 2 q-1 6 -7 7 l-4 -6z" fill="#9C7A3A"/>' +
    '<path d="M36 40 C40 58 56 70 74 68" stroke="#F0B93A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['딸기'] = '<svg ' + V + '>' +
    '<path d="M50 88 C28 74 17 54 25 38 C33 24 67 24 75 38 C83 54 72 74 50 88 Z" fill="#FF5A5F"/>' +
    '<g fill="#FFE066"><ellipse cx="38" cy="46" rx="2.4" ry="3.2"/><ellipse cx="50" cy="42" rx="2.4" ry="3.2"/><ellipse cx="62" cy="46" rx="2.4" ry="3.2"/>' +
    '<ellipse cx="44" cy="60" rx="2.4" ry="3.2"/><ellipse cx="56" cy="60" rx="2.4" ry="3.2"/><ellipse cx="50" cy="74" rx="2.4" ry="3.2"/></g>' +
    '<path d="M50 26 L42 12 L48 22 L36 18 L46 30 L28 32 L44 36 L50 30 L56 36 L72 32 L54 30 L64 18 L52 22 L58 12 Z" fill="#4EA867"/>' +
    '<path d="M50 30 q0 -8 2 -12" stroke="#3E8A54" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
    '<ellipse cx="35" cy="52" rx="3.5" ry="7" fill="#fff" opacity=".32" transform="rotate(20 35 52)"/>' +
    '</svg>';

  I['수박'] = '<svg ' + V + '>' +
    '<path d="M10 68 A40 40 0 0 1 90 68 Z" fill="#4EA867"/>' +
    '<path d="M15 68 A35 35 0 0 1 85 68 Z" fill="#8FD99A"/>' +
    '<path d="M21 68 A29 29 0 0 1 79 68 Z" fill="#FF6B6B"/>' +
    '<g fill="#3B2A22"><ellipse cx="40" cy="58" rx="2.4" ry="3.4"/><ellipse cx="52" cy="49" rx="2.4" ry="3.4"/><ellipse cx="64" cy="58" rx="2.4" ry="3.4"/><ellipse cx="47" cy="63" rx="2.4" ry="3.4"/><ellipse cx="58" cy="63" rx="2.4" ry="3.4"/></g>' +
    '<path d="M30 50 q6 -8 14 -11" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".4"/>' +
    '</svg>';

  I['포도'] = '<svg ' + V + '>' +
    '<path d="M50 22 q2 -10 10 -12" stroke="#8A5A3A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M52 20 q16 -14 28 -2 q-14 12 -28 2z" fill="#58B368"/>' +
    '<g fill="#9B6BFF"><circle cx="35" cy="38" r="10"/><circle cx="50" cy="34" r="10"/><circle cx="65" cy="38" r="10"/>' +
    '<circle cx="42" cy="52" r="10"/><circle cx="58" cy="52" r="10"/><circle cx="50" cy="66" r="10"/><circle cx="50" cy="80" r="9"/></g>' +
    '<g fill="#fff" opacity=".35"><circle cx="32" cy="34" r="3"/><circle cx="47" cy="30" r="3"/><circle cx="62" cy="34" r="3"/><circle cx="47" cy="62" r="3"/></g>' +
    '</svg>';

  I['귤'] = '<svg ' + V + '>' +
    '<circle cx="50" cy="56" r="32" fill="#FF9E3D"/>' +
    '<path d="M50 26 q1 -8 6 -12" stroke="#8A5A3A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M53 22 q13 -11 22 -1 q-11 10 -22 1z" fill="#58B368"/>' +
    '<ellipse cx="36" cy="44" rx="7" ry="10" fill="#fff" opacity=".33" transform="rotate(25 36 44)"/>' +
    '<g fill="#F08A2A"><circle cx="62" cy="48" r="2"/><circle cx="68" cy="60" r="2"/><circle cx="58" cy="70" r="2"/><circle cx="72" cy="44" r="1.6"/></g>' +
    '<path d="M34 66 q16 12 32 0" stroke="#E67F22" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>' +
    '</svg>';

  I['자동차'] = '<svg ' + V + '>' +
    '<path d="M28 42 L40 22 Q42 19 47 19 H64 Q69 19 73 24 L84 42 Z" fill="#FF6B6B"/>' +
    '<path d="M40 24 H51 V40 H31 Z" fill="#BFE6FF"/><path d="M55 24 H65 Q68 24 70 27 L79 40 H55 Z" fill="#BFE6FF"/>' +
    '<rect x="9" y="40" width="82" height="26" rx="12" fill="#FF6B6B"/>' +
    '<rect x="9" y="52" width="82" height="5" fill="#E85555" opacity=".55"/>' +
    '<circle cx="28" cy="67" r="10" fill="#4A3A2A"/><circle cx="28" cy="67" r="4.5" fill="#D7CFC6"/>' +
    '<circle cx="72" cy="67" r="10" fill="#4A3A2A"/><circle cx="72" cy="67" r="4.5" fill="#D7CFC6"/>' +
    '<ellipse cx="86" cy="48" rx="3.5" ry="4.5" fill="#FFE066"/>' +
    '</svg>';

  I['버스'] = '<svg ' + V + '>' +
    '<rect x="9" y="24" width="82" height="48" rx="12" fill="#FFD34E"/>' +
    '<rect x="16" y="31" width="17" height="16" rx="4" fill="#BFE6FF"/><rect x="37" y="31" width="17" height="16" rx="4" fill="#BFE6FF"/>' +
    '<rect x="58" y="31" width="17" height="16" rx="4" fill="#BFE6FF"/><rect x="79" y="31" width="7" height="16" rx="3" fill="#BFE6FF"/>' +
    '<rect x="14" y="54" width="72" height="6" rx="3" fill="#F0A63A"/>' +
    '<circle cx="27" cy="73" r="9" fill="#4A3A2A"/><circle cx="27" cy="73" r="4" fill="#D7CFC6"/>' +
    '<circle cx="73" cy="73" r="9" fill="#4A3A2A"/><circle cx="73" cy="73" r="4" fill="#D7CFC6"/>' +
    '</svg>';

  I['기차'] = '<svg ' + V + '>' +
    '<rect x="24" y="26" width="11" height="16" rx="4" fill="#4A6FA5"/>' +
    '<circle cx="22" cy="20" r="5" fill="#E6EEF8"/><circle cx="32" cy="13" r="4" fill="#E6EEF8"/>' +
    '<rect x="16" y="42" width="46" height="28" rx="8" fill="#4D96FF"/>' +
    '<rect x="50" y="26" width="28" height="44" rx="8" fill="#3F7FE0"/>' +
    '<rect x="57" y="32" width="15" height="14" rx="4" fill="#D6F0FF"/>' +
    '<rect x="16" y="60" width="62" height="7" rx="3.5" fill="#FFD34E"/>' +
    '<circle cx="29" cy="70" r="9" fill="#4A3A2A"/><circle cx="29" cy="70" r="4" fill="#D7CFC6"/>' +
    '<circle cx="63" cy="70" r="9" fill="#4A3A2A"/><circle cx="63" cy="70" r="4" fill="#D7CFC6"/>' +
    '<path d="M82 50 l10 4 l-10 4 z" fill="#FFD34E"/>' +
    '</svg>';

  I['비행기'] = '<svg ' + V + '>' +
    '<path d="M50 38 L14 62 L14 70 L50 58 L86 70 L86 62 Z" fill="#5BB5F5"/>' +
    '<path d="M50 78 L30 90 L30 94 L50 88 L70 94 L70 90 Z" fill="#5BB5F5"/>' +
    '<rect x="43" y="10" width="14" height="76" rx="7" fill="#FFFFFF" stroke="#CFE3F5" stroke-width="2"/>' +
    '<circle cx="50" cy="30" r="5.5" fill="#8FD3FF"/>' +
    '<path d="M50 12 q6 2 6 8 h-12 q0 -6 6 -8z" fill="#FF6B6B"/>' +
    '<circle cx="50" cy="46" r="2" fill="#8FD3FF"/><circle cx="50" cy="54" r="2" fill="#8FD3FF"/>' +
    '</svg>';

  I['배'] = '<svg ' + V + '>' +
    '<path d="M50 12 V64" stroke="#8A5A3A" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M53 18 L80 62 H53 Z" fill="#FFFFFF" stroke="#D8E6F2" stroke-width="2"/>' +
    '<path d="M47 30 L24 62 H47 Z" fill="#FFD34E"/>' +
    '<path d="M60 26 L60 62" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M14 64 H86 L74 82 H26 Z" fill="#C96F4A"/>' +
    '<path d="M8 84 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#56A8E8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['소방차'] = '<svg ' + V + '>' +
    '<rect x="12" y="44" width="58" height="26" rx="7" fill="#FF5A5F"/>' +
    '<path d="M56 36 H74 Q82 36 86 44 L90 52 V70 H56 Z" fill="#E84A50"/>' +
    '<rect x="62" y="41" width="18" height="14" rx="4" fill="#BFE6FF"/>' +
    '<path d="M14 44 L52 26 M22 48 L60 30" stroke="#D7CFC6" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M28 40 h4 M40 40 h4 M52 40 h4" stroke="#D7CFC6" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="14" y="58" width="70" height="6" fill="#FFD34E"/>' +
    '<path d="M70 30 v-8 M80 30 v-8" stroke="#4D96FF" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="27" cy="73" r="9" fill="#4A3A2A"/><circle cx="27" cy="73" r="4" fill="#D7CFC6"/>' +
    '<circle cx="74" cy="73" r="9" fill="#4A3A2A"/><circle cx="74" cy="73" r="4" fill="#D7CFC6"/>' +
    '</svg>';

  I['해'] = '<svg ' + V + '>' +
    '<g stroke="#FFB020" stroke-width="6" stroke-linecap="round">' +
    '<path d="M50 6 v10"/><path d="M50 84 v10"/><path d="M6 50 h10"/><path d="M84 50 h10"/>' +
    '<path d="M19 19 l7 7"/><path d="M74 74 l7 7"/><path d="M81 19 l-7 7"/><path d="M26 74 l-7 7"/></g>' +
    '<circle cx="50" cy="50" r="28" fill="#FFD34E"/>' +
    '<circle cx="40" cy="46" r="3.4" fill="#7A4A1A"/><circle cx="60" cy="46" r="3.4" fill="#7A4A1A"/>' +
    '<path d="M40 58 q10 9 20 0" stroke="#7A4A1A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="32" cy="56" rx="5" ry="3.2" fill="#FF9E6B" opacity=".8"/><ellipse cx="68" cy="56" rx="5" ry="3.2" fill="#FF9E6B" opacity=".8"/>' +
    '</svg>';

  I['달'] = '<svg ' + V + '>' +
    '<path d="M64 12 A38 38 0 1 0 64 88 A30 30 0 1 1 64 12 Z" fill="#FFE066"/>' +
    '<path d="M36 42 q4 -5 8 0" stroke="#B58A2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M48 56 q6 5 10 -1" stroke="#B58A2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="34" cy="54" rx="4.5" ry="3" fill="#FFB088" opacity=".7"/>' +
    '<path d="M76 24 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" fill="#FFD34E"/>' +
    '<path d="M84 58 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="#FFD34E"/>' +
    '</svg>';

  I['별'] = '<svg ' + V + '>' +
    '<polygon points="50,15 60,39.2 86.1,41.3 66.2,58.3 72.3,83.7 50,70 27.7,83.7 33.8,58.3 13.9,41.3 40,39.2" fill="#FFD34E" stroke="#FFD34E" stroke-width="6" stroke-linejoin="round"/>' +
    '<circle cx="42" cy="52" r="3" fill="#7A521A"/><circle cx="58" cy="52" r="3" fill="#7A521A"/>' +
    '<path d="M43 61 q7 6 14 0" stroke="#7A521A" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="35" cy="59" rx="4" ry="2.6" fill="#FFA870" opacity=".8"/><ellipse cx="65" cy="59" rx="4" ry="2.6" fill="#FFA870" opacity=".8"/>' +
    '</svg>';

  I['구름'] = '<svg ' + V + '>' +
    '<path d="M26 72 A17 17 0 0 1 30 40 A21 21 0 0 1 68 36 A16 16 0 0 1 78 72 Z" fill="#FFFFFF" stroke="#CFE3F5" stroke-width="3"/>' +
    '<circle cx="40" cy="54" r="3.2" fill="#5B7A9A"/><circle cx="60" cy="54" r="3.2" fill="#5B7A9A"/>' +
    '<path d="M44 62 q6 5 12 0" stroke="#5B7A9A" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="32" cy="61" rx="4.5" ry="3" fill="#BFE0F8"/><ellipse cx="68" cy="61" rx="4.5" ry="3" fill="#BFE0F8"/>' +
    '</svg>';

  I['꽃'] = '<svg ' + V + '>' +
    '<path d="M50 56 V90" stroke="#4EA867" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M50 74 q-16 -2 -20 -14 q16 -1 20 14z" fill="#4EA867"/>' +
    '<path d="M50 82 q16 -2 20 -14 q-16 -1 -20 14z" fill="#6BCB77"/>' +
    '<g fill="#FF8FB1"><circle cx="50" cy="17" r="12"/><circle cx="71.9" cy="32.9" r="12"/><circle cx="63.5" cy="58.6" r="12"/><circle cx="36.5" cy="58.6" r="12"/><circle cx="28.1" cy="32.9" r="12"/></g>' +
    '<circle cx="50" cy="40" r="12" fill="#FFD34E"/>' +
    '<circle cx="46" cy="38" r="2.6" fill="#7A521A"/><circle cx="54" cy="38" r="2.6" fill="#7A521A"/>' +
    '<path d="M46 45 q4 4 8 0" stroke="#7A521A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['나무'] = '<svg ' + V + '>' +
    '<rect x="43" y="58" width="14" height="32" rx="5" fill="#A9744F"/>' +
    '<circle cx="50" cy="38" r="28" fill="#58B368"/>' +
    '<circle cx="26" cy="52" r="16" fill="#58B368"/><circle cx="74" cy="52" r="16" fill="#58B368"/>' +
    '<circle cx="38" cy="30" r="10" fill="#7BD389" opacity=".7"/>' +
    '<circle cx="60" cy="58" r="4" fill="#FF6B6B"/><circle cx="40" cy="48" r="4" fill="#FF6B6B"/>' +
    '<path d="M44 78 q6 4 12 0" stroke="#8A5A3A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['물'] = '<svg ' + V + '>' +
    '<path d="M50 10 C50 10 20 46 20 63 A30 30 0 0 0 80 63 C80 46 50 10 50 10 Z" fill="#64B5F6"/>' +
    '<ellipse cx="36" cy="56" rx="5" ry="10" fill="#fff" opacity=".4" transform="rotate(20 36 56)"/>' +
    '<circle cx="42" cy="64" r="3.2" fill="#2B4A66"/><circle cx="58" cy="64" r="3.2" fill="#2B4A66"/>' +
    '<path d="M44 73 q6 5 12 0" stroke="#2B4A66" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['불'] = '<svg ' + V + '>' +
    '<path d="M50 8 C60 26 80 38 76 62 A26 26 0 0 1 24 62 C22 46 36 40 38 26 C43 32 45 38 47 42 C48 30 48 20 50 8 Z" fill="#FF8A3D"/>' +
    '<path d="M50 42 C56 52 64 58 62 70 A12 12 0 0 1 38 70 C38 62 46 58 50 42 Z" fill="#FFD34E"/>' +
    '<circle cx="40" cy="64" r="2.8" fill="#7A3A12"/><circle cx="56" cy="64" r="2.8" fill="#7A3A12"/>' +
    '<path d="M46 70 q4 4 8 0" stroke="#7A3A12" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['집'] = '<svg ' + V + '>' +
    '<rect x="58" y="20" width="10" height="18" rx="2" fill="#C96F4A"/>' +
    '<rect x="21" y="44" width="58" height="40" rx="5" fill="#FFF1DC" stroke="#E8D5B8" stroke-width="2"/>' +
    '<path d="M10 46 L50 12 L90 46 Z" fill="#FF6B6B" stroke="#FF6B6B" stroke-width="5" stroke-linejoin="round"/>' +
    '<rect x="43" y="62" width="15" height="22" rx="4" fill="#B9744C"/><circle cx="54" cy="73" r="1.8" fill="#FFE066"/>' +
    '<rect x="27" y="52" width="12" height="12" rx="3" fill="#9ED8FF"/><rect x="61" y="52" width="12" height="12" rx="3" fill="#9ED8FF"/>' +
    '<path d="M18 84 h64" stroke="#8FD99A" stroke-width="6" stroke-linecap="round"/>' +
    '</svg>';

  I['학교'] = '<svg ' + V + '>' +
    '<path d="M50 6 V20" stroke="#8A5A3A" stroke-width="3" stroke-linecap="round"/><path d="M50 7 l12 4 l-12 4z" fill="#FF6B6B"/>' +
    '<rect x="50" y="26" width="16" height="12" rx="2" fill="#FFE3A3"/>' +
    '<rect x="15" y="42" width="70" height="42" rx="4" fill="#FFE3A3" stroke="#E8C77A" stroke-width="2"/>' +
    '<path d="M8 44 L50 18 L92 44 Z" fill="#6FA8DC" stroke="#6FA8DC" stroke-width="4" stroke-linejoin="round"/>' +
    '<circle cx="50" cy="54" r="8" fill="#fff" stroke="#8A5A3A" stroke-width="2"/>' +
    '<path d="M50 54 v-4 M50 54 l3 2" stroke="#8A5A3A" stroke-width="2" stroke-linecap="round"/>' +
    '<rect x="43" y="64" width="14" height="20" rx="3" fill="#B9744C"/>' +
    '<rect x="24" y="56" width="11" height="11" rx="2" fill="#9ED8FF"/><rect x="65" y="56" width="11" height="11" rx="2" fill="#9ED8FF"/>' +
    '<rect x="24" y="71" width="11" height="9" rx="2" fill="#9ED8FF"/><rect x="65" y="71" width="11" height="9" rx="2" fill="#9ED8FF"/>' +
    '</svg>';

  I['엄마'] = '<svg ' + V + '>' +
    '<path d="M22 56 C16 22 84 22 78 56 C74 38 62 30 50 30 C38 30 26 38 22 56 Z" fill="#6B4A3A"/>' +
    '<circle cx="50" cy="52" r="26" fill="#FFE0C2"/>' +
    '<path d="M24 54 C22 30 40 22 50 22 C62 22 78 30 76 54 C70 40 60 36 50 36 C40 36 30 40 24 54 Z" fill="#6B4A3A"/>' +
    '<circle cx="40" cy="54" r="3.2" fill="#4A3A2A"/><circle cx="60" cy="54" r="3.2" fill="#4A3A2A"/>' +
    '<path d="M42 65 q8 7 16 0" stroke="#C9506B" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="33" cy="62" rx="5" ry="3.4" fill="#FFB0B0"/><ellipse cx="67" cy="62" rx="5" ry="3.4" fill="#FFB0B0"/>' +
    '<path d="M22 92 Q22 76 38 74 H62 Q78 76 78 92 Z" fill="#FF8FB1"/>' +
    '</svg>';

  I['아빠'] = '<svg ' + V + '>' +
    '<circle cx="50" cy="52" r="26" fill="#FFD9B3"/>' +
    '<path d="M24 48 C24 26 76 26 76 48 C70 34 60 32 50 32 C40 32 30 34 24 48 Z" fill="#3F3530"/>' +
    '<path d="M32 56 q8 -7 16 0 M52 56 q8 -7 16 0" stroke="#3F3530" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="40" cy="57" r="3.2" fill="#4A3A2A"/><circle cx="60" cy="57" r="3.2" fill="#4A3A2A"/>' +
    '<circle cx="40" cy="57" r="8" fill="none" stroke="#4A6FA5" stroke-width="2"/><circle cx="60" cy="57" r="8" fill="none" stroke="#4A6FA5" stroke-width="2"/>' +
    '<path d="M34 57 h4 M64 57 h4 M48 57 h4" stroke="#4A6FA5" stroke-width="2"/>' +
    '<path d="M43 70 q7 5 14 0" stroke="#B0724A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M22 92 Q22 76 38 74 H62 Q78 76 78 92 Z" fill="#6FA8DC"/>' +
    '</svg>';

  I['아기'] = '<svg ' + V + '>' +
    '<path d="M50 24 q-2 -12 8 -14 q2 8 -8 14z" fill="#B07A45"/>' +
    '<circle cx="50" cy="54" r="27" fill="#FFE6CC"/>' +
    '<circle cx="40" cy="54" r="3.2" fill="#4A3A2A"/><circle cx="60" cy="54" r="3.2" fill="#4A3A2A"/>' +
    '<ellipse cx="32" cy="62" rx="5.5" ry="3.6" fill="#FFB0B0"/><ellipse cx="68" cy="62" rx="5.5" ry="3.6" fill="#FFB0B0"/>' +
    '<path d="M44 66 q6 6 12 0" stroke="#C9506B" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M24 92 Q24 78 38 76 H62 Q76 78 76 92 Z" fill="#FFD34E"/>' +
    '<circle cx="50" cy="86" r="5" fill="#FF8FB1"/>' +
    '</svg>';

  I['모자'] = '<svg ' + V + '>' +
    '<path d="M24 54 A28 28 0 0 1 76 54 Z" fill="#FF6B6B"/>' +
    '<rect x="14" y="50" width="72" height="13" rx="6.5" fill="#E85555"/>' +
    '<circle cx="50" cy="25" r="4.5" fill="#FFD34E"/>' +
    '<path d="M50 32 l4 8 l9 1 l-6 6 l2 9 l-9 -5 l-9 5 l2 -9 l-6 -6 l9 -1 z" fill="#FFD34E"/>' +
    '</svg>';

  I['신발'] = '<svg ' + V + '>' +
    '<path d="M12 62 Q12 40 34 40 L44 40 Q48 52 60 54 Q82 56 86 66 L86 74 Q86 78 80 78 H18 Q12 78 12 72 Z" fill="#4D96FF"/>' +
    '<path d="M12 70 H86 V74 Q86 79 80 79 H18 Q12 79 12 73 Z" fill="#FFFFFF"/>' +
    '<path d="M38 44 l8 8 M46 44 l8 8 M54 48 l8 7" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M62 54 Q76 58 82 64" stroke="#FFD34E" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<path d="M30 40 q0 -8 8 -8" stroke="#3F7FE0" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '</svg>';

  I['가방'] = '<svg ' + V + '>' +
    '<path d="M36 34 q0 -16 14 -16 q14 0 14 16" stroke="#D9600F" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<rect x="22" y="32" width="56" height="54" rx="16" fill="#FF9A3D"/>' +
    '<rect x="32" y="54" width="36" height="24" rx="10" fill="#FFD08A"/>' +
    '<path d="M32 60 h36" stroke="#D9600F" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>' +
    '<circle cx="50" cy="44" r="4" fill="#FFD34E"/>' +
    '<path d="M38 82 v6 M62 82 v6" stroke="#D9600F" stroke-width="6" stroke-linecap="round"/>' +
    '</svg>';

  I['시계'] = '<svg ' + V + '>' +
    '<path d="M28 80 l-8 10 M72 80 l8 10" stroke="#8A5A3A" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="24" cy="22" r="10" fill="#FFD34E"/><circle cx="76" cy="22" r="10" fill="#FFD34E"/>' +
    '<circle cx="50" cy="54" r="32" fill="#FFFFFF" stroke="#5BB5F5" stroke-width="6"/>' +
    '<circle cx="50" cy="54" r="25" fill="#F4FBFF"/>' +
    '<path d="M50 54 V36 M50 54 l12 8" stroke="#4A3A2A" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="50" cy="54" r="3.5" fill="#FF6B6B"/>' +
    '<path d="M50 26 v4 M78 54 h-4 M50 82 v-4 M22 54 h4" stroke="#4A3A2A" stroke-width="3" stroke-linecap="round"/>' +
    '</svg>';

  I['우산'] = '<svg ' + V + '>' +
    '<path d="M12 52 A38 38 0 0 1 88 52 Q78 60 68 52 Q58 60 50 52 Q42 60 32 52 Q22 60 12 52 Z" fill="#FF6B6B"/>' +
    '<path d="M50 50 V82 Q50 92 40 92 Q32 92 32 84" stroke="#8A5A3A" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<path d="M50 14 Q30 30 30 50 M50 14 Q70 30 70 50" stroke="#E85555" stroke-width="3" fill="none"/>' +
    '<circle cx="50" cy="13" r="4" fill="#8A5A3A"/>' +
    '<g fill="#64B5F6"><path d="M16 66 q4 6 0 9 q-4 -3 0 -9z"/><path d="M84 70 q4 6 0 9 q-4 -3 0 -9z"/><path d="M74 80 q3 5 0 7 q-3 -2 0 -7z"/></g>' +
    '</svg>';

  I['책'] = '<svg ' + V + '>' +
    '<path d="M10 26 Q30 20 48 30 V82 Q30 72 10 78 Z" fill="#FFFFFF" stroke="#D9C6A8" stroke-width="2.5"/>' +
    '<path d="M90 26 Q70 20 52 30 V82 Q70 72 90 78 Z" fill="#FFFFFF" stroke="#D9C6A8" stroke-width="2.5"/>' +
    '<path d="M10 26 Q30 20 48 30 V82 Q30 72 10 78 Z M90 26 Q70 20 52 30 V82 Q70 72 90 78 Z" fill="none" stroke="#FF6B6B" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M20 40 q10 -3 20 1 M20 52 q10 -3 20 1 M20 64 q10 -3 20 1 M60 41 q10 -4 20 -1 M60 53 q10 -4 20 -1 M60 65 q10 -4 20 -1" stroke="#B8C4D4" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    '<path d="M72 22 v20 l-5 -5 l-5 5 v-22" fill="#FFD34E"/>' +
    '</svg>';

  I['연필'] = '<svg ' + V + '>' +
    '<g transform="rotate(-42 50 50)">' +
    '<rect x="40" y="8" width="20" height="14" rx="5" fill="#FF8FB1"/>' +
    '<rect x="40" y="20" width="20" height="7" fill="#B8C4D4"/>' +
    '<rect x="40" y="27" width="20" height="42" fill="#FFD34E"/>' +
    '<path d="M40 33 V69 M60 33 V69" stroke="#F0B93A" stroke-width="2"/>' +
    '<path d="M40 69 H60 L50 92 Z" fill="#F2CFA0"/>' +
    '<path d="M45.5 82 L50 92 L54.5 82 Z" fill="#5B4636"/>' +
    '</g></svg>';

  I['공'] = '<svg ' + V + '>' +
    '<circle cx="50" cy="52" r="36" fill="#FFFFFF" stroke="#E0D5C4" stroke-width="2.5"/>' +
    '<path d="M50 16 Q30 40 36 86 Q22 74 16 54 Q18 30 50 16 Z" fill="#FF6B6B"/>' +
    '<path d="M50 16 Q70 40 64 86 Q78 74 84 54 Q82 30 50 16 Z" fill="#4D96FF"/>' +
    '<path d="M36 86 Q50 70 64 86 Q58 88 50 88 Q42 88 36 86 Z" fill="#FFD34E"/>' +
    '<path d="M50 16 Q44 34 46 54" stroke="#FFD34E" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="50" cy="52" r="7" fill="#FFFFFF" stroke="#E0D5C4" stroke-width="2"/>' +
    '</svg>';

  I['인형'] = '<svg ' + V + '>' +
    '<circle cx="24" cy="26" r="13" fill="#B97A4B"/><circle cx="76" cy="26" r="13" fill="#B97A4B"/>' +
    '<circle cx="24" cy="26" r="7" fill="#E8B98C"/><circle cx="76" cy="26" r="7" fill="#E8B98C"/>' +
    '<circle cx="50" cy="52" r="30" fill="#C68B59"/>' +
    '<ellipse cx="50" cy="64" rx="16" ry="12" fill="#F2D2AE"/>' +
    '<circle cx="39" cy="48" r="3.6" fill="#4A3A2A"/><circle cx="61" cy="48" r="3.6" fill="#4A3A2A"/>' +
    '<circle cx="40.2" cy="46.8" r="1.2" fill="#fff"/><circle cx="62.2" cy="46.8" r="1.2" fill="#fff"/>' +
    '<ellipse cx="50" cy="59" rx="5" ry="3.6" fill="#4A3A2A"/>' +
    '<path d="M50 63 v3 M50 66 q-4 4 -7.5 1.2 M50 66 q4 4 7.5 1.2" stroke="#4A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="31" cy="58" rx="5" ry="3.2" fill="#E89A8A" opacity=".7"/><ellipse cx="69" cy="58" rx="5" ry="3.2" fill="#E89A8A" opacity=".7"/>' +
    '<path d="M36 80 Q50 88 64 80 L64 92 Q50 98 36 92 Z" fill="#FF6B6B"/>' +
    '</svg>';

  I['케이크'] = '<svg ' + V + '>' +
    '<ellipse cx="50" cy="86" rx="38" ry="7" fill="#E6D5C0"/>' +
    '<rect x="18" y="56" width="64" height="26" rx="8" fill="#FFD9E2"/>' +
    '<path d="M18 62 q8 8 16 0 t16 0 t16 0 t16 0 v-8 q-34 6 -64 0 z" fill="#FFF6E8"/>' +
    '<rect x="27" y="38" width="46" height="20" rx="7" fill="#FFE9A8"/>' +
    '<path d="M27 44 q7 6 11 0 t12 0 t12 0 t11 0 v-8 q-24 5 -46 0 z" fill="#FF9DB5"/>' +
    '<rect x="47" y="18" width="6" height="22" rx="2" fill="#8FD3FF"/>' +
    '<path d="M50 8 q6 7 0 12 q-6 -5 0 -12z" fill="#FFB020"/>' +
    '<circle cx="34" cy="46" r="2.5" fill="#FF6B6B"/><circle cx="66" cy="46" r="2.5" fill="#FF6B6B"/>' +
    '<circle cx="56" cy="36" r="5" fill="#FF5A5F"/><path d="M56 31 q2 -4 5 -4" stroke="#4EA867" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<g fill="#FF9DB5"><rect x="28" y="70" width="7" height="6" rx="2"/><rect x="46" y="70" width="7" height="6" rx="2"/><rect x="64" y="70" width="7" height="6" rx="2"/></g>' +
    '</svg>';

  I['우유'] = '<svg ' + V + '>' +
    '<path d="M28 34 L50 14 L72 34 Z" fill="#FFFFFF" stroke="#D9E6F2" stroke-width="2.5"/>' +
    '<rect x="26" y="34" width="48" height="52" rx="7" fill="#FFFFFF" stroke="#D9E6F2" stroke-width="2.5"/>' +
    '<rect x="26" y="52" width="48" height="22" fill="#5BB5F5"/>' +
    '<path d="M50 57 q-6 7 0 12 q6 -5 0 -12z" fill="#FFFFFF"/>' +
    '<circle cx="36" cy="42" r="4" fill="#4A3A2A" opacity=".75"/><circle cx="64" cy="40" r="3" fill="#4A3A2A" opacity=".75"/>' +
    '<rect x="40" y="14" width="20" height="6" rx="3" fill="#8FD3FF"/>' +
    '</svg>';

  I['빵'] = '<svg ' + V + '>' +
    '<path d="M12 56 C12 30 88 30 88 56 V70 Q88 82 76 82 H24 Q12 82 12 70 Z" fill="#F2B56B"/>' +
    '<path d="M12 56 C12 34 30 28 50 28 C70 28 88 34 88 56 C74 48 26 48 12 56 Z" fill="#D9964A"/>' +
    '<path d="M30 52 l8 -12 M45 50 l8 -12 M60 52 l8 -12" stroke="#F7D5A8" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="36" cy="68" r="2.6" fill="#8A5A3A"/><circle cx="50" cy="72" r="2.6" fill="#8A5A3A"/><circle cx="64" cy="68" r="2.6" fill="#8A5A3A"/>' +
    '<path d="M42 74 q8 5 16 0" stroke="#8A5A3A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['아이스크림'] = '<svg ' + V + '>' +
    '<path d="M32 48 H68 L52 92 Q50 96 48 92 Z" fill="#E8B36B"/>' +
    '<path d="M36 56 l18 8 M38 66 l16 8 M42 78 l10 5 M64 56 l-18 8 M62 66 l-16 8 M58 78 l-10 5" stroke="#C98F45" stroke-width="2.5" stroke-linecap="round"/>' +
    '<circle cx="50" cy="36" r="19" fill="#FF9DB5"/>' +
    '<circle cx="36" cy="46" r="13" fill="#FFE9A8"/><circle cx="64" cy="46" r="13" fill="#9FE0C0"/>' +
    '<circle cx="50" cy="18" r="6" fill="#FF5A5F"/><path d="M50 12 q2 -5 7 -5" stroke="#4EA867" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle cx="42" cy="32" r="2.4" fill="#fff" opacity=".6"/>' +
    '</svg>';

  I['피자'] = '<svg ' + V + '>' +
    '<path d="M50 12 L86 76 Q90 86 78 86 H22 Q10 86 14 76 Z" fill="#FFD35C"/>' +
    '<path d="M50 12 L86 76 Q90 86 78 86 H22 Q10 86 14 76 Z" fill="none" stroke="#E8A45C" stroke-width="7" stroke-linejoin="round"/>' +
    '<circle cx="50" cy="34" r="6.5" fill="#FF5A5F"/><circle cx="36" cy="56" r="6.5" fill="#FF5A5F"/><circle cx="64" cy="56" r="6.5" fill="#FF5A5F"/><circle cx="50" cy="74" r="6" fill="#FF5A5F"/>' +
    '<g fill="#4EA867"><ellipse cx="58" cy="40" rx="3" ry="2" transform="rotate(30 58 40)"/><ellipse cx="42" cy="72" rx="3" ry="2" transform="rotate(-20 42 72)"/></g>' +
    '</svg>';

  I['눈'] = '<svg ' + V + '>' +
    '<path d="M8 50 Q50 12 92 50 Q50 88 8 50 Z" fill="#FFFFFF" stroke="#5B4636" stroke-width="4" stroke-linejoin="round"/>' +
    '<circle cx="50" cy="50" r="22" fill="#7A5230"/>' +
    '<circle cx="50" cy="50" r="12" fill="#2F2118"/>' +
    '<circle cx="43" cy="43" r="5.5" fill="#FFFFFF"/><circle cx="57" cy="57" r="2.6" fill="#FFFFFF"/>' +
    '<path d="M24 30 l-6 -8 M40 22 l-2 -10 M60 22 l2 -10 M76 30 l6 -8" stroke="#5B4636" stroke-width="3.5" stroke-linecap="round"/>' +
    '</svg>';

  I['코'] = '<svg ' + V + '>' +
    '<path d="M50 18 V34" stroke="#F0B994" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M34 40 Q50 27 66 40 Q75 55 64 68 Q57 83 50 83 Q43 83 36 68 Q25 55 34 40 Z" fill="#FFD9B3" stroke="#F0B994" stroke-width="2.5"/>' +
    '<path d="M29 58 Q27 67 34 74 M71 58 Q73 67 66 74" stroke="#F0B994" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="40" cy="68" rx="6.5" ry="4.8" fill="#A9683F"/><ellipse cx="60" cy="68" rx="6.5" ry="4.8" fill="#A9683F"/>' +
    '<ellipse cx="43" cy="43" rx="6" ry="4" fill="#fff" opacity=".55"/>' +
    '</svg>';

  /* ---- 놀이 장면·보드게임 보너스 그림 ---- */
  I['물고기'] = '<svg ' + V + '>' +
    '<path d="M62 50 L88 24 Q82 50 88 76 Z" fill="#FF9E3D"/>' +
    '<path d="M50 20 Q72 50 50 80 Q22 50 50 20 Z" fill="#FFB65C"/>' +
    '<path d="M50 22 Q60 50 50 78 Q40 50 50 22 Z" fill="#FFD08A" opacity=".6"/>' +
    '<circle cx="40" cy="46" r="5" fill="#FFFFFF"/><circle cx="39" cy="46" r="2.8" fill="#4A3A2A"/>' +
    '<path d="M30 58 q6 4 12 0" stroke="#D9600F" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M50 20 L46 10 L58 16 Z" fill="#FF9E3D"/>' +
    '</svg>';

  I['조개'] = '<svg ' + V + '>' +
    '<path d="M50 84 C20 84 10 52 24 26 C30 14 42 22 50 34 C58 22 70 14 76 26 C90 52 80 84 50 84 Z" fill="#FFC2D6"/>' +
    '<path d="M50 84 V34 M50 84 L30 30 M50 84 L70 30 M50 84 L20 48 M50 84 L80 48" stroke="#F29BB9" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    '<circle cx="50" cy="78" r="3" fill="#FFF1F5"/>' +
    '</svg>';

  I['불가사리'] = '<svg ' + V + '>' +
    '<polygon points="50,12 61,38 89,40 68,59 74,86 50,71 26,86 32,59 11,40 39,38" fill="#FF9E3D" stroke="#FF9E3D" stroke-width="7" stroke-linejoin="round"/>' +
    '<circle cx="42" cy="48" r="2.8" fill="#7A3A12"/><circle cx="58" cy="48" r="2.8" fill="#7A3A12"/>' +
    '<path d="M44 57 q6 5 12 0" stroke="#7A3A12" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="50" cy="28" r="2" fill="#FFD08A"/><circle cx="30" cy="46" r="2" fill="#FFD08A"/><circle cx="70" cy="46" r="2" fill="#FFD08A"/>' +
    '</svg>';

  I['게'] = '<svg ' + V + '>' +
    '<path d="M30 44 Q14 34 14 20 Q28 22 34 34 M70 44 Q86 34 86 20 Q72 22 66 34" stroke="#FF5A5F" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path d="M28 62 L12 70 M30 72 L16 84 M72 62 L88 70 M70 72 L84 84" stroke="#E84A50" stroke-width="5" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="58" rx="26" ry="20" fill="#FF6B6B"/>' +
    '<path d="M38 40 v-8 M62 40 v-8" stroke="#E84A50" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="38" cy="30" r="5" fill="#FFFFFF"/><circle cx="62" cy="30" r="5" fill="#FFFFFF"/>' +
    '<circle cx="38" cy="30" r="2.4" fill="#4A3A2A"/><circle cx="62" cy="30" r="2.4" fill="#4A3A2A"/>' +
    '<path d="M42 62 q8 7 16 0" stroke="#8A1F25" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="30" cy="56" rx="5" ry="3" fill="#FFB0B0"/><ellipse cx="70" cy="56" rx="5" ry="3" fill="#FFB0B0"/>' +
    '</svg>';

  I['버섯'] = '<svg ' + V + '>' +
    '<rect x="38" y="50" width="24" height="36" rx="10" fill="#FFF1DC"/>' +
    '<path d="M12 52 C12 22 88 22 88 52 Q88 58 82 58 H18 Q12 58 12 52 Z" fill="#FF6B6B"/>' +
    '<circle cx="34" cy="40" r="6" fill="#FFFFFF"/><circle cx="56" cy="32" r="5" fill="#FFFFFF"/><circle cx="70" cy="46" r="4" fill="#FFFFFF"/>' +
    '<circle cx="45" cy="52" r="3.6" fill="#FFFFFF"/>' +
    '<circle cx="45" cy="68" r="2.6" fill="#4A3A2A"/><circle cx="55" cy="68" r="2.6" fill="#4A3A2A"/>' +
    '<path d="M47 74 q3 3 6 0" stroke="#4A3A2A" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  I['꿀벌'] = '<svg ' + V + '>' +
    '<ellipse cx="36" cy="30" rx="14" ry="9" fill="#D6F0FF" transform="rotate(-25 36 30)"/>' +
    '<ellipse cx="64" cy="30" rx="14" ry="9" fill="#D6F0FF" transform="rotate(25 64 30)"/>' +
    '<ellipse cx="50" cy="56" rx="27" ry="21" fill="#FFD34E"/>' +
    '<path d="M34 42 q-4 14 0 28 M50 37 v38 M66 42 q4 14 0 28" stroke="#4A3A2A" stroke-width="6" fill="none"/>' +
    '<circle cx="38" cy="52" r="3.4" fill="#4A3A2A"/><circle cx="62" cy="52" r="3.4" fill="#4A3A2A"/>' +
    '<path d="M44 62 q6 5 12 0" stroke="#4A3A2A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M42 36 Q38 22 30 20 M58 36 Q62 22 70 20" stroke="#4A3A2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M76 56 l8 4 l-8 4z" fill="#4A3A2A"/>' +
    '</svg>';

  I['새'] = '<svg ' + V + '>' +
    '<path d="M78 34 l14 6 l-14 8z" fill="#FFB020"/>' +
    '<ellipse cx="48" cy="52" rx="30" ry="24" fill="#6FC3F7"/>' +
    '<ellipse cx="42" cy="56" rx="17" ry="12" fill="#BFE6FF"/>' +
    '<circle cx="60" cy="44" r="4" fill="#FFFFFF"/><circle cx="61" cy="44" r="2.2" fill="#4A3A2A"/>' +
    '<path d="M18 54 q-12 -8 -8 -20 q12 4 14 16z" fill="#4D96FF"/>' +
    '<path d="M38 74 v10 M52 76 v9" stroke="#FFB020" stroke-width="3.5" stroke-linecap="round"/>' +
    '</svg>';

  I['눈사람'] = '<svg ' + V + '>' +
    '<path d="M30 30 H70 L60 12 H40 Z" fill="#4A3A2A"/><rect x="26" y="28" width="48" height="7" rx="3.5" fill="#5B4636"/>' +
    '<circle cx="50" cy="60" r="24" fill="#FFFFFF" stroke="#CFE3F5" stroke-width="2.5"/>' +
    '<circle cx="50" cy="84" r="16" fill="#FFFFFF" stroke="#CFE3F5" stroke-width="2.5"/>' +
    '<circle cx="42" cy="56" r="3" fill="#4A3A2A"/><circle cx="58" cy="56" r="3" fill="#4A3A2A"/>' +
    '<path d="M50 62 l12 4 l-12 4z" fill="#FF9A3D"/>' +
    '<path d="M40 56 q10 10 20 0" stroke="#FF8FB1" stroke-width="4" fill="none"/>' +
    '<circle cx="50" cy="70" r="2" fill="#4A3A2A"/><circle cx="50" cy="78" r="2" fill="#4A3A2A"/>' +
    '</svg>';

  I['로켓'] = '<svg ' + V + '>' +
    '<path d="M50 6 C68 22 70 48 62 70 H38 C30 48 32 22 50 6 Z" fill="#FFFFFF" stroke="#D9E6F2" stroke-width="2.5"/>' +
    '<path d="M50 6 C60 16 66 28 66 40 H34 C34 28 40 16 50 6 Z" fill="#FF6B6B"/>' +
    '<circle cx="50" cy="44" r="9" fill="#8FD3FF" stroke="#5BB5F5" stroke-width="2.5"/>' +
    '<path d="M38 54 L22 74 L38 70 Z M62 54 L78 74 L62 70 Z" fill="#FF6B6B"/>' +
    '<path d="M42 70 Q50 96 58 70 Q50 78 42 70 Z" fill="#FFB020"/>' +
    '</svg>';

  I['당근'] = '<svg ' + V + '>' +
    '<path d="M50 90 C34 74 27 48 37 34 C44 25 56 25 63 34 C73 48 66 74 50 90 Z" fill="#FF9A3D"/>' +
    '<path d="M50 34 q-10 -16 -22 -18 q2 12 14 22 M50 34 q10 -16 22 -18 q-2 12 -14 22 M50 34 v-22 q8 4 8 16" fill="#4EA867"/>' +
    '<path d="M40 48 h12 M42 60 h10 M46 72 h6" stroke="#E67F22" stroke-width="2.6" stroke-linecap="round"/>' +
    '<ellipse cx="42" cy="46" rx="2.6" ry="5" fill="#fff" opacity=".4" transform="rotate(20 42 46)"/>' +
    '</svg>';

  I['곰'] = '<svg ' + V + '>' +
    '<circle cx="24" cy="26" r="13" fill="#A9744F"/><circle cx="76" cy="26" r="13" fill="#A9744F"/>' +
    '<circle cx="24" cy="26" r="7" fill="#E8B98C"/><circle cx="76" cy="26" r="7" fill="#E8B98C"/>' +
    '<circle cx="50" cy="54" r="30" fill="#B97C4F"/>' +
    '<ellipse cx="50" cy="64" rx="15" ry="11" fill="#F2D2AE"/>' +
    '<circle cx="39" cy="48" r="3.6" fill="#4A3A2A"/><circle cx="61" cy="48" r="3.6" fill="#4A3A2A"/>' +
    '<ellipse cx="50" cy="60" rx="5" ry="3.6" fill="#4A3A2A"/>' +
    '<path d="M50 64 v3 M50 67 q-4 4 -7.5 1.2 M50 67 q4 4 7.5 1.2" stroke="#4A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="30" cy="60" rx="5" ry="3.2" fill="#E89A8A" opacity=".7"/><ellipse cx="70" cy="60" rx="5" ry="3.2" fill="#E89A8A" opacity=".7"/>' +
    '</svg>';

  I['무지개'] = '<svg ' + V + '>' +
    '<path d="M10 80 A40 40 0 0 1 90 80" fill="none" stroke="#FF6B6B" stroke-width="10"/>' +
    '<path d="M18 80 A32 32 0 0 1 82 80" fill="none" stroke="#FFD34E" stroke-width="8"/>' +
    '<path d="M25 80 A25 25 0 0 1 75 80" fill="none" stroke="#58B368" stroke-width="7"/>' +
    '<path d="M32 80 A18 18 0 0 1 68 80" fill="none" stroke="#5BB5F5" stroke-width="7"/>' +
    '<ellipse cx="20" cy="84" rx="10" ry="7" fill="#FFFFFF"/><ellipse cx="80" cy="84" rx="10" ry="7" fill="#FFFFFF"/>' +
    '</svg>';

  window.CE_ICONS = I;
})();
