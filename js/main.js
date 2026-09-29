// ── Mobile Nav Toggle ────────────────────────
const toggleBtn = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");

if (toggleBtn && navMenu) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close menu when clicking a link (mobile)
  navMenu.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "a") {
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open menu");
    }
  });
}

// Dark Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
const moon = document.getElementById("icon-moon");
const sun = document.getElementById("icon-sun");

if (themeToggle && moon && sun) {
  // Apply saved preference on load
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    moon.style.display = "none";
    sun.style.display = "block";
  }

  themeToggle.addEventListener("click", () => {
    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      moon.style.display = "block";
      sun.style.display = "none";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      moon.style.display = "none";
      sun.style.display = "block";
    }
  });
}

// Active Nav Highlight (index.html only)
const sections = document.querySelectorAll("section[id]");
const allNavLinks = document.querySelectorAll(".nav-links a");

if (sections.length && allNavLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          allNavLinks.forEach((link) => link.classList.remove("active"));
          const active = document.querySelector(
            `.nav-links a[href="#${entry.target.id}"]`,
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { threshold: 0.4 },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// Footer Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Stagger Project Cards
document.querySelectorAll(".project-card.reveal").forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});

// Reveal on Scroll
const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

reveals.forEach((el) => revealObserver.observe(el));

// ── Skill Popovers (about.html) ─────────────────
// Edit this object to change what shows up for each skill.
// Each entry: name, summary, optional link, optional tag (e.g. "Coursework").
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
          "Custom design system with CSS variables, dark mode and a fully responsive layout.",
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
          "React site with a testimonials carousel, a merch shop on Supabase and a serverless contact form.",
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

  // Place the popover just under the chip, clamped inside the section,
  // with the arrow pointing at the chip.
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

  // Click outside closes it
  document.addEventListener("click", (e) => {
    if (activeChip && !popover.contains(e.target)) close();
  });

  // Escape closes it
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close({ returnFocus: true });
  });

  // Keep it attached to the chip if the layout changes
  window.addEventListener("resize", () => {
    if (activeChip) position(activeChip);
  });
})();

// ── Contact Form Success Message ────────────────
if (new URLSearchParams(location.search).get("sent") === "1") {
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.insertAdjacentHTML(
      "beforebegin",
      '<p class="form-success" role="status">Thanks! Your message was sent. I\'ll get back to you soon.</p>',
    );
    // Clean the URL so a refresh doesn't show the message again
    history.replaceState(null, "", location.pathname);
  }
}
