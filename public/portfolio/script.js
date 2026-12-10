/* ==========================================================================
   Muhammad Hamza — Portfolio
   ========================================================================== */

/* --------------------------------------------------------------------------
   SITE SETTINGS — edit your details here. Every contact link and GitHub
   button on the page is updated from these values automatically.
   -------------------------------------------------------------------------- */
const SITE = {
  email: "hamza483312@gmail.com",
  githubUsername: "hamza483312-crypto",
  linkedinUrl: "https://www.linkedin.com/in/hamza-simoile-a00a1b337/",

  // Words typed out in the hero, in order. The last one stays on screen.
  typedPhrases: ["Python", "Data Analysis", "Software Development", "Artificial Intelligence"],
};

(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  /* ---- 1. Contact links & GitHub buttons -------------------------------- */
  function applySiteSettings() {
    const githubUrl = `https://github.com/${SITE.githubUsername}`;
    const links = {
      email: `mailto:${SITE.email}`,
      github: githubUrl,
      linkedin: SITE.linkedinUrl,
    };
    const labels = {
      email: SITE.email,
      github: stripProtocol(githubUrl),
      linkedin: stripProtocol(SITE.linkedinUrl),
    };

    $$("[data-link]").forEach((el) => {
      const url = links[el.dataset.link];
      if (url) el.href = url;
    });
    $$("[data-text]").forEach((el) => {
      const label = labels[el.dataset.text];
      if (label) el.textContent = label;
    });
    // Project buttons: <a data-repo="repository-name">
    $$("[data-repo]").forEach((el) => {
      el.href = `${githubUrl}/${el.dataset.repo}`;
    });
  }

  /* ---- 2. Mobile navigation --------------------------------------------- */
  function initNavigation() {
    const header = $("#header");
    const toggle = $("#nav-toggle");
    const menu = $("#nav-menu");
    if (!header || !toggle || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    $$(".nav__link", menu).forEach((link) => link.addEventListener("click", () => setOpen(false)));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) setOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) setOpen(false);
    });

    // Glass background once the page is scrolled
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- 3. Highlight the current section in the nav ----------------------- */
  function initActiveLinks() {
    const links = $$(".nav__link");
    const sections = links.map((link) => $(link.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /* ---- 4. Scroll-reveal animations --------------------------------------- */
  function initReveal() {
    const items = $$(".reveal");
    const show = (el) => {
      el.classList.add("is-visible");
      // Once the entrance has finished, let the element's hover transition take over.
      el.addEventListener("transitionend", () => el.classList.add("is-revealed"), { once: true });
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible", "is-revealed"));
      return;
    }

    // Stagger children of grids marked with .stagger
    $$(".stagger").forEach((group) => {
      $$(".reveal", group).forEach((el, index) => el.style.setProperty("--i", index % 4));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---- 5. Typing effect in the hero -------------------------------------- */
  function initTyping() {
    const target = $("#typed");
    const phrases = SITE.typedPhrases;
    if (!target || !phrases.length) return;

    const last = phrases[phrases.length - 1];
    if (prefersReducedMotion) {
      target.textContent = last;
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    target.textContent = "";

    const tick = () => {
      const phrase = phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      target.textContent = phrase.slice(0, charIndex);

      let delay = deleting ? 35 : 75;
      if (!deleting && charIndex === phrase.length) {
        if (phraseIndex === phrases.length - 1) return; // stop on the last phrase
        deleting = true;
        delay = 1300;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex += 1;
        delay = 300;
      }
      window.setTimeout(tick, delay);
    };
    window.setTimeout(tick, 700);
  }

  /* ---- 6. Copy email button ---------------------------------------------- */
  function initCopyEmail() {
    const button = $("#copy-email");
    const status = $("#copy-status");
    if (!button || !status) return;

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE.email);
        status.textContent = "Email address copied to clipboard.";
      } catch (error) {
        status.textContent = `Copy didn't work here. My email is ${SITE.email}`;
      }
      window.setTimeout(() => (status.textContent = ""), 4000);
    });
  }

  /* ---- 7. Footer year ----------------------------------------------------- */
  function initYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  applySiteSettings();
  initNavigation();
  initActiveLinks();
  initReveal();
  initTyping();
  initCopyEmail();
  initYear();
})();
