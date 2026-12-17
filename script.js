const header = document.querySelector("header");
const menu = document.querySelector(".nav-links");
const hamburger = document.querySelector(".hamburger");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Hamburger Menu Toggle =====
function toggleMenu(force) {
    const isOpen = menu.classList.toggle("active", force);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

hamburger.addEventListener("click", () => toggleMenu());

// Close mobile menu when a nav link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
});

// Close mobile menu with Escape or a click outside the header
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("active")) {
        toggleMenu(false);
        hamburger.focus();
    }
});

document.addEventListener("click", (e) => {
    if (menu.classList.contains("active") && !header.contains(e.target)) {
        toggleMenu(false);
    }
});

// ===== Header border once the page scrolls =====
function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// ===== Smooth Scroll for in-page anchors =====
document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const id = this.getAttribute("href");
        const target = id === "#top" ? document.body : document.querySelector(id);
        if (!target) return;

        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });
});
