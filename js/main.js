/* ============================================================
   SAMUEL ZULU — portfolio scripts
   01. Mobile menu
   02. Scroll reveal
   03. Tracklist accordions
   04. Hero EQ
   05. Pocket studio (sequencer)
   06. Skill popovers
   07. Footer: year + local time
   08. Contact form confirmation
   ============================================================ */

/* ── 01. Mobile menu ─────────────────────────── */
(function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const first = menu.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && menu.classList.contains("is-open")) {
      setMenu(false);
    }
  });
})();

/* ── 02. Scroll reveal ───────────────────────── */
(function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  items.forEach((el) => observer.observe(el));
})();

/* ── 03. Tracklist accordions ────────────────── */
(function initTracks() {
  document.querySelectorAll(".track").forEach((track) => {
    const head = track.querySelector(".track-head");
    const panel = track.querySelector(".track-panel");
    if (!head || !panel) return;

    panel.setAttribute("aria-hidden", "true");

    head.addEventListener("click", () => {
      const open = track.classList.toggle("is-open");
      head.setAttribute("aria-expanded", String(open));
      panel.setAttribute("aria-hidden", String(!open));
    });
  });
})();

/* ── 04. Hero EQ ─────────────────────────────── */
(function initEq() {
  const canvas = document.getElementById("hero-eq");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BARS = 76;
  const GAP = 2;
  let width = 0;
  let height = 0;
  let raf = null;
  let visible = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function level(i, t) {
    const a = Math.sin(i * 0.42 + t * 0.0011);
    const b = Math.sin(i * 0.17 - t * 0.0007);
    const c = Math.sin(i * 1.13 + t * 0.0019);
    return (
      0.22 +
      0.26 * (a * 0.5 + 0.5) +
      0.22 * (b * 0.5 + 0.5) +
      0.12 * (c * 0.5 + 0.5)
    );
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    const barW = Math.max(1, (width - GAP * (BARS - 1)) / BARS);

    for (let i = 0; i < BARS; i += 1) {
      const v = reduce ? 0.45 : level(i, t);
      const bh = Math.max(2, v * height);
      ctx.fillStyle =
        i % 9 === 0 ? "rgba(201,247,90,0.85)" : "rgba(242,239,232,0.26)";
      ctx.fillRect(i * (barW + GAP), height - bh, barW, bh);
    }

    if (!reduce && visible) raf = requestAnimationFrame(draw);
  }

  function start() {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  }

  resize();
  start();

  window.addEventListener("resize", () => {
    resize();
    if (reduce) draw(0);
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = null;
        }
      },
      { threshold: 0 },
    ).observe(canvas);
  }
})();

