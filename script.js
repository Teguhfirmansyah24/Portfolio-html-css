"use strict";

const DESKTOP_QUERY = window.matchMedia("(min-width: 900px)");

function markJsEnabled() {
  document.documentElement.classList.add("js");
}

function setCurrentYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = year;
  });
}

function initHeaderScrollState() {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  };

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.addEventListener("click", () => setOpen(!isOpen()));

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  DESKTOP_QUERY.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
}

function initActiveNavHighlight() {
  const links = document.querySelectorAll(".nav__link");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const linkById = new Map();
  links.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) linkById.set(id, { link, section });
  });

  const setActive = (id) => {
    linkById.forEach(({ link }, key) => {
      const active = key === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );

  linkById.forEach(({ section }) => observer.observe(section));
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 80) setActive(null);
    },
    { passive: true },
  );
}

const PROJECTS = [
  {
    title: "Ticketing & Event Management Platform",
    category: "Web application",
    overview:
      "A web-based platform for browsing events and managing ticket bookings, built with Laravel and Tailwind CSS.",
    stack: ["Laravel", "Tailwind CSS", "MySQL"],
    image: {
      src: "./image/ticketing.png",
      alt: "Screenshot of the Ticketing & Event Management Platform",
      width: 1920,
      height: 1080,
    },
    repoUrl: null,
    demoUrl: null,
    featured: true,
  },
  {
    title: "School Complaint & Aspiration Platform",
    category: "Web application",
    overview:
      "A platform for students to submit complaints and aspirations that can be tracked and managed by the school.",
    stack: ["Laravel", "Vue", "Tailwind CSS", "MySQL"],
    image: {
      src: "./image/sapa.png",
      alt: "Screenshot of the School Complaint & Aspiration Platform",
      width: 1920,
      height: 1080,
    },
    repoUrl: null,
    demoUrl: null,
    featured: false,
  },
  {
    title: "Financial Tracking Application",
    category: "Web application",
    overview:
      "A web application for recording income and expenses, with a clear overview of financial activity.",
    stack: ["Laravel", "Tailwind CSS", "MySQL"],
    image: {
      src: "./image/tracking-keuangan.png",
      alt: "Screenshot of the Financial Tracking web application",
      width: 1920,
      height: 1080,
    },
    repoUrl: null,
    demoUrl: null,
    featured: false,
  },
  {
    title: "E-Commerce Platform",
    category: "Web application",
    overview:
      "An online store application with a product catalog and a complete shopping flow.",
    stack: ["Laravel", "Tailwind CSS", "MySQL"],
    image: {
      src: "./image/e-commerce.png",
      alt: "Screenshot of the E-Commerce web application",
      width: 1920,
      height: 1080,
    },
    repoUrl: null,
    demoUrl: null,
    featured: false,
  },
];

const ARROW_ICON = `
  <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 17 17 7" /><path d="M7 7h10v10" />
  </svg>`;

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function buildMockup(type) {
  const mockups = {
    "web-grid": `
      <div class="mock mock--web" aria-hidden="true">
        <div class="mock__bar"></div>
        <div class="mock__body mock__body--grid">
          <div class="mock__block mock__block--accent mock__block--wide"></div>
          <div class="mock__block"></div>
          <div class="mock__block"></div>
          <div class="mock__block"></div>
        </div>
      </div>`,
    "web-form": `
      <div class="mock mock--web" aria-hidden="true">
        <div class="mock__bar"></div>
        <div class="mock__body">
          <div class="mock__line"></div>
          <div class="mock__block"></div>
          <div class="mock__line mock__line--short"></div>
          <div class="mock__block mock__block--accent"></div>
        </div>
      </div>`,
    "mobile-list": `
      <div class="mock mock--mobile" aria-hidden="true">
        <div class="mock__block mock__block--accent"></div>
        <div class="mock__block"></div>
        <div class="mock__block"></div>
        <div class="mock__block"></div>
      </div>`,
    "mobile-chart": `
      <div class="mock mock--mobile" aria-hidden="true">
        <div class="mock__line mock__line--short"></div>
        <div class="mock__chart">
          <span style="height: 35%"></span>
          <span style="height: 60%"></span>
          <span style="height: 45%"></span>
          <span style="height: 80%"></span>
          <span style="height: 55%"></span>
        </div>
        <div class="mock__block"></div>
      </div>`,
  };

  return mockups[type] || mockups["web-grid"];
}

