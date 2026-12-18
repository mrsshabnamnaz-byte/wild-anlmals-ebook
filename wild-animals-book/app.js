/* My First Wild Animals Book: app logic (pages, narration, music, games, progress). */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const by = Object.fromEntries(ANIMALS.map((a) => [a.k, a]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PLURAL = { lion: "Lions", elephant: "Elephants", tiger: "Tigers", zebra: "Zebras", fox: "Foxes", bear: "Bears", monkey: "Monkeys", giraffe: "Giraffes", deer: "Deer", wolf: "Wolves" };

  /* ---------- icons ---------- */
  const I = {
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="3.2" fill="currentColor"/><circle cx="17.5" cy="16" r="3.2" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4l13 8-13 8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.5" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="1.5" fill="currentColor"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8H9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path fill="currentColor" d="M12 0L7 4l5 4z"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15l8-8 8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9l8 8 8-8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FFC83D" stroke="#E9A400" stroke-width="1.5" stroke-linejoin="round" d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.4l7-.9z"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 3h12v5H6zM4 9h16a2 2 0 012 2v6h-4v4H6v-4H2v-6a2 2 0 012-2zm4 8v3h8v-3z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF5C7A" d="M12 21s-8-5.2-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.8-8 11-8 11z"/></svg>'
  };
  function starsHtml(n, max) {
    let o = '<span class="stars" aria-label="' + n + ' out of ' + max + ' stars">';
    for (let i = 0; i < max; i++) o += '<span class="' + (i < n ? "on" : "off") + '" style="animation-delay:' + i * 0.15 + 's">' + I.star + "</span>";
    return o + "</span>";
  }

  /* ---------- saved progress ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("wab_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("wab_" + k, JSON.stringify(v)); } catch (e) { /* storage may be blocked */ } }
  };
  const S = { stars: store.get("stars", {}), visited: store.get("visited", {}), name: store.get("name", ""), vol: store.get("vol", 40), muted: store.get("muted", false), auto: store.get("auto", false) };
  function totalStars() { return Object.values(S.stars).reduce((a, b) => a + b, 0); }
  function award(key, n) { n = n == null ? 1 : n; if ((S.stars[key] || 0) < n) { S.stars[key] = n; store.set("stars", S.stars); updateTop(true); } }

  /* ---------- toast + confetti ---------- */
  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); }
  function confetti() {
    if (reduceMotion()) return;
    const box = document.createElement("div"); box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    const cols = ["#FF6F61", "#FFC83D", "#35A75A", "#8A5BD8", "#4CC3F2"];
    for (let i = 0; i < 46; i++) { const p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % 5]; p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; p.style.animationDelay = Math.random() * 0.5 + "s"; box.appendChild(p); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3800);
  }

  /* ---------- sound: effects and background music (WebAudio) ---------- */
  const Snd = {
    ctx: null, master: null, musicOn: false, step: 0, timer: null,
    ensure() {
      if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return true; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination); this.applyVol(); } catch (e) { return false; }
      return true;
    },
    applyVol() { if (this.master) this.master.gain.value = S.muted ? 0 : Math.max(0, Math.min(1, S.vol / 100)); },
    tone(f, d, type, v, delay, dest) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime + (delay || 0), o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.2, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(dest || this.master); o.start(t); o.stop(t + d + 0.05);
    },
    fx(kind) {
      if (S.muted || !this.ensure()) return;
      if (kind === "good") [523, 659, 784].forEach((f, i) => this.tone(f, 0.28, "triangle", 0.3, i * 0.09));
      else if (kind === "oops") { this.tone(330, 0.22, "sine", 0.22, 0); this.tone(262, 0.3, "sine", 0.22, 0.16); }
      else if (kind === "cheer") [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.3, "triangle", 0.28, i * 0.1));
      else if (kind === "tap") this.tone(740, 0.1, "triangle", 0.2, 0);
      else if (kind === "flip") {
        const c = this.ctx, n = c.sampleRate * 0.28, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
        const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
        s.buffer = b; fl.type = "bandpass"; fl.frequency.value = 1800; g.gain.value = 0.35; s.connect(fl); fl.connect(g); g.connect(this.master); s.start();
      }
    },
    /* an original, gentle pentatonic tune */
    notes: [262, 294, 330, 392, 440, 523],
    melody: [2, 3, 4, 3, 2, 1, 0, 1, 2, 4, 3, 2, 1, 0, 1, 2, 4, 5, 4, 3, 2, 3, 1, 0, 0, 2, 3, 4, 3, 2, 1, 0],
    bass: [131, 131, 165, 165, 196, 196, 165, 165],
    startMusic() {
      if (this.musicOn) return;
      if (!this.ensure()) return;
      this.musicOn = true;
      const tick = () => {
        if (!this.musicOn) return;
        if (!S.muted) {
          const n = this.notes[this.melody[this.step % this.melody.length]];
          this.tone(n, 0.7, "triangle", 0.1, 0);
          if (this.step % 4 === 0) this.tone(this.bass[(this.step / 4) % this.bass.length | 0], 1.8, "sine", 0.1, 0);
        }
        this.step++;
        this.timer = setTimeout(tick, 520);
      };
      tick();
    }
  };

  /* ---------- narration (browser text-to-speech) ---------- */
  const Voice = {
    token: 0, voice: null, reader: null,
    ok() { return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window; },
    pick() {
      if (this.voice || !this.ok()) return;
      const vs = speechSynthesis.getVoices();
      if (!vs.length) return;
      const en = vs.filter((v) => /^en[-_]/i.test(v.lang));
      this.voice = en.find((v) => /female|samantha|zira|google uk english female|karen|serena|moira|susan|hazel/i.test(v.name)) || en.find((v) => /en[-_](GB|US)/i.test(v.lang)) || en[0] || null;
    },
    say(text, o, done) {
      o = o || {};
      this.stop(true);
      if (!this.ok()) { toast("Reading aloud is not available on this device."); if (done) done(); return; }
      this.pick();
      const my = ++this.token;
      const u = new SpeechSynthesisUtterance(text);
      if (this.voice) u.voice = this.voice;
      u.lang = (this.voice && this.voice.lang) || "en-GB";
      u.rate = o.rate || 0.85; u.pitch = o.pitch || 1.05; u.volume = 1;
      const fin = () => { if (my === this.token && done) done(); };
      u.onend = fin; u.onerror = fin;
      try { speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { if (done) done(); }
    },
    stop(keepToken) {
      if (!keepToken) this.token++;
      if (this.ok()) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
      $$(".speaking").forEach((e) => e.classList.remove("speaking"));
    }
  };
  if (Voice.ok()) { try { speechSynthesis.onvoiceschanged = () => Voice.pick(); } catch (e) { /* ignore */ } }

  /* read a list of text blocks one after another with highlight */
  function makeReader(root, selector, bar) {
    const items = $$(selector, root);
    const st = { i: 0, playing: false };
    const btnP = $('[data-r="play"]', bar), btnPause = $('[data-r="pause"]', bar), btnR = $('[data-r="replay"]', bar);
    function ui() { if (btnPause) btnPause.disabled = !st.playing; if (btnP) btnP.querySelector("b").textContent = st.i > 0 && !st.playing && st.i < items.length ? "Keep reading" : "Read to me"; }
    function run() {
      if (st.i >= items.length) { st.playing = false; st.i = 0; items.forEach((e) => e.classList.remove("speaking")); ui(); return; }
      items.forEach((e) => e.classList.remove("speaking"));
      const el = items[st.i]; el.classList.add("speaking");
      st.playing = true; ui();
      Voice.say(el.textContent, { rate: 0.82 }, () => { el.classList.remove("speaking"); st.i++; if (st.playing) run(); });
    }
    function stop() { st.playing = false; Voice.stop(); ui(); }
    if (btnP) btnP.addEventListener("click", () => { if (!st.playing) { Snd.ensure(); run(); } });
    if (btnPause) btnPause.addEventListener("click", () => { if (st.playing) { st.playing = false; Voice.stop(); ui(); } });
    if (btnR) btnR.addEventListener("click", () => { Voice.stop(); st.i = 0; st.playing = true; run(); });
    ui();
    return { start() { st.i = 0; run(); }, stop };
  }
  const readBar = () => '<div class="readbar" role="group" aria-label="Read aloud controls">'
    + '<button class="ibtn leaf" data-r="play">' + I.speaker + "<b>Read to me</b></button>"
    + '<button class="ibtn ghost" data-r="pause" disabled>' + I.pause + "<b>Pause</b></button>"
    + '<button class="ibtn sun" data-r="replay">' + I.replay + "<b>Replay</b></button></div>";
  const spk = (text, label, rate) => '<button class="ibtn sm sun" data-say="' + esc(text) + '"' + (rate ? ' data-rate="' + rate + '"' : "") + ' aria-label="Hear ' + esc(label || text) + '">' + I.speaker + "</button>";
  const snd = (k) => '<button class="ibtn sm coral" data-sound="' + k + '" aria-label="Hear the ' + by[k].name + ' sound word">' + I.speaker + "<b>Sound</b></button>";

  /* ---------- generic: hit-and-count activity ---------- */
  function tapCount(root, o) {
    const frame = $(".frame", root), counter = $(".counter .num", root), dots = $$(".counter .dots i", root), fb = $(".fb", root);
    let found = new Set();
    function reset() { found = new Set(); $$(".hit", frame).forEach((g) => g.classList.remove("found")); $$(".numlab", frame).forEach((t) => t.remove()); upd(); fb.textContent = ""; fb.className = "fb"; }
    function upd() { counter.textContent = found.size; dots.forEach((d, i) => d.classList.toggle("on", i < found.size)); }
    frame.addEventListener("click", (e) => {
      const g = e.target.closest(".hit");
      if (!g) { if (found.size < o.total) { fb.className = "fb"; fb.textContent = o.miss || "Keep looking!"; } return; }
      const id = g.getAttribute("data-hit");
      if (found.has(id)) return;
      found.add(id); g.classList.add("found"); upd(); Snd.fx("tap");
      if (o.numbers) {
        const bb = g.getBBox(), t = document.createElementNS("http://www.w3.org/2000/svg", "text");
        t.setAttribute("x", bb.x + bb.width / 2); t.setAttribute("y", bb.y + bb.height / 2 + 6); t.setAttribute("text-anchor", "middle");
        t.setAttribute("class", "numlab"); t.setAttribute("style", "font:800 30px 'Baloo 2','Trebuchet MS',sans-serif;fill:#3A2A20;stroke:#fff;stroke-width:6px;paint-order:stroke;pointer-events:none");
        t.textContent = found.size; g.appendChild(t);
      }
      Voice.say(String(found.size), { rate: 0.8 });
      if (found.size === o.total) {
        fb.className = "fb good"; fb.textContent = o.done;
        award(o.key, 1); Snd.fx("cheer"); confetti();
        setTimeout(() => Voice.say(o.done, { rate: 0.85 }), 700);
      }
    });
    frame.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".hit")) { e.preventDefault(); e.target.closest(".hit").dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
    $('[data-act="reset"]', root).addEventListener("click", reset);
    upd();
  }
  function tapCountHtml(sceneSvg, o) {
    let d = ""; for (let i = 0; i < o.total; i++) d += "<i></i>";
    return '<div class="stack"><div class="frame">' + sceneSvg + '</div><div class="counter"><span>' + o.label + ' <span class="num">0</span></span><span class="dots" aria-hidden="true">' + d + '</span></div><div class="fb" role="status" aria-live="polite"></div><div class="row"><button class="ibtn ghost" data-act="reset">' + I.replay + "<b>Start again</b></button></div></div>";
  }
  /* find one hidden animal */
  function hideGame(root, who) {
    const frame = $(".frame", root), fb = $(".fb", root);
    frame.addEventListener("click", (e) => {
      const g = e.target.closest(".hit");
      if (!g) { fb.className = "fb"; fb.textContent = "Keep looking! Tap the hiding " + who + "."; return; }
      g.classList.add("found"); fb.className = "fb good"; fb.textContent = "You found the " + who + "! Well done!";
      award("hide-" + who, 1); Snd.fx("cheer"); confetti(); Voice.say("You found the " + who + "! Well done!");
    });
    frame.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".hit")) { e.preventDefault(); e.target.closest(".hit").dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
    $('[data-act="reset"]', root).addEventListener("click", () => { $$(".hit", frame).forEach((g) => g.classList.remove("found")); fb.textContent = ""; });
  }

  /* ---------- colouring widget ---------- */
  const COLOURS = ["#E63946", "#FF8C42", "#FFD23F", "#7ED957", "#2FA84F", "#4CC3F2", "#3A6EE8", "#8A5BD8", "#FF8FB1", "#8B5A3C", "#222222", "#FFFFFF"];
  function colourWidget(root, o) {
    const list = o.animals, pal = o.palette || COLOURS;
    let cur = list[0], col = pal[0];
    const box = $(".colour-box", root), tabs = $(".tabs", root), palEl = $(".palette", root), title = $(".colour-title", root), ptitle = $(".print-title", root);
    function draw() {
      box.innerHTML = ART.outline(cur, false);
      const t = by[cur].name + " colouring page";
      if (title) title.textContent = t; if (ptitle) ptitle.textContent = "Colour the " + by[cur].name + "! (" + CREDIT + ")";
      if (tabs) $$("button", tabs).forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === cur));
    }
    if (tabs) tabs.innerHTML = list.map((k) => '<button class="ibtn ghost" data-k="' + k + '" aria-pressed="false">' + ART.icon(k, false, 'width="34" height="34"') + "<b>" + by[k].name + "</b></button>").join("");
    palEl.innerHTML = pal.map((c, i) => '<button class="sw" data-c="' + c + '" style="background:' + c + '" aria-label="Colour ' + (i + 1) + '" aria-pressed="' + (i === 0) + '"></button>').join("")
      + '<button class="ibtn ghost" data-act="erase" aria-pressed="false">Eraser</button><button class="ibtn coral" data-act="clear">' + I.replay + "<b>Reset</b></button>";
    if (tabs) tabs.addEventListener("click", (e) => { const b = e.target.closest("button[data-k]"); if (b) { cur = b.dataset.k; draw(); Voice.say(by[cur].name, { rate: 0.8 }); } });
    palEl.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.c) { col = b.dataset.c; $$(".sw", palEl).forEach((x) => x.setAttribute("aria-pressed", x === b)); $('[data-act="erase"]', palEl).setAttribute("aria-pressed", "false"); Snd.fx("tap"); }
      else if (b.dataset.act === "erase") { col = "#FFFFFF"; $$(".sw", palEl).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); }
      else if (b.dataset.act === "clear") { draw(); }
    });
    box.addEventListener("click", (e) => {
      const r = e.target.closest(".reg"); if (!r) return;
      if (r.dataset.stroke) r.setAttribute("stroke", col); else r.setAttribute("fill", col);
      Snd.fx("tap"); award("colour-" + cur, 1);
    });
    const pr = $('[data-act="print"]', root);
    if (pr) pr.addEventListener("click", () => printSheet("colour"));
    draw();
  }

  /* ---------- printing (works in the downloaded project; some previews block printing) ---------- */
  function printSheet(kind) {
    document.body.setAttribute("data-print", kind);
    const clear = () => { document.body.removeAttribute("data-print"); window.removeEventListener("afterprint", clear); };
    window.addEventListener("afterprint", clear);
    try { window.print(); } catch (e) { /* blocked */ }
    toast("If nothing opened, printing is blocked here. Use the downloaded book file to print.");
    setTimeout(clear, 4000);
  }

  /* ---------- maze ---------- */
  function buildMaze(cols, rows, seed) {
    const rnd = ART.rng(seed), open = {}, seen = new Set(), key = (x, y) => x + "," + y;
    const st = [[0, 0]]; seen.add(key(0, 0));
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const nb = shuffleSeeded([[1, 0], [-1, 0], [0, 1], [0, -1]], rnd).map(([dx, dy]) => [x + dx, y + dy]).filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen.has(key(nx, ny)));
      if (!nb.length) { st.pop(); continue; }
      const [nx, ny] = nb[0]; seen.add(key(nx, ny)); open[key(x, y) + ">" + key(nx, ny)] = 1; open[key(nx, ny) + ">" + key(x, y)] = 1; st.push([nx, ny]);
    }
    return { cols, rows, open, key };
  }
  function shuffleSeeded(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function mazeGame(root) {
    const M = buildMaze(6, 4, 7), C = 100; window.__maze = M; const svgNS = "http://www.w3.org/2000/svg";
    const wrap = $(".maze-wrap", root), fb = $(".fb", root);
    let pos = [0, 0], trail = [[0, 0]], done = false;
    let g = "";
    for (let y = 0; y < M.rows; y++) for (let x = 0; x < M.cols; x++) {
      g += '<rect x="' + (x * C + 12) + '" y="' + (y * C + 12) + '" width="76" height="76" rx="22" fill="#F4D9A6"/>';
      if (M.open[M.key(x, y) + ">" + M.key(x + 1, y)]) g += '<rect x="' + (x * C + 80) + '" y="' + (y * C + 12) + '" width="40" height="76" fill="#F4D9A6"/>';
      if (M.open[M.key(x, y) + ">" + M.key(x, y + 1)]) g += '<rect x="' + (x * C + 12) + '" y="' + (y * C + 80) + '" width="76" height="40" fill="#F4D9A6"/>';
    }
    let deco = "";
    const dr = ART.rng(5);
    for (let i = 0; i < 16; i++) deco += '<circle cx="' + (dr() * 600) + '" cy="' + (dr() * 400) + '" r="' + (4 + dr() * 5) + '" fill="#2E8B57" opacity=".5"/>';
    wrap.innerHTML = '<svg class="maze-svg" viewBox="0 0 600 400" tabindex="0" role="application" aria-label="Maze. Use the arrow buttons or arrow keys to help baby bear Bobby reach his mother.">'
      + '<rect width="600" height="400" fill="#4FAE5A"/>' + deco + '<g>' + g + '</g><g class="trail"></g>'
      + ART.mini("bear", false, (M.cols - 1) * C + 8, (M.rows - 1) * C + 4, 84).replace("<svg ", '<svg class="mum" ')
      + '<g class="bobby"></g></svg>'
      + '<div class="dpad" role="group" aria-label="Move Bobby"><button class="ibtn grape up" data-d="0,-1" aria-label="Up">' + I.up + '</button><button class="ibtn grape lf" data-d="-1,0" aria-label="Left">' + I.prev + '</button><button class="ibtn grape dn" data-d="0,1" aria-label="Down">' + I.down + '</button><button class="ibtn grape rt" data-d="1,0" aria-label="Right">' + I.next + "</button></div>";
    const svg = $("svg", wrap), bobby = $(".bobby", svg), tr = $(".trail", svg);
    function paint() {
      bobby.innerHTML = ART.mini("bear", true, pos[0] * C + 12, pos[1] * C + 8, 76);
      tr.innerHTML = trail.map(([x, y]) => '<circle cx="' + (x * C + 50) + '" cy="' + (y * C + 50) + '" r="8" fill="#FFB703"/>').join("");
    }
    function move(dx, dy) {
      if (done) return;
      const nx = pos[0] + dx, ny = pos[1] + dy;
      if (!M.open[M.key(pos[0], pos[1]) + ">" + M.key(nx, ny)]) { fb.className = "fb"; fb.textContent = "That way is blocked. Try another path!"; return; }
      pos = [nx, ny];
      const i = trail.findIndex(([x, y]) => x === nx && y === ny);
      if (i >= 0) trail = trail.slice(0, i + 1); else trail.push([nx, ny]);
      fb.textContent = ""; Snd.fx("tap"); paint();
      if (nx === M.cols - 1 && ny === M.rows - 1) {
        done = true; fb.className = "fb good"; fb.textContent = "Hooray! Bobby found his mother!";
        award("maze", 1); Snd.fx("cheer"); confetti(); Voice.say("Hooray! Bobby found his mother!");
      }
    }
    $$(".dpad button", wrap).forEach((b) => b.addEventListener("click", () => { const [dx, dy] = b.dataset.d.split(",").map(Number); move(dx, dy); }));
    svg.addEventListener("keydown", (e) => {
      const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
      if (m) { e.preventDefault(); e.stopPropagation(); move(m[0], m[1]); }
    });
    function cellAt(e) { const r = svg.getBoundingClientRect(); return [Math.floor(((e.clientX - r.left) / r.width) * 600 / C), Math.floor(((e.clientY - r.top) / r.height) * 400 / C)]; }
    let drag = false;
    svg.addEventListener("pointerdown", (e) => { drag = true; hop(e); });
    svg.addEventListener("pointermove", (e) => { if (drag) hop(e); });
    window.addEventListener("pointerup", () => { drag = false; });
    function hop(e) { const [cx, cy] = cellAt(e), dx = cx - pos[0], dy = cy - pos[1]; if (Math.abs(dx) + Math.abs(dy) === 1) move(dx, dy); }
    $('[data-act="reset"]', root).addEventListener("click", () => { pos = [0, 0]; trail = [[0, 0]]; done = false; fb.textContent = ""; paint(); });
    paint();
  }
  const mazeHtml = () => '<div class="stack"><div class="maze-wrap"></div><div class="fb" role="status" aria-live="polite"></div><div class="row" style="justify-content:center"><button class="ibtn ghost" data-act="reset">' + I.replay + "<b>Start again</b></button></div></div>";

  /* ---------- matching engine (tap an item, then tap its match) ---------- */
  function matchGame(root, cfg) {
    const L = cfg.left, R = shuffle(cfg.right);
    const grid = (arr, side) => '<div class="mgrid">' + arr.map((c) => '<button class="mcard" data-side="' + side + '" data-id="' + c.id + '">' + c.html + '<span class="badge"></span></button>').join("") + "</div>";
    root.innerHTML = '<div class="match-cols"><div><div class="sect-label">' + cfg.leftTitle + "</div>" + grid(L, "l") + '</div><div><div class="sect-label">' + cfg.rightTitle + "</div>" + grid(R, "r") + "</div></div>"
      + '<div class="fb" role="status" aria-live="polite" style="margin-top:12px"></div><div class="row" style="margin-top:8px"><button class="ibtn leaf" data-m="check">' + I.check + "<b>Check my answers</b></button><button class=\"ibtn sun\" data-m=\"again\">" + I.replay + "<b>Play again</b></button></div>";
    let pairs = [], sel = null; const locked = new Set();
    const fb = $(".fb", root);
    const card = (side, id) => $('.mcard[data-side="' + side + '"][data-id="' + id + '"]', root);
    const getL = (id) => L.find((x) => x.id === id), getR = (id) => cfg.right.find((x) => x.id === id);
    function refresh() {
      $$(".mcard", root).forEach((c) => { c.classList.remove("sel", "paired"); c.querySelector(".badge").textContent = ""; });
      pairs.forEach(([l, r], i) => { [card("l", l), card("r", r)].forEach((c) => { c.classList.add("paired"); c.querySelector(".badge").textContent = i + 1; }); });
      if (sel) card(sel.side, sel.id).classList.add("sel");
    }
    root.addEventListener("click", (e) => {
      const m = e.target.closest("[data-m]");
      if (m) { m.dataset.m === "check" ? check() : again(); return; }
      const c = e.target.closest(".mcard"); if (!c || locked.has(c.dataset.id + c.dataset.side)) return;
      const side = c.dataset.side, id = c.dataset.id;
      const pi = pairs.findIndex(([l, r]) => (side === "l" ? l === id : r === id));
      if (pi >= 0) { const p = pairs[pi]; [card("l", p[0]), card("r", p[1])].forEach((x) => x.classList.remove("ok", "no")); pairs.splice(pi, 1); sel = null; refresh(); return; }
      Snd.fx("tap");
      if (cfg.speak) { const it = side === "l" ? getL(id) : getR(id); Voice.say(it.say, { rate: 0.8 }); }
      if (!sel || sel.side === side) { sel = { side, id }; refresh(); return; }
      pairs.push(side === "r" ? [sel.id, id] : [id, sel.id]); sel = null; refresh();
    });
    function check() {
      if (!pairs.length) { fb.className = "fb"; fb.textContent = "Tap one picture, then tap its match."; return; }
      let good = 0, hint = "";
      const wrong = [];
      pairs.forEach(([l, r]) => {
        const ok = cfg.ok(getL(l), getR(r));
        [card("l", l), card("r", r)].forEach((c) => c.classList.add(ok ? "ok" : "no"));
        if (ok) { good++; locked.add(l + "l"); locked.add(r + "r"); } else { wrong.push([l, r]); if (!hint && cfg.hint) hint = cfg.hint(getL(l), getR(r)); }
      });
      const total = L.length, allGood = locked.size / 2 === total;
      if (allGood) {
        fb.className = "fb good"; fb.textContent = "Amazing! All " + total + " matches are correct!";
        award(cfg.key, 3); Snd.fx("cheer"); confetti(); Voice.say("Amazing! All matches are correct!");
      } else {
        const lockedCount = locked.size / 2;
        fb.className = "fb " + (wrong.length ? "bad" : "good");
        fb.textContent = (wrong.length ? "Good try! " + lockedCount + " of " + total + " are right. " + (hint || "Look again at the red ones.") : lockedCount + " of " + total + " are right. Now match the rest!");
        if (wrong.length) Snd.fx("oops"); else Snd.fx("good");
        award(cfg.key, lockedCount >= 7 ? 2 : lockedCount >= 3 ? 1 : 0);
        setTimeout(() => { pairs = pairs.filter(([l, r]) => !wrong.some(([a, b]) => a === l && b === r)); wrong.forEach(([l, r]) => [card("l", l), card("r", r)].forEach((c) => c.classList.remove("no"))); refresh(); }, 1500);
      }
    }
    function again() { matchGame(root, cfg); }
  }

  /* ---------- pages ---------- */
  const PAGES = [];
  const add = (p) => PAGES.push(p);

  /* cover */
  function coverArt() {
    const P = ART.place;
    return '<svg viewBox="0 0 300 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD8F6"/><stop offset="1" stop-color="#FFF1C9"/></linearGradient></defs>'
      + '<rect width="300" height="330" fill="url(#cvsky)"/><circle cx="238" cy="52" r="34" fill="#FFF3B0" opacity=".5"/><circle cx="238" cy="52" r="22" fill="#FFD84A"/>'
      + '<ellipse cx="60" cy="48" rx="30" ry="11" fill="#fff"/><ellipse cx="82" cy="40" rx="20" ry="11" fill="#fff"/>'
      + '<path d="M0 232 C60 200 140 200 200 228 S280 222 300 214 L300 330 L0 330Z" fill="#BDCB6B"/>'
      + '<path d="M0 262 C80 244 200 244 300 258 L300 330 L0 330Z" fill="#8DBA4E"/>'
      + P("giraffe", { x: 248, y: 262, s: 0.54 }) + P("elephant", { x: 62, y: 268, s: 0.5 }) + P("elephant", { x: 112, y: 288, s: 0.3, baby: true, flip: true })
      + P("lion", { x: 170, y: 312, s: 0.52 }) + P("lion", { x: 232, y: 318, s: 0.32, baby: true, flip: true }) + P("giraffe", { x: 290, y: 300, s: 0.28, baby: true })
      + ART.tufts(12, 300, 326, "#5F8F33", 4, 0.8) + "</svg>";
  }
  add({
    id: "cover", title: "Cover", sec: "Start",
    html() {
      return '<div class="cover">'
        + '<div class="cover-stage"><div class="book3d" id="book3d"><div class="face back"></div><div class="spine"></div><div class="edge"></div>'
        + '<div class="face front"><div class="tp">' + esc(COVER.title) + '</div><div class="art">' + coverArt() + '</div><div class="bt">' + esc(CREDIT) + "</div></div></div></div>"
        + '<div class="cover-info"><span class="kicker">For ages 3 to 5</span><h1>' + esc(COVER.title) + '</h1><p class="tag">' + esc(COVER.tagline) + "</p>"
        + COVER.lines.map((l) => "<p>" + esc(l) + "</p>").join("")
        + '<div class="row"><button class="ibtn leaf big-go" id="openBook">' + I.play + "<b>Open the book</b></button>" + spk(COVER.title + ". " + COVER.tagline + " " + COVER.lines.join(" "), "the title page", 0.85) + "</div>"
        + '<p class="credit">' + esc(CREDIT) + "</p></div></div>";
    },
    mount(el) {
      const b = $("#book3d", el);
      $("#openBook", el).addEventListener("click", () => { Snd.ensure(); Snd.startMusic(); b.classList.add("open"); Snd.fx("flip"); setTimeout(() => go(1), reduceMotion() ? 0 : 750); });
      b.addEventListener("click", () => { b.classList.toggle("open"); Snd.fx("flip"); });
    }
  });

  /* welcome */
  add({
    id: "welcome", title: "Welcome to the Wild", sec: "Start",
    html() {
      return '<div class="pg-head"><span class="kicker leaf">Hello!</span><h2>' + WELCOME.title + "</h2></div>"
        + '<div class="split"><div class="text-panel story-text">' + readBar()
        + WELCOME.paras.map((p, i) => '<p class="para"' + (i === 0 ? ' style="font-weight:800"' : "") + ">" + esc(p) + "</p>").join("") + "</div>"
        + '<div class="stack"><div class="fact"><b>Play!</b><span>' + esc(WELCOME.activity.replace("Interactive Activity: ", "")) + '</span></div><div class="grid g-small">'
        + ANIMALS.map((a) => '<button class="card tapname" data-name="' + a.k + '" aria-label="Hear ' + a.name + '" style="cursor:pointer"><span class="pic">' + ART.icon(a.k, false) + "</span><h4>" + a.name + "</h4></button>").join("")
        + "</div></div></div>";
    },
    mount(el) {
      makeReader(el, ".para", el);
      el.addEventListener("click", (e) => { const c = e.target.closest(".tapname"); if (!c) return; Snd.fx("tap"); c.classList.add("speaking"); Voice.say(by[c.dataset.name].name, { rate: 0.75 }, () => c.classList.remove("speaking")); award("welcome-" + c.dataset.name, 1); });
    }
  });

  /* stories */
  STORIES.forEach((s, idx) => {
    const a = by[s.k];
    add({
      id: "story-" + s.n, title: "Story " + s.n + ": " + s.adult + " the " + a.name, sec: "Ten Stories", story: s,
      html() {
        return '<div class="pg-head"><span class="kicker">Story ' + s.n + ' of 10</span><h2>' + esc(s.title) + "</h2></div>"
          + '<div class="split"><div class="stack"><div class="frame">' + ART.storyScene(idx) + "</div>"
          + '<div class="names"><div class="name-chip"><span class="mini">' + ART.icon(s.k, false) + "</span><div><b>" + esc(s.adult) + "</b><small>the " + a.name + "</small></div>" + spk(s.adult + " the " + a.name, s.adult, 0.75) + "</div>"
          + '<div class="name-chip"><span class="mini">' + ART.icon(s.k, true) + "</span><div><b>" + esc(s.babyName) + "</b><small>baby " + a.name.toLowerCase() + " (" + a.baby.toLowerCase() + ")</small></div>" + spk(s.babyName + ", the baby " + a.name.toLowerCase(), s.babyName, 0.75) + "</div></div></div>"
          + '<div class="text-panel story-text">' + readBar() + '<h3 class="para">' + esc(s.head) + "</h3>" + s.paras.map((p) => '<p class="para">' + esc(p) + "</p>").join("") + "</div></div>";
      },
      mount(el) { const r = makeReader(el, ".para", el); el._reader = r; if (S.auto) setTimeout(() => r.start(), 500); }
    });
    add({
      id: "learn-" + s.n, title: "Let's Learn: " + a.name, sec: "Ten Stories",
      html() {
        const rows = s.learn.map(([k, v]) => '<li><span class="k">' + k + '</span><span class="v">' + esc(v) + "</span>" + (k === "Sound" ? snd(s.k) : spk(k === "Home" || k === "Food" ? k + ": " + v : v, v, 0.8)) + "</li>").join("");
        const qs = s.qs.map((q, i) => {
          const opts = shuffle(q.c.map((t, j) => ({ t, ok: j === 0 })));
          return '<div class="qbox" data-q="' + i + '"><div class="q"><b>' + (i + 1) + '.</b><span>' + esc(q.q) + "</span>" + spk(q.q, "the question", 0.85) + '</div><div class="opts">'
            + opts.map((o) => '<button class="opt" data-ok="' + (o.ok ? 1 : 0) + '">' + esc(o.t) + "</button>").join("") + '</div><div class="fb" role="status" aria-live="polite"></div></div>';
        }).join("");
        let act = "";
        const t = s.act.type;
        if (t === "tapcount") act = tapCountHtml(ART.cubsScene(3), { total: 3, label: "Cubs I counted:" });
        else if (t === "findelephants") act = tapCountHtml(ART.hiddenElephants(), { total: 3, label: "Elephants I found:" });
        else if (t === "match") act = '<div class="stack"><div class="row" style="align-items:center"><div class="card" style="width:min(100%,210px)"><div class="pic">' + ART.icon(s.act.adult, false) + '</div><h4 style="text-align:center">' + by[s.act.adult].name + '</h4></div><b style="font-size:1.3rem">Which one is its baby?</b></div><div class="opts" data-match="1"></div><div class="fb" role="status" aria-live="polite"></div></div>';
        else if (t === "colour") act = '<div class="colour-sheet stack"><div class="print-title"></div><div class="colour-title"></div><div class="colour-box"></div><div class="palette"></div></div>';
        else if (t === "hide") act = '<div class="stack"><div class="frame">' + ART.hideScene(s.act.who) + '</div><div class="fb" role="status" aria-live="polite"></div><div class="row"><button class="ibtn ghost" data-act="reset">' + I.replay + "<b>Start again</b></button></div></div>";
        else if (t === "maze") act = mazeHtml();
        else if (t === "bananas") act = tapCountHtml(ART.bananaScene(), { total: 5, label: "Bananas I counted:" });
        else if (t === "heights") act = '<div class="stack"><div class="frame">' + ART.heightsScene() + '</div><div class="instr">Tap the tallest animal!</div><div class="fb" role="status" aria-live="polite"></div></div>';
        return '<div class="pg-head"><span class="kicker leaf">Story ' + s.n + " · Let's Learn</span><h2>All about " + (a.name === "Deer" ? "Deer" : PLURAL[s.k]) + "</h2></div>"
          + '<div class="split"><div class="stack"><div class="text-panel"><h3>Let\'s Learn</h3><ul class="learn">' + rows + "</ul></div>"
          + '<div class="fact"><b>Fun Fact</b><span>' + esc(s.fact) + "</span>" + spk("Fun fact. " + s.fact, "the fun fact", 0.85) + "</div>"
          + '<div class="pair"><div class="card"><div class="pic">' + ART.icon(s.k, false) + '</div><div class="lbl">' + a.name + spk(a.name, a.name, 0.7) + '</div></div><div class="card"><div class="pic">' + ART.icon(s.k, true) + '</div><div class="lbl baby">' + a.baby + spk(a.baby, a.baby, 0.7) + "</div></div></div></div>"
          + '<div class="text-panel"><h3>Interactive Questions</h3>' + qs + '<div class="row" style="margin-top:12px"><span class="chip">' + I.star + ' <span class="qs">0</span> of 3 stars</span></div></div></div>'
          + '<div class="act-box"><h3>Activity</h3><p class="instr">' + esc(s.activity) + "</p>" + act + "</div>";
      },
      mount(el) {
        let got = 0; const qsEl = $(".qs", el);
        $$(".qbox", el).forEach((box) => {
          box.addEventListener("click", (e) => {
            const b = e.target.closest(".opt"); if (!b || b.disabled) return;
            const fb = $(".fb", box);
            if (b.dataset.ok === "1") {
              b.classList.add("good"); $$(".opt", box).forEach((o) => (o.disabled = true));
              fb.className = "fb good"; fb.textContent = "Yes! Great job!"; Snd.fx("good"); Voice.say("Yes! Great job!");
              const key = "q-" + s.n + "-" + box.dataset.q;
              if (!S.stars[key]) got++; award(key, 1); qsEl.textContent = Math.max(got, $$(".qbox", el).filter((x) => S.stars["q-" + s.n + "-" + x.dataset.q]).length);
            } else { b.classList.add("bad"); b.disabled = true; fb.className = "fb bad"; fb.textContent = "Nice try! Try again."; Snd.fx("oops"); }
          });
          if (S.stars["q-" + s.n + "-" + box.dataset.q]) { /* earlier star */ }
        });
        qsEl.textContent = $$(".qbox", el).filter((x) => S.stars["q-" + s.n + "-" + x.dataset.q]).length;
        const act = $(".act-box", el), t = s.act.type;
        if (t === "tapcount") tapCount(act, { total: 3, key: "act-" + s.n, done: "There are 3 lion cubs!", miss: "Tap a lion cub to count it." });
        else if (t === "findelephants") tapCount(act, { total: 3, key: "act-" + s.n, done: "You found 3 elephants!", miss: "Keep looking for elephants!" });
        else if (t === "bananas") tapCount(act, { total: 5, key: "act-" + s.n, done: "There are 5 bananas. Well done!", miss: "Tap a banana to count it.", numbers: true });
        else if (t === "hide") hideGame(act, s.act.who);
        else if (t === "maze") mazeGame(act);
        else if (t === "colour") colourWidget(act, { animals: ["zebra"], palette: ["#222222", "#FFFFFF"] });
        else if (t === "match") {
          const opts = shuffle([s.act.baby].concat(s.act.others)), box = $("[data-match]", act), fb = $(".fb", act);
          box.innerHTML = opts.map((k) => '<button class="opt pic" data-k="' + k + '"><span class="p">' + ART.icon(k, true) + "</span><b>" + by[k].baby + "</b></button>").join("");
          box.addEventListener("click", (e) => {
            const b = e.target.closest(".opt"); if (!b || b.disabled) return;
            if (b.dataset.k === s.act.baby) { b.classList.add("good"); $$(".opt", box).forEach((o) => (o.disabled = true)); fb.className = "fb good"; fb.textContent = "Yes! That is the " + by[s.act.adult].name.toLowerCase() + "'s " + by[s.act.adult].baby.toLowerCase() + "!"; award("act-" + s.n, 1); Snd.fx("cheer"); confetti(); Voice.say(fb.textContent); }
            else { b.classList.add("bad"); b.disabled = true; fb.className = "fb bad"; fb.textContent = "Not this one. Look at the picture and try again!"; Snd.fx("oops"); }
          });
        } else if (t === "heights") {
          const fr = $(".frame", act), fb = $(".fb", act);
          fr.addEventListener("click", (e) => {
            const g = e.target.closest(".hit"); if (!g) return;
            const k = g.dataset.hit;
            if (k === "giraffe") { g.classList.add("found"); fb.className = "fb good"; fb.textContent = "Yes! Giraffes are the tallest land animals!"; award("act-" + s.n, 1); Snd.fx("cheer"); confetti(); Voice.say(fb.textContent); }
            else { fb.className = "fb"; fb.textContent = "That is the " + by[k].name.toLowerCase() + ". The giraffe is taller. Look higher!"; Voice.say(by[k].name, { rate: 0.8 }); Snd.fx("tap"); }
          });
          fr.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".hit")) { e.preventDefault(); e.target.closest(".hit").dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
        }
      }
    });
  });

  /* charts */
  add({
    id: "chart-babies", title: "Baby Animals Chart", sec: "Learning Charts",
    html() {
      return '<div class="pg-head"><span class="kicker coral">Chart 1</span><h2>Baby Animals Learning Chart</h2><p class="lead">Tap a speaker to hear each name.</p></div><div class="grid g-wide">'
        + ANIMALS.map((a) => '<div class="card"><div class="pair"><div><div class="pic">' + ART.icon(a.k, false) + '</div></div><div><div class="pic">' + ART.icon(a.k, true) + '</div></div>'
          + '<div class="lbl">' + a.name + spk(a.name, a.name, 0.7) + '</div><div class="lbl baby">' + a.baby + spk(a.baby, "baby " + a.name, 0.7) + "</div></div></div>").join("") + "</div>";
    }
  });
  const HOMETXT = {
    lion: "Lions live in the grassland.", elephant: "Elephants live in forests and grasslands.", tiger: "Tigers live in the forest.", zebra: "Zebras live in the grassland.", fox: "Foxes make their home in a den.",
    bear: "Bears live in forests or mountain habitats.", monkey: "Monkeys live in trees and forests.", giraffe: "Giraffes live in grassland and woodland.", deer: "Deer live in forests and grasslands.", wolf: "Wolves live in dens and wilderness habitats."
  };
  const CHARTHOME = { lion: "Grassland", elephant: "Forest and grassland", tiger: "Forest", zebra: "Grassland", fox: "Den", bear: "Forest or mountain habitat", monkey: "Trees and forests", giraffe: "Grassland and woodland", deer: "Forest and grassland", wolf: "Den and wilderness habitats" };
  const homeSceneSvg = (a, babyToo) => {
    const bg = a.k === "fox" || a.k === "wolf" ? "den" : a.scene;
    const bgk = a.k === "wolf" ? "night" : bg;
    return ART.scene(bgk, ART.place(a.k, { x: 280, y: 470, s: 1.25 }) + (babyToo ? ART.place(a.k, { x: 560, y: 474, s: 0.7, baby: true, flip: true }) : ""), a.name + " in its home");
  };
  add({
    id: "chart-homes", title: "Animal Homes Chart", sec: "Learning Charts",
    html() {
      return '<div class="pg-head"><span class="kicker leaf">Chart 2</span><h2>Animal Homes Chart</h2><p class="lead">Every animal has a home. Tap a speaker to hear about it.</p></div><div class="grid g-wide">'
        + ANIMALS.map((a) => '<div class="card"><div class="pic wide">' + homeSceneSvg(a, true) + "</div><h4>" + a.name + ': <span style="color:var(--leaf-deep)">' + esc(CHARTHOME[a.k]) + "</span></h4><p>" + esc(HOMETXT[a.k]) + '</p><div class="row">' + spk(a.name + ". Home: " + CHARTHOME[a.k] + ". " + HOMETXT[a.k], a.name + "'s home", 0.85) + "</div></div>").join("") + "</div>";
    }
  });
  add({
    id: "chart-sounds", title: "Animal Sounds Chart", sec: "Learning Charts",
    html() {
      return '<div class="pg-head"><span class="kicker sun">Chart 3</span><h2>Animal Sounds Chart</h2><p class="lead">Tap Sound to hear the sound word.</p></div>'
        + '<p class="note sound-note" style="margin-bottom:14px">These buttons say the sound words out loud with a computer voice. They are not real animal recordings.</p><div class="grid g-two">'
        + ANIMALS.map((a) => '<div class="card"><div class="pic">' + ART.icon(a.k, false) + "</div><h4>" + a.name + '</h4><p style="font-weight:800;font-size:1.25rem;color:var(--coral-deep)">' + esc(a.k === "giraffe" ? "Usually quiet; makes some soft sounds" : a.k === "deer" ? "Bleat (varies by species)" : a.sound) + '</p><div class="row">' + spk(a.name, a.name, 0.7) + snd(a.k) + "</div></div>").join("") + "</div>";
    }
  });

  /* game 1 and 2 */
  add({
    id: "game-babies", title: "Game 1: Match the Baby", sec: "Games",
    html() { return '<div class="pg-head"><span class="kicker">Game 1</span><h2>Match the Baby Animal</h2><p class="lead">Match each adult animal with its baby. Tap an animal, then tap its baby. Then press Check.</p></div><div class="game"></div>'; },
    mount(el) {
      matchGame($(".game", el), {
        key: "g1", leftTitle: "Adult animals", rightTitle: "Baby animals", speak: true,
        left: ANIMALS.map((a) => ({ id: a.k, say: a.name, html: '<span class="pic">' + ART.icon(a.k, false) + '</span><span class="nm">' + a.name + "</span>" })),
        right: ANIMALS.map((a) => ({ id: a.k, say: a.baby, html: '<span class="pic">' + ART.icon(a.k, true) + '</span><span class="nm">' + a.baby + "</span>" })),
        ok: (l, r) => l.id === r.id,
        hint: (l, r) => (by[l.id].baby === by[r.id].baby ? "It is a " + by[l.id].baby.toLowerCase() + ", but look closely at the picture." : "")
      });
    }
  });
  add({
    id: "game-homes", title: "Game 2: Match the Home", sec: "Games",
    html() { return '<div class="pg-head"><span class="kicker leaf">Game 2</span><h2>Match the Animal to Its Home</h2><p class="lead">Tap an animal, then tap its home. Then press Check.</p></div><div class="game"></div>'; },
    mount(el) {
      matchGame($(".game", el), {
        key: "g2", leftTitle: "Animals", rightTitle: "Homes", speak: true,
        left: ANIMALS.map((a) => ({ id: a.k, home: CHARTHOME[a.k], say: a.name, html: '<span class="pic">' + ART.icon(a.k, false) + '</span><span class="nm">' + a.name + "</span>" })),
        right: ANIMALS.map((a) => ({ id: a.k, home: CHARTHOME[a.k], say: CHARTHOME[a.k], html: '<span class="pic wide">' + ART.scene(a.k === "wolf" ? "night" : a.k === "fox" ? "den" : a.scene, "", CHARTHOME[a.k]) + '</span><span class="nm">' + esc(CHARTHOME[a.k]) + "</span>" })),
        ok: (l, r) => l.home === r.home,
        hint: () => "Think about where the animal lives."
      });
    }
  });

  /* game 3 counting */
  add({
    id: "game-count", title: "Game 3: Let's Count!", sec: "Games",
    html() { return '<div class="pg-head"><span class="kicker coral">Game 3</span><h2>Let\'s Count!</h2><p class="lead">Count the animals. Tap the right number.</p></div><div class="game text-panel"></div>'; },
    mount(el) {
      const box = $(".game", el); let i = 0, score = 0, first = true, res = [];
      function round() {
        const c = COUNTS[i];
        const dots = '<div class="prog-dots" aria-hidden="true">' + COUNTS.map((_, j) => '<i class="' + (j === i ? "cur" : res[j] === 1 ? "ok" : res[j] === 0 ? "no" : "") + '"></i>').join("") + "</div>";
        box.innerHTML = dots + '<div class="frame" style="margin:12px 0">' + ART.countScene(c.k, c.n) + '</div><div class="row"><div class="quiz-q" style="font-size:1.8rem">Count the ' + c.plural + "!</div>" + spk("Count the " + c.plural, "the question", 0.85) + "</div>"
          + '<div class="opts" style="margin:12px 0">' + [1, 2, 3, 4, 5, 6].map((n) => '<button class="opt num" data-n="' + n + '">' + n + "</button>").join("") + '</div><div class="fb" role="status" aria-live="polite"></div><div class="row"><button class="ibtn leaf nxt" hidden>' + I.next + "<b>Next</b></button></div>";
        first = true;
        $$(".opt", box).forEach((b) => b.addEventListener("click", () => {
          if (+b.dataset.n === c.n) {
            b.classList.add("good"); $$(".opt", box).forEach((o) => (o.disabled = true));
            const fb = $(".fb", box); fb.className = "fb good"; fb.textContent = "Yes! There are " + c.n + " " + c.plural + "!"; Snd.fx("good"); Voice.say(fb.textContent);
            if (first) score++; res[i] = first ? 1 : 0;
            const nx = $(".nxt", box); nx.hidden = false; nx.querySelector("b").textContent = i === COUNTS.length - 1 ? "See my stars" : "Next";
            nx.addEventListener("click", () => { i++; i < COUNTS.length ? round() : finish(); });
          } else { first = false; b.classList.add("bad"); b.disabled = true; const fb = $(".fb", box); fb.className = "fb bad"; fb.textContent = "Nice try! Count again, slowly."; Snd.fx("oops"); }
        }));
      }
      function finish() {
        const st = score >= 5 ? 3 : score >= 3 ? 2 : 1; award("g3", st); Snd.fx("cheer"); if (score >= 4) confetti();
        box.innerHTML = '<div class="result-box"><div class="bigscore">' + score + " / " + COUNTS.length + "</div>" + starsHtml(st, 3) + "<h3>" + (score === 5 ? "Perfect counting!" : "Great counting!") + '</h3><div class="row"><button class="ibtn sun" data-again>' + I.replay + "<b>Play again</b></button></div></div>";
        $("[data-again]", box).addEventListener("click", () => { i = 0; score = 0; res = []; round(); });
      }
      round();
    }
  });

  /* game 4 riddles */
  add({
    id: "game-riddles", title: "Game 4: Who Am I?", sec: "Games",
    html() { return '<div class="pg-head"><span class="kicker grape" style="background:var(--grape)">Game 4</span><h2>Who Am I?</h2><p class="lead">Listen to the riddle. Tap the right animal.</p></div><div class="game text-panel"></div>'; },
    mount(el) {
      const box = $(".game", el); let i = 0, score = 0, first = true, res = [];
      function round() {
        const r = RIDDLES[i];
        const dots = '<div class="prog-dots" aria-hidden="true">' + RIDDLES.map((_, j) => '<i class="' + (j === i ? "cur" : res[j] === 1 ? "ok" : res[j] === 0 ? "no" : "") + '"></i>').join("") + "</div>";
        box.innerHTML = dots + '<div class="row" style="margin:14px 0"><div class="quiz-q">Riddle ' + (i + 1) + ": " + esc(r.t) + "</div>" + spk(r.t, "the riddle", 0.85) + "</div>"
          + '<div class="opts" style="justify-content:center">' + shuffle(r.opts).map((k) => '<button class="opt pic" data-k="' + k + '"><span class="p">' + ART.icon(k, false) + "</span><b>" + by[k].name + "</b></button>").join("") + '</div><div class="fb" role="status" aria-live="polite" style="text-align:center;margin-top:10px"></div><div class="row" style="justify-content:center"><button class="ibtn leaf nxt" hidden>' + I.next + "<b>Next</b></button></div>";
        first = true;
        $$(".opt", box).forEach((b) => b.addEventListener("click", () => {
          const fb = $(".fb", box);
          if (b.dataset.k === r.a) {
            b.classList.add("good"); $$(".opt", box).forEach((o) => (o.disabled = true));
            fb.className = "fb good"; fb.textContent = "Yes! I am a " + by[r.a].name.toLowerCase() + "!"; Snd.fx("good"); Voice.say(fb.textContent);
            if (first) score++; res[i] = first ? 1 : 0;
            const nx = $(".nxt", box); nx.hidden = false; nx.querySelector("b").textContent = i === RIDDLES.length - 1 ? "See my stars" : "Next";
            nx.addEventListener("click", () => { i++; i < RIDDLES.length ? round() : finish(); });
          } else { first = false; b.classList.add("bad"); b.disabled = true; fb.className = "fb bad"; fb.textContent = "Not quite. Listen again and try!"; Snd.fx("oops"); }
        }));
        setTimeout(() => { if (box.isConnected && i === RIDDLES.indexOf(r) && S.auto) Voice.say(r.t); }, 300);
      }
      function finish() {
        const st = score >= 5 ? 3 : score >= 3 ? 2 : 1; award("g4", st); Snd.fx("cheer"); if (score >= 4) confetti();
        box.innerHTML = '<div class="result-box"><div class="bigscore">' + score + " / " + RIDDLES.length + "</div>" + starsHtml(st, 3) + "<h3>" + (score === 5 ? "You know your animals!" : "Well done, explorer!") + '</h3><div class="row"><button class="ibtn sun" data-again>' + I.replay + "<b>Play again</b></button></div></div>";
        $("[data-again]", box).addEventListener("click", () => { i = 0; score = 0; res = []; round(); });
      }
      round();
    }
  });

  /* colouring */
  add({
    id: "colouring", title: "Colouring Fun", sec: "Activities",
    html() {
      return '<div class="pg-head"><span class="kicker coral">Colouring Fun</span><h2>Colouring Fun</h2><p class="lead">Pick a picture. Pick a colour. Tap a part of the picture to colour it.</p></div>'
        + '<div class="colour-sheet stack"><div class="tabs"></div><div class="print-title"></div><div class="colour-title"></div><div class="colour-box"></div><div class="palette"></div><div class="row"><button class="ibtn leaf" data-act="print">' + I.print + "<b>Print this page</b></button></div></div>";
    },
    mount(el) { colourWidget(el, { animals: ["lion", "elephant", "tiger", "zebra", "monkey", "giraffe"] }); }
  });

  /* find the difference */
  add({
    id: "difference", title: "Find the Difference", sec: "Activities",
    html() {
      return '<div class="pg-head"><span class="kicker">Find the Difference</span><h2>Find the Difference</h2><p class="lead">Look at the two lion family pictures. Tap the 5 things that are different.</p></div>'
        + '<div class="diff-wrap"><div class="frame" data-p="a"><span class="lbl">Picture A</span>' + ART.diffScene("a") + '</div><div class="frame" data-p="b"><span class="lbl">Picture B</span>' + ART.diffScene("b") + "</div></div>"
        + '<div class="counter" style="margin-top:14px"><span>Found: <span class="num">0</span> of 5</span><span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div><div class="fb" role="status" aria-live="polite"></div><div class="row" style="margin-top:8px"><button class="ibtn ghost" data-act="reset">' + I.replay + "<b>Start again</b></button></div>";
    },
    mount(el) {
      let found = new Set(); const fb = $(".fb", el), num = $(".num", el), dots = $$(".dots i", el);
      const svgNS = "http://www.w3.org/2000/svg";
      function upd() { num.textContent = found.size; dots.forEach((d, i) => d.classList.toggle("on", i < found.size)); }
      $$(".diff-wrap .frame", el).forEach((fr) => fr.addEventListener("click", (e) => {
        const svg = $("svg", fr), r = svg.getBoundingClientRect();
        /* the picture is drawn with "slice" so map the click through the real aspect ratio */
        const vbW = 800, vbH = 500, sc = Math.max(r.width / vbW, r.height / vbH), offX = (r.width - vbW * sc) / 2, offY = (r.height - vbH * sc) / 2;
        const x = (e.clientX - r.left - offX) / sc, y = (e.clientY - r.top - offY) / sc;
        let hit = -1; ART.DIFFS.forEach(([dx, dy], i) => { if (Math.hypot(x - dx, y - dy) < 52) hit = i; });
        if (hit < 0) { fb.className = "fb"; fb.textContent = "Not a difference. Keep looking!"; Snd.fx("oops"); return; }
        if (found.has(hit)) return;
        found.add(hit); upd(); Snd.fx("good");
        $$(".diff-wrap svg", el).forEach((s) => { const c = document.createElementNS(svgNS, "circle"); c.setAttribute("cx", ART.DIFFS[hit][0]); c.setAttribute("cy", ART.DIFFS[hit][1]); c.setAttribute("r", 44); c.setAttribute("class", "mark"); s.appendChild(c); });
        fb.className = "fb good"; fb.textContent = "You found one!";
        if (found.size === 5) { fb.textContent = "You found all 5 differences! Hooray!"; award("diff", 3); Snd.fx("cheer"); confetti(); Voice.say("You found all five differences! Hooray!"); }
      }));
      $('[data-act="reset"]', el).addEventListener("click", () => { found = new Set(); $$(".mark", el).forEach((m) => m.remove()); upd(); fb.textContent = ""; });
    }
  });

  /* maze */
  add({
    id: "maze", title: "Simple Maze Game", sec: "Activities",
    html() { return '<div class="pg-head"><span class="kicker leaf">Maze Game</span><h2>Help Bobby Find His Mother</h2><p class="lead">Use the arrow buttons, or drag Bobby along the path, to reach his mother.</p></div>' + mazeHtml(); },
    mount(el) { mazeGame(el); }
  });

  /* quiz */
  add({
    id: "quiz", title: "My Wild Animal Quiz", sec: "Quiz",
    html() { return '<div class="pg-head"><span class="kicker coral">Quiz</span><h2>My Wild Animal Quiz</h2></div><div class="game text-panel"></div>'; },
    mount(el) {
      const box = $(".game", el); let i = 0, score = 0, ans = [];
      const L = ["A", "B", "C"];
      function q() {
        const Q = QUIZ[i];
        const dots = '<div class="prog-dots" aria-hidden="true">' + QUIZ.map((_, j) => '<i class="' + (j === i ? "cur" : ans[j] === 1 ? "ok" : ans[j] === 0 ? "no" : "") + '"></i>').join("") + "</div>";
        box.innerHTML = dots + '<p style="margin:12px 0 4px;font-weight:800;color:var(--ink-soft)">Question ' + (i + 1) + " of " + QUIZ.length + '</p><div class="row"><div class="quiz-q">' + esc(Q.q) + "</div>" + spk(Q.q + " " + Q.o.map((o, j) => L[j] + ". " + o).join(". "), "the question", 0.85) + "</div>"
          + '<div class="quiz-opts">' + Q.o.map((o, j) => '<button class="opt" data-j="' + j + '"><span class="let">' + L[j] + "</span>" + esc(o) + "</button>").join("") + '</div><div class="fb" role="status" aria-live="polite" style="margin-top:12px"></div><div class="row"><button class="ibtn leaf nxt" hidden>' + I.next + "<b>Next</b></button></div>";
        $$(".opt", box).forEach((b) => b.addEventListener("click", () => {
          const j = +b.dataset.j, ok = j === Q.a, fb = $(".fb", box);
          $$(".opt", box).forEach((o) => (o.disabled = true));
          b.classList.add(ok ? "good" : "bad");
          if (!ok) $$(".opt", box)[Q.a].classList.add("good");
          if (ok) { score++; fb.className = "fb good"; fb.textContent = "Correct! Well done!"; Snd.fx("good"); } else { fb.className = "fb bad"; fb.textContent = "Not this time. The answer is " + L[Q.a] + ": " + Q.o[Q.a] + "."; Snd.fx("oops"); }
          Voice.say(ok ? "Correct! Well done!" : "Not this time. The answer is " + Q.o[Q.a]);
          ans[i] = ok ? 1 : 0;
          const nx = $(".nxt", box); nx.hidden = false; nx.querySelector("b").textContent = i === QUIZ.length - 1 ? "See my score" : "Next question";
          nx.addEventListener("click", () => { i++; i < QUIZ.length ? q() : fin(); });
        }));
      }
      function fin() {
        const st = score >= 9 ? 3 : score >= 6 ? 2 : score >= 1 ? 1 : 0;
        award("quiz", st); if (score >= 6) { Snd.fx("cheer"); confetti(); } else Snd.fx("good");
        const msg = score === 10 ? "Perfect! You are a wild animal expert!" : score >= 8 ? "Wonderful! You know so much about wild animals!" : score >= 6 ? "Great job, little explorer!" : score >= 3 ? "Good try! Practise a little more and try again." : "Keep exploring! Read the stories again and try once more.";
        box.innerHTML = '<div class="result-box"><p style="font-weight:800">My score</p><div class="bigscore">' + score + " / 10</div>" + starsHtml(st, 3) + "<h3>" + msg + '</h3><div class="row"><button class="ibtn sun" data-again>' + I.replay + "<b>Try again</b></button>" + spk(msg + " You got " + score + " out of 10.", "my result", 0.85) + "</div></div>"
          + '<h3 style="margin:18px 0 8px">Quiz Answer Key</h3><div style="overflow-x:auto"><table class="keytable"><thead><tr><th>#</th><th>Answer</th><th>My answer</th></tr></thead><tbody>'
          + QUIZ_KEY.map((k, j) => "<tr><td>" + (j + 1) + "</td><td>" + esc(k) + '</td><td><span class="pill-ok" style="' + (ans[j] ? "" : "background:#FFE1DC;border-color:#D9503F;color:#8c2a1c") + '">' + (ans[j] ? "Correct" : "Try again") + "</span></td></tr>").join("") + "</tbody></table></div>";
        $("[data-again]", box).addEventListener("click", () => { i = 0; score = 0; ans = []; q(); });
      }
      q();
    }
  });

  /* word book (two pages of ten) */
  function wordPic(w) {
    const [, , p] = w;
    if (p.startsWith("scene:")) return ART.scene(p.slice(6), "", w[0]);
    const [k, b] = p.split(":");
    return ART.icon(k, b === "baby");
  }
  [0, 1].forEach((n) => add({
    id: "words-" + (n + 1), title: "Word Book " + (n + 1), sec: "Word Book",
    html() {
      return '<div class="pg-head"><span class="kicker sun">My Wild Animal Word Book</span><h2>Word Book: ' + (n ? "Words 11 to 20" : "Words 1 to 10") + "</h2><p class=\"lead\">Tap the speaker to hear the word and what it means.</p></div><div class=\"grid g-wide\">"
        + WORDS.slice(n * 10, n * 10 + 10).map((w, i) => '<div class="word"><div class="pic">' + wordPic(w) + '</div><div><h4>' + (n * 10 + i + 1) + ". " + w[0] + "</h4><p>" + esc(w[1]) + '</p><div class="row">' + spk(w[0], w[0], 0.65) + spk(w[0] + ". " + w[1], "the meaning of " + w[0], 0.85) + "</div></div></div>").join("") + "</div>";
    }
  }));

  /* certificate */
  add({
    id: "certificate", title: "My Certificate", sec: "Finish",
    html() {
      return '<div class="cert-sheet"><div class="pg-head"><span class="kicker leaf">Well done!</span><h2>My Certificate</h2></div>'
        + '<div class="cert-form"><label for="childName">Child\'s name<input id="childName" type="text" maxlength="40" autocomplete="off" placeholder="Type a name"></label><label for="certDate">Date<input id="certDate" type="date"></label><button class="ibtn leaf" data-act="print">' + I.print + "<b>Print Certificate</b></button></div>"
        + '<div class="cert"><div class="border-row" aria-hidden="true">' + ANIMALS.map((a) => '<span class="a">' + ART.icon(a.k, false) + "</span>").join("") + "</div>"
        + "<h2>" + CERT.title + '</h2><p class="presented">' + CERT.presented + '</p><div class="nm" id="certName"></div><p class="for">' + CERT.for + '</p><p class="dt">Date: <span id="certDt">______________________</span></p><p class="cg">' + CERT.congrats + '</p><p class="by">' + esc(CREDIT) + '</p>'
        + '<div class="border-row" aria-hidden="true">' + ANIMALS.map((a) => '<span class="a">' + ART.icon(a.k, true) + "</span>").join("") + "</div></div></div>";
    },
    mount(el) {
      const inp = $("#childName", el), dt = $("#certDate", el), nm = $("#certName", el), dd = $("#certDt", el);
      inp.value = S.name || ""; nm.textContent = S.name || "";
      dt.value = store.get("date", "") || "";
      function upd() { nm.textContent = inp.value.trim(); S.name = inp.value; store.set("name", S.name); store.set("date", dt.value); dd.textContent = dt.value ? new Date(dt.value + "T00:00:00").toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "______________________"; }
      inp.addEventListener("input", upd); dt.addEventListener("input", upd); upd();
      $('[data-act="print"]', el).addEventListener("click", () => { if (!inp.value.trim()) { toast("Please type the child's name first."); inp.focus(); return; } printSheet("cert"); });
    }
  });

  /* protect wildlife */
  const PROTECT_ART = [
    () => ART.scene("meadow", ART.place("deer", { x: 270, y: 470, s: 1.3 }) + ART.place("deer", { x: 540, y: 474, s: 0.75, baby: true, flip: true }) + '<g transform="translate(400 150) scale(5)"><path fill="#FF5C7A" d="M12 21s-8-5.2-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.8-8 11-8 11z" transform="translate(-12 -12)"/></g>', "Deer and a fawn with a heart"),
    () => ART.scene("meadow", ART.butterfly(260, 200, 2.2, "#FF8FB1", "#FFD84A") + ART.butterfly(520, 150, 1.8, "#B98CFF", "#4CC3F2") + ART.bird(660, 250, 1.6) + ART.bush(150, 450, 1.6, "#3E9E4E", "#4FB35C") + ART.tufts(14, 440, 495, "#3F8F43", 81, 1.6), "Flowers, butterflies and a bird in nature"),
    () => ART.scene("forest", ART.place("fox", { x: 250, y: 470, s: 1.2 }) + ART.place("fox", { x: 480, y: 474, s: 0.7, baby: true, flip: true }) + '<g transform="translate(640 470)"><path d="M-40 -80 h80 l-8 80 h-64z" fill="#4C8EDB" stroke="#2F5F9E" stroke-width="4" stroke-linejoin="round"/><rect x="-48" y="-94" width="96" height="16" rx="6" fill="#2F5F9E"/><path d="M-12 -50 v34 M0 -50 v34 M12 -50 v34" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>', "Foxes in a clean forest with a bin"),
    () => ART.scene("savanna", ART.place("giraffe", { x: 220, y: 470, s: 1.15 }) + ART.place("giraffe", { x: 470, y: 474, s: 0.8, baby: true, flip: true }) + ART.place("zebra", { x: 680, y: 470, s: 0.7 }), "Giraffes and a zebra living peacefully"),
    () => ART.scene("meadow", ART.place("lion", { x: 130, y: 470, s: 0.75 }) + ART.place("elephant", { x: 330, y: 474, s: 0.8 }) + ART.place("deer", { x: 520, y: 470, s: 0.75, baby: true }) + ART.place("tiger", { x: 680, y: 474, s: 0.75 }), "Wild animals together in their home")
  ];
  add({
    id: "protect", title: "Love and Protect Wildlife", sec: "Finish",
    html() {
      return '<div class="pg-head"><span class="kicker leaf">Our Wild World</span><h2>Love and Protect Wildlife</h2></div><div class="protect">'
        + PROTECT.map((t, i) => '<div class="card"><div class="pic wide">' + PROTECT_ART[i]() + '</div><div class="t">' + t + " " + spk(t, t, 0.85) + "</div></div>").join("") + "</div>";
    }
  });

  /* goodbye */
  add({
    id: "goodbye", title: "Goodbye", sec: "Finish",
    html() {
      return '<div class="pg-head"><span class="kicker coral">The End</span><h2>See you soon!</h2></div><div class="split"><div class="stack"><div class="frame">'
        + ART.scene("meadow", ART.place("lion", { x: 120, y: 470, s: 0.62 }) + ART.place("elephant", { x: 290, y: 474, s: 0.66 }) + ART.place("giraffe", { x: 470, y: 478, s: 0.62 }) + ART.place("zebra", { x: 620, y: 472, s: 0.6 }) + ART.place("monkey", { x: 740, y: 470, s: 0.55, baby: true }), "Animal friends waving goodbye") + "</div>"
        + '<div class="chip" style="align-self:flex-start">' + I.star + ' <span id="finalStars">0</span> stars collected</div></div>'
        + '<div class="text-panel story-text goodbye">' + readBar() + GOODBYE.map((p) => '<p class="para">' + esc(p) + "</p>").join("") + '<p class="credit" style="font-size:1.1rem;font-weight:800;color:var(--grape-deep)">' + esc(CREDIT) + '</p><div class="row" style="margin-top:12px"><button class="ibtn leaf" data-nav="0">' + I.home + "<b>Read again</b></button><button class=\"ibtn sun\" data-nav=\"certificate\">" + I.star + "<b>My certificate</b></button></div></div></div>";
    },
    mount(el) { makeReader(el, ".para", el); $("#finalStars", el).textContent = totalStars(); Snd.fx("cheer"); confetti(); award("finish", 1); }
  });

  /* ---------- navigation ---------- */
  let cur = -1, pend = null;
  function settle() { if (pend) { clearTimeout(pend.t); pend.fn(); pend = null; } }
  const stage = $("#stage");
  function buildPage(i) {
    const p = PAGES[i], el = document.createElement("section");
    el.className = "page"; el.setAttribute("aria-label", p.title); el.innerHTML = p.html();
    if (p.mount) p.mount(el);
    return el;
  }
  function go(i, instant) {
    i = Math.max(0, Math.min(PAGES.length - 1, i));
    settle();
    if (i === cur) return;
    Voice.stop();
    const dir = i > cur ? 1 : -1, old = $(".page", stage), neu = buildPage(i);
    stage.appendChild(neu);
    if (old && !instant) {
      if (dir > 0) { old.classList.add("anim", "turn-out"); neu.classList.add("under"); }
      else { old.classList.add("anim", "under"); neu.classList.add("turn-in"); }
      Snd.fx("flip");
      const fn = () => { old.remove(); neu.classList.remove("turn-in", "under"); };
      pend = { fn, t: setTimeout(() => { pend = null; fn(); }, reduceMotion() ? 300 : 780) };
    } else if (old) old.remove();
    cur = i; S.visited[PAGES[i].id] = 1; store.set("visited", S.visited);
    try { if (location.hash.slice(1) !== PAGES[i].id) history.replaceState(null, "", "#" + PAGES[i].id); } catch (e) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: "auto" });
    updateTop(); updateBottom();
    const nb = $("#nextBtn"); if (nb) nb.setAttribute("aria-label", i === PAGES.length - 1 ? "Back to the cover" : "Next page");
  }
  function updateBottom() {
    const p = PAGES[cur];
    $("#where").innerHTML = esc(p.title) + "<small>Page " + (cur + 1) + " of " + PAGES.length + " · " + esc(p.sec) + "</small>";
    $("#prevBtn").disabled = cur === 0;
    $("#nextBtn").disabled = cur === PAGES.length - 1;
  }
  function updateTop(pop) {
    $("#starCount").textContent = totalStars();
    const seen = Object.keys(S.visited).length;
    $("#prog").style.width = Math.round((seen / PAGES.length) * 100) + "%";
    $("#progWrap").setAttribute("aria-valuenow", Math.round((seen / PAGES.length) * 100));
    if (pop) { const c = $("#starChip"); c.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 350 }); }
  }
  function openMenu() {
    const d = $("#drawer"); let last = "", h = "";
    PAGES.forEach((p, i) => { if (p.sec !== last) { h += '<div class="sec">' + esc(p.sec) + "</div>"; last = p.sec; } h += '<button class="pg' + (i === cur ? " cur" : "") + '" data-go="' + i + '"><span class="n">' + (i + 1) + "</span><span>" + esc(p.title) + '</span><span class="v">' + (S.visited[p.id] ? "✓" : "") + "</span></button>"; });
    d.innerHTML = '<div class="sheet" role="dialog" aria-label="Contents and settings"><div class="row" style="justify-content:space-between"><h3>Contents</h3><button class="ibtn ghost sm" id="closeMenu" aria-label="Close">✕</button></div>'
      + '<div class="settings"><label class="row" for="autoRead" style="gap:10px;font-weight:800"><input type="checkbox" id="autoRead" style="width:28px;height:28px;accent-color:#8A5BD8"' + (S.auto ? " checked" : "") + '> Read stories aloud automatically</label>'
      + '<div class="row"><button class="ibtn ghost sm" id="resetProg">Reset my stars and progress</button></div></div>' + h + "</div>";
    d.hidden = false; $("#closeMenu", d).focus();
  }
  function closeMenu() { $("#drawer").hidden = true; }

  /* ---------- wiring ---------- */
  document.addEventListener("click", (e) => {
    const say = e.target.closest("[data-say]");
    if (say) { Snd.ensure(); Voice.say(say.dataset.say, { rate: parseFloat(say.dataset.rate) || 0.85 }); return; }
    const sd = e.target.closest("[data-sound]");
    if (sd) { Snd.ensure(); const a = by[sd.dataset.sound]; Voice.say(a.say, { rate: 0.9, pitch: a.pitch }); return; }
    const nav = e.target.closest("[data-nav]");
    if (nav) { const v = nav.dataset.nav; go(/^\d+$/.test(v) ? +v : PAGES.findIndex((p) => p.id === v)); return; }
    const g = e.target.closest("[data-go]");
    if (g) { closeMenu(); go(+g.dataset.go); return; }
    if (e.target.id === "drawer") closeMenu();
  });
  $("#drawer").addEventListener("change", (e) => { if (e.target.id === "autoRead") { S.auto = e.target.checked; store.set("auto", S.auto); } });
  $("#drawer").addEventListener("click", (e) => {
    if (e.target.id === "closeMenu") closeMenu();
    if (e.target.id === "resetProg") { S.stars = {}; S.visited = {}; store.set("stars", {}); store.set("visited", {}); updateTop(); toast("Progress reset."); closeMenu(); }
  });
  $("#prevBtn").addEventListener("click", () => { Snd.ensure(); go(cur - 1); });
  $("#nextBtn").addEventListener("click", () => { Snd.ensure(); go(cur + 1); });
  $("#menuBtn").addEventListener("click", openMenu);
  $("#homeBtn").addEventListener("click", () => go(0));
  const muteBtn = $("#muteBtn"), vol = $("#vol");
  function paintAudio() { muteBtn.innerHTML = S.muted ? I.mute : I.music; muteBtn.setAttribute("aria-pressed", S.muted); muteBtn.setAttribute("aria-label", S.muted ? "Unmute music" : "Mute music"); $("#muteLab").textContent = S.muted ? "Music off" : "Music"; vol.value = S.vol; Snd.applyVol(); }
  muteBtn.addEventListener("click", () => { Snd.ensure(); S.muted = !S.muted; store.set("muted", S.muted); if (!S.muted) Snd.startMusic(); paintAudio(); });
  vol.addEventListener("input", () => { Snd.ensure(); S.vol = +vol.value; store.set("vol", S.vol); if (S.vol > 0 && S.muted) { S.muted = false; store.set("muted", false); } if (S.vol > 0) Snd.startMusic(); paintAudio(); });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, select, textarea, .maze-wrap") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!$("#drawer").hidden) { if (e.key === "Escape") closeMenu(); return; }
    if (e.key === "ArrowRight") go(cur + 1); else if (e.key === "ArrowLeft") go(cur - 1);
  });
  window.addEventListener("hashchange", () => { const i = PAGES.findIndex((p) => p.id === location.hash.slice(1)); if (i >= 0) go(i); });
  window.addEventListener("pagehide", () => Voice.stop());
  document.addEventListener("visibilitychange", () => { if (document.hidden) Voice.stop(); });

  /* start */
  ART.init(); paintAudio();
  const start = Math.max(0, PAGES.findIndex((p) => p.id === location.hash.slice(1)));
  go(start, true);
  window.__book = { PAGES, go, S, Voice, Snd, get cur() { return cur; } };
})();
