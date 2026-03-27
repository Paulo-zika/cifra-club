/**
 * Diagramas simplificados (violão padrão).
 * frets: [6ª, 5ª, 4ª, 3ª, 2ª, 1ª] — -1 = mudo, 0 = solta.
 */
const CHORD_DIAGRAMS = {
  Am: { frets: [-1, 0, 2, 2, 1, 0], baseFret: 1 },
  Bm: { frets: [-1, 2, 4, 4, 3, 2], baseFret: 1 },
  Cm: { frets: [-1, 3, 5, 5, 4, 3], baseFret: 1 },
  Csm: { frets: [-1, 4, 6, 6, 5, 4], baseFret: 1 },
  Dm: { frets: [-1, 0, 0, 2, 3, 1], baseFret: 1 },
  Dsm: { frets: [-1, 6, 8, 8, 7, 6], baseFret: 1 },
  Em: { frets: [0, 2, 2, 0, 0, 0], baseFret: 1 },
  Fm: { frets: [1, 3, 3, 1, 1, 1], baseFret: 1 },
  Fsm: { frets: [2, 4, 4, 2, 2, 2], baseFret: 1 },
  Gm: { frets: [3, 5, 5, 3, 3, 3], baseFret: 1 },
  Gsm: { frets: [4, 6, 6, 4, 4, 4], baseFret: 1 },
  G: { frets: [3, 2, 0, 0, 0, 3], baseFret: 1 },
  F: { frets: [1, 3, 3, 2, 1, 1], baseFret: 1 },
  C: { frets: [-1, 3, 2, 0, 1, 0], baseFret: 1 },
  E7: { frets: [0, 2, 0, 1, 0, 0], baseFret: 1 },
  Bb7M: { frets: [-1, 1, 3, 2, 3, 1], baseFret: 1 },
  Bbmaj7: { frets: [-1, 1, 3, 2, 3, 1], baseFret: 1 },
  G7: { frets: [3, 2, 0, 0, 0, 1], baseFret: 1 },
};

function resolveChordSpec(name) {
  const n = String(name).trim();
  if (CHORD_DIAGRAMS[n]) return CHORD_DIAGRAMS[n];
  if (n === "Bbmaj7") return CHORD_DIAGRAMS.Bb7M;
  if (n === "C#m") return CHORD_DIAGRAMS.Csm;
  if (n === "D#m") return CHORD_DIAGRAMS.Dsm;
  if (n === "F#m") return CHORD_DIAGRAMS.Fsm;
  if (n === "G#m") return CHORD_DIAGRAMS.Gsm;
  return null;
}

