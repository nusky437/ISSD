const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const topBar = document.querySelector(".top-bar");
const siteHeader = document.querySelector(".site-header");

function syncHeaderOffset() {
  const topBarHeight = topBar ? topBar.offsetHeight : 0;
  const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;

  document.documentElement.style.setProperty("--topbar-height", `${topBarHeight}px`);
  document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);
  document.documentElement.style.setProperty("--header-offset", `${topBarHeight + headerHeight}px`);
}

syncHeaderOffset();

window.addEventListener("load", syncHeaderOffset);
window.addEventListener("resize", syncHeaderOffset);

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

// Overlay click-ல் close ஆகும்
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) {
      this.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// ESC key-ல் close ஆகும்
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});
