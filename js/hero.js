/* Hero animation: lattice vibrations (phonons) travelling from an ordered
   crystal (left) into an increasingly disordered, glassy region (right),
   where the waves scatter and fade. Atoms are coloured by their kinetic
   "temperature". Plain canvas, no libraries. */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SPACING = 30;
  let W, H, cols, rows, atoms = [];

  // deterministic pseudo-random numbers, so the "glass" looks the same on every visit
  let seed = 12345;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(W / SPACING) + 2;
    rows = Math.ceil(H / (SPACING * 0.866)) + 2;
    atoms = [];
    seed = 12345;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x0 = (i - 0.5) * SPACING + (j % 2 ? SPACING / 2 : 0); // triangular lattice
        const y0 = (j - 0.5) * SPACING * 0.866;
        const s = Math.min(Math.max((x0 / W - 0.35) / 0.55, 0), 1); // disorder: 0 → 1
        const d = s * s * SPACING * 0.42;
        atoms.push({
          x0: x0 + (rand() - 0.5) * 2 * d,
          y0: y0 + (rand() - 0.5) * 2 * d,
          s,
          phase: rand() * Math.PI * 2,
          x: 0, y: 0, e: 0,
        });
      }
    }
  }

  function step(t) {
    const k = (2 * Math.PI) / 260, w = 1.6;
    for (const a of atoms) {
      const damp = Math.exp(-3.2 * a.s);       // wave scatters in the glass
      const arg = k * a.x0 - w * t;
      const wave = Math.sin(arg);                                                // plane wave
      const packet = Math.pow(Math.max(Math.sin(arg / 3), 0), 6);               // pulses of heat
      const ux = 5.5 * damp * wave * packet;
      const uy = 3.5 * damp * Math.cos(arg + a.y0 * 0.01) * packet;
      // random (diffusive) jiggling grows in the disordered region
      const jig = 1.8 * a.s * (0.5 + 0.5 * Math.sin(w * t * 1.7 + a.phase));
      a.x = a.x0 + ux + jig * Math.cos(t * 2.3 + a.phase);
      a.y = a.y0 + uy + jig * Math.sin(t * 2.9 + a.phase);
      a.e = Math.min(1, damp * packet * 1.1 + a.s * 0.35 * (0.5 + 0.5 * Math.sin(t + a.phase)));
    }
  }

  function color(e, alpha) {
    // cold blue → warm orange
    const r = Math.round(70 + 185 * e), g = Math.round(130 + 40 * e - 60 * e * e), b = Math.round(230 - 180 * e);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // bonds
    ctx.lineWidth = 1;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = atoms[j * cols + i];
        const nbrs = [];
        if (i + 1 < cols) nbrs.push(atoms[j * cols + i + 1]);
        if (j + 1 < rows) {
          const off = j % 2 ? 1 : 0;
          if (i + off < cols) nbrs.push(atoms[(j + 1) * cols + i + off]);
          if (i + off - 1 >= 0) nbrs.push(atoms[(j + 1) * cols + i + off - 1]);
        }
        for (const b of nbrs) {
          ctx.strokeStyle = color((a.e + b.e) / 2, 0.16 + 0.25 * (a.e + b.e) / 2);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    // atoms
    for (const a of atoms) {
      ctx.fillStyle = color(a.e, 0.55 + 0.45 * a.e);
      ctx.beginPath();
      ctx.arc(a.x, a.y, 2.6 + 1.6 * a.e, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(ms) {
    step(ms / 1000);
    draw();
    if (!reduceMotion) requestAnimationFrame(frame);
  }

  build();
  window.addEventListener('resize', () => { build(); if (reduceMotion) frame(4000); });
  if (reduceMotion) frame(4000); else requestAnimationFrame(frame);

  // click anywhere on the hero (except links) → scroll to the content
  const hero = document.querySelector('.hero-full');
  const target = document.getElementById('intro');
  if (hero && target) {
    hero.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      target.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
