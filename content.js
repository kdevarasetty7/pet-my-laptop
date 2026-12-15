(() => {
  // Each letter is one pixel block; "." is empty. Animals face right.
  const ANIMALS = [
    { name: "fox", colors: { o: "#e8702a", w: "#fff4e0", k: "#2b1d16" }, art: [
      "............", "............", ".......o..o.", ".......oooo.", "ww.....okok.", "wwo....oowwk",
      ".oo....ooww.", "..oooooooo..", "..oooooooo..", "..oooooooo..", "..kk....kk..", "..kk....kk.."] },
    { name: "frog", colors: { g: "#5cb338", l: "#cdea7a", w: "#ffffff", k: "#14260d" }, art: [
      "............", "............", "............", "............", "......ww.ww.", "......wk.wk.",
      "..gggggggggg", ".ggggggkkkkk", "ggggggllllll", "ggggglllll..", "ggg.....gg..", "gggg....ggg."] },
    { name: "cat", colors: { c: "#6f7485", p: "#ff9db0", k: "#15161c", w: "#ffffff" }, art: [
      "............", "............", ".......c...c", "c......cp.pc", "c......ccccc", "c......ckcck",
      "c......ccpcc", "cccccccccww.", ".ccccccccc..", ".ccccccccc..", ".cc....cc...", ".ww....ww..."] },
    { name: "bunny", colors: { b: "#f1e6da", p: "#f4a3b5", k: "#2b2326" }, art: [
      ".......b..b.", ".......bp.bp", ".......bp.bp", ".......bp.bp", ".......bbbbb", ".......bkbbk",
      ".......bbbpb", "..bbbbbbbbb.", "bbbbbbbbbb..", "bbbbbbbbbb..", ".bbb...bb...", ".bbbb..bbb.."] },
    { name: "duck", colors: { y: "#ffd93d", o: "#f28c28", k: "#222222" }, art: [
      "............", "............", "............", ".......yyy..", ".......ykyoo", ".......yyyo.", "y.....yyy...", "yyyyyyyyy...", ".yyyyyyyy...", "..yyyyyy....", "...o..o.....", "...oo.oo...."] },
    { name: "panda", colors: { w: "#f7f7f2", k: "#222226" }, art: [
      "............", "............", "......kk..kk", "......kwwwwk", "......wkwwkw", "......wkwwkw", "..wwwwwwkkww", ".wwwkkwwwww.", "wwwwkkwwww..", ".wwwkkwwww..", ".kk....kk...", ".kkk...kkk.."] },
    { name: "penguin", colors: { k: "#26304a", w: "#ffffff", o: "#f59a23", e: "#000000" }, art: [
      "............", "....kkkk....", "...kkkkkk...", "...kkkwewo..", "...kkkwwwoo.", "...kkkwww...", "..kkkwwwww..", "..kkkwwwww..", "..kkkwwwww..", "...kkwwww...", "....kkkk....", "....oo.oo..."] },
    { name: "turtle", colors: { s: "#7a5230", t: "#a8763e", g: "#7ac74f", k: "#14260d" }, art: [
      "............", "............", "............", "............", "............", "...ssss.....", "..sttsts.ggg", ".ssttsttsgkg", "ssssssssssgg", "tttttttttt..", ".gg....gg...", ".gg....gg..."] },
    { name: "pig", colors: { p: "#f6a5b8", d: "#d9698a", k: "#2b1b20" }, art: [
      "............", "............", "............", ".......d..d.", ".......pppp.", ".......pkpkd", "d.....ppppdd", ".dpppppppp..", ".pppppppp...", ".pppppppp...", ".pp....pp...", ".dd....dd..."] },
    { name: "axolotl", colors: { a: "#ffb3c6", r: "#e8547c", k: "#2a1a22" }, art: [
      "............", "............", "............", "............", "............", "......r.r.r.", ".......aaaar", "......raakak", "a.....raaaaa", "aaaaaaaaaaa.", ".aaaaaaaaa..", "..a.a..a.a.."] },
  ];
  let SIZE = 48;
  const ASKS = ["pet me?", "pls pet me", "one pet?", "hi!! pets?", "i climbed all this way. pet?"];

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = `<style>
    .pet, .say, .heart { position: fixed; left: 0; top: 0; z-index: 2147483647; }
    .pet { padding: 0; border: 0; background: none; cursor: grab; touch-action: none; }
    canvas { width: 100%; height: 100%; image-rendering: pixelated; display: block; }
    .say { font: bold 13px monospace; color: #222; background: #fff; border: 2px solid #222;
           padding: 4px 8px; white-space: nowrap; pointer-events: none; }
    .heart { color: #e8334f; font-size: 20px; pointer-events: none; animation: up 1s ease-out forwards; }
    @keyframes up { to { translate: 0 -40px; opacity: 0; } }
    .editor { position: fixed; top: 8px; left: 50%; translate: -50%; z-index: 2147483647; background: #111; color: #fff;
              font: 13px monospace; padding: 8px 12px; border: 1px solid #888; width: max-content; max-width: 90vw; }
    .editor button { margin-left: 6px; }
    .box { position: fixed; border: 2px dashed #7dff7d; box-sizing: border-box; pointer-events: none; z-index: 2147483646; }
  </style>`;
  document.documentElement.appendChild(host);

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pets = [];

  function draw(canvas, animal, frame = 0) {
    const g = canvas.getContext("2d");
    g.clearRect(0, 0, 12, 12);
    animal.art.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === ".") return;
      g.fillStyle = animal.colors[ch];
      g.fillRect(y === 11 && frame ? x + (x < 6 ? 1 : -1) : x, y, 1, 1);
    }));
  }

  // Turn a distance around the window edge into a position and rotation.
  function place(s) {
    const w = document.documentElement.clientWidth - SIZE;
    const h = window.innerHeight - SIZE;
    const total = 2 * (w + h);
    s = ((s % total) + total) % total;
    if (s < w) return { x: s, y: h, angle: 0 };
    if (s < w + h) return { x: w, y: h - (s - w), angle: -90 };
    if (s < 2 * w + h) return { x: w - (s - w - h), y: 0, angle: 180 };
    return { x: 0, y: s - 2 * w - h, angle: 90 };
  }

  const G = 900;
  const maxX = () => document.documentElement.clientWidth - SIZE;
  const floorY = () => window.innerHeight - SIZE;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));

  // Page things the animals can stand on.
  let terrain = [];
  function marked() {
    return terrain.flatMap((t) => { try { return [...document.querySelectorAll(t)].slice(0, 1); } catch { return []; } });
  }
  function platforms() {
    let list = marked();
    if (!list.length) list = [...document.querySelectorAll("[data-ledge]")];
    if (!list.length) list = [...document.querySelectorAll("img,video,h1,h2,h3,button,input,table,pre,nav")];
    return list.filter((e) => {
      const r = e.getBoundingClientRect();
      return r.width >= 60 && r.height > 10 && r.top > SIZE && r.top < window.innerHeight - SIZE &&
        e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    });
  }

  function speak(pet, text, seconds) {
    pet.say.textContent = text;
    pet.say.hidden = false;
    pet.talk = seconds;
  }

  function love(pet) {
    for (let n = 0; n < 3; n++) {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.textContent = "♥";
      heart.style.transform = `translate(${pet.x + n * 16}px, ${pet.y}px)`;
      root.append(heart);
      setTimeout(() => heart.remove(), 1000);
    }
    speak(pet, "yay!! ♥", 1.5);
    chirp();
    chrome.storage.local.get({ total: 0 }, ({ total }) => chrome.storage.local.set({ total: total + 1 }));
  }

  function fly(pet, vx, vy) {
    Object.assign(pet, { mode: "air", vx, vy, on: null });
  }

  function jump(pet) {
    const list = platforms();
    const target = list[Math.floor(Math.random() * list.length)];
    if (!target) return;
    const r = target.getBoundingClientRect();
    const tx = clamp(r.left + Math.random() * r.width - SIZE / 2, 0, maxX());
    const ty = r.top - SIZE;
    const apex = Math.min(pet.y, ty) - 60;
    const vy = -Math.sqrt(2 * G * (pet.y - apex));
    const time = -vy / G + Math.sqrt((2 * (ty - apex)) / G);
    pet.dir = tx > pet.x ? 1 : -1;
    fly(pet, (tx - pet.x) / time, vy);
  }

  function makePet(animal) {
    const el = document.createElement("button");
    el.className = "pet";
    el.style.width = el.style.height = SIZE + "px";
    el.tabIndex = -1;
    el.setAttribute("aria-label", "Pet the " + animal.name);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 12;
    draw(canvas, animal);
    el.append(canvas);
    const say = document.createElement("div");
    say.className = "say";
    say.hidden = true;
    root.append(el, say);

    const pet = {
      el, say, canvas, animal, size: SIZE, frame: 0, clock: 0, mode: "edge", on: null,
      s: Math.random() * 3000, x: 0, y: 0, vx: 0, vy: 0, angle: 0,
      dir: Math.random() < 0.5 ? -1 : 1,
      talk: 0,
      next: 3 + Math.random() * 6,
    };

    let grab = null;
    el.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      grab = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY, time: e.timeStamp, vx: 0, vy: 0, moved: false };
    });
    el.addEventListener("pointermove", (e) => {
      if (!grab) return;
      if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) > 6) grab.moved = true;
      if (!grab.moved) return;
      const dt = Math.max((e.timeStamp - grab.time) / 1000, 0.008);
      grab.vx = (e.clientX - grab.lastX) / dt;
      grab.vy = (e.clientY - grab.lastY) / dt;
      Object.assign(grab, { lastX: e.clientX, lastY: e.clientY, time: e.timeStamp });
      Object.assign(pet, { mode: "held", on: null, angle: 0, x: e.clientX - pet.size / 2, y: e.clientY - pet.size / 2 });
    });
    const release = (e) => {
      if (!grab) return;
      if (grab.moved) {
        const rested = e.timeStamp - grab.time > 100;
        fly(pet, rested ? 0 : clamp(grab.vx, -900, 900), rested ? 0 : clamp(grab.vy, -900, 900));
      } else if (e.type === "pointerup") love(pet);
      grab = null;
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    return pet;
  }

  function step(pet, dt) {
    SIZE = pet.size;
    if (pet.talk > 0) {
      pet.talk -= dt;
      if (pet.talk <= 0) pet.say.hidden = true;
    }
    const resting = pet.talk > 0 || still;

    if (pet.mode === "edge") {
      if (!resting) pet.s += pet.dir * 50 * dt;
      Object.assign(pet, place(pet.s));
    } else if (pet.mode === "perch") {
      const r = pet.on.getBoundingClientRect();
      if (!pet.on.isConnected || !r.width || r.top < SIZE || r.top > window.innerHeight) {
        fly(pet, 0, 0);
      } else {
        if (!resting) pet.offset += pet.dir * 35 * dt;
        if ((pet.offset < 0 || pet.offset > r.width) && Math.random() < 0.4) {
          pet.y += 3;
          fly(pet, pet.dir * 60, 0);
        } else if (pet.offset < 0 || pet.offset > r.width) {
          pet.dir *= -1;
          pet.offset = clamp(pet.offset, 0, r.width);
        }
        pet.x = clamp(r.left + pet.offset - SIZE / 2, 0, maxX());
        pet.y = r.top - SIZE;
      }
    } else if (pet.mode === "air") {
      const feet = pet.y + SIZE;
      pet.vy += G * dt;
      pet.x += pet.vx * dt;
      pet.y += pet.vy * dt;
      pet.angle = 0;
      if (pet.x < 0 || pet.x > maxX()) {
        pet.x = clamp(pet.x, 0, maxX());
        pet.vx *= -0.5;
      }
      if (pet.y < 0) { pet.y = 0; pet.vy = 0; }
      if (pet.vy > 0) {
        const mid = pet.x + SIZE / 2;
        const on = platforms().find((e) => {
          const r = e.getBoundingClientRect();
          return feet <= r.top + 1 && pet.y + SIZE >= r.top && mid >= r.left && mid <= r.right;
        });
        if (on) {
          const r = on.getBoundingClientRect();
          Object.assign(pet, { mode: "perch", on, offset: mid - r.left, y: r.top - SIZE });
        } else if (pet.y >= floorY()) {
          Object.assign(pet, { mode: "edge", s: Math.min(pet.x, maxX() - 1), y: floorY() });
        }
      }
    }

    pet.clock += dt;
    const walking = !resting && (pet.mode === "edge" || pet.mode === "perch");
    const frame = walking ? Math.floor(pet.clock * 6) % 2 : 0;
    if (frame !== pet.frame) draw(pet.canvas, pet.animal, (pet.frame = frame));

    pet.next -= dt;
    if (pet.next <= 0 && !resting && (pet.mode === "edge" || pet.mode === "perch")) {
      pet.next = 3 + Math.random() * 7;
      const roll = Math.random();
      if (roll < 0.35) speak(pet, ASKS[Math.floor(Math.random() * ASKS.length)], 5);
      else if (roll < 0.75) jump(pet);
      else if (pet.angle || pet.on) { pet.y += 3; fly(pet, pet.dir * 60, 0); }
      else pet.dir *= -1;
    }

    pet.el.style.transform = `translate(${pet.x}px, ${pet.y}px) rotate(${pet.angle}deg) scaleX(${pet.dir})`;
    if (!pet.say.hidden) {
      const x = clamp(pet.x, 4, document.documentElement.clientWidth - pet.say.offsetWidth - 4);
      const y = pet.y < 40 ? pet.y + SIZE + 6 : pet.y - 34;
      pet.say.style.transform = `translate(${x}px, ${y}px)`;
    }
  }

  let collide = false;
  function bump() {
    const walkers = pets.filter((p) => p.mode === "perch" || (p.mode === "edge" && p.angle === 0));
    walkers.forEach((a) => walkers.forEach((b) => {
      const gap = (a.size + b.size) / 2 - 8;
      if (a !== b && a.x <= b.x && b.x - a.x < gap && Math.abs(a.y + a.size - b.y - b.size) < 4) {
        a.dir = -1;
        b.dir = 1;
      }
    }));
  }

  // Controls for the demo page.
  window.BlockBuddies = {
    names: ANIMALS.map((a) => a.name),
    add(name, size = 48) {
      SIZE = size;
      const pet = makePet(ANIMALS.find((a) => a.name === name));
      pets.push(pet);
      return pet;
    },
    remove(pet) {
      pet.el.remove();
      pet.say.remove();
      pets = pets.filter((p) => p !== pet);
    },
    setCollide(value) { collide = value; },
  };

  let last = performance.now();
  requestAnimationFrame(function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    pets.forEach((p) => step(p, dt));
    if (collide) bump();
    requestAnimationFrame(loop);
  });
  // Settings, the buddy list and the terrain editor.
  const key = "terrain:" + location.hostname;
  const live = new Map();
  let sound = false, editing = null;
  const outlines = [];

  function sync(s) {
    const list = s.on === false ? [] : s.buddies;
    live.forEach((entry, id) => {
      const want = list.find((b) => b.id === id);
      if (!want || JSON.stringify(want) !== entry.json) {
        window.BlockBuddies.remove(entry.pet);
        live.delete(id);
      }
    });
    list.forEach((b) => {
      if (live.has(b.id)) return;
      const size = Math.round(b.size * (b.baby ? 0.6 : 1));
      live.set(b.id, { json: JSON.stringify(b), pet: window.BlockBuddies.add(b.name, size) });
    });
    collide = s.collide;
    sound = s.sound;
    terrain = s[key] || [];
  }

  const defaults = { on: true, collide: false, sound: false, [key]: [],
    buddies: ["fox", "frog", "cat", "bunny"].map((name, id) => ({ id, name, size: 48, baby: false })) };
  const load = () => chrome.storage.local.get(defaults, sync);

  function selector(el) {
    const parts = [];
    for (; el && el !== document.body; el = el.parentElement) {
      if (el.id) return ["#" + CSS.escape(el.id), ...parts].join(" > ");
      const same = [...el.parentElement.children].filter((c) => c.tagName === el.tagName);
      parts.unshift(`${el.localName}:nth-of-type(${same.indexOf(el) + 1})`);
    }
    return ["body", ...parts].join(" > ");
  }

  function save(list) {
    terrain = list;
    chrome.storage.local.set({ [key]: list });
  }

  function pick(e) {
    if (e.composedPath().includes(host)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type !== "click") return;
    const sel = selector(e.target);
    save(terrain.includes(sel) ? terrain.filter((t) => t !== sel) : [...terrain, sel]);
  }
  const esc = (e) => { if (e.key === "Escape") stopEditing(); };
  const events = ["click", "pointerdown", "mousedown", "mouseup"];

  function startEditing() {
    if (editing) return;
    editing = document.createElement("div");
    editing.className = "editor";
    editing.append("Terrain editor: click a box to switch it. Esc to finish. ");
    for (const [label, action] of [["Reset page", () => save([])], ["Done", stopEditing]]) {
      const b = document.createElement("button");
      b.textContent = label;
      b.addEventListener("click", action);
      editing.append(b);
    }
    root.append(editing);
    events.forEach((t) => addEventListener(t, pick, true));
    addEventListener("keydown", esc, true);
  }

  function stopEditing() {
    editing?.remove();
    editing = null;
    events.forEach((t) => removeEventListener(t, pick, true));
    removeEventListener("keydown", esc, true);
  }

  (function outline() {
    const found = editing ? marked() : [];
    while (outlines.length < found.length) {
      const d = document.createElement("div");
      d.className = "box";
      root.append(d);
      outlines.push(d);
    }
    outlines.forEach((d, i) => {
      d.hidden = !found[i];
      if (!found[i]) return;
      const r = found[i].getBoundingClientRect();
      Object.assign(d.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    });
    requestAnimationFrame(outline);
  })();

  function chirp() {
    if (!sound) return;
    const audio = new AudioContext();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    gain.gain.value = 0.05;
    osc.type = "square";
    osc.frequency.setValueAtTime(500, audio.currentTime);
    osc.frequency.linearRampToValueAtTime(900, audio.currentTime + 0.15);
    osc.connect(gain).connect(audio.destination);
    osc.onended = () => audio.close();
    osc.start();
    osc.stop(audio.currentTime + 0.15);
  }

  chrome.runtime?.onMessage.addListener((message) => {
    if (message === "edit") startEditing();
    if (message === "clear") save([]);
  });
  chrome.storage.onChanged.addListener(load);
  load();
})();
