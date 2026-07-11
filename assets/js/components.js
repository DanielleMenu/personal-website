const navItems = [
  { href: "index.html", label: "Home" },
  { href: "projects.html", label: "Projects" },
  { href: "talks.html", label: "Talks" },
  { href: "contact.html", label: "Contact" }
];

function normalizePath(pathname) {
  const clean = pathname.split("/").pop() || "index.html";
  return clean === "" ? "index.html" : clean;
}

function navLinksHtml(currentPath) {
  return navItems
    .map((item) => {
      const current = currentPath === item.href ? ' aria-current="page"' : "";
      return `<li><a href="${item.href}"${current}>${item.label}</a></li>`;
    })
    .join("");
}

function mobileLinksHtml(currentPath) {
  return navItems
    .map((item) => {
      const current = currentPath === item.href ? ' aria-current="page"' : "";
      return `<a href="${item.href}"${current}>${item.label}</a>`;
    })
    .join("");
}

function createNavbar() {
  const currentPath = normalizePath(window.location.pathname);

  return `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header" aria-label="Main navigation">
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="Danielle Menuhin home">
          <img class="brand-logo" src="assets/images/logo-square.png" alt="Danielle Menuhin logo" />
          <span class="brand-text">Danielle Menuhin</span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav-links">${navLinksHtml(currentPath)}</ul>
        </nav>
        <div class="nav-actions">
          <button class="theme-toggle" type="button" aria-label="Toggle dark mode" title="Toggle dark mode">
            <span aria-hidden="true">Theme</span>
          </button>
          <button class="mobile-menu-button" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle navigation">
            <span aria-hidden="true">Menu</span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" class="mobile-menu">
        <div class="container" aria-label="Mobile navigation">${mobileLinksHtml(currentPath)}</div>
      </div>
    </header>
  `;
}

function createFooter() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-wrap">
        <p>(c) ${year} Danielle Menuhin. Building reliable AI systems with data operations discipline.</p>
        <nav class="footer-nav" aria-label="Footer">
          <a href="projects.html">Projects</a>
          <a href="talks.html">Talks</a>
          <a href="contact.html">Contact</a>
        </nav>
      </div>
    </footer>
  `;
}

function mountComponent(selector, renderer) {
  const target = document.querySelector(selector);
  if (target) {
    target.innerHTML = renderer();
  }
}

window.SiteComponents = {
  mountAll() {
    mountComponent('[data-component="navbar"]', createNavbar);
    mountComponent('[data-component="footer"]', createFooter);
  }
};