function buildPreview(project) {
  const tag = project.isPlaceholder
    ? `<span class="project__tag">Placeholder preview</span>`
    : "";

  if (project.image) {
    const { src, alt, width, height } = project.image;
    return `
      <div class="project__preview">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" />
      </div>`;
  }

  return `<div class="project__preview">${buildMockup(project.preview)}${tag}</div>`;
}

function buildLink(label, url, projectTitle) {
  if (!url) return "";
  return `
    <a class="project__link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
      ${label}<span class="visually-hidden"> for ${escapeHtml(projectTitle)}</span>
      ${ARROW_ICON}
    </a>`;
}

function buildLinks(project) {
  const links =
    buildLink("Repository", project.repoUrl, project.title) +
    buildLink("Live demo", project.demoUrl, project.title);

  return links
    ? `<div class="project__links">${links}</div>`
    : `<p class="project__note">Links will be added when this project is published.</p>`;
}

function buildProjectCard(project) {
  const stack = project.stack
    .map((tech) => `<li>${escapeHtml(tech)}</li>`)
    .join("");

  return `
    <li class="project${project.featured ? " project--featured" : ""}">
      <article class="project__card">
        ${buildPreview(project)}
        <div class="project__body">
          <p class="project__category">${escapeHtml(project.category)}</p>
          <h3 class="project__title">${escapeHtml(project.title)}</h3>
          <p class="project__overview">${escapeHtml(project.overview)}</p>
          <ul class="project__stack" role="list" aria-label="Technologies used">${stack}</ul>
          <div class="project__footer">${buildLinks(project)}</div>
        </div>
      </article>
    </li>`;
}

function renderProjects() {
  const list = document.querySelector("[data-projects]");
  if (!list) return;
  list.innerHTML = PROJECTS.map(buildProjectCard).join("");
}

const CONTACT = {
  email: "YOUR_EMAIL_ADDRESS",
  linkedinUrl: "YOUR_LINKEDIN_URL",
};

const isPlaceholder = (value) => value.startsWith("YOUR_");

/** Fills the email and LinkedIn links, or marks them as not set yet. */
function renderContactLinks() {
  const setup = (selector, value, buildHref, displayText) => {
    const link = document.querySelector(selector);
    if (!link) return;

    if (isPlaceholder(value)) {
      link.classList.add("is-placeholder");
      link.removeAttribute("href");
      link.removeAttribute("target");
      link.setAttribute("aria-disabled", "true");
      return;
    }

    link.href = buildHref(value);
    link.querySelector("[data-contact-value]").textContent = displayText(value);
  };

  setup(
    "[data-contact-email]",
    CONTACT.email,
    (v) => `mailto:${v}`,
    (v) => v,
  );
  setup(
    "[data-contact-linkedin]",
    CONTACT.linkedinUrl,
    (v) => v,
    (v) => v.replace(/^https?:\/\/(www\.)?/, ""),
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field) {
  const value = field.value.trim();

  if (!value) return "This field is required.";
  if (field.type === "email" && !EMAIL_PATTERN.test(value)) {
    return "Enter a valid email address.";
  }
  return "";
}

function setFieldError(field, message) {
  const errorElement = document.getElementById(`${field.id}-error`);
  if (!errorElement) return;

  errorElement.textContent = message;
  errorElement.hidden = !message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  if (!form || !status) return;

  const fields = Array.from(form.querySelectorAll("input, textarea"));

  const showStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () =>
      setFieldError(field, validateField(field)),
    );
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        setFieldError(field, validateField(field));
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showStatus("");

    let firstInvalid = null;
    fields.forEach((field) => {
      const message = validateField(field);
      setFieldError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showStatus("Please fix the highlighted fields.", true);
      return;
    }

    const data = new FormData(form);
    const subject = `Portfolio message from ${data.get("name").trim()}`;
    const body = `${data.get("message").trim()}\n\nFrom: ${data.get("name").trim()} (${data.get("email").trim()})`;

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showStatus(
      "Your email app should open with the message ready. Press send there to deliver it.",
    );
  });
}

function init() {
  markJsEnabled();
  setCurrentYear();
  initHeaderScrollState();
  initMobileNav();
  renderProjects();
  renderContactLinks();
  initContactForm();
  initActiveNavHighlight();
}

init();
