const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Buka menu navigasi");
        });
    });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        const active = link.getAttribute("href") === `#${entry.target.id}`;
                        link.classList.toggle("active", active);
                    });
                }
            });
        },
        { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
}

// Reveal sections and cards as they enter the viewport.
const revealTargets = document.querySelectorAll(".intro-grid, .value-item, .section-heading, .program-card, .activity-feature, .activity-small, .quote-inner, .team-panel, .contact-grid");

revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (element.classList.contains("value-item") || element.classList.contains("program-card") || element.classList.contains("activity-small")) {
        element.classList.add(`reveal-delay-${(index % 3) + 1}`);
    }
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    revealTargets.forEach((element) => revealObserver.observe(element));
} else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
}


// Ubah navbar dari transparan menjadi solid ketika halaman mulai digulir.
const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
    const updateHeaderOnScroll = () => {
        siteHeader.classList.toggle("scrolled", window.scrollY > 50);
    };

    updateHeaderOnScroll();
    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
}


/* ===== Galeri kegiatan interaktif ===== */
document.querySelectorAll("[data-activity-gallery]").forEach((gallery) => {
    const mainImage = gallery.querySelector("[data-activity-main-image]");
    const imageFrame = gallery.querySelector(".activity-main-image");
    const content = gallery.querySelector(".activity-gallery-content");
    const thumbnails = Array.from(gallery.querySelectorAll(".activity-thumbnail"));
    const category = gallery.querySelector("[data-activity-category]");
    const title = gallery.querySelector("[data-activity-title]");
    const date = gallery.querySelector("[data-activity-date]");
    const location = gallery.querySelector("[data-activity-location]");
    const summary = gallery.querySelector("[data-activity-summary]");
    const counter = gallery.querySelector("[data-activity-counter]");

    const selectActivity = (button, index) => {
        if (!button || !mainImage) return;

        thumbnails.forEach((thumbnail) => {
            const active = thumbnail === button;
            thumbnail.classList.toggle("is-active", active);
            thumbnail.setAttribute("aria-pressed", String(active));
        });

        imageFrame?.classList.add("is-changing");
        content?.classList.add("is-changing");

        const nextImage = button.dataset.image;
        const nextAlt = button.dataset.alt || "";
        const preload = new Image();

        preload.onload = () => {
            mainImage.src = nextImage;
            mainImage.alt = nextAlt;
            imageFrame?.classList.remove("is-changing");
            content?.classList.remove("is-changing");
        };

        preload.onerror = () => {
            mainImage.src = nextImage;
            mainImage.alt = nextAlt;
            imageFrame?.classList.remove("is-changing");
            content?.classList.remove("is-changing");
        };

        preload.src = nextImage;

        if (category) category.textContent = button.dataset.category || "";
        if (title) title.textContent = button.dataset.title || "";
        if (date) date.textContent = button.dataset.date || "";
        if (location) location.textContent = button.dataset.location || "";
        if (summary) summary.textContent = button.dataset.summary || "";
        if (counter) {
            const current = String(index + 1).padStart(2, "0");
            counter.innerHTML = `${current} <i>/ ${String(thumbnails.length).padStart(2, "0")}</i>`;
        }
    };

    thumbnails.forEach((button, index) => {
        button.addEventListener("click", () => selectActivity(button, index));
    });
});
