
/* =========================================
   FIRDOZ PORTFOLIO - JAVASCRIPT
   Enhanced interactions and animations
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // SETTINGS
    // =====================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const refreshIcons = () => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    // =====================================
    // PRELOADER
    // =====================================

    const preloader = document.getElementById("preloader");

    const hidePreloader = () => {
        if (!preloader) return;

        preloader.classList.add("hide");
    };

    if (document.readyState === "complete") {
        setTimeout(hidePreloader, 300);
    } else {
        window.addEventListener("load", () => {
            setTimeout(hidePreloader, 500);
        }, { once: true });
    }

    // Fallback in case loading takes too long
    setTimeout(hidePreloader, 5000);

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const closeMenu = () => {
        navLinks?.classList.remove("active");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.setAttribute("data-lucide", "menu");
                refreshIcons();
            }
        }
    };

    const openMenu = () => {
        navLinks?.classList.add("active");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "true");
            menuToggle.setAttribute("aria-label", "Close navigation menu");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.setAttribute("data-lucide", "x");
                refreshIcons();
            }
        }
    };

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close menu with Escape key
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close menu when clicking outside
        document.addEventListener("click", event => {
            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }
        });

        // Close menu when returning to desktop layout
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }

    // =====================================
    // DYNAMIC COPYRIGHT YEAR
    // =====================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // =====================================
    // BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    const updateBackToTop = () => {
        if (!backToTop) return;

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    };

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });

    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-main, .stat-card, " +
        ".timeline-item, .project-card, .skill-group, " +
        ".cert-item, .contact .container"
    );

    // Do not animate if the visitor prefers reduced motion
    if (!prefersReducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("reveal");
        });

        if ("IntersectionObserver" in window) {

            const revealObserver = new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {
                            entry.target.classList.add("active");
                            observer.unobserve(entry.target);
                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            revealElements.forEach(element => {
                revealObserver.observe(element);
            });

        } else {
            // Fallback for older browsers
            revealElements.forEach(element => {
                element.classList.add("active");
            });
        }

    } else {
        revealElements.forEach(element => {
            element.classList.add("active");
        });
    }

    // =====================================
    // ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    const setActiveLink = sectionId => {

        navItems.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active-link", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    };

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                const visibleSections = entries
                    .filter(entry => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visibleSections.length > 0) {
                    setActiveLink(visibleSections[0].target.id);
                }

            },
            {
                rootMargin: "-30% 0px -60% 0px",
                threshold: [0, 0.15, 0.3, 0.5]
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

    // =====================================
    // SMOOTH SCROLL FOR INTERNAL LINKS
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

            // Update browser URL without jumping
            if (history.replaceState) {
                history.replaceState(null, "", targetId);
            }

        });

    });

    // =====================================
    // IMAGE LOADING IMPROVEMENT
    // =====================================

    document.querySelectorAll("img").forEach(img => {

        if (!img.hasAttribute("loading")) {
            img.setAttribute("loading", "lazy");
        }

        img.setAttribute("decoding", "async");

    });

    // =====================================
    // INITIALIZE LUCIDE ICONS
    // =====================================

    refreshIcons();

});
