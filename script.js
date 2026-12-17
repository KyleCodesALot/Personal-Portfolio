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

// ===== Scroll-Reveal with Intersection Observer =====
const animatedSections = document.querySelectorAll(".section-animate");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            let order = 0;
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Stagger cards that appear at the same time
                    entry.target.style.setProperty("--delay", `${order++ * 90}ms`);
                    entry.target.classList.add("visible");
                    // Once revealed, stop watching (animate only once)
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            // Reveal as soon as a card's top edge clears the bottom 8% of the screen,
            // so even very tall cards on short screens animate in reliably
            threshold: 0,
            rootMargin: "0px 0px -8% 0px"
        }
    );

    animatedSections.forEach(section => revealObserver.observe(section));
} else {
    animatedSections.forEach(section => section.classList.add("visible"));
}

// ===== Smooth Scroll for in-page anchors =====
document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const id = this.getAttribute("href");
        const target = id === "#top" ? document.body : document.querySelector(id);
        if (!target) return;

        e.preventDefault();
        const headerHeight = header.offsetHeight;
        // Cards that haven't revealed yet still sit 18px lower than their final spot
        const pendingOffset = target.matches(".section-animate:not(.visible)") ? 18 : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16 - pendingOffset;

        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });
});

// ===== Card spotlight that follows the cursor =====
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".main-container").forEach(card => {
        card.addEventListener("pointermove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
    });
}