/* ── 05. Pocket studio ───────────────────────── */
(function initSequencer() {
  const root = document.getElementById("studio");
  const seqEl = document.getElementById("seq");
  const playBtn = document.getElementById("seq-play");
  const clearBtn = document.getElementById("seq-clear");
  const tempo = document.getElementById("seq-tempo");
  const bpmOut = document.getElementById("seq-bpm");
  const readout = document.getElementById("studio-readout");
  if (!root || !seqEl || !playBtn || !tempo || !bpmOut || !readout) return;

  const STEPS = 16;

  // C minor pocket. Each step of the bass row has its own pitch.
  const BASS_NOTES = [
    65.41, 65.41, 77.78, 98.0, 65.41, 58.27, 77.78, 87.31, 65.41, 65.41, 98.0,
    77.78, 58.27, 58.27, 77.78, 98.0,
  ];

  const rows = [
    {
      id: "kick",
      label: "Kick",
      pattern: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    },
    {
      id: "snare",
      label: "Snr",
      pattern: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    },
    {
      id: "hat",
      label: "Hat",
      pattern: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
    },
    {
      id: "bass",
      label: "Bass",
      pattern: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0],
      bass: true,
    },
  ];

  let bpm = Number(tempo.value) || 92;
  let audioCtx = null;
  let master = null;
  let noise = null;
  let playing = false;
  let step = 0;
  let nextTime = 0;
  let timer = null;
  let raf = null;
  let queue = [];

  /* Build the grid */
  rows.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "seq-row" + (row.bass ? " seq-row--bass" : "");

    const label = document.createElement("span");
    label.className = "seq-label";
    label.textContent = row.label;

    const steps = document.createElement("div");
    steps.className = "seq-steps";
    row.buttons = [];

    row.pattern.forEach((on, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step";
      btn.setAttribute("aria-label", `${row.label} step ${i + 1}`);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) btn.classList.add("is-on");

      btn.addEventListener("click", () => {
        const active = btn.classList.toggle("is-on");
        btn.setAttribute("aria-pressed", String(active));
        row.pattern[i] = active ? 1 : 0;
      });

      steps.appendChild(btn);
      row.buttons.push(btn);
    });

    rowEl.append(label, steps);
    seqEl.appendChild(rowEl);
  });

  /* Audio */
  function ensureAudio() {
    if (audioCtx) return audioCtx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;

    audioCtx = new AC();
    master = audioCtx.createGain();
    master.gain.value = 0.5;
    master.connect(audioCtx.destination);

    const frames = Math.floor(audioCtx.sampleRate * 0.5);
    noise = audioCtx.createBuffer(1, frames, audioCtx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;

    return audioCtx;
  }

  function kick(t) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(46, t + 0.12);
    gain.gain.setValueAtTime(0.9, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + 0.36);
  }

  function snare(t) {
    const src = audioCtx.createBufferSource();
    src.buffer = noise;
    const band = audioCtx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 1900;
    band.Q.value = 0.8;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    src.connect(band).connect(gain).connect(master);
    src.start(t);
    src.stop(t + 0.2);

    const body = audioCtx.createOscillator();
    const bodyGain = audioCtx.createGain();
    body.type = "triangle";
    body.frequency.value = 185;
    bodyGain.gain.setValueAtTime(0.22, t);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    body.connect(bodyGain).connect(master);
    body.start(t);
    body.stop(t + 0.12);
  }

  function hat(t) {
    const src = audioCtx.createBufferSource();
    src.buffer = noise;
    const high = audioCtx.createBiquadFilter();
    high.type = "highpass";
    high.frequency.value = 7800;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.16, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    src.connect(high).connect(gain).connect(master);
    src.start(t);
    src.stop(t + 0.06);
  }

  function bass(t, i) {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.value = BASS_NOTES[i] || 65.41;
    filter.type = "lowpass";
    filter.frequency.value = 520;
    filter.Q.value = 6;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.connect(filter).connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + 0.34);
  }

  const voices = { kick, snare, hat, bass };

  /* Transport */
  function stepDuration() {
    return 60 / bpm / 4;
  }

  function schedule() {
    if (!audioCtx) return;
    const ahead = 0.12;
    while (nextTime < audioCtx.currentTime + ahead) {
      const at = nextTime;
      const index = step;
      rows.forEach((row) => {
        if (row.pattern[index]) voices[row.id](at, index);
      });
      queue.push({ step: index, time: at });
      nextTime += stepDuration();
      step = (step + 1) % STEPS;
    }
  }

  function setCursor(index) {
    rows.forEach((row) => {
      row.buttons.forEach((btn, i) => {
        btn.classList.toggle("is-cursor", i === index);
      });
    });
  }

  function paint() {
    if (!playing) return;
    const now = audioCtx.currentTime;
    while (queue.length && queue[0].time <= now + 0.03) {
      const item = queue.shift();
      setCursor(item.step);
    }
    raf = requestAnimationFrame(paint);
  }

  function start() {
    if (!ensureAudio()) {
      readout.textContent = "AUDIO OFFLINE";
      return;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    playing = true;
    step = 0;
    queue = [];
    nextTime = audioCtx.currentTime + 0.06;

    root.classList.add("is-playing");
    playBtn.querySelector(".label").textContent = "Stop";
    readout.textContent = "PLAYING";
    setCursor(-1);

    if (timer) clearInterval(timer);
    timer = setInterval(schedule, 25);
    schedule();
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(paint);
  }

  function stop() {
    playing = false;
    if (timer) clearInterval(timer);
    timer = null;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    queue = [];
    root.classList.remove("is-playing");
    playBtn.querySelector(".label").textContent = "Play pattern";
    readout.textContent = "STOPPED";
    setCursor(-1);
  }

  playBtn.addEventListener("click", () => {
    if (playing) stop();
    else start();
  });

  tempo.addEventListener("input", () => {
    bpm = Number(tempo.value) || 92;
    bpmOut.textContent = String(bpm);
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      rows.forEach((row) => {
        row.pattern.fill(0);
        row.buttons.forEach((btn) => {
          btn.classList.remove("is-on");
          btn.setAttribute("aria-pressed", "false");
        });
      });
    });
  }

  // Never keep playing in a background tab.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) stop();
  });
})();

