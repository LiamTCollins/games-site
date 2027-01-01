// One illustrated scene per game, drawn in code. Shared by daily-le, Popdle and
// Quotedle (the other two repos hold a copy made by scripts there).
// The wrapper sets --p from 0 (start) to 1 (finished), and gets the class `won`
// or `lost` at the end. scenes.css moves things from those, so nothing is redrawn.
const C = { ink: '#21303a', night: '#16303f', night2: '#24485c', blue: '#285b7a', sky: '#cfe3ea', sky2: '#e8f1f1', cream: '#fbf6e9', gold: '#e5ab3b', red: '#c8573b', green: '#5b9169', green2: '#3f7350', sand: '#ead9b5', tan: '#d3ad77', pink: '#eec3ae', white: '#fffdf9' }

const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
// Fixed pseudo-random numbers, so server and browser draw the same picture.
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const r = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`
const c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`
const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`
const line = (d, s, w = 2, more = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${more}/>`
const cloud = (x, y, s, cls = 'drift') => `<g class="${cls}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 16a9 9 0 0 1 9-11 13 13 0 0 1 24-3 10 10 0 0 1 15 6 8 8 0 0 1 2 16H8a8 8 0 0 1-8-8z" fill="${C.white}"/></g>`
const stars = n => many(n, i => c((rnd(i) * 356 + 2).toFixed(1), (rnd(i + 50) * 62 + 4).toFixed(1), (0.6 + rnd(i + 90)).toFixed(1), C.cream, `class="twinkle" style="animation-delay:-${(rnd(i + 20) * 4).toFixed(1)}s"`))
const person = (x, y, s, f, more = '') => `<g transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)}) scale(${+s.toFixed(2)})" ${more}><circle cx="0" cy="-15" r="4.6" fill="${f}"/><path d="M-6.5 5v-8a6.5 6.5 0 0 1 13 0v8z" fill="${f}"/></g>`

