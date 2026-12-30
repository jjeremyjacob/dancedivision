
/* ============================================================
   DANCE DIVISION
   SHARED NAVIGATION SYSTEM
   HTML + CSS + JSON CONFIGURATION
============================================================ */

(() => {
    "use strict";

    /* ========================================================
       01 — NAVIGATION CONFIGURATION
    ======================================================== */

    const navigationConfig = {

        title: "DANCE DIVISION",
        status: "STATUS: PRE-PRODUCTION",

        pages: [
            { number: "01", label: "HOME", href: "index.html" },
            { number: "02", label: "CALENDARS", href: "calendars.html" },
            { number: "03", label: "CHARACTERS", href: "characters.html" },
            { number: "04", label: "CHOREOGRAPHY", href: "choreography.html" },
            { number: "05", label: "COSTUMES", href: "costumes.html" },
            { number: "06", label: "DESIGN", href: "design.html" },
            { number: "07", label: "EPISODES", href: "episodes.html" },
            { number: "08", label: "JOURNAL", href: "journal.html" },
            { number: "09", label: "LOCATIONS", href: "locations.html" },
            { number: "10", label: "MUSIC", href: "music.html" },
            { number: "11", label: "PRODUCTION DESIGN", href: "productiondesign.html" },
            { number: "12", label: "SCRIPT", href: "script.html" },
            { number: "13", label: "SHOT BOOK", href: "shotbook.html" }
        ]

    };

    /* ========================================================
       02 — CURRENT PAGE
    ======================================================== */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    /* ========================================================
       03 — STYLES
    ======================================================== */

    const styles = `

        header.site-header {
            position: sticky !important;
            top: 0;
            z-index: 1100;
            flex-shrink: 0;
            transform: translateY(0);
            transition: transform 220ms ease;
            will-change: transform;

            display: flex;
            flex-wrap: wrap;
            align-items: center;
        }

        header.site-header > .header-title {
            flex: 0 0 auto;
            white-space: nowrap;
            position: relative;
            z-index: 2;
        }

        header.site-header > .header-status {
            display: flex;
            align-items: center;
            white-space: nowrap;
            flex: 1 1 auto;
            min-width: 0;
        }

        header.site-header > .page-nav-toggle {
            flex: 0 0 auto;
            margin-left: auto;
        }

        header.site-header > .page-nav-links {
            flex-basis: 100%;
            width: 100%;
        }

        body.headers-hidden header.site-header {
            transform: translateY(-105%);
        }

        @media (max-width: 700px) {

            header.site-header {
                display: grid;
                grid-template-columns: minmax(0, 1fr) auto;
                grid-template-rows: auto auto;
                column-gap: 12px;
                row-gap: 5px;
                min-height: 64px;
                padding: 10px 16px 8px;
            }

            header.site-header > .header-title {
                grid-column: 1;
                grid-row: 1;
            }

            header.site-header > .page-nav-toggle {
                grid-column: 2;
                grid-row: 1;
                justify-self: end;
            }

            header.site-header > .header-status {
                display: flex;
                grid-column: 1 / -1;
                grid-row: 2;
                font-size: 8px;
                line-height: 1.4;
            }

            header.site-header > .page-nav-links {
                grid-column: 1 / -1;
                grid-row: 3;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            header.site-header {
                transition: none;
            }

        }

    `;


    /* ========================================================
       04 — SHARED PAGE HEADER
    ======================================================== */

    const header = document.createElement("header");
    header.className = "site-header";

    header.innerHTML = `

<a class="header-title" href="index.html">
    ${navigationConfig.title}
</a>

        <div class="header-status">
            <span class="status-dot"></span>
            ${navigationConfig.status}
        </div>

        <button
            class="nav-dropdown-toggle page-nav-toggle"
            id="pageDropdownToggle"
            type="button"
            aria-expanded="false"
            aria-controls="pageNavigation"
        >
            <span>PAGES</span>
            <span class="nav-dropdown-indicator" aria-hidden="true">+</span>
        </button>

        <nav
            class="nav-links page-nav-links"
            id="pageNavigation"
            aria-label="Project pages"
        >

            ${navigationConfig.pages.map(page => `
                <a
                    href="${page.href}"
                    class="${page.href === currentPage ? "active" : ""}"
                    ${page.href === currentPage ? 'aria-current="page"' : ""}
                >
                    <span>${page.number}</span>
                    ${page.label}
                </a>
            `).join("")}

        </nav>

    `;

    /* ========================================================
       06 — INSERT NAVIGATION
    ======================================================== */

    const main = document.querySelector("main");

    if (main) {

        document.body.insertBefore(header, main);

    }

    /* ========================================================
       07 — INJECT CSS
    ======================================================== */

    const styleElement = document.createElement("style");
    styleElement.id = "dance-division-navigation-styles";
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);

    /* ========================================================
       08 — DROPDOWN FUNCTIONALITY
    ======================================================== */

    function setupDropdown(toggleId, navId, boundarySelector) {

        const toggle = document.getElementById(toggleId);
        const nav = document.getElementById(navId);
        const boundary = document.querySelector(boundarySelector);

        if (!toggle || !nav || !boundary) return;

        const closeMenu = () => {
            toggle.setAttribute("aria-expanded", "false");
            nav.classList.remove("is-dropdown-open");
        };

        const openMenu = () => {
            toggle.setAttribute("aria-expanded", "true");
            nav.classList.add("is-dropdown-open");
        };

        const hoverDropdownQuery = window.matchMedia(
            "(hover: hover) and (max-width: 1250px)"
        );

        toggle.addEventListener("click", () => {

            const alreadyOpen =
                toggle.getAttribute("aria-expanded") === "true";

            if (hoverDropdownQuery.matches && alreadyOpen) return;

            const open =
                !alreadyOpen;

            toggle.setAttribute("aria-expanded", String(open));
            nav.classList.toggle("is-dropdown-open", open);

        });

        toggle.addEventListener("mouseenter", () => {
            if (hoverDropdownQuery.matches) openMenu();
        });

        nav.addEventListener("mouseenter", () => {
            if (hoverDropdownQuery.matches) openMenu();
        });

        boundary.addEventListener("mouseleave", () => {
            if (hoverDropdownQuery.matches) closeMenu();
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (!boundary.contains(event.target)) closeMenu();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
                toggle.focus();
            }
        });

        const desktopQuery = window.matchMedia("(min-width: 1251px)");

        const resetForViewport = () => {
            if (desktopQuery.matches) closeMenu();
        };

        if (desktopQuery.addEventListener) {
            desktopQuery.addEventListener("change", resetForViewport);
        } else {
            desktopQuery.addListener(resetForViewport);
        }

    }

    setupDropdown(
        "pageDropdownToggle",
        "pageNavigation",
        ".site-header"
    );

    /* ========================================================
       10 — SCROLL HIDE / REVEAL
    ======================================================== */

    let previousY = window.scrollY || 0;
    let scheduled = false;

    const measure = () => {

        document.documentElement.style.setProperty(
            "--site-header-height",
            `${header.getBoundingClientRect().height}px`
        );

    };

    const updateScroll = () => {

        const currentY = Math.max(0, window.scrollY || 0);
        const delta = currentY - previousY;

        const menuOpen = !!document.querySelector(".is-dropdown-open");

        if (currentY < 80 || menuOpen) {

            document.body.classList.remove("headers-hidden");

        } else if (delta > 4 && currentY > 120) {

            document.body.classList.add("headers-hidden");

        } else if (delta < -4) {

            document.body.classList.remove("headers-hidden");

        }

        previousY = currentY;
        scheduled = false;

    };

    window.addEventListener("scroll", () => {

        if (!scheduled) {
            scheduled = true;
            window.requestAnimationFrame(updateScroll);
        }

    }, { passive: true });

    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure, { once: true });

    measure();

})();