/* ── 06. Skill popovers ──────────────────────── */
const GH = "https://github.com/Samuelzulu/";

const SKILL_PROJECTS = {
  python: {
    title: "Built with Python",
    items: [
      {
        name: "Well-Being Scheduler",
        link: GH + "wellbeing-scheduler",
        summary:
          "FastAPI scheduling engine that generates balanced 7-day plans, with a Claude-powered AI mentor and 164 Pytest tests.",
      },
      {
        name: "Smart Email Manager",
        link: GH + "smart-email-manager",
        summary:
          "Gmail automation with a custom rule engine that classifies, labels and archives mail, backed by FastAPI and SQLite.",
      },
      {
        name: "TakShop",
        link: GH + "TakShop",
        summary:
          "Student marketplace backend: database schema, authentication and a REST API for listings and users.",
      },
    ],
  },
  java: {
    title: "Java",
    items: [
      {
        name: "Object-Oriented Programming I & II",
        tag: "Coursework",
        summary:
          "Core OOP at Concordia: classes, inheritance, polymorphism, interfaces and exception handling.",
      },
      {
        name: "Data Structures & Algorithms",
        tag: "Coursework",
        summary:
          "Implemented lists, stacks, queues, trees and sorting algorithms, with complexity analysis.",
      },
    ],
  },
  c: {
    title: "C",
    items: [
      {
        name: "Operating Systems",
        tag: "Coursework",
        summary:
          "Low-level systems work: processes, memory, concurrency and working close to the hardware.",
      },
      {
        name: "Computer Systems Hardware",
        tag: "Coursework",
        summary:
          "How code maps to the machine: memory layout, pointers and the CPU.",
      },
    ],
  },
  sql: {
    title: "Built with SQL",
    items: [
      {
        name: "Smart Course Companion",
        link: GH + "smartcourse-companion",
        summary:
          "Normalised 6-table SQLite schema powering a multi-role course app with role-based access.",
      },
      {
        name: "Well-Being Scheduler",
        link: GH + "wellbeing-scheduler",
        summary:
          "SQLAlchemy ORM models with Alembic migrations for tasks, events and plans.",
      },
      {
        name: "TakShop",
        link: GH + "TakShop",
        summary:
          "Designed the marketplace database schema for listings and user accounts.",
      },
    ],
  },
  html: {
    title: "Built with HTML",
    items: [
      {
        name: "This portfolio",
        link: GH + "samuelzulu.github.io",
        summary:
          "Hand-built, multi-page site with semantic markup, accessible navigation and no frameworks.",
      },
      {
        name: "Smart Course Companion",
        link: GH + "smartcourse-companion",
        summary:
          "Full multi-page frontend: student dashboard, grade tracker and instructor screens.",
      },
    ],
  },
  css: {
    title: "Built with CSS",
    items: [
      {
        name: "This portfolio",
        link: GH + "samuelzulu.github.io",
        summary:
          "Custom design system with tokens, fluid type, motion and a fully responsive layout.",
      },
      {
        name: "Svens Web",
        link: GH + "svens-web",
        tag: "Client",
        summary:
          "Production site for a keynote speaker, styled with Tailwind CSS.",
      },
      {
        name: "Smart Course Companion",
        link: GH + "smartcourse-companion",
        summary: "Styled every screen of the app in vanilla CSS.",
      },
    ],
  },
  javascript: {
    title: "Built with JavaScript",
    items: [
      {
        name: "Smart Course Companion",
        link: GH + "smartcourse-companion",
        summary:
          "Node.js + Express REST API with JWT auth, bcrypt and file uploads via Multer.",
      },
      {
        name: "Svens Web",
        link: GH + "svens-web",
        tag: "Client",
        summary:
          "React site with a testimonials carousel, a Supabase merch shop, an EmailJS contact form and a Vercel order-mail function.",
      },
      {
        name: "Zambia Real Estate Platform",
        link: GH + "zambia-real-estate-platform",
        summary:
          "React + Vite frontend covering customer, agent and admin roles.",
      },
    ],
  },
  git: {
    title: "Git & GitHub",
    items: [
      {
        name: "Every project",
        link: GH,
        summary: "All my work is version-controlled and public on GitHub.",
      },
      {
        name: "Team projects",
        summary:
          "Branches and pull requests on Smart Course Companion (SOEN 287 team) and the Zambia Real Estate Platform.",
      },
    ],
  },
  linux: {
    title: "Linux",
    items: [
      {
        name: "Operating Systems",
        tag: "Coursework",
        summary:
          "Processes, scheduling and the shell, worked on in a Linux environment.",
      },
      {
        name: "Everyday development",
        summary:
          "Comfortable in the terminal for Git, running servers and scripting.",
      },
    ],
  },
};