const SCENES = {
  reaction: () => r(0, 0, 360, 120, C.pink) + many(9, i => r(-20 + rnd(i) * 200, 10 + i * 12, 60 + rnd(i + 9) * 90, 2.5, C.white, `class="rush" style="animation-delay:-${(rnd(i + 3) * 2).toFixed(1)}s" opacity=".75"`)) +
    r(0, 104, 360, 16, C.red) + many(12, i => r(i * 32 + 4, 110, 18, 3, C.cream)) +
    r(173, 6, 14, 12, C.ink, 'rx="2"') + r(208, 18, 12, 7, C.ink, 'rx="2" transform="rotate(42 214 21)"') +
    c(180, 62, 44, C.ink) + c(180, 62, 37, C.cream) + many(12, i => r(179, 28, 2, i % 3 ? 5 : 9, C.ink, `transform="rotate(${i * 30} 180 62)"`)) +
    p('M180 62V25A37 37 0 0 1 212.04 80.5z', C.gold, 'opacity=".55"') + `<g class="hand">${r(178.5, 30, 3, 34, C.red, 'rx="1.5"')}</g>` + c(180, 62, 4, C.ink),

  blindtap: () => r(0, 0, 360, 120, C.night) + stars(34) + c(300, 30, 15, C.gold) + c(307, 25, 13, C.night) +
    p('M0 96q60-20 120-6t120-4 120-8v42H0z', C.night2) +
    `<g class="eye-open">${p('M124 62q56-46 112 0q-56 46-112 0z', C.cream)}${c(180, 62, 18, C.blue)}${c(180, 62, 8, C.ink)}${c(186, 56, 3, C.white)}</g>` +
    `<g class="eye-shut">${line('M124 60q56 34 112 0', C.cream, 4)}${many(5, i => line(`M${140 + i * 20} ${[72, 77, 79, 77, 72][i]}l${(i - 2) * 3} 10`, C.cream, 3.5))}</g>`,

  whodunit: () => r(0, 0, 360, 120, C.night) + stars(14) + r(0, 22, 92, 98, C.night2) + r(262, 12, 98, 108, C.night2) +
    many(12, i => r(12 + (i % 3) * 27, 32 + Math.floor(i / 3) * 21, 13, 13, i === 4 || i === 9 ? C.gold : '#1b3a4b')) + many(12, i => r(276 + (i % 3) * 28, 22 + Math.floor(i / 3) * 23, 14, 14, i === 7 ? C.gold : '#1b3a4b')) +
    r(0, 108, 360, 12, '#0f2430') + p('M128 26L96 108h84z', C.gold, 'opacity=".28" class="glow"') + r(126, 26, 4, 84, C.ink) + p('M116 26h24l-5-12h-14z', C.gold) +
    `<g class="suspect"><path d="M196 110V74q0-14 16-14t16 14v36z" fill="#0c1b24"/><circle cx="212" cy="50" r="10" fill="#0c1b24"/><path d="M194 45h36M202 44v-9q10-6 20 0v9z" fill="#0c1b24" stroke="#0c1b24" stroke-width="4" stroke-linecap="round"/><text class="mark" x="212" y="94" text-anchor="middle" font-size="26" font-weight="700" fill="${C.gold}">?</text></g>` +
    `<g class="fog">${many(5, i => `<ellipse class="drift" style="animation-delay:-${i * 5}s" cx="${40 + i * 75}" cy="${88 + (i % 2) * 12}" rx="80" ry="20" fill="#9db8c2" opacity=".55"/>`)}</g>`,

  'more-or-less': () => r(0, 0, 360, 120, C.sky2) + p('M0 96q90-22 180-8t180-6v38H0z', C.green) + r(0, 108, 360, 12, C.green2) +
    p('M172 108l5-72h6l5 72z', C.ink) + r(150, 104, 60, 6, C.ink, 'rx="3"') +
    `<g class="beam">${r(78, 33, 204, 5, C.ink, 'rx="2.5"')}` +
    `<g class="pan">${line('M80 36L54 72M80 36l26 36', C.ink, 1.4)}${p('M48 72h64q-8 12-32 12t-32-12z', C.red)}${c(66, 62, 10, C.white)}${c(81, 56, 15, C.white)}${c(96, 63, 9, C.white)}${r(58, 62, 46, 10, C.white, 'rx="5"')}</g>` +
    `<g class="pan pan-r">${line('M280 36l-26 36M280 36l26 36', C.ink, 1.4)}${p('M248 72h64q-8 12-32 12t-32-12z', C.gold)}${p('M262 72V58q0-12 14-12h10q5-6 12-4 9 2 9 12v10q0 4 4 4v3q-8 1-8-7v-5h-3v13h-7v-9h-15v9z', '#7f8f98')}${c(300, 50, 1.3, C.ink)}${p('M287 47q-7 6-1 14 7-3 7-12z', '#6b7b84')}</g></g>` + c(180, 35, 5, C.gold),

  sportle: () => r(0, 0, 360, 120, C.sky) + cloud(40, 8, 1) + cloud(255, 4, 0.8) + p('M0 34q180 34 360 0v48H0z', C.blue) +
    many(150, i => c(((i % 50) * 7.4 + (i % 2) * 3).toFixed(1), (42 + Math.floor(i / 50) * 10 + 10.8 * Math.sin((i % 50) / 49 * Math.PI)).toFixed(1), 2.4, [C.cream, C.gold, C.red, C.pink][Math.floor(rnd(i) * 4)], i % 7 ? '' : `class="cheer" style="animation-delay:-${rnd(i).toFixed(2)}s"`)) +
    r(0, 82, 360, 38, C.green) + many(6, i => r(i * 60, 82, 30, 38, C.green2, 'opacity=".45"')) + line('M0 86h360', C.white, 2) + `<ellipse cx="180" cy="110" rx="56" ry="9" fill="none" stroke="${C.white}" stroke-width="2"/>` +
    `<ellipse cx="180" cy="111" rx="12" ry="3" fill="${C.ink}" opacity=".3"/><g class="bounce">${c(180, 98, 12, C.white)}${p('M180 91l6 4-2 7h-8l-2-7z', C.ink)}${line('M180 86v5M192 96l-6-1M187 109l-3-7M173 109l3-7M168 96l6-1', C.ink, 1.6)}</g>`,

  physicsle: () => r(0, 0, 360, 120, C.night) + stars(26) + `<g class="orbit-wrap"><ellipse cx="306" cy="38" rx="42" ry="13" fill="none" stroke="${C.sky}" stroke-opacity=".4" stroke-width="1.5"/>${c(306, 38, 13, C.gold)}<g class="moon">${c(306, 38, 4.5, C.sky)}</g></g>` +
    p('M44 116L62 64h16l18 52z', C.night2) + r(0, 110, 360, 10, C.night2) + r(110, 18, 140, 6, C.tan, 'rx="2"') + r(110, 18, 5, 94, C.tan) + r(245, 18, 5, 94, C.tan) +
    [0, 1, 2, 3, 4].map(i => { const x = 148 + i * 16; return `<g class="${i === 0 ? 'swing-l' : i === 4 ? 'swing-r' : ''}" style="transform-origin:${x}px 24px">${line(`M${x} 24v52`, C.sky, 1.2)}${c(x, 82, 8, i % 4 ? C.sky : C.red)}${c(x - 2.5, 79, 2, C.white)}</g>` }).join(''),

  datele: () => r(0, 0, 360, 120, C.sky2) + `<g class="sun">${c(30, 84, 17, C.gold)}</g>` + cloud(210, 12, 0.9) +
    p('M0 92q50-26 110-10t120-6 130 2v42H0z', C.green) + p('M0 106q90-18 180-4t180-6v24H0z', C.green2) +
    r(160, 34, 40, 74, C.sand) + p('M154 34h52L180 6z', C.red) + r(160, 68, 40, 4, C.tan) + p('M172 108V92a8 8 0 0 1 16 0v16z', C.ink) +
    c(180, 52, 13, C.ink) + c(180, 52, 10.5, C.white) + `<g class="hour">${r(179, 45, 2, 8, C.ink)}</g><g class="minute">${r(179.3, 43, 1.4, 10, C.red)}</g>` +
    many(4, i => r(228 + i * 26, 88 - (i % 2) * 8, 18, 22 + (i % 2) * 8, C.cream) + p(`M${225 + i * 26} ${88 - (i % 2) * 8}h24l-12-11z`, C.blue)),

  languagle: () => r(0, 0, 360, 120, C.sand) + p('M0 98q90-14 180-4t180-6v32H0z', C.tan) +
    [['あ', 22, 14, C.blue], ['ñ', 84, 44, C.red], ['ж', 142, 10, C.green2], ['ض', 200, 42, C.gold], ['한', 256, 12, C.night2], ['ß', 310, 44, C.blue]].map(([g, x, y, f], i) =>
      `<g class="float" style="animation-delay:-${i * 0.9}s"><path d="M${x} ${y + 6}q0-6 6-6h30q6 0 6 6v24q0 6-6 6H${x + (i % 2 ? 30 : 18)}l-7 9-2-9h-${i % 2 ? 15 : 3}q-6 0-6-6z" fill="${f}"/><text x="${x + 21}" y="${y + 27}" text-anchor="middle" font-size="23" font-weight="700" fill="${C.white}">${g}</text></g>`).join('') +
    many(6, i => person(30 + i * 60, 116, 1.1, i % 2 ? C.night2 : C.ink)),

  statele: () => r(0, 0, 360, 120, '#f6d9b0') + c(286, 40, 19, C.red) + p('M0 86V56h34l6 12h26V44h40v42zM210 86V60h26v-8h44v18h30v-8h50v24z', '#b9603f') + p('M0 86V68h34v4h32v-6h40v20z', '#9c4a31', 'opacity=".5"') +
    r(0, 84, 360, 36, C.tan) + p('M0 98h360v16H0z', '#4c5358') + many(10, i => r(i * 40 + 6, 105, 20, 2.2, C.gold)) +
    `<g class="cactus">${line('M150 96V66M150 84h-10v-10M150 78h10v-9', C.green2, 6)}</g>` + r(320, 72, 3, 26, C.ink) + r(303, 58, 37, 19, C.green2, 'rx="3"') + line('M311 64h21M311 70h14', C.white, 2) +
    `<g class="car">${p('M8 96l6-12q2-3 6-3h20q4 0 7 4l6 8 10 2q3 1 3 4v7H4v-6q0-3 4-4z', C.blue)}${p('M19 86h11v8H15zM33 86h8l6 8H33z', C.sky)}${c(18, 107, 6, C.ink)}${c(50, 107, 6, C.ink)}${c(18, 107, 2.4, C.cream)}${c(50, 107, 2.4, C.cream)}</g>`,

  elemently: () => r(0, 0, 360, 120, C.sky2) + many(54, i => { const col = i % 18, row = Math.floor(i / 18); if ((row === 0 && col > 0 && col < 17) || (row === 1 && col > 1 && col < 12)) return ''; return r(9 + col * 19.2, 10 + row * 19.2, 16.5, 16.5, [C.pink, C.sky, C.sand, C.white][(col * 7 + row) % 4], 'rx="2"') }) +
    r(0, 104, 360, 16, C.tan) + r(0, 104, 360, 4, '#b98f57') +
    `<clipPath id="fl"><path d="M171 40v24l-27 34q-4 8 5 8h62q9 0 5-8l-27-34V40z"/></clipPath><path d="M171 40v24l-27 34q-4 8 5 8h62q9 0 5-8l-27-34V40z" fill="${C.white}" opacity=".85"/><g clip-path="url(#fl)"><g class="liquid">${r(130, 96, 100, 70, C.green)}${many(6, i => c(156 + i * 9, 104 + (i % 3) * 5, 1.6 + (i % 3), C.white, `class="bubble" style="animation-delay:-${i * 0.5}s" opacity=".7"`))}</g></g><path d="M171 40v24l-27 34q-4 8 5 8h62q9 0 5-8l-27-34V40z" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>` + r(166, 35, 28, 6, C.ink, 'rx="3"') +
    r(84, 70, 12, 36, C.white, `rx="6" stroke="${C.ink}" stroke-width="2.4"`) + r(86.4, 86, 7.2, 17.5, C.red, 'rx="3.6"') + r(104, 62, 12, 44, C.white, `rx="6" stroke="${C.ink}" stroke-width="2.4"`) + r(106.4, 76, 7.2, 27.5, C.gold, 'rx="3.6"') +
    p('M258 104V84q0-4 4-4h22q4 0 4 4v20z', C.blue) + p('M264 80h18v-8h-18z', C.ink),

  capitdle: () => { let w = 0; const b = (x, y, W, H, f) => { let s = r(x, y, W, H, f); for (let a = 0; a < Math.floor((W - 6) / 9); a++) for (let d = 0; d < Math.floor((H - 6) / 11); d++) { w++; s += r(x + 6 + a * 9, y + 6 + d * 11, 4.5, 6, C.gold, `class="lit" style="--t:${rnd(w).toFixed(2)}"`) } return s }
    return r(0, 0, 360, 120, '#3b5f78') + r(0, 60, 360, 60, '#e39a72', 'opacity=".35"') + stars(12) + c(52, 30, 12, C.cream) +
      b(0, 62, 34, 58, '#2b4a5e') + b(38, 40, 28, 80, C.night2) + b(70, 72, 40, 48, '#2b4a5e') + b(252, 50, 30, 70, C.night2) + b(286, 74, 34, 46, '#2b4a5e') + b(324, 36, 36, 84, C.night2) +
      r(122, 84, 116, 36, C.cream) + r(116, 78, 128, 7, C.white) + many(8, i => r(128 + i * 14, 88, 6, 28, C.sand)) + p('M150 78a30 30 0 0 1 60 0z', C.cream) + r(172, 38, 16, 11, C.white) + p('M170 38h20l-10-9z', C.red) + line('M180 30V12', C.ink, 1.6) + `<path class="flag" d="M181 12h18l-4 5 4 5h-18z" fill="${C.red}"/>` + r(112, 116, 136, 4, C.white) },

  distantle: () => r(0, 0, 360, 120, '#a9cfdc') + p('M0 74q24-18 58-10t44 26 36 6v24H0z', C.green) + p('M360 66q-34-12-60 4t-26 26-40 4v20h126z', C.green) + p('M0 92q26-8 44 4t30 24H0zM360 90q-22-4-34 8t-20 22h54z', C.green2, 'opacity=".6"') +
    many(6, i => line(`M${120 + (i % 3) * 44} ${84 + Math.floor(i / 3) * 18}q6-5 12 0t12 0`, C.white, 2, 'opacity=".6"')) + cloud(66, 8, 0.8) + cloud(230, 28, 0.7) +
    line('M52 80Q180 -34 308 76', C.white, 2.4, 'stroke-dasharray="2 7"') + `<g class="plane"><path d="M-14 0q0-3 4-3h7l-5-10h5l8 10h6q5 0 5 3t-5 3H5l-8 10h-5l5-10h-7q-4 0-4-3z" fill="${C.ink}"/></g>` +
    [[52, 80, C.red], [308, 76, C.blue]].map(([x, y, f]) => p(`M${x} ${y}c-14-16-10-28 0-28s14 12 0 28z`, f) + c(x, y - 18, 4, C.white)).join(''),

  popdle: () => { let s = r(0, 0, 360, 120, C.sky2) + `<g class="globe">${c(180, 64, 50, '#a9cfdc')}${p('M140 40q20-14 36-6t-2 22-20 18-18-6-10-16zM190 34q18-6 30 8t2 20-22 4-12-16zM168 84q18-6 26 6t-10 20-20-6z', C.green)}</g>`
    const at = []; for (let row = 0; row < 4; row++) for (let i = 0; i < 21 - row; i++) at.push([row, i])
    return s + at.map(([row, i], k) => person(6 + i * (17.4 + row * 1.1) + (row % 2) * 8, 82 + row * 13, 0.85 + row * 0.1, [C.blue, C.red, C.gold, C.night2, C.green2, C.tan][Math.floor(rnd(k + 5) * 6)], `class="crowd" style="--t:${rnd(k + 200).toFixed(2)}"`)).join('') },

  quotedle: () => r(0, 0, 360, 120, C.night2) + c(258, 50, 46, C.gold, 'opacity=".16" class="glow"') + c(258, 50, 28, C.gold, 'opacity=".2" class="glow"') +
    `<g class="candle">${r(251, 58, 14, 48, C.white, 'rx="2"')}<path class="flame" d="M258 56c-8-7-3-14 0-20 3 6 8 13 0 20z" fill="${C.gold}"/>${c(258, 50, 2.4, C.red)}</g>` +
    r(0, 104, 360, 16, '#7a4f2f') + r(0, 104, 360, 4, '#945f38') +
    p('M96 98q34-16 72 0 38-16 72 0V52q-34-14-72 2-38-16-72-2z', C.cream) + line('M168 54v44', C.tan, 2.4) + many(4, i => line(`M108 ${66 + i * 8}q24-7 50 1M178 ${67 + i * 8}q24-8 50-1`, C.tan, 1.8)) + p('M92 102q38-14 76 0 38-14 76 0v3H92z', C.red) +
    [['“', 100, 40], ['a', 134, 34], ['&', 166, 42], ['e', 198, 32], ['”', 226, 42]].map(([g, x, y], i) => `<text class="float" style="animation-delay:-${i * 1.1}s" x="${x}" y="${y}" font-size="${i % 4 ? 20 : 40}" font-family="Georgia,serif" fill="${C.cream}" opacity=".9">${g}</text>`).join('') +
    r(242, 101, 32, 5, C.gold, 'rx="2"') +
    many(5, i => r(24 + (i % 2) * 5, 94 - i * 11, 48, 10, [C.blue, C.red, C.gold, C.green, C.sand][i], 'rx="1.5"')) + p('M306 104l5-34h22l5 34z', C.blue) + line('M318 70q10-40 28-52-4 28-24 52', C.cream, 5),
}

export const SCENE_LABELS = { 'more-or-less': 'A scale with a cloud on one side and an elephant on the other', reaction: 'A stopwatch', blindtap: 'A closed eye at night', whodunit: 'A stranger under a street lamp', sportle: 'A ball in a full stadium', physicsle: 'A row of swinging steel balls', datele: 'A clock tower with the sun moving across the sky', languagle: 'Speech bubbles in different scripts', statele: 'A car on a desert road', elemently: 'A flask filling up in a lab', capitdle: 'A capital city at dusk', distantle: 'A plane flying between two pins', popdle: 'A crowd in front of a globe', quotedle: 'An open book by candlelight' }

export function sceneSVG(id) {
  return `<svg viewBox="0 0 360 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${SCENE_LABELS[id]}">${SCENES[id]()}</svg>`
}