const STRING_LABELS = ["E", "A", "D", "G", "B", "e"];

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderChordSvg(name) {
  const spec = resolveChordSpec(name);
  if (!spec) {
    return `<p style="margin:0;font-size:0.85rem;color:#666;">Diagrama não mapeado para “${escapeHtml(name)}” — ainda assim você pode ouvir a sugestão de referência.</p>`;
  }
  const { frets, baseFret } = spec;
  const fretsShown = 5;
  const cell = 14;
  const pad = 22;
  const w = pad * 2 + 5 * cell;
  const h = pad * 2 + fretsShown * cell + (baseFret > 1 ? 14 : 0);
  const yNut = pad + (baseFret > 1 ? 10 : 0);

  let svg = `<svg class="chord-modal__diagram" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;

  if (baseFret > 1) {
    svg += `<text x="${8}" y="${yNut + cell * 1.1}" font-size="11" fill="#666" font-weight="600">${baseFret}ª</text>`;
  }

  for (let f = 0; f <= fretsShown; f++) {
    const y = yNut + f * cell;
    const thick = f === 0 ? 3 : 1;
    const col = f === 0 ? "#999" : "#ddd";
    svg += `<line x1="${pad}" y1="${y}" x2="${w - pad}" y2="${y}" stroke="${col}" stroke-width="${thick}" />`;
  }

  for (let s = 0; s < 6; s++) {
    const x = pad + s * cell;
    svg += `<line x1="${x}" y1="${yNut}" x2="${x}" y2="${yNut + fretsShown * cell}" stroke="#bbb" stroke-width="1" />`;
  }

  for (let s = 0; s < 6; s++) {
    const fret = frets[s];
    const x = pad + s * cell;
    if (fret === -1) {
      svg += `<text x="${x - 4}" y="${yNut - 6}" font-size="13" fill="#333" font-weight="700">×</text>`;
    } else if (fret === 0) {
      svg += `<circle cx="${x}" cy="${yNut - 10}" r="4" fill="none" stroke="#333" stroke-width="1.5" />`;
    } else {
      const fy = yNut + (fret - 0.5) * cell;
      svg += `<circle cx="${x}" cy="${fy}" r="6" fill="#111" />`;
    }
  }

  for (let s = 0; s < 6; s++) {
    const x = pad + s * cell;
    svg += `<text x="${x - 4}" y="${h - 6}" font-size="9" fill="#888">${STRING_LABELS[s]}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NOTE_TO_SEMITONE = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

const MINOR_PT = [
  "A menor",
  "B♭ menor",
  "B menor",
  "C menor",
  "D♭ menor",
  "D menor",
  "E♭ menor",
  "E menor",
  "F menor",
  "F♯ menor",
  "G menor",
  "A♭ menor",
];

function parseRoot(name) {
  const s = String(name).trim();
  if (s.length >= 2 && (s[1] === "b" || s[1] === "#")) {
    return { root: s.slice(0, 2), rest: s.slice(2) };
  }
  return { root: s.slice(0, 1), rest: s.slice(1) };
}

function transposeChordName(name, semitones) {
  const { root, rest } = parseRoot(name);
  const base = NOTE_TO_SEMITONE[root];
  if (base === undefined) return name;
  const idx = (base + semitones + 1200) % 12;
  const sharpRoots = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  return sharpRoots[idx] + rest;
}

function rootToFreq(chordName) {
  const { root } = parseRoot(chordName);
  const pc = NOTE_TO_SEMITONE[root];
  if (pc === undefined) return 440;
  return 440 * Math.pow(2, (pc - 9) / 12);
}

let transposeSemitones = 0;
let autoScrollOn = false;
let scrollSpeed = 35;
let rafId = 0;
let lastTs = 0;
let fontSizePx = 15;

const toastEl = document.getElementById("toast");
const songBody = document.getElementById("songBody");
const toneName = document.getElementById("toneName");
const transposeBadge = document.getElementById("transposeBadge");
const btnAutoScroll = document.getElementById("btnAutoScroll");
const autoscrollDock = document.getElementById("autoscrollDock");
const scrollSpeedInput = document.getElementById("scrollSpeed");
const scrollSpeedVal = document.getElementById("scrollSpeedVal");
const chordModal = document.getElementById("chordModal");
const chordModalTitle = document.getElementById("chordModalTitle");
const chordModalDiagram = document.getElementById("chordModalDiagram");
const chordPlayBtn = document.getElementById("chordPlayBtn");

let activeChordName = "Am";

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
}

function initChords() {
  document.querySelectorAll(".chord").forEach((el) => {
    if (!el.dataset.original) el.dataset.original = el.dataset.chord;
  });
}

function applyTranspose(options = { silent: false }) {
  document.querySelectorAll(".chord").forEach((el) => {
    const orig = el.dataset.original;
    const next = transposeChordName(orig, transposeSemitones);
    el.textContent = next;
    el.dataset.chord = next;
  });
  const keyIdx = (0 + transposeSemitones + 1200) % 12;
  if (toneName) toneName.textContent = MINOR_PT[keyIdx];
  if (transposeBadge) {
    if (transposeSemitones === 0) {
      transposeBadge.textContent = "";
    } else {
      const sign = transposeSemitones > 0 ? "+" : "";
      transposeBadge.textContent = ` · transposição ${sign}${transposeSemitones} semitons`;
    }
  }
  if (!options.silent) showToast("Tom atualizado sem recarregar a página.");
}

function loop(ts) {
  if (!autoScrollOn) return;
  if (!lastTs) lastTs = ts;
  const dt = Math.min(32, ts - lastTs);
  lastTs = ts;
  const pxPerSec = 8 + (scrollSpeed / 100) * 90;
  window.scrollBy(0, (pxPerSec * dt) / 1000);
  rafId = requestAnimationFrame(loop);
}

function setAutoScroll(on) {
  autoScrollOn = on;
  if (btnAutoScroll) {
    btnAutoScroll.setAttribute("aria-pressed", on ? "true" : "false");
    btnAutoScroll.classList.toggle("toolbar__btn--accent", on);
  }
  if (autoscrollDock) {
    autoscrollDock.classList.toggle("is-visible", on);
    autoscrollDock.setAttribute("aria-hidden", on ? "false" : "true");
    autoscrollDock.classList.toggle("is-musician", document.body.classList.contains("musician-mode"));
  }
  cancelAnimationFrame(rafId);
  lastTs = 0;
  if (on) {
    rafId = requestAnimationFrame(loop);
    showToast("Auto rolagem: use o slider na lateral para ajustar em tempo real.");
  }
}