(function initSkillPopovers() {
  const wrap = document.querySelector(".skills-wrap");
  const popover = document.getElementById("skill-popover");
  if (!wrap || !popover) return;

  const titleEl = popover.querySelector("#skill-popover-title");
  const listEl = popover.querySelector(".skill-popover-list");
  const arrowEl = popover.querySelector(".skill-popover-arrow");
  const closeBtn = popover.querySelector(".skill-popover-close");
  const chips = wrap.querySelectorAll(".skill-tag[data-skill]");
  let activeChip = null;

  function escapeHTML(str) {
    return String(str).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }

  function render(key) {
    const data = SKILL_PROJECTS[key];
    titleEl.textContent = data ? data.title : "Coming soon";
    const items = data
      ? data.items
      : [{ name: "More projects on the way", summary: "Check back soon." }];

    listEl.innerHTML = items
      .map((item) => {
        const tag = item.tag
          ? `<span class="sp-tag">${escapeHTML(item.tag)}</span>`
          : "";
        const link = item.link
          ? `<a href="${escapeHTML(item.link)}" target="_blank" rel="noopener">View &rarr;</a>`
          : tag;
        return `
                <li>
                    <div class="sp-name"><span>${escapeHTML(item.name)}</span>${link}</div>
                    <p>${escapeHTML(item.summary)}</p>
                </li>`;
      })
      .join("");
  }

  function position(chip) {
    const wrapRect = wrap.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const popWidth = popover.offsetWidth;

    const chipCenter = chipRect.left - wrapRect.left + chipRect.width / 2;
    let left = chipCenter - popWidth / 2;
    left = Math.max(0, Math.min(left, wrapRect.width - popWidth));

    const top = chipRect.bottom - wrapRect.top + 12;

    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;

    const arrowX = Math.max(18, Math.min(chipCenter - left, popWidth - 18));
    arrowEl.style.left = `${arrowX}px`;
  }

  function open(chip) {
    if (activeChip) activeChip.setAttribute("aria-expanded", "false");
    activeChip = chip;
    chip.setAttribute("aria-expanded", "true");

    render(chip.dataset.skill);
    popover.hidden = false;
    position(chip);
    requestAnimationFrame(() => popover.classList.add("show"));
  }

  function close({ returnFocus = false } = {}) {
    if (!activeChip) return;
    popover.classList.remove("show");
    popover.hidden = true;
    activeChip.setAttribute("aria-expanded", "false");
    if (returnFocus) activeChip.focus();
    activeChip = null;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      if (activeChip === chip) close();
      else open(chip);
    });
  });

  closeBtn.addEventListener("click", () => close({ returnFocus: true }));

  document.addEventListener("click", (e) => {
    if (activeChip && !popover.contains(e.target)) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close({ returnFocus: true });
  });

  window.addEventListener("resize", () => {
    if (activeChip) position(activeChip);
  });
})();

/* ── 07. Footer: year + local time ───────────── */
(function initFooter() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const clockEl = document.getElementById("local-time");
  if (!clockEl) return;

  let formatter;
  try {
    formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Toronto",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  } catch (err) {
    return;
  }

  function tick() {
    clockEl.textContent = `Montréal ${formatter.format(new Date())}`;
  }

  tick();
  setInterval(tick, 30000);
})();

/* ── 08. Contact form confirmation ───────────── */
if (new URLSearchParams(location.search).get("sent") === "1") {
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.insertAdjacentHTML(
      "beforebegin",
      '<p class="form-success" role="status">Thanks! Your message was sent. I\'ll get back to you soon.</p>',
    );
    history.replaceState(null, "", location.pathname);
  }
}
