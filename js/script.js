// =====================================
// T'LIZ EVENT — INTERACTIONS DU SITE
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // MENU MOBILE
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        const closeMenu = () => {
            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
            menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");

            menuToggle.innerHTML = isOpen
                ? '<i class="fas fa-times" aria-hidden="true"></i>'
                : '<i class="fas fa-bars" aria-hidden="true"></i>';
        });

       navbar.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        // Ne pas fermer le menu lorsqu'on ouvre un sous-menu
        const isDropdown = link.parentElement.classList.contains("dropdown");

        if (window.innerWidth <= 768 && isDropdown) {
            return;
        }

        // Fermer le menu après sélection d'un lien
        closeMenu();

    });

});

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 1000) closeMenu();
        });
    }

    // MODE CLAIR / SOMBRE
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

    const applyTheme = isDark => {
        document.body.classList.toggle("dark-mode", isDark);

        if (themeIcon) {
            themeIcon.classList.toggle("fa-sun", isDark);
            themeIcon.classList.toggle("fa-moon", !isDark);
        }

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Activer le mode clair" : "Activer le mode sombre"
            );
        }
    };

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("theme") || "light";
    } catch (error) {}

    applyTheme(savedTheme === "dark");

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = !document.body.classList.contains("dark-mode");

            applyTheme(isDark);

            try {
                localStorage.setItem("theme", isDark ? "dark" : "light");
            } catch (error) {}
        });
    }

    // APPARITION AU DÉFILEMENT
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("is-visible"));
    }
    // =====================================
// ANIMATION PROGRESSIVE DES CARTES
// =====================================

const animatedCards = document.querySelectorAll(
    ".service-card, .realisation-card"
);

if ("IntersectionObserver" in window) {

    const cardObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    animatedCards.forEach((card, index) => {

        card.classList.add("reveal-item");

        // Décalage progressif des animations
        card.style.transitionDelay = `${(index % 4) * 120}ms`;

        cardObserver.observe(card);

    });

} else {

    animatedCards.forEach(card => {
        card.classList.add("is-visible");
    });

}

    // ANNÉE AUTOMATIQUE DU PIED DE PAGE
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =====================================
// COMPTEURS ANIMÉS — STATISTIQUES
// T'LIZ EVENT
// =====================================

const counters = document.querySelectorAll("[data-count]");

const animateCounter = (counter) => {

    const target = Number(counter.dataset.count);
    const duration = 2000;
    const startTime = performance.now();

    const formatter = new Intl.NumberFormat("fr-FR");

    const updateCounter = (currentTime) => {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        // Animation progressive avec ralentissement
        const easedProgress = 1 - Math.pow(1 - progress, 4);

        const currentValue = Math.floor(
            target * easedProgress
        );

        counter.textContent = formatter.format(currentValue);

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = formatter.format(target);
        }

    };

    requestAnimationFrame(updateCounter);
};

// Respect des préférences d'accessibilité
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {

    counters.forEach(counter => {
        counter.textContent = new Intl.NumberFormat("fr-FR")
            .format(Number(counter.dataset.count));
    });

} else if ("IntersectionObserver" in window) {

    const statsObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        statsObserver.observe(counter);
    });

} else {

    counters.forEach(counter => {
        counter.textContent = new Intl.NumberFormat("fr-FR")
            .format(Number(counter.dataset.count));
    });

}

});

// =====================================
// GESTION DES SOUS-MENUS MOBILES
// =====================================

document.querySelectorAll(".dropdown > a").forEach(link => {

    link.addEventListener("click", function(event) {

        if (window.innerWidth <= 768) {

            event.preventDefault();

            const dropdown = this.parentElement;
            const isOpen = dropdown.classList.contains("open");

            // Fermer tous les autres sous-menus
            document.querySelectorAll(".dropdown").forEach(menu => {

                menu.classList.remove("open");

                const menuLink = menu.querySelector(":scope > a");

                if (menuLink) {
                    menuLink.setAttribute("aria-expanded", "false");
                }

            });

            // Ouvrir le sous-menu sélectionné
            if (!isOpen) {

                dropdown.classList.add("open");

                this.setAttribute("aria-expanded", "true");

            }

        }

    });

});
