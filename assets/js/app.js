(function initSite() {
  const root = document.documentElement;
  const THEME_KEY = "dm-theme";

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const current = root.getAttribute("data-theme") || "light";
    applyTheme(current === "light" ? "dark" : "light");
  }

  function setupThemeToggle() {
    const btn = document.querySelector(".theme-toggle");
    if (!btn) {
      return;
    }
    btn.addEventListener("click", toggleTheme);
  }

  function setupMobileMenu() {
    const btn = document.querySelector(".mobile-menu-button");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) {
      return;
    }

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("open", !expanded);
    });
  }

  function setupRevealAnimations() {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  function setCurrentYear() {
    const yearNode = document.querySelector("[data-current-year]");
    if (yearNode) {
      yearNode.textContent = new Date().getFullYear();
    }
  }

  function setupContactForm() {
    const form = document.querySelector("[data-contact-form]");
    const status = document.querySelector("[data-form-status]");
    if (!form || !status) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = "Thanks for reaching out. This demo form is ready to connect to your preferred form backend.";
      form.reset();
    });
  }

  function setupCopyEmailButton() {
    const copyButton = document.querySelector("[data-copy-email]");
    const status = document.querySelector("[data-copy-email-status]");
    if (!copyButton) {
      return;
    }

    copyButton.addEventListener("click", async () => {
      const email = copyButton.getAttribute("data-copy-email-value");
      if (!email) {
        return;
      }

      try {
        await navigator.clipboard.writeText(email);
        if (status) {
          status.textContent = "Email copied to clipboard.";
        }
      } catch (_error) {
        if (status) {
          status.textContent = "Couldn't copy automatically. Please copy: " + email;
        }
      }
    });
  }

  applyTheme(getPreferredTheme());

  if (window.SiteComponents && typeof window.SiteComponents.mountAll === "function") {
    window.SiteComponents.mountAll();
  }

  setupThemeToggle();
  setupMobileMenu();
  setupRevealAnimations();
  setCurrentYear();
  setupContactForm();
  setupCopyEmailButton();
})();
