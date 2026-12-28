/* "Research of the day": shows one of the selected works on the home page.
   The choice changes every day (visitor's local date) and is the same for
   everyone on that day. It goes through all items before repeating any,
   in a fixed shuffled order, so it looks random without repeats.

   To add an item: copy one { ... } block below. `img` is optional;
   without it, a coloured panel with the journal name is shown instead. */

const RESEARCH_ITEMS = [
  {
    title: "A unifying approach to generative denoising and classical and quantum annealing",
    summary: "Simulated annealing, quantum annealing and score-based generative models all turn a broad distribution into structure. Mapping them onto imaginary-time quantum Hamiltonians reveals their common adiabatic structure, and a test on silicon recrystallization shows that a crucial part of the power of generative denoising comes from its learned landscape.",
    venue: "arXiv:2612.35169 (2026)",
    link: "https://arxiv.org/abs/2612.35169",
    img: "img/genai-landscape.jpg",
  },
  {
    title: "Quantum annealing for materials",
    summary: "A quantum-annealing protocol built on path-integral molecular dynamics: atoms start as delocalized quantum ring polymers and gradually localize, tunnelling towards the most stable structure. It finds the global minimum of Lennard-Jones clusters and bulk silicon much faster than classical simulated annealing.",
    venue: "npj Computational Materials (accepted, 2026)",
    link: "https://arxiv.org/abs/2606.03405",
    img: "img/qa-lj38.jpg",
  },
  {
    title: "Quantum-informed structure search in LaH₁₀",
    summary: "Stopping quantum annealing at the physical value of ħ yields structures that are stable once nuclear quantum effects are included. For the superconducting hydride LaH₁₀ this changes which crystal phase is stable at high pressure.",
    venue: "npj Computational Materials (accepted, 2026)",
    link: "https://arxiv.org/abs/2606.03405",
    img: "img/qa-lah10.jpg",
  },
  {
    title: "Hydrodynamic finite-size scaling of the thermal conductivity in glasses",
    summary: "Simulating heat transport in glasses is limited by system size, because the cost grows with the cube of the number of atoms. Using hydrodynamic arguments, we derived a simple formula that extrapolates the bulk thermal conductivity from models of moderate size.",
    venue: "npj Computational Materials 9, 157 (2023)",
    link: "https://doi.org/10.1038/s41524-023-01116-2",
  },
  {
    title: "Unearthing the foundational role of anharmonicity in heat transport in glasses",
    summary: "Purely harmonic theories predict that the bulk thermal conductivity of any solid, even a disordered one, diverges. The finite values they appear to give for glasses are finite-size artefacts: anharmonicity is indispensable for a finite heat conductivity.",
    venue: "Physical Review B 109, 224202 (2024)",
    link: "https://doi.org/10.1103/PhysRevB.109.224202",
  },
  {
    title: "Thermal transport in a 2D amorphous material",
    summary: "Monolayer amorphous carbon conducts heat in-plane several times better than conventional 3D amorphous carbon, while its stacked multilayers are ultralow conductors across the planes. Reduced anharmonicity and low-frequency out-of-plane modes in the 2D limit explain the difference.",
    venue: "Physical Review X 15, 031077 (2025)",
    link: "https://doi.org/10.1103/fjww-9pm3",
  },
];

(function () {
  const box = document.getElementById("research-of-the-day");
  if (!box || RESEARCH_ITEMS.length === 0) return;

  const n = RESEARCH_ITEMS.length;
  // day number in the visitor's local time zone
  const now = new Date();
  const day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);

  // fixed pseudo-random permutation of 0..n-1 (seeded shuffle)
  let seed = 20261213;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const item = RESEARCH_ITEMS[order[day % n]];

  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const visual = item.img
    ? `<img src="${item.img}" alt="">`
    : `<div class="rotd-placeholder"><span>${esc(item.venue.replace(/[\d,()]+.*$/, "").trim())}</span></div>`;

  box.innerHTML = `
    <div class="rotd-visual">${visual}</div>
    <div class="rotd-text">
      <span class="rotd-label">Research of the day · ${now.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</span>
      <h3><a href="${item.link}">${esc(item.title)}</a></h3>
      <p>${esc(item.summary)}</p>
      <span class="rotd-venue">${esc(item.venue)}</span>
    </div>`;
  box.hidden = false;
})();
