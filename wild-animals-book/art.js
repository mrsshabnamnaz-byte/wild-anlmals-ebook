/* Parametric cartoon art: soft-shaded "3D look" animals, babies, habitats and props, all drawn as SVG. */
const ART = (function () {
  const NS = "http://www.w3.org/2000/svg";
  let defs = null, OUT = false, uid = 0;
  const G = {};
  const INK = "#2A1D18", LINE = "#3a2d25";

  function hex(c) { return [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16)); }
  function mix(a, b, t) {
    const x = hex(a), y = hex(b);
    return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  function init() {
    if (defs) return;
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
    defs = document.createElementNS(NS, "defs");
    s.appendChild(defs);
    document.body.appendChild(s);
  }
  function F(c) {
    if (OUT) return "#fff";
    init();
    const id = "g" + c.slice(1);
    if (!G[id]) {
      G[id] = 1;
      defs.insertAdjacentHTML("beforeend",
        `<radialGradient id="${id}" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="${mix(c, "#ffffff", 0.4)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#000000", 0.24)}"/></radialGradient>`);
    }
    return `url(#${id})`;
  }
  const st = () => (OUT ? ` stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"` : "");
  const rc = () => (OUT ? ' class="reg"' : "");

  function E(cx, cy, rx, ry, c, tr) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${F(c)}"${st()}${rc()}${tr ? ` transform="${tr}"` : ""}/>`;
  }
  function C(cx, cy, r, c) { return E(cx, cy, r, r, c); }
  function R(x, y, w, h, r, c) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${F(c)}"${st()}${rc()}/>`;
  }
  function P(d, c, tr) {
    return `<path d="${d}" fill="${F(c)}"${st()}${rc()}${tr ? ` transform="${tr}"` : ""}/>`;
  }
  function line(d, c, w) {
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
  }
  function fine(d) { return line(d, OUT ? LINE : INK, 3); }
  function thick(d, w, c) {
    if (OUT) {
      return `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="${w + 7}" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/><path class="reg" data-stroke="1" d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="${w * 0.32}" stroke-linecap="round" transform="translate(${-w * 0.14} ${-w * 0.16})" pointer-events="none"/>`;
  }
  function eye(x, y, r) {
    return `<g pointer-events="none"><circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.36}" r="${r * 0.4}" fill="#fff"/><circle cx="${x + r * 0.36}" cy="${y + r * 0.36}" r="${r * 0.18}" fill="#fff"/></g>`;
  }
  function blush(x, y, r) { return OUT ? "" : `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="#FF8C8C" opacity=".4" pointer-events="none"/>`; }
  function gloss(cx, cy, rx, ry, rot) {
    return OUT ? "" : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".3" transform="rotate(${rot || 0} ${cx} ${cy})" pointer-events="none"/>`;
  }
  function dot(cx, cy, r, c) { return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c || INK}" pointer-events="none"/>`; }
  function sh(cy, rx) { return OUT ? "" : `<ellipse cx="100" cy="${cy || 185}" rx="${rx || 70}" ry="8" fill="#000" opacity=".16"/>`; }
  function leg(x, c, paw, w, top) {
    w = w || 28; top = top || 142;
    return R(x, top, w, 182 - top + 2, w / 2 - 2, c) + E(x + w / 2, 180, w / 2 + 2, 7, paw || c);
  }
  function hd(cx, cy, b, inner) {
    return b ? `<g transform="translate(${cx} ${cy}) scale(1.2) translate(${-cx} ${-cy})">${inner}</g>` : inner;
  }
  function nose(x, y, c) {
    return `<path d="M${x - 8} ${y} Q${x} ${y - 5} ${x + 8} ${y} Q${x + 5} ${y + 9} ${x} ${y + 10} Q${x - 5} ${y + 9} ${x - 8} ${y}Z" fill="${c || "#6B3A2A"}" pointer-events="none"/>`;
  }

  /* ---------- the ten animals (front-facing, same style, adult + baby) ---------- */
  const A = {};

  A.lion = (b) => {
    const bc = "#E8A93A", dk = "#D5922B";
    let s = sh();
    s += thick("M146 134 C180 130 192 104 180 88", 7, dk) + E(180, 86, 9, 12, "#A5551B");
    s += leg(36, dk, "#F7D98F") + leg(136, dk, "#F7D98F") + E(100, 128, 56, 42, bc) + E(100, 144, 34, 20, "#F7D98F") + leg(64, bc, "#FBE7B5") + leg(108, bc, "#FBE7B5");
    let h = "";
    if (!b) {
      for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; h += E(100 + 47 * Math.cos(a), 82 + 47 * Math.sin(a), 19, 19, "#B5601C"); }
      h += E(100, 82, 50, 48, "#C77A2D");
    }
    h += C(68, 50, 12, b ? bc : "#B5601C") + C(132, 50, 12, b ? bc : "#B5601C") + C(68, 51, 6, "#F5B6A6") + C(132, 51, 6, "#F5B6A6");
    h += E(100, 84, 38, 36, "#F2BE5A") + gloss(86, 66, 16, 9, -20) + E(100, 100, 21, 15, "#FBE7B5") + nose(100, 90, "#6B3A2A");
    h += fine("M100 100 V105 M100 105 Q93 111 87 106 M100 105 Q107 111 113 106") + eye(84, 78, 7) + eye(116, 78, 7) + blush(72, 94, 7) + blush(128, 94, 7);
    if (b) h += P("M94 48 Q100 34 106 48 Q100 44 94 48Z", "#C77A2D");
    return { g: s + hd(100, 84, b, h), h: 190 };
  };

  A.elephant = (b) => {
    const c = "#9DB0C6", dk = "#8397B1";
    let s = sh(186, 76);
    s += thick("M152 138 C172 140 174 156 168 168", 5, dk) + E(168, 170, 6, 8, "#5A6A80");
    s += leg(28, dk, "#D5DEEA", 36) + leg(136, dk, "#D5DEEA", 36) + E(100, 130, 64, 46, c) + gloss(70, 108, 22, 10, -20);
    s += leg(58, c, "#D5DEEA", 36) + leg(106, c, "#D5DEEA", 36);
    let h = E(44, 82, 36, 40, dk) + E(46, 84, 23, 28, "#F0B7C0") + E(156, 82, 36, 40, dk) + E(154, 84, 23, 28, "#F0B7C0");
    h += E(100, 86, 42, 38, c) + gloss(84, 66, 18, 9, -20);
    h += thick("M100 98 C100 128 102 146 86 158", 24, c);
    h += fine("M91 116 Q100 120 109 116 M91 128 Q100 132 108 128 M90 139 Q98 143 105 139");
    h += eye(84, 76, 6.5) + eye(116, 76, 6.5) + blush(72, 94, 7) + blush(128, 94, 7);
    return { g: s + hd(100, 86, b, h), h: 190 };
  };

  A.tiger = (b) => {
    const c = "#F29A32", dk = "#D9822A", id = "t" + ++uid;
    let s = sh();
    s += thick("M148 134 C184 134 192 104 176 86", 10, c) + line("M166 120 l10 -4 M174 104 l9 -3 M172 90 l8 -5", INK, 4);
    s += leg(36, dk, "#FFF1D6") + leg(136, dk, "#FFF1D6");
    s += `<clipPath id="${id}"><ellipse cx="100" cy="128" rx="56" ry="42"/></clipPath>` + E(100, 128, 56, 42, c);
    s += `<g clip-path="url(#${id})" pointer-events="none">` + line("M58 96 q10 16 2 34 M76 90 q9 18 3 40 M124 90 q-9 18 -3 40 M142 96 q-10 16 -2 34", INK, 5) + `</g>`;
    s += E(100, 144, 32, 19, "#FFF1D6") + leg(64, c, "#FFF1D6") + leg(108, c, "#FFF1D6");
    s += line("M70 150 h12 M118 150 h12", INK, 4);
    let h = C(66, 52, 13, c) + C(134, 52, 13, c) + C(66, 54, 7, "#FFE3D0") + C(134, 54, 7, "#FFE3D0");
    h += E(100, 84, 40, 36, c) + gloss(84, 66, 17, 9, -20);
    h += E(78, 98, 16, 13, "#FFF4E0") + E(122, 98, 16, 13, "#FFF4E0") + E(100, 100, 18, 14, "#FFF4E0");
    h += line("M100 50 v16 M90 52 l3 12 M110 52 l-3 12 M60 84 h14 M60 94 h12 M140 84 h-14 M140 94 h-12", INK, 4.5);
    h += nose(100, 92, "#E8788A") + fine("M100 102 V106 M100 106 Q94 112 88 107 M100 106 Q106 112 112 107");
    h += eye(84, 78, 7) + eye(116, 78, 7) + blush(70, 98, 6) + blush(130, 98, 6);
    return { g: s + hd(100, 84, b, h), h: 190 };
  };

  A.zebra = (b) => {
    const w = "#FAFAFA", id = "z" + ++uid;
    let s = sh();
    s += thick("M150 136 C170 140 172 158 168 170", 4, "#2B2B2B") + E(168, 172, 6, 9, "#2B2B2B");
    const zleg = (x, c) => R(x, 142, 26, 40, 11, c) + `<g pointer-events="none">${line(`M${x + 2} 156 h22 M${x + 2} 168 h22`, INK, 4)}</g>` + R(x, 176, 26, 8, 4, "#2B2B2B");
    s += zleg(38, "#E7E7EA") + zleg(136, "#E7E7EA");
    s += `<clipPath id="${id}"><ellipse cx="100" cy="126" rx="58" ry="42"/></clipPath>` + E(100, 126, 58, 42, w) + gloss(72, 106, 22, 10, -20);
    s += `<g clip-path="url(#${id})" pointer-events="none">` + line("M52 96 q12 24 0 70 M70 88 q12 28 0 78 M88 84 q10 30 0 84 M106 84 q10 30 0 84 M124 86 q10 28 0 80 M142 92 q10 24 0 72", INK, 6) + `</g>`;
    s += zleg(64, w) + zleg(110, w);
    let h = E(70, 46, 9, 19, w, "rotate(-14 70 46)") + E(130, 46, 9, 19, w, "rotate(14 130 46)") + E(70, 48, 4, 11, "#F5B6B6", "rotate(-14 70 48)") + E(130, 48, 4, 11, "#F5B6B6", "rotate(14 130 48)");
    h += E(100, 84, 33, 40, w) + gloss(88, 62, 14, 10, -20);
    h += P("M90 42 Q100 28 110 42 L107 62 Q100 66 93 62Z", "#2B2B2B");
    h += line("M72 66 q6 3 12 0 M116 66 q6 3 12 0 M68 96 q6 4 12 0 M120 96 q6 4 12 0", INK, 4);
    h += E(100, 108, 22, 17, "#5C5C66") + dot(92, 108, 2.6, "#fff") + dot(108, 108, 2.6, "#fff") + fine("M94 118 Q100 122 106 118");
    h += eye(86, 82, 6.5) + eye(114, 82, 6.5) + blush(76, 98, 5);
    return { g: s + hd(100, 86, b, h), h: 190 };
  };

  A.fox = (b) => {
    const c = "#E8612A", dk = "#C94E1F", cr = "#FFF4EA";
    let s = sh();
    s += E(160, 122, 17, 38, c, "rotate(28 160 122)") + E(177, 91, 10, 14, cr, "rotate(28 177 91)");
    const fl = (x, col) => R(x, 142, 26, 40, 11, col) + R(x, 164, 26, 18, 8, "#3A2A26");
    s += fl(40, dk) + fl(134, dk) + E(100, 130, 50, 40, c) + E(100, 142, 26, 24, cr) + fl(66, c) + fl(108, c);
    let h = P("M62 70 L56 18 L92 48Z", c) + P("M66 60 L63 32 L83 48Z", "#3A2A26") + P("M138 70 L144 18 L108 48Z", c) + P("M134 60 L137 32 L117 48Z", "#3A2A26");
    h += E(100, 86, 40, 32, c) + gloss(84, 70, 16, 8, -20);
    h += P("M60 92 Q80 82 100 112 Q80 116 60 92Z", cr) + P("M140 92 Q120 82 100 112 Q120 116 140 92Z", cr);
    h += E(100, 100, 15, 12, cr) + dot(100, 93, 5.5) + fine("M100 98 V104 M100 104 Q94 109 89 105 M100 104 Q106 109 111 105");
    h += eye(82, 80, 6.5) + eye(118, 80, 6.5) + blush(72, 98, 5) + blush(128, 98, 5);
    return { g: s + hd(100, 86, b, h), h: 190 };
  };

  A.bear = (b) => {
    const c = "#8B5A3C", dk = "#744A31", mz = "#D2AE88";
    let s = sh();
    s += E(150, 142, 9, 9, dk);
    s += leg(34, dk, "#B98A62", 30) + leg(136, dk, "#B98A62", 30) + E(100, 126, 58, 46, c) + E(100, 138, 34, 28, "#B98A62") + gloss(70, 104, 20, 10, -20) + leg(62, c, "#B98A62", 30) + leg(108, c, "#B98A62", 30);
    let h = C(64, 48, 15, c) + C(136, 48, 15, c) + C(64, 50, 8, "#C9A07A") + C(136, 50, 8, "#C9A07A");
    h += E(100, 84, 42, 38, c) + gloss(84, 64, 17, 9, -20) + E(100, 98, 21, 17, mz) + E(100, 90, 8.5, 6, "#2B1F1A");
    h += fine("M100 96 V103 M100 103 Q93 109 87 104 M100 103 Q107 109 113 104") + eye(82, 76, 6.5) + eye(118, 76, 6.5) + blush(70, 94, 6) + blush(130, 94, 6);
    return { g: s + hd(100, 84, b, h), h: 190 };
  };

  A.monkey = (b) => {
    const c = "#A9713F", dk = "#8E5C32", fc = "#F0D2A8";
    let s = sh(185, 62);
    s += thick("M146 144 C190 148 198 96 172 74 C164 68 154 76 162 84", 10, c);
    s += R(40, 118, 20, 62, 10, dk) + R(140, 118, 20, 62, 10, dk) + E(50, 180, 14, 8, "#E7C497") + E(150, 180, 14, 8, "#E7C497");
    s += E(100, 130, 46, 42, c) + E(100, 138, 28, 26, "#E7C497") + gloss(80, 112, 16, 9, -20);
    s += R(66, 156, 24, 26, 11, dk) + R(110, 156, 24, 26, 11, dk) + E(78, 181, 15, 7, "#E7C497") + E(122, 181, 15, 7, "#E7C497");
    let h = C(56, 80, 14, c) + C(144, 80, 14, c) + C(56, 80, 8, fc) + C(144, 80, 8, fc);
    h += E(100, 78, 38, 34, c) + gloss(84, 60, 15, 8, -20);
    h += E(87, 86, 17, 16, fc) + E(113, 86, 17, 16, fc) + E(100, 98, 21, 13, fc);
    h += dot(95, 94, 2) + dot(105, 94, 2) + fine("M92 102 Q100 108 108 102");
    h += eye(87, 80, 6.5) + eye(113, 80, 6.5) + blush(74, 98, 5) + blush(126, 98, 5);
    h += P("M92 44 Q100 30 108 44 Q100 40 92 44Z", dk);
    return { g: s + hd(100, 78, b, h), h: 190 };
  };

  A.giraffe = (b) => {
    const c = "#F3C14A", p = "#B5702A", ny = b ? 98 : 46;
    const patch = (x, y, rx, ry) => OUT
      ? `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${LINE}" stroke-width="2.4" pointer-events="none"/>`
      : `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${p}" opacity=".9" pointer-events="none"/>`;
    let s = OUT ? "" : `<ellipse cx="100" cy="296" rx="66" ry="7" fill="#000" opacity=".16"/>`;
    s += thick("M150 204 C172 218 174 250 168 268", 4, "#D9A53A") + E(168, 270, 5, 10, "#7A4A1E");
    const gl = (x, col) => R(x, 206, 18, 88, 8, col) + R(x, 284, 18, 11, 4, "#5A3A22") + `<g>${patch(x + 9, 238, 6, 7)}${patch(x + 9, 262, 5, 6)}</g>`;
    s += gl(44, "#E5B13E") + gl(138, "#E5B13E") + E(100, 202, 54, 40, c);
    s += `<path d="M82 ${ny + 30} L88 ${ny + 8} L120 ${ny + 8} L126 ${ny + 30} L134 196 L74 196Z" fill="${F(c)}"${st()}${rc()}/>`;
    s += gl(72, c) + gl(110, c);
    let pt = patch(76, 198, 10, 9) + patch(104, 184, 9, 8) + patch(128, 204, 10, 9) + patch(92, 218, 9, 8) + patch(118, 226, 8, 7);
    for (let y = ny + 30, i = 0; y < 176; y += 26, i++) pt += patch(i % 2 ? 108 : 96, y, 9, 8);
    s += pt;
    let h = C(94.5, ny - 30, 5, p) + C(115.5, ny - 30, 5, p) + R(92, ny - 28, 5, 14, 2, p) + R(113, ny - 28, 5, 14, 2, p);
    h += E(76, ny - 8, 13, 6, c, `rotate(-20 76 ${ny - 8})`) + E(132, ny - 8, 13, 6, c, `rotate(20 132 ${ny - 8})`);
    h += E(104, ny - 2, 26, 22, c) + gloss(94, ny - 12, 11, 6, -20) + E(104, ny + 11, 17, 12, "#FBE3A0");
    h += dot(98, ny + 11, 2.2) + dot(110, ny + 11, 2.2) + fine(`M98 ${ny + 18} Q104 ${ny + 22} 110 ${ny + 18}`);
    h += eye(94, ny - 6, 5.5) + eye(114, ny - 6, 5.5) + blush(84, ny + 6, 4.5) + blush(124, ny + 6, 4.5);
    return { g: s + h, h: 300 };
  };

  A.deer = (b) => {
    const c = "#C98E55", dk = "#B27A45";
    const dl = (x, col) => R(x, 140, 14, 44, 6, col) + R(x, 174, 14, 10, 4, "#4A3426");
    let s = sh(186, 60);
    s += E(150, 112, 9, 11, "#fff");
    s += dl(48, dk) + dl(138, dk) + E(100, 126, 52, 38, c) + E(100, 138, 32, 22, "#F7E3CB") + gloss(76, 108, 18, 9, -20) + dl(72, c) + dl(114, c);
    if (b) for (const [x, y] of [[70, 112], [90, 104], [112, 106], [132, 114], [80, 128], [104, 126], [124, 130]]) s += `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff" opacity=".9" pointer-events="none"/>`;
    let h = E(100, 100, 18, 30, c);
    h += E(64, 54, 15, 8, c, "rotate(-28 64 54)") + E(136, 54, 15, 8, c, "rotate(28 136 54)") + E(64, 54, 9, 4.5, "#F5B6A6", "rotate(-28 64 54)") + E(136, 54, 9, 4.5, "#F5B6A6", "rotate(28 136 54)");
    h += E(100, 72, 29, 31, c) + gloss(88, 56, 12, 8, -20) + E(100, 92, 15, 11, "#F7E3CB") + E(100, 86, 6, 4.5, "#3A2A26");
    h += fine("M100 90 V96 M100 96 Q95 100 91 97 M100 96 Q105 100 109 97");
    h += eye(87, 68, 6.5) + eye(113, 68, 6.5) + blush(76, 84, 5) + blush(124, 84, 5);
    return { g: s + hd(100, 72, b, h), h: 190 };
  };

  A.wolf = (b) => {
    const c = "#8C97A6", dk = "#76818F", lt = "#DDE3EA";
    let s = sh();
    s += E(158, 140, 14, 36, dk, "rotate(18 158 140)") + E(167, 106, 9, 13, "#4F5865", "rotate(18 167 106)");
    const wl = (x, col) => R(x, 142, 26, 40, 11, col) + E(x + 13, 180, 15, 7, lt);
    s += wl(38, dk) + wl(136, dk) + E(100, 128, 52, 40, c) + E(100, 140, 26, 24, lt) + gloss(76, 108, 18, 9, -20) + wl(66, c) + wl(108, c);
    let h = P("M62 70 L58 18 L94 48Z", c) + P("M66 60 L64 32 L84 48Z", "#C7CFDA") + P("M138 70 L142 18 L106 48Z", c) + P("M134 60 L136 32 L116 48Z", "#C7CFDA");
    h += E(100, 86, 40, 33, c) + gloss(84, 68, 16, 8, -20);
    h += P("M58 94 Q70 84 84 96 Q74 108 58 94Z", lt) + P("M142 94 Q130 84 116 96 Q126 108 142 94Z", lt) + E(100, 102, 20, 15, lt) + E(100, 94, 7.5, 5.5, "#2B2B2B");
    h += fine("M100 98 V105 M100 105 Q94 110 88 106 M100 105 Q106 110 112 106");
    h += eye(83, 80, 6.5) + eye(117, 80, 6.5) + blush(72, 98, 5) + blush(128, 98, 5);
    return { g: s + hd(100, 86, b, h), h: 190 };
  };

  /* ---------- placing animals ---------- */
  function place(k, o) {
    o = o || {};
    const a = A[k](!!o.baby);
    const s = o.s || 1, fx = o.flip ? -1 : 1;
    const tag = o.hit ? ` data-hit="${o.hit}" class="hit" tabindex="0" role="button" aria-label="${o.label || "hidden animal"}"` : "";
    return `<g${tag} transform="translate(${o.x || 100} ${o.y || 190}) scale(${s * fx} ${s}) translate(-100 ${-a.h})">${a.g}</g>`;
  }
  function icon(k, baby, extra) {
    const a = A[k](!!baby);
    const g = baby ? `<g transform="translate(100 ${a.h}) scale(.82) translate(-100 ${-a.h})">${a.g}</g>` : a.g;
    return `<svg viewBox="-16 0 232 ${a.h}" ${extra || ""} role="img" aria-label="${baby ? "baby " : ""}${k}">${g}</svg>`;
  }
  function outline(k, baby) {
    OUT = true;
    let r;
    try {
      const a = A[k](!!baby);
      r = `<svg viewBox="-10 0 220 ${a.h + 6}" class="colour-svg" role="img" aria-label="Colouring picture of a ${k}">${a.g}</svg>`;
    } finally { OUT = false; }
    return r;
  }

  /* ---------- scenery ---------- */
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function sky(a, b) {
    const id = "sk" + ++uid;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="500" fill="url(#${id})"/>`;
  }
  function band(y, a, b) {
    const id = "gr" + ++uid;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="0" y="${y}" width="800" height="${500 - y}" fill="url(#${id})"/>`;
  }
  function sun(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="#FFF3B0" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r * 1.4}" fill="#FFE98A" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFD84A"/>`; }
  function cloud(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s || 1})" fill="#fff" opacity=".95"><ellipse rx="44" ry="18"/><ellipse cx="-26" cy="-10" rx="26" ry="18"/><ellipse cx="14" cy="-18" rx="30" ry="22"/><ellipse cx="38" cy="-4" rx="22" ry="14"/></g>`; }
  function hill(c, y, amp) { return `<path d="M0 ${y} C150 ${y - amp} 300 ${y - amp} 450 ${y} S700 ${y + amp * 0.3} 800 ${y - amp * 0.5} L800 500 L0 500Z" fill="${c}"/>`; }
  function tuft(x, y, c, s) { s = s || 1; return `<path d="M${x} ${y} q${-6 * s} ${-16 * s} ${-12 * s} ${-18 * s} q${8 * s} ${4 * s} ${10 * s} ${14 * s} q${-1 * s} ${-18 * s} ${2 * s} ${-26 * s} q${4 * s} ${12 * s} ${3 * s} ${26 * s} q${6 * s} ${-12 * s} ${14 * s} ${-16 * s} q${-8 * s} ${8 * s} ${-12 * s} ${20 * s}Z" fill="${c}"/>`; }
  function tufts(n, y0, y1, c, seed, s) { const r = rng(seed); let o = ""; for (let i = 0; i < n; i++) o += tuft(r() * 800, y0 + r() * (y1 - y0), c, s || 1); return o; }
  function flowers(n, y0, y1, seed) { const r = rng(seed), cols = ["#FF6B8B", "#FFD84A", "#fff", "#B98CFF"]; let o = ""; for (let i = 0; i < n; i++) { const x = r() * 800, y = y0 + r() * (y1 - y0), c = cols[i % 4]; o += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="#3E8E3E" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#FF9F1C"/>`; } return o; }
  function treeRound(x, y, s, a, b) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-60" width="16" height="64" rx="6" fill="#8A5A36"/><circle cx="0" cy="-92" r="46" fill="${a}"/><circle cx="-32" cy="-70" r="32" fill="${b}"/><circle cx="32" cy="-70" r="32" fill="${b}"/><circle cx="-10" cy="-106" r="22" fill="#fff" opacity=".12"/></g>`; }
  function acacia(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 Q-4 -50 -14 -86 L-4 -86 Q4 -50 8 0Z" fill="#7A5232"/><path d="M0 -70 Q30 -90 40 -100" stroke="#7A5232" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-104" rx="70" ry="20" fill="#6F9A3A"/><ellipse cx="-30" cy="-118" rx="42" ry="14" fill="#86B04A"/><ellipse cx="36" cy="-114" rx="38" ry="12" fill="#86B04A"/></g>`; }
  function pine(x, y, s, a, b) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-14" width="12" height="18" fill="#6B4A2E"/><path d="M0 -130 L34 -66 L-34 -66Z" fill="${a}"/><path d="M0 -96 L44 -30 L-44 -30Z" fill="${b}"/><path d="M0 -62 L54 -6 L-54 -6Z" fill="${a}"/></g>`; }
  function bush(x, y, s, a, b) { return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-34" cy="-18" r="30" fill="${b || a}"/><circle cx="34" cy="-18" r="30" fill="${b || a}"/><circle cx="0" cy="-30" r="38" fill="${a}"/><circle cx="-10" cy="-40" r="14" fill="#fff" opacity=".12"/></g>`; }
  function mountain(x, y, w, h, c, snow) { return `<path d="M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y}Z" fill="${c}"/>` + (snow ? `<path d="M${x} ${y - h} L${x + w * 0.13} ${y - h * 0.7} L${x + w * 0.04} ${y - h * 0.76} L${x - w * 0.04} ${y - h * 0.66} L${x - w * 0.13} ${y - h * 0.7}Z" fill="#fff"/>` : ""); }
  function butterfly(x, y, s, a, b) { return `<g transform="translate(${x} ${y}) scale(${s})" pointer-events="none"><ellipse cx="-12" cy="-6" rx="13" ry="10" fill="${a}" transform="rotate(-25 -12 -6)"/><ellipse cx="12" cy="-6" rx="13" ry="10" fill="${a}" transform="rotate(25 12 -6)"/><ellipse cx="-9" cy="8" rx="9" ry="7" fill="${b}"/><ellipse cx="9" cy="8" rx="9" ry="7" fill="${b}"/><rect x="-2" y="-10" width="4" height="24" rx="2" fill="#4A3426"/><path d="M-1 -10 q-6 -10 -10 -12 M1 -10 q6 -10 10 -12" stroke="#4A3426" stroke-width="1.6" fill="none"/></g>`; }
  function banana(x, y, s, rot) { return `<g class="banana" transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})"><path d="M-30 -6 Q0 30 34 -22 Q40 -28 32 -30 Q4 6 -26 -16Z" fill="#FFD84A" stroke="#C99A12" stroke-width="2.5" stroke-linejoin="round"/><path d="M33 -26 l5 -7" stroke="#6B4A2E" stroke-width="5" stroke-linecap="round"/></g>`; }
  function bird(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s || 1})" pointer-events="none"><ellipse cx="0" cy="0" rx="16" ry="12" fill="#4D9DE0"/><circle cx="12" cy="-8" r="9" fill="#4D9DE0"/><path d="M20 -8 l9 3 l-9 3Z" fill="#FF9F1C"/><circle cx="14" cy="-10" r="2" fill="#2A1D18"/><path d="M-16 2 l-14 8 l12 -2Z" fill="#2F7FC1"/><ellipse cx="-2" cy="2" rx="8" ry="5" fill="#2F7FC1"/></g>`; }
  function notes(x, y) { return `<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" pointer-events="none" opacity=".95"><path d="M${x} ${y} v-22 l10 -4 v22"/><circle cx="${x - 3}" cy="${y + 1}" r="4" fill="#fff"/><circle cx="${x + 7}" cy="${y - 3}" r="4" fill="#fff"/><path d="M${x + 30} ${y - 14} v-20 l9 -3 v20"/><circle cx="${x + 27}" cy="${y - 13}" r="3.5" fill="#fff"/><circle cx="${x + 36}" cy="${y - 17}" r="3.5" fill="#fff"/></g>`; }
  function leaf(x, y, s, rot) { return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})" pointer-events="none"><path d="M0 0 Q14 -22 40 -10 Q22 10 0 0Z" fill="#5DBB4E" stroke="#3E8E3E" stroke-width="2"/><path d="M2 -1 Q20 -8 36 -9" stroke="#3E8E3E" stroke-width="2" fill="none"/></g>`; }
  function berries(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s || 1})" pointer-events="none"><circle cx="-14" cy="0" r="8" fill="#B03060"/><circle cx="2" cy="-8" r="8" fill="#C23A6C"/><circle cx="14" cy="2" r="8" fill="#B03060"/><circle cx="-4" cy="6" r="7" fill="#C23A6C"/><circle cx="-16" cy="-3" r="2.4" fill="#fff" opacity=".6"/><circle cx="0" cy="-11" r="2.4" fill="#fff" opacity=".6"/></g>`; }
  function drops(x, y, n) { let o = ""; for (let i = 0; i < n; i++) { const a = -0.9 + (i / (n - 1)) * 1.8; o += `<ellipse cx="${x + Math.sin(a) * 60 + i * 6}" cy="${y - Math.cos(a) * 70 - (i % 3) * 8}" rx="7" ry="10" fill="#7FD0FF" opacity=".95" stroke="#fff" stroke-width="2"/>`; } return o; }

  const BG = {
    savanna() {
      return sky("#8FD8F6", "#FFF1C9") + sun(650, 92, 38) + cloud(150, 90, 1) + cloud(420, 62, 0.8) + hill("#DCC97A", 318, 30) + hill("#BDCB6B", 350, 26)
        + acacia(120, 340, 1) + acacia(700, 334, 0.8) + band(366, "#A9C85A", "#7FAF45") + tufts(26, 376, 495, "#6C9A38", 3, 1.1) + flowers(14, 390, 490, 5);
    },
    meadow() {
      return sky("#8CD2FA", "#E6F7FF") + sun(110, 88, 34) + cloud(360, 70, 1) + cloud(640, 104, 0.8) + hill("#80CC72", 318, 30) + hill("#63BC5C", 348, 24)
        + treeRound(120, 346, 0.9, "#3E9E4E", "#4FB35C") + treeRound(690, 340, 0.8, "#3E9E4E", "#4FB35C") + band(366, "#6CC25A", "#4DA24A") + tufts(24, 376, 495, "#3F8F43", 7, 1.1) + flowers(18, 385, 490, 9);
    },
    forest() {
      let t = "";
      for (let i = 0; i < 8; i++) t += `<rect x="${i * 110 - 10}" y="90" width="26" height="280" rx="10" fill="#8F6B45" opacity=".6"/><circle cx="${i * 110 + 3}" cy="70" r="${52 + (i % 3) * 8}" fill="${i % 2 ? "#6FBF73" : "#82CC84"}" opacity=".75"/>`;
      return sky("#CDEFD4", "#EEF9EC") + t + treeRound(60, 350, 1.1, "#2F8A4A", "#3FA25A") + treeRound(250, 340, 0.9, "#37944F", "#47AA60") + treeRound(560, 342, 0.95, "#2F8A4A", "#3FA25A") + treeRound(745, 352, 1.15, "#37944F", "#47AA60")
        + `<path d="M120 0 L200 0 L330 380 L230 380Z M470 0 L520 0 L640 380 L580 380Z" fill="#fff" opacity=".13"/>` + band(366, "#5BAE4F", "#3B8C41") + tufts(26, 376, 495, "#2E7A3A", 11, 1.2) + flowers(10, 395, 490, 13);
    },
    jungle() {
      let l = "";
      const r = rng(21);
      for (let i = 0; i < 9; i++) { const x = r() * 800, y = 40 + r() * 260; l += `<ellipse cx="${x}" cy="${y}" rx="${60 + r() * 40}" ry="${16 + r() * 8}" fill="${i % 2 ? "#2E8B57" : "#3FA067"}" transform="rotate(${-40 + r() * 80} ${x} ${y})"/>`; }
      let v = ""; for (let i = 0; i < 6; i++) v += `<path d="M${60 + i * 130} 0 q${i % 2 ? 24 : -24} 130 0 250" stroke="#2A7A4A" stroke-width="6" fill="none"/>`;
      return sky("#9ADBB5", "#D8F3DF") + l + v + `<path d="M0 340 Q200 300 400 340 T800 330 L800 500 L0 500Z" fill="#2E8B57"/>` + band(372, "#3FA55B", "#2C7D45") + tufts(26, 380, 495, "#1F6B3A", 17, 1.2) + flowers(12, 390, 490, 19);
    },
    waterhole() {
      return BG.savanna() + `<ellipse cx="400" cy="440" rx="210" ry="38" fill="#4FB8EA"/><ellipse cx="400" cy="436" rx="190" ry="30" fill="#7FD0FF"/><path d="M300 430 q30 -8 60 0 M440 442 q30 -8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
    },
    night() {
      let st = "";
      const r = rng(31);
      for (let i = 0; i < 40; i++) st += `<circle cx="${r() * 800}" cy="${r() * 230}" r="${0.8 + r() * 1.8}" fill="#fff" opacity="${0.5 + r() * 0.5}"/>`;
      return sky("#16224F", "#4C62AE") + st + `<circle cx="610" cy="110" r="84" fill="#FFF6D6" opacity=".16"/><circle cx="610" cy="110" r="56" fill="#FFF6D6"/><circle cx="592" cy="98" r="9" fill="#EADFB4" opacity=".7"/><circle cx="630" cy="128" r="6" fill="#EADFB4" opacity=".7"/>`
        + mountain(180, 340, 420, 190, "#2A3A78") + mountain(520, 340, 380, 150, "#32458A") + pine(70, 360, 1.1, "#1F4A4E", "#26585C") + pine(740, 356, 1.2, "#1F4A4E", "#26585C") + pine(620, 350, 0.8, "#1F4A4E", "#26585C")
        + band(362, "#2F6165", "#214852") + tufts(18, 376, 495, "#1C3F47", 33, 1.1);
    },
    mountain() {
      return sky("#92D6F8", "#EAF8FF") + cloud(180, 80, 1) + cloud(560, 60, 0.9) + mountain(200, 340, 440, 220, "#8EA6C2", true) + mountain(560, 340, 460, 250, "#7C95B4", true) + mountain(390, 340, 300, 130, "#9DB3CB", false)
        + pine(80, 356, 1.1, "#2F7F4A", "#3B9458") + pine(730, 354, 1.2, "#2F7F4A", "#3B9458") + pine(660, 346, 0.8, "#2F7F4A", "#3B9458") + band(366, "#6CBE5A", "#4B9A47") + tufts(24, 376, 495, "#3A843F", 41, 1.1) + flowers(12, 395, 490, 43);
    },
    den() {
      return BG.forest() + `<path d="M470 380 Q580 300 700 380Z" fill="#8A5A36"/><ellipse cx="585" cy="376" rx="52" ry="26" fill="#2A1D18"/><path d="M470 380 Q580 300 700 380" fill="none" stroke="#A87548" stroke-width="6"/>`;
    },
    ocean() {
      let w = ""; for (let i = 0; i < 6; i++) w += `<path d="M${-40 + i * 160} ${340 + (i % 2) * 16} q40 -24 80 0 t80 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`;
      return sky("#8FD8F6", "#DFF5FF") + sun(660, 90, 34) + cloud(200, 90, 1) + band(300, "#3FA8E0", "#1F7FC0") + w + `<path d="M0 420 q40 -24 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 L800 500 L0 500Z" fill="#1F7FC0"/>`;
    },
    snow() {
      return sky("#A9DAF5", "#EAF6FF") + cloud(160, 80, 1) + mountain(560, 330, 420, 170, "#DCEAF7", true) + pine(90, 350, 1, "#3D8C6A", "#4BA27B") + pine(710, 346, 1.1, "#3D8C6A", "#4BA27B") + band(340, "#FFFFFF", "#D9ECFA") + `<ellipse cx="200" cy="420" rx="120" ry="18" fill="#fff"/><ellipse cx="600" cy="440" rx="140" ry="20" fill="#fff"/>`;
    },
    house() {
      return BG.meadow() + `<g><rect x="300" y="250" width="200" height="130" fill="#F2C27B" stroke="#C9964E" stroke-width="3"/><path d="M280 254 L400 170 L520 254Z" fill="#D9604A"/><rect x="380" y="300" width="42" height="80" rx="4" fill="#8A5A36"/><rect x="320" y="285" width="40" height="40" fill="#BFE6FA" stroke="#C9964E" stroke-width="3"/><rect x="440" y="285" width="40" height="40" fill="#BFE6FA" stroke="#C9964E" stroke-width="3"/></g>`;
    }
  };

  function scene(bg, content, label) {
    init();
    return `<svg viewBox="0 0 800 500" class="scene" role="img" aria-label="${label || "Picture"}" preserveAspectRatio="xMidYMid slice">${BG[bg]()}${content || ""}</svg>`;
  }
  function thumb(bg, label) {
    return scene(bg, "", label);
  }

  /* ---------- story pictures ---------- */
  function storyScene(i) {
    const S = {
      0() { return scene("savanna", place("lion", { x: 270, y: 462, s: 1.55 }) + place("lion", { x: 560, y: 466, s: 0.82, baby: true, flip: true }) + tufts(8, 455, 495, "#8AB04A", 5, 1.4) + butterfly(690, 260, 1.1, "#FF8FB1", "#FFD84A"), "Leo the lion and his cub Lenny in the golden grassland"); },
      1() { return scene("waterhole", place("elephant", { x: 220, y: 466, s: 1.5 }) + place("elephant", { x: 590, y: 466, s: 0.84, baby: true, flip: true }) + drops(225, 236, 9), "Ellie the elephant and her calf Eli by the waterhole"); },
      2() { return scene("forest", place("tiger", { x: 270, y: 462, s: 1.55 }) + place("tiger", { x: 560, y: 466, s: 0.84, baby: true, flip: true }) + tufts(8, 455, 495, "#2E7A3A", 6, 1.4), "Tara the tiger and her cub Timi in the forest"); },
      3() { return scene("savanna", place("zebra", { x: 230, y: 462, s: 1.55 }) + place("zebra", { x: 590, y: 466, s: 0.84, baby: true, flip: true }) + bush(612, 476, 1.35, "#3E9E4E", "#4FB35C") + tufts(6, 455, 495, "#6C9A38", 8, 1.4), "Ziggy the zebra looks for Zuzu, who is hiding behind a bush"); },
      4() { return scene("forest", place("fox", { x: 260, y: 462, s: 1.55 }) + place("fox", { x: 540, y: 466, s: 0.84, baby: true, flip: true }) + butterfly(610, 250, 1.6, "#FFA94D", "#FFD84A") + flowers(8, 440, 490, 55), "Fiona the fox and her kit Finn watch a butterfly"); },
      5() { return scene("mountain", place("bear", { x: 270, y: 462, s: 1.55 }) + place("bear", { x: 560, y: 466, s: 0.84, baby: true, flip: true }) + butterfly(690, 300, 1.4, "#B98CFF", "#FF8FB1") + berries(80, 470, 1.3), "Benny the bear and his cub Bobby with a colourful butterfly"); },
      6() { return scene("jungle", `<path d="M430 300 Q560 280 760 310" stroke="#7A5232" stroke-width="22" fill="none" stroke-linecap="round"/>` + place("monkey", { x: 250, y: 462, s: 1.55 }) + place("monkey", { x: 590, y: 306, s: 0.7, baby: true, flip: true }) + banana(110, 470, 1.4, -12) + banana(150, 480, 1.4, 6) + banana(690, 440, 1.3, 14), "Mimo the monkey and his baby Mimi on a branch with bananas"); },
      7() { return scene("savanna", acacia(660, 300, 1.35).replace("#86B04A", "#86B04A") + place("giraffe", { x: 230, y: 470, s: 1.2 }) + place("giraffe", { x: 520, y: 470, s: 0.92, baby: true, flip: true }) + `<path d="M470 215 Q600 190 760 225" stroke="#7A5232" stroke-width="10" fill="none" stroke-linecap="round"/>` + leaf(560, 232, 1.5, -25) + leaf(640, 214, 1.2, 10), "Gigi the giraffe and her calf Gino reaching for a green leaf"); },
      8() { return scene("forest", place("deer", { x: 270, y: 462, s: 1.55 }) + place("deer", { x: 560, y: 466, s: 0.84, baby: true, flip: true }) + bird(690, 130, 1.5) + notes(640, 100), "Dee Dee the deer and her fawn Daisy listen to a bird singing"); },
      9() { return scene("night", place("wolf", { x: 120, y: 410, s: 0.7, flip: true }) + place("wolf", { x: 700, y: 410, s: 0.7 }) + place("wolf", { x: 280, y: 466, s: 1.55 }) + place("wolf", { x: 560, y: 468, s: 0.84, baby: true, flip: true }), "Wolfy the wolf and his pup Wally with their pack under the moon"); }
    };
    return S[i]();
  }

  /* ---------- activity pictures ---------- */
  function cubsScene(n) {
    const pos = [[190, 440, 0.9], [400, 456, 1.05], [610, 436, 0.85]];
    let o = "";
    for (let i = 0; i < n; i++) o += place("lion", { x: pos[i][0], y: pos[i][1], s: pos[i][2], baby: true, flip: i % 2, hit: "c" + i, label: "lion cub " + (i + 1) });
    return scene("savanna", o + tufts(8, 462, 495, "#6C9A38", 61, 1.4), "Three lion cubs playing in the grass");
  }
  function hitG(id, label, inner) { return `<g data-hit="${id}" class="hit" tabindex="0" role="button" aria-label="${label}">${inner}</g>`; }
  function hiddenElephants() {
    return scene("meadow",
      hitG("e0", "elephant", place("elephant", { x: 150, y: 400, s: 0.62, baby: true }) + bush(160, 420, 1, "#3E9E4E", "#4FB35C"))
      + place("elephant", { x: 420, y: 452, s: 0.9, hit: "e1", label: "elephant" })
      + hitG("e2", "elephant", place("elephant", { x: 665, y: 420, s: 0.7, baby: true }) + bush(700, 430, 0.9, "#3E9E4E", "#4FB35C")) + tufts(8, 462, 495, "#3F8F43", 62, 1.3),
      "A meadow with three elephants to find");
  }
  function hideScene(who) {
    if (who === "fox") {
      return scene("forest", treeRound(230, 420, 1.1, "#2F8A4A", "#3FA25A") + treeRound(520, 430, 1.3, "#37944F", "#47AA60")
        + hitG("h", "hiding fox", place("fox", { x: 600, y: 462, s: 0.62 }) + bush(580, 480, 1.4, "#2E8A4A", "#3FA25A")) + bush(90, 470, 1.1, "#2E8A4A", "#3FA25A") + flowers(6, 450, 490, 71), "A forest where a fox is hiding");
    }
    return scene("forest", treeRound(150, 420, 1.2, "#2F8A4A", "#3FA25A") + hitG("h", "hidden fawn", place("deer", { x: 590, y: 456, s: 0.55, baby: true }) + bush(620, 480, 1.3, "#2E8A4A", "#3FA25A")) + treeRound(380, 430, 1.1, "#37944F", "#47AA60") + bush(250, 480, 0.9, "#2E8A4A", "#3FA25A") + flowers(6, 450, 490, 73), "A forest where a fawn is hiding");
  }
  function bananaScene() {
    let o = `<path d="M60 200 Q300 150 740 210" stroke="#7A5232" stroke-width="26" fill="none" stroke-linecap="round"/>`;
    const xs = [150, 270, 400, 530, 650], ys = [250, 240, 238, 244, 258];
    for (let i = 0; i < 5; i++) o += `<g class="hit" data-hit="b${i}" tabindex="0" role="button" aria-label="banana ${i + 1}"><circle cx="${xs[i]}" cy="${ys[i]}" r="56" fill="#fff" fill-opacity="0"/>${banana(xs[i], ys[i], 2.1, i % 2 ? 8 : -10)}</g>`;
    return scene("jungle", o + place("monkey", { x: 400, y: 480, s: 0.95 }), "Five bananas hanging from a branch");
  }
  function heightsScene() {
    const L = [["fox", 120], ["deer", 250], ["zebra", 380], ["elephant", 520], ["giraffe", 670]];
    let o = "";
    for (const [k, x] of L) o += `<g class="hit" data-hit="${k}" tabindex="0" role="button" aria-label="${k}">` + place(k, { x, y: 470, s: k === "giraffe" ? 1.0 : k === "fox" ? 0.7 : k === "deer" ? 0.85 : 0.82 }) + "</g>";
    return scene("savanna", o, "A fox, a deer, a zebra, an elephant and a giraffe standing in a row");
  }
  function countScene(k, n) {
    const cols = n <= 3 ? n : Math.ceil(n / 2), rows = n <= 3 ? 1 : 2;
    const cw = 780 / cols, ch = rows === 1 ? 300 : 210;
    let o = "";
    for (let i = 0; i < n; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      const baseY = rows === 1 ? 440 : 280 + r * 190;
      const sc = k === "giraffe" ? (rows === 1 ? 0.95 : 0.6) : Math.min(1.3, (cw * 0.7) / 200, (rows === 1 ? 300 : 180) / 190);
      o += place(k, { x: 10 + cw * (c + 0.5), y: baseY, s: sc });
    }
    return scene(k === "monkey" ? "jungle" : "savanna", o, `${n} ${k}s to count`);
  }
  function mazeAnimal(k, baby, size) { return icon(k, baby, `width="${size}" height="${size}"`); }


  function diffScene(v) {
    const a = v === "a";
    let o = sky("#8FD8F6", "#FFF1C9") + sun(650, 92, 38) + cloud(150, 90, 1) + (a ? cloud(420, 62, 0.8) : "") + hill("#DCC97A", 318, 30) + hill("#BDCB6B", 350, 26)
      + acacia(120, 340, 1) + acacia(700, 334, 0.8) + band(366, "#A9C85A", "#7FAF45") + tufts(26, 376, 495, "#6C9A38", 3, 1.1) + flowers(14, 390, 490, 5);
    o += place("lion", { x: 210, y: 462, s: 1.45 }) + place("lion", { x: 600, y: 466, s: 0.8, baby: true, flip: true });
    o += a ? butterfly(520, 200, 1.5, "#FF8FB1", "#FFD84A") : bird(330, 130, 1.6);
    o += `<circle cx="450" cy="474" r="18" fill="${a ? "#E63946" : "#3A86FF"}" stroke="#fff" stroke-width="3"/><path d="M438 468 q12 -10 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
    if (!a) o += `<line x1="735" y1="474" x2="735" y2="494" stroke="#3E8E3E" stroke-width="4"/><g transform="translate(735 466)">` + [0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-9" rx="6" ry="9" fill="#FF6B8B" transform="rotate(${i * 72})"/>`).join("") + `<circle r="5" fill="#FFD84A"/></g>`;
    init();
    return `<svg viewBox="0 0 800 500" class="scene diff" role="img" aria-label="Lion family picture ${a ? "A" : "B"}" preserveAspectRatio="xMidYMid slice">${o}</svg>`;
  }
  const DIFFS = [[420, 62], [520, 200], [450, 474], [330, 130], [735, 468]];
  function mini(k, baby, x, y, size) { const a = A[k](!!baby); return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="-16 0 232 ${Math.max(a.h, 232)}" preserveAspectRatio="xMidYMax meet" overflow="visible">${a.g}</svg>`; }
  function dispose() { OUT = false; }
  return { init, place, icon, outline, scene, thumb, storyScene, cubsScene, hiddenElephants, hideScene, bananaScene, heightsScene, countScene, butterfly, banana, tufts, BG, A, mazeAnimal, mini, diffScene, DIFFS, dispose, rng, bush, treeRound, leaf, berries, bird, notes, drops, sky, acacia, pine, cloud };
})();