function openChordModal(name) {
  activeChordName = name;
  if (chordModalTitle) chordModalTitle.textContent = name;
  if (chordModalDiagram) chordModalDiagram.innerHTML = renderChordSvg(name);
  chordModal.classList.add("is-open");
  chordPlayBtn?.focus();
}

function closeChordModal() {
  chordModal?.classList.remove("is-open");
}

function playChordSample(chordName) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) {
    showToast("Áudio não suportado neste navegador.");
    return;
  }
  const ctx = new AC();
  const base = rootToFreq(chordName);
  const third = base * Math.pow(2, 4 / 12);
  const fifth = base * Math.pow(2, 7 / 12);
  const times = [0, 0.08, 0.16];
  [base, third, fifth].forEach((freq, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = 0.0001;
    o.connect(g);
    g.connect(ctx.destination);
    const t = ctx.currentTime + times[i];
    g.gain.exponentialRampToValueAtTime(0.15, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.start(t);
    o.stop(t + 0.4);
  });
}

document.getElementById("transposeMinus")?.addEventListener("click", () => {
  transposeSemitones -= 1;
  applyTranspose({ silent: false });
});

document.getElementById("transposePlus")?.addEventListener("click", () => {
  transposeSemitones += 1;
  applyTranspose({ silent: false });
});

document.getElementById("fontMinus")?.addEventListener("click", () => {
  fontSizePx = Math.max(12, fontSizePx - 1);
  if (songBody) songBody.style.fontSize = `${fontSizePx}px`;
});

document.getElementById("fontPlus")?.addEventListener("click", () => {
  fontSizePx = Math.min(28, fontSizePx + 1);
  if (songBody) songBody.style.fontSize = `${fontSizePx}px`;
});

btnAutoScroll?.addEventListener("click", () => setAutoScroll(!autoScrollOn));

scrollSpeedInput?.addEventListener("input", () => {
  scrollSpeed = Number(scrollSpeedInput.value);
  if (scrollSpeedVal) scrollSpeedVal.textContent = String(scrollSpeed);
});

document.getElementById("btnSimplify")?.addEventListener("click", () => {
  showToast("Versão simplificada: ilustração — no app real, reduziria acordes estendidos.");
});

const fabMusician = document.getElementById("fabMusician");
const fabZen = document.getElementById("fabZen");
const exitMusician = document.getElementById("exitMusician");

fabMusician?.addEventListener("click", () => {
  document.body.classList.toggle("musician-mode");
  const on = document.body.classList.contains("musician-mode");
  autoscrollDock?.classList.toggle("is-musician", on);
  showToast(on ? "Modo Músico: contraste alto e leitura ampla." : "Modo Músico desligado.");
});

exitMusician?.addEventListener("click", () => {
  document.body.classList.remove("musician-mode");
  autoscrollDock?.classList.remove("is-musician");
  showToast("Modo Músico desligado.");
});

document.getElementById("stripAutoScroll")?.addEventListener("click", () => {
  setAutoScroll(!autoScrollOn);
});

fabZen?.addEventListener("click", () => {
  document.body.classList.toggle("zen-mode");
  const on = document.body.classList.contains("zen-mode");
  showToast(on ? "Modo Foco: só a cifra, sem ruído visual." : "Modo Foco desligado.");
});

document.getElementById("chordVarBtn")?.addEventListener("click", () => {
  showToast("Variar acorde: ilustração de voicings alternativos.");
});

chordPlayBtn?.addEventListener("click", () => {
  playChordSample(activeChordName);
});

chordModal?.addEventListener("click", (e) => {
  if (e.target === chordModal) closeChordModal();
});

document.getElementById("chordModalPanel")?.addEventListener("click", (e) => e.stopPropagation());

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeChordModal();
});

document.body.addEventListener("click", (e) => {
  const t = e.target.closest(".chord");
  if (!t) return;
  e.preventDefault();
  openChordModal(t.dataset.chord || t.textContent.trim());
});

document.body.addEventListener("keydown", (e) => {
  const t = e.target.closest(".chord");
  if (!t) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openChordModal(t.dataset.chord || t.textContent.trim());
  }
});

initChords();
applyTranspose({ silent: true });

if (scrollSpeedVal && scrollSpeedInput) scrollSpeedVal.textContent = scrollSpeedInput.value;
