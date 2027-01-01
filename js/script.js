/* ==========================================================================
   LearnHub — Home page interactions
   ========================================================================== */

"use strict";

/* Sample course data. Replace with a fetch() call to your API when a backend
   exists, e.g. fetch("/api/courses").then((r) => r.json()).then(renderCourses); */
const COURSES = [
  {
    title: "HTML & CSS Fundamentals",
    category: "Web Development",
    level: "Beginner",
    lessons: 32,
    hours: 8,
    price: "$19.99",
    emoji: "🎨",
    color: "#e0f2fe",
  },
  {
    title: "JavaScript from Scratch",
    category: "Web Development",
    level: "Beginner",
    lessons: 45,
    hours: 12,
    price: "$24.99",
    emoji: "⚡",
    color: "#fef9c3",
  },
  {
    title: "Python for Data Science",
    category: "Data Science",
    level: "Intermediate",
    lessons: 60,
    hours: 20,
    price: "$29.99",
    emoji: "🐍",
    color: "#dcfce7",
  },
  {
    title: "UI/UX Design Essentials",
    category: "Design",
    level: "Beginner",
    lessons: 28,
    hours: 9,
    price: "$22.99",
    emoji: "🖌️",
    color: "#fae8ff",
  },
  {
    title: "Digital Marketing Basics",
    category: "Business",
    level: "Beginner",
    lessons: 24,
    hours: 6,
    price: "$14.99",
    emoji: "📈",
    color: "#ffe4e6",
  },
  {
    title: "React: Build Real Apps",
    category: "Web Development",
    level: "Advanced",
    lessons: 52,
    hours: 18,
    price: "$34.99",
    emoji: "⚛️",
    color: "#cffafe",
  },
  {
    title: "Machine Learning 101",
    category: "Data Science",
    level: "Intermediate",
    lessons: 48,
    hours: 16,
    price: "$39.99",
    emoji: "🤖",
    color: "#e0e7ff",
  },
  {
    title: "Photography Masterclass",
    category: "Photography",
    level: "All levels",
    lessons: 36,
    hours: 11,
    price: "$18.99",
    emoji: "📷",
    color: "#f3e8ff",
  },
];

/* Render course cards ----------------------------------------------------- */

function courseCard(course) {
  const card = document.createElement("article");
  card.className = "course-card";
  card.dataset.search = `${course.title} ${course.category} ${course.level}`.toLowerCase();

  const thumb = document.createElement("div");
  thumb.className = "course-thumb";
  thumb.style.background = course.color;
  thumb.textContent = course.emoji;

  const body = document.createElement("div");
  body.className = "course-body";

  const title = document.createElement("h3");
  title.textContent = course.title;

  const meta = document.createElement("p");
  meta.className = "course-meta";
  const lessonsSpan = document.createElement("span");
  lessonsSpan.textContent = `${course.lessons} lessons`;
  const hoursSpan = document.createElement("span");
  hoursSpan.textContent = `${course.hours}h`;
  meta.append(lessonsSpan, hoursSpan);

  const tag = document.createElement("span");
  tag.className = "course-tag";
  tag.textContent = course.level;

  const price = document.createElement("span");
  price.className = "course-price";
  price.textContent = course.price;

  body.append(title, meta, tag, price);
  card.append(thumb, body);
  return card;
}

function renderCourses(filter = "") {
  const grid = document.getElementById("courses-grid");
  if (!grid) return;

  grid.innerHTML = "";
  const query = filter.trim().toLowerCase();
  const visible = query
    ? COURSES.filter((c) =>
        `${c.title} ${c.category} ${c.level}`.toLowerCase().includes(query)
      )
    : COURSES;

  visible.forEach((course) => grid.appendChild(courseCard(course)));

  if (visible.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-subtitle";
    empty.textContent = `No courses matched "${filter}". Try another search.`;
    grid.appendChild(empty);
  }
  return visible.length;
}

/* Header / navigation ------------------------------------------------------ */

function initMobileNav() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => nav.classList.toggle("open"));

  // Close the menu when a link is chosen.
  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") nav.classList.remove("open");
  });
}

/* Hero search -------------------------------------------------------------- */

function initSearch() {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const feedback = document.getElementById("search-feedback");
  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const count = renderCourses(input.value);
    if (feedback) {
      feedback.textContent =
        count === undefined
          ? ""
          : count > 0
            ? `Showing ${count} course${count === 1 ? "" : "s"}.`
            : "";
    }
    document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* Newsletter form ----------------------------------------------------------- */

function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const message = document.getElementById("form-message");
  if (!form || !emailInput || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      message.textContent = "Please enter a valid email address.";
      message.classList.add("error");
      return;
    }

    message.classList.remove("error");
    message.textContent = `Thanks! ${email} has been subscribed.`;
    form.reset();
  });
}

function isValidEmail(value) {
  // Lightweight check; rely on server-side validation in production.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* Login / signup modal ------------------------------------------------------- */

function initModal() {
  const overlay = document.getElementById("modal-overlay");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalForm = document.getElementById("modal-form");
  if (!overlay || !modalTitle || !modalForm) return;

  const focusablesIn = () =>
    modalForm.querySelectorAll("input, button").length
      ? modalForm.querySelectorAll("input, button")
      : overlay.querySelectorAll("button");

  function open(title) {
    modalTitle.textContent = title;
    modalMessage.textContent = "";
    modalMessage.classList.remove("error");
    modalForm.reset();
    overlay.hidden = false;
    const fields = focusablesIn();
    if (fields.length) fields[0].focus();
  }

  function close() {
    overlay.hidden = true;
  }

  document.getElementById("login-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    open("Log In");
  });

  document.getElementById("signup-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    open("Sign Up");
  });

  document.getElementById("cta-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    open("Sign Up");
  });

  document.getElementById("modal-close")?.addEventListener("click", close);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) close();
  });

  modalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("modal-email")?.value.trim() ?? "";
    const password =
      document.getElementById("modal-password")?.value.trim() ?? "";

    if (!isValidEmail(email) || password.length < 6) {
      modalMessage.textContent =
        "Enter a valid email and a password of at least 6 characters.";
      modalMessage.classList.add("error");
      return;
    }

    modalMessage.classList.remove("error");
    modalMessage.textContent =
      "Demo only — connect this form to your backend to authenticate.";
  });
}

/* Misc ----------------------------------------------------------------------- */

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderCourses();
  initMobileNav();
  initSearch();
  initNewsletter();
  initModal();
  initYear();
});
