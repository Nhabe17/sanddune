(() => {
  "use strict";

  const COLS = 160, ROWS = 120, CELL = 4;
  const W = COLS * CELL, H = ROWS * CELL;
  const EMPTY = 0, SAND = 1, WALL = 2;

  const SAND_COLORS = [
    [200, 134, 18], [218, 153, 28], [183, 117, 12],
    [207, 143, 22], [224, 163, 34], [193, 127, 16],
  ];

  const SIGILS = [
    {
      name: "The Pentacle",
      desc: "A simple five-point binding. Learn the rhythm before the desert wakes.",
      theme: "#44ccff", glow: "rgba(68,204,255,",
      nodes: [
        { nx: 0.50, ny: 0.13 }, { nx: 0.84, ny: 0.58 }, { nx: 0.68, ny: 0.90 },
        { nx: 0.32, ny: 0.90 }, { nx: 0.16, ny: 0.58 },
      ],
      sourceCount: 5, spawnEvery: 150, maxRate: 4, lossThreshold: 0.60,
      wallRadius: 3, hitRadius: 7.4, spawnSpread: 3,
    },
    {
      name: "Seal of Warding",
      desc: "Seven marks guard the threshold. The sand gathers with greater hunger.",
      theme: "#bb55ff", glow: "rgba(187,85,255,",
      nodes: [
        { nx: 0.50, ny: 0.11 }, { nx: 0.79, ny: 0.29 }, { nx: 0.79, ny: 0.57 },
        { nx: 0.50, ny: 0.75 }, { nx: 0.21, ny: 0.57 }, { nx: 0.21, ny: 0.29 },
        { nx: 0.50, ny: 0.43 },
      ],
      sourceCount: 6, spawnEvery: 135, maxRate: 5, lossThreshold: 0.58,
      wallRadius: 3, hitRadius: 6.8, spawnSpread: 3,
    },
    {
      name: "The Eye of Ages",
      desc: "The Eye opens at the center. Trace outward before the void claims it.",
      theme: "#ff7744", glow: "rgba(255,119,68,",
      nodes: [
        { nx: 0.50, ny: 0.50 }, { nx: 0.20, ny: 0.50 }, { nx: 0.35, ny: 0.22 },
        { nx: 0.65, ny: 0.22 }, { nx: 0.80, ny: 0.50 }, { nx: 0.65, ny: 0.78 },
        { nx: 0.35, ny: 0.78 },
      ],
      sourceCount: 7, spawnEvery: 120, maxRate: 6, lossThreshold: 0.56,
      wallRadius: 3, hitRadius: 6.5, spawnSpread: 3,
    },
    {
      name: "The Broken Crown",
      desc: "Eight points split the crown. The path is longer and the sand grows impatient.",
      theme: "#66ff99", glow: "rgba(102,255,153,",
      nodes: [
        { nx: 0.50, ny: 0.10 }, { nx: 0.62, ny: 0.35 }, { nx: 0.86, ny: 0.25 },
        { nx: 0.70, ny: 0.55 }, { nx: 0.82, ny: 0.87 }, { nx: 0.50, ny: 0.68 },
        { nx: 0.18, ny: 0.87 }, { nx: 0.30, ny: 0.55 },
      ],
      sourceCount: 8, spawnEvery: 105, maxRate: 7, lossThreshold: 0.54,
      wallRadius: 2, hitRadius: 6.2, spawnSpread: 4,
    },
    {
      name: "Serpent Coil",
      desc: "The path curls inward. Hesitation gives the desert time to climb.",
      theme: "#ffe066", glow: "rgba(255,224,102,",
      nodes: [
        { nx: 0.20, ny: 0.25 }, { nx: 0.50, ny: 0.12 }, { nx: 0.80, ny: 0.25 },
        { nx: 0.86, ny: 0.55 }, { nx: 0.66, ny: 0.80 }, { nx: 0.38, ny: 0.82 },
        { nx: 0.18, ny: 0.62 }, { nx: 0.35, ny: 0.42 }, { nx: 0.56, ny: 0.48 },
      ],
      sourceCount: 9, spawnEvery: 95, maxRate: 8, lossThreshold: 0.52,
      wallRadius: 2, hitRadius: 5.9, spawnSpread: 4,
    },
    {
      name: "Twin Gates",
      desc: "The seal jumps between left and right. Your hand must stay steady.",
      theme: "#55ddff", glow: "rgba(85,221,255,",
      nodes: [
        { nx: 0.25, ny: 0.12 }, { nx: 0.75, ny: 0.12 }, { nx: 0.62, ny: 0.30 },
        { nx: 0.38, ny: 0.30 }, { nx: 0.25, ny: 0.50 }, { nx: 0.75, ny: 0.50 },
        { nx: 0.62, ny: 0.70 }, { nx: 0.38, ny: 0.70 }, { nx: 0.25, ny: 0.90 },
        { nx: 0.75, ny: 0.90 },
      ],
      sourceCount: 10, spawnEvery: 85, maxRate: 8, lossThreshold: 0.50,
      wallRadius: 2, hitRadius: 5.7, spawnSpread: 4,
    },
    {
      name: "Thorn Star",
      desc: "Eleven thorns bite outward. The safe space narrows.",
      theme: "#ff5599", glow: "rgba(255,85,153,",
      nodes: [
        { nx: 0.50, ny: 0.08 }, { nx: 0.62, ny: 0.36 }, { nx: 0.90, ny: 0.30 },
        { nx: 0.68, ny: 0.52 }, { nx: 0.84, ny: 0.84 }, { nx: 0.56, ny: 0.66 },
        { nx: 0.50, ny: 0.94 }, { nx: 0.44, ny: 0.66 }, { nx: 0.16, ny: 0.84 },
        { nx: 0.32, ny: 0.52 }, { nx: 0.10, ny: 0.30 },
      ],
      sourceCount: 11, spawnEvery: 75, maxRate: 9, lossThreshold: 0.48,
      wallRadius: 2, hitRadius: 5.5, spawnSpread: 5,
    },
    {
      name: "Eclipse Knot",
      desc: "Twelve points twist around the center. The walls you draw are thinner now.",
      theme: "#aaaaee", glow: "rgba(170,170,238,",
      nodes: [
        { nx: 0.50, ny: 0.10 }, { nx: 0.72, ny: 0.18 }, { nx: 0.84, ny: 0.40 },
        { nx: 0.74, ny: 0.62 }, { nx: 0.55, ny: 0.55 }, { nx: 0.64, ny: 0.82 },
        { nx: 0.42, ny: 0.90 }, { nx: 0.20, ny: 0.74 }, { nx: 0.28, ny: 0.52 },
        { nx: 0.46, ny: 0.58 }, { nx: 0.18, ny: 0.32 }, { nx: 0.32, ny: 0.16 },
      ],
      sourceCount: 12, spawnEvery: 65, maxRate: 10, lossThreshold: 0.46,
      wallRadius: 1, hitRadius: 5.1, spawnSpread: 5,
    },
    {
      name: "Black Labyrinth",
      desc: "The line cuts across itself. The desert allows almost no mistakes.",
      theme: "#ffffff", glow: "rgba(255,255,255,",
      nodes: [
        { nx: 0.15, ny: 0.14 }, { nx: 0.85, ny: 0.14 }, { nx: 0.20, ny: 0.30 },
        { nx: 0.80, ny: 0.46 }, { nx: 0.18, ny: 0.62 }, { nx: 0.82, ny: 0.78 },
        { nx: 0.50, ny: 0.92 }, { nx: 0.28, ny: 0.76 }, { nx: 0.72, ny: 0.60 },
        { nx: 0.30, ny: 0.44 }, { nx: 0.70, ny: 0.28 }, { nx: 0.50, ny: 0.50 },
        { nx: 0.50, ny: 0.20 },
      ],
      sourceCount: 13, spawnEvery: 58, maxRate: 11, lossThreshold: 0.44,
      wallRadius: 1, hitRadius: 4.8, spawnSpread: 5,
    },
    {
      name: "The Final Binding",
      desc: "Fifteen marks complete the rite. Trace fast, trace true, or be buried.",
      theme: "#ff3333", glow: "rgba(255,51,51,",
      nodes: [
        { nx: 0.50, ny: 0.07 }, { nx: 0.62, ny: 0.24 }, { nx: 0.84, ny: 0.14 },
        { nx: 0.74, ny: 0.36 }, { nx: 0.93, ny: 0.50 }, { nx: 0.74, ny: 0.64 },
        { nx: 0.84, ny: 0.86 }, { nx: 0.62, ny: 0.76 }, { nx: 0.50, ny: 0.93 },
        { nx: 0.38, ny: 0.76 }, { nx: 0.16, ny: 0.86 }, { nx: 0.26, ny: 0.64 },
        { nx: 0.07, ny: 0.50 }, { nx: 0.26, ny: 0.36 }, { nx: 0.16, ny: 0.14 },
      ],
      sourceCount: 14, spawnEvery: 50, maxRate: 12, lossThreshold: 0.42,
      wallRadius: 1, hitRadius: 4.5, spawnSpread: 6,
    },
  ];

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d", { alpha: false });
  const screen = document.getElementById("screen");
  const hud = document.getElementById("hud");
  const title = document.getElementById("levelTitle");
  const hint = document.getElementById("levelHint");

  const g = {
    grid: null, nodes: [], sources: [], ripples: [], tick: 0,
    phase: "menu", level: 0, activated: 0, currentNode: 0,
    drawing: false, last: null, activePointer: null,
  };

  let img = null;
  let raf = null;

  function bline(x0, y0, x1, y1) {
    const pts = [];
    let dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    let sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy;
    while (true) {
      pts.push([x0, y0]);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
    return pts;
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function setTheme(hex) {
    document.documentElement.style.setProperty("--theme", hex);
  }

  function paintBlank() {
    ctx.fillStyle = "#030210";
    ctx.fillRect(0, 0, W, H);
  }

  function vibrate(ms = 18) {
    if (navigator.vibrate) navigator.vibrate(ms);
  }

  function requestFullscreenFromTap() {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  }

  function startLoop() {
    cancelAnimationFrame(raf);
    const loop = () => {
      g.tick++;
      if (g.phase === "playing") {
        spawnSand();
        stepSand();
        if (g.tick % 90 === 0) checkLoss();
      } else if (g.phase === "won") {
        if (g.tick % 4 === 0) stepSand();
      }
      render();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  function startLevel(lvl) {
    requestFullscreenFromTap();
    const sig = SIGILS[lvl % SIGILS.length];
    setTheme(sig.theme);
    g.grid = new Uint8Array(COLS * ROWS);
    g.nodes = sig.nodes.map(n => ({
      x: Math.round(n.nx * (COLS - 1)),
      y: Math.round(n.ny * (ROWS - 1)),
      active: false,
    }));
    g.sources = Array.from({ length: sig.sourceCount }, (_, i) =>
      Math.floor(((i + 0.5) / sig.sourceCount) * COLS)
    );
    g.tick = 0;
    g.activated = 0;
    g.currentNode = 0;
    g.phase = "playing";
    g.level = lvl;
    g.drawing = false;
    g.last = null;
    g.activePointer = null;
    g.ripples = [];
    img = null;
    document.body.classList.add("playing");
    screen.classList.remove("visible");
    title.textContent = sig.name;
    hint.textContent = "Keep your finger down and trace the nodes in order. Lift before the final node and the trace resets.";
    updateHud();
    startLoop();
  }

  function goMenu() {
    cancelAnimationFrame(raf);
    g.phase = "menu";
    g.drawing = false;
    g.activePointer = null;
    document.body.classList.remove("playing");
    setTheme(SIGILS[0].theme);
    title.textContent = "Choose a Ritual";
    hint.textContent = "Draw one continuous line through the numbered nodes before the sand fills the chamber.";
    hud.innerHTML = "";
    paintBlank();
    renderMenu();
  }

  function spawnSand() {
    const sig = SIGILS[g.level % SIGILS.length];
    const rate = Math.min(1 + Math.floor(g.tick / (sig.spawnEvery ?? 120)), sig.maxRate ?? 6);
    const spread = sig.spawnSpread ?? 3;
    g.sources.forEach(sx => {
      for (let i = 0; i < rate; i++) {
        const x = clamp(sx + Math.floor(Math.random() * (spread * 2 + 1)) - spread, 0, COLS - 1);
        if (g.grid[x] === EMPTY) g.grid[x] = SAND;
      }
    });
  }

  function stepSand() {
    const dir = g.tick % 2 === 0 ? 1 : -1;
    for (let y = ROWS - 2; y >= 0; y--) {
      const xs = dir === 1 ? 0 : COLS - 1;
      const xe = dir === 1 ? COLS : -1;
      for (let x = xs; x !== xe; x += dir) {
        const i = y * COLS + x;
        if (g.grid[i] !== SAND) continue;
        const b = (y + 1) * COLS + x;
        if (g.grid[b] === EMPTY) {
          g.grid[b] = SAND;
          g.grid[i] = EMPTY;
        } else {
          const cl = x > 0 && g.grid[(y + 1) * COLS + x - 1] === EMPTY;
          const cr = x < COLS - 1 && g.grid[(y + 1) * COLS + x + 1] === EMPTY;
          if (cl && cr) {
            const go = Math.random() < 0.5 ? x - 1 : x + 1;
            g.grid[(y + 1) * COLS + go] = SAND;
            g.grid[i] = EMPTY;
          } else if (cl) {
            g.grid[(y + 1) * COLS + x - 1] = SAND;
            g.grid[i] = EMPTY;
          } else if (cr) {
            g.grid[(y + 1) * COLS + x + 1] = SAND;
            g.grid[i] = EMPTY;
          }
        }
      }
    }
  }

  function checkLoss() {
    if (g.phase !== "playing") return;
    const sig = SIGILS[g.level % SIGILS.length];
    let sand = 0;
    for (let i = 0; i < COLS * ROWS; i++) if (g.grid[i] === SAND) sand++;
    if (sand > COLS * ROWS * (sig.lossThreshold ?? 0.58)) {
      g.phase = "lost";
      document.body.classList.remove("playing");
      vibrate([35, 25, 80]);
      renderLost();
    }
  }

  function resetTraceProgress() {
    g.nodes.forEach(n => { n.active = false; });
    g.activated = 0;
    g.currentNode = 0;
    g.ripples = [];
    updateHud();
  }

  function paint(gx, gy) {
    if (!g.grid) return;
    const sig = SIGILS[g.level % SIGILS.length];
    const R = sig.wallRadius ?? 2;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        if (dx * dx + dy * dy > R * R + 0.5) continue;
        const nx = gx + dx, ny = gy + dy;
        if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS) {
          g.grid[ny * COLS + nx] = WALL;
        }
      }
    }

    const nextNode = g.nodes[g.currentNode];
    if (nextNode && !nextNode.active) {
      const d = Math.hypot(nextNode.x - gx, nextNode.y - gy);
      if (d < (sig.hitRadius ?? R + 4)) {
        nextNode.active = true;
        g.activated++;
        g.currentNode++;
        g.ripples.push({
          x: nextNode.x * CELL + CELL / 2,
          y: nextNode.y * CELL + CELL / 2,
          t: 0,
          max: 45,
        });
        vibrate(14);
        updateHud();
        if (g.activated === g.nodes.length) {
          g.phase = "won";
          document.body.classList.remove("playing");
          vibrate([20, 30, 50]);
          renderWon();
        }
      }
    }
  }

  function getGridPos(e) {
    const r = canvas.getBoundingClientRect();
    const gx = Math.floor(((e.clientX - r.left) / r.width) * COLS);
    const gy = Math.floor(((e.clientY - r.top) / r.height) * ROWS);
    return { gx: clamp(gx, 0, COLS - 1), gy: clamp(gy, 0, ROWS - 1) };
  }

  function onPointerDown(e) {
    if (g.phase !== "playing") return;
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    g.activePointer = e.pointerId;
    g.drawing = true;
    const p = getGridPos(e);
    g.last = p;
    paint(p.gx, p.gy);
  }

  function onPointerMove(e) {
    if (!g.drawing || g.phase !== "playing" || e.pointerId !== g.activePointer) return;
    e.preventDefault();
    const p = getGridPos(e);
    bline(g.last.gx, g.last.gy, p.gx, p.gy).forEach(([x, y]) => paint(x, y));
    g.last = p;
  }

  function onPointerUp(e) {
    if (e.pointerId !== g.activePointer) return;
    g.drawing = false;
    g.activePointer = null;
    if (g.phase === "playing" && g.activated > 0 && g.activated < g.nodes.length) {
      vibrate(25);
      resetTraceProgress();
    }
  }

  function render() {
    if (!g.grid) {
      paintBlank();
      return;
    }
    const sig = SIGILS[g.level % SIGILS.length];
    if (!img) img = ctx.createImageData(W, H);
    const data = img.data;

    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const cell = g.grid[y * COLS + x];
        const px = x * CELL, py = y * CELL;
        let r, gv, b;
        if (cell === SAND) {
          const v = (x * 17 + y * 31) % SAND_COLORS.length;
          [r, gv, b] = SAND_COLORS[v];
        } else if (cell === WALL) {
          r = 140; gv = 158; b = 252;
        } else {
          r = 8; gv = 5; b = 20;
        }
        for (let dy = 0; dy < CELL; dy++) {
          for (let dx = 0; dx < CELL; dx++) {
            const i = ((py + dy) * W + (px + dx)) * 4;
            data[i] = r;
            data[i + 1] = gv;
            data[i + 2] = b;
            data[i + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);

    let sandCount = 0;
    for (let i = 0; i < COLS * ROWS; i++) if (g.grid[i] === SAND) sandCount++;
    const fill = sandCount / (COLS * ROWS);

    if (g.phase === "playing" && fill > 0.2) {
      const intensity = Math.min(1, (fill - 0.2) / 0.38);
      const grad = ctx.createLinearGradient(0, H, 0, H * 0.45);
      grad.addColorStop(0, `rgba(200,50,10,${intensity * 0.4})`);
      grad.addColorStop(1, "rgba(200,50,10,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.save();
    ctx.strokeStyle = "rgba(120,210,255,0.12)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 7]);
    ctx.beginPath();
    g.nodes.forEach((n, i) => {
      const px = n.x * CELL + CELL / 2, py = n.y * CELL + CELL / 2;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    if (g.phase === "won") {
      ctx.save();
      ctx.strokeStyle = sig.theme;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 20;
      ctx.shadowColor = sig.theme;
      ctx.beginPath();
      g.nodes.forEach((n, i) => {
        const px = n.x * CELL + CELL / 2, py = n.y * CELL + CELL / 2;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "#ffffff";
      ctx.shadowBlur = 6;
      ctx.shadowColor = "#fff";
      ctx.stroke();
      ctx.restore();
    }

    g.ripples = g.ripples.filter(rp => {
      rp.t++;
      if (rp.t > rp.max) return false;
      const prog = rp.t / rp.max;
      ctx.save();
      ctx.strokeStyle = `${sig.glow}${(1 - prog) * 0.8})`;
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 8;
      ctx.shadowColor = sig.theme;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, prog * 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return true;
    });

    g.nodes.forEach((n, i) => {
      const px = n.x * CELL + CELL / 2, py = n.y * CELL + CELL / 2;
      const isNext = g.phase === "playing" && i === g.currentNode;
      ctx.save();
      if (n.active) {
        ctx.shadowBlur = 24;
        ctx.shadowColor = sig.theme;
        ctx.fillStyle = sig.theme;
      } else if (isNext) {
        ctx.shadowBlur = 22;
        ctx.shadowColor = sig.theme;
        ctx.fillStyle = "rgba(230,245,255,0.96)";
      } else {
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(80,180,230,0.5)";
        ctx.fillStyle = "rgba(55,140,200,0.42)";
      }

      ctx.beginPath();
      ctx.arc(px, py, isNext ? 11 : 8.5, 0, Math.PI * 2);
      ctx.fill();

      if (isNext) {
        ctx.strokeStyle = sig.theme;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.shadowBlur = 0;
      ctx.fillStyle = n.active ? "#fff" : isNext ? "#02030b" : "rgba(180,220,255,0.45)";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), px, py);
      ctx.restore();
    });
  }

  function updateHud() {
    if (g.phase !== "playing") {
      hud.innerHTML = "";
      return;
    }
    const sig = SIGILS[g.level % SIGILS.length];
    const dots = g.nodes.map((_, i) => {
      const cls = i < g.activated ? "dot done" : i === g.activated ? "dot next" : "dot";
      return `<span class="${cls}" aria-hidden="true"></span>`;
    }).join("");
    hud.innerHTML = `
      <div class="progress"><span>Trace</span>${dots}<span>${g.activated}/${g.nodes.length}</span></div>
      <button class="small-btn" id="restartBtn" type="button">Restart</button>
      <button class="small-btn" id="menuBtn" type="button">Menu</button>
    `;
    hud.querySelector("#restartBtn").addEventListener("click", () => startLevel(g.level));
    hud.querySelector("#menuBtn").addEventListener("click", goMenu);
    setTheme(sig.theme);
  }

  function renderMenu() {
    screen.classList.add("visible");
    screen.innerHTML = `
      <div class="card">
        <h2>Sand Ritual</h2>
        <div class="rule"></div>
        <p>Trace each ritual in one continuous finger stroke. Draw walls, hit the numbered nodes in order, and finish before the falling sand buries the board.</p>
        <button class="small-btn" id="fullScreenBtn" type="button">Full Screen</button>
        <div class="ritual-grid">
          ${SIGILS.map((s, i) => `
            <button class="menu-btn" data-level="${i}" style="--theme:${s.theme}; border-color:${s.theme}66" type="button">
              <span>Ritual ${i + 1}</span>
              <strong>${s.name}</strong>
              <span>${s.nodes.length} nodes</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    screen.querySelector("#fullScreenBtn").addEventListener("click", requestFullscreenFromTap);
    screen.querySelectorAll("[data-level]").forEach(btn => {
      btn.addEventListener("click", () => startLevel(Number(btn.dataset.level)));
    });
  }

  function renderWon() {
    const sig = SIGILS[g.level % SIGILS.length];
    setTheme(sig.theme);
    updateHud();
    screen.classList.add("visible");
    screen.innerHTML = `
      <div class="card">
        <h2 class="status-title">Ritual Complete</h2>
        <div class="rule"></div>
        <p>The sigil is sealed. The binding holds.</p>
        <div class="end-actions">
          <button class="small-btn" id="againBtn" type="button">Again</button>
          <button class="small-btn" id="menuBtn2" type="button">Menu</button>
          ${g.level + 1 < SIGILS.length ? `<button class="small-btn" id="nextBtn" type="button">Next Ritual</button>` : ""}
        </div>
      </div>
    `;
    screen.querySelector("#againBtn").addEventListener("click", () => startLevel(g.level));
    screen.querySelector("#menuBtn2").addEventListener("click", goMenu);
    const next = screen.querySelector("#nextBtn");
    if (next) next.addEventListener("click", () => startLevel(g.level + 1));
  }

  function renderLost() {
    setTheme("#cc3311");
    updateHud();
    screen.classList.add("visible");
    screen.innerHTML = `
      <div class="card">
        <h2 class="status-title">Buried</h2>
        <div class="rule"></div>
        <p>The sands have taken the chamber. Begin the ritual again.</p>
        <div class="end-actions">
          <button class="small-btn" id="tryBtn" type="button">Try Again</button>
          <button class="small-btn" id="menuBtn3" type="button">Menu</button>
        </div>
      </div>
    `;
    screen.querySelector("#tryBtn").addEventListener("click", () => startLevel(g.level));
    screen.querySelector("#menuBtn3").addEventListener("click", goMenu);
  }

  canvas.addEventListener("pointerdown", onPointerDown, { passive: false });
  canvas.addEventListener("pointermove", onPointerMove, { passive: false });
  canvas.addEventListener("pointerup", onPointerUp, { passive: false });
  canvas.addEventListener("pointercancel", onPointerUp, { passive: false });
  window.addEventListener("contextmenu", e => e.preventDefault());
  window.addEventListener("blur", () => {
    if (g.phase === "playing" && g.drawing) onPointerUp({ pointerId: g.activePointer });
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  paintBlank();
  renderMenu();
})();
