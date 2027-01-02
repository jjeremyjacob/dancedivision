
/* ============================================================
   DANCE DIVISION
   SHARED NAVIGATION SYSTEM
   EDITORIAL NAVIGATION — 2027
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

        /* ----------------------------------------------------
           HEADER
        ---------------------------------------------------- */

        header.site-header {
            position: sticky !important;
            top: 0;
            z-index: 1100;

            width: 100%;
            box-sizing: border-box;

            display: grid;
            grid-template-columns: auto 1fr auto;
            grid-template-rows: auto auto;
            align-items: center;

            column-gap: clamp(24px, 4vw, 64px);
            row-gap: 0;

            padding: 19px clamp(22px, 4vw, 64px) 19px;

            background: #110d0e;
            color: #f0eadc;

            border-bottom: 1px solid rgba(240, 234, 220, 0.16);

            transition:
                transform 300ms cubic-bezier(.2,.7,.2,1),
                background 300ms ease;

            will-change: transform;
        }


        /* ----------------------------------------------------
           TITLE
        ---------------------------------------------------- */

        header.site-header > .header-title {
            grid-column: 1;
            grid-row: 1;

            display: inline-block;
            position: relative;
            z-index: 2;

            width: fit-content;

            color: #f0eadc;
            text-decoration: none;

            font-family: "Manrope", sans-serif;
            font-size: clamp(15px, 1.35vw, 20px);
            font-weight: 800;

            letter-spacing: -0.065em;
            line-height: 1;

            white-space: nowrap;

            transition: color 200ms ease;
        }

        header.site-header > .header-title:hover {
            color: #ff1744;
        }


        /* ----------------------------------------------------
           STATUS
        ---------------------------------------------------- */

        header.site-header > .header-status {
            grid-column: 2;
            grid-row: 1;

            display: flex;
            align-items: center;
            gap: 10px;

            min-width: 0;

            color: rgba(240, 234, 220, 0.62);

            font-family: "DM Mono", monospace;
            font-size: 9px;
            font-weight: 400;

            letter-spacing: 0.075em;
            line-height: 1;

            white-space: nowrap;
        }

        .header-status .status-dot {
            display: block;

            width: 7px;
            height: 7px;

            flex: 0 0 7px;

            border-radius: 50%;
            background: #ff1744;

            box-shadow: 0 0 9px rgba(255, 23, 68, 0.35);
        }


        /* ----------------------------------------------------
           MENU BUTTON
        ---------------------------------------------------- */

        header.site-header > .page-nav-toggle {
            grid-column: 3;
            grid-row: 1;

            display: flex;
            align-items: center;
            justify-content: center;
            gap: 17px;

            min-height: 38px;
            padding: 0;

            border: 0;
            background: transparent;

            color: #f0eadc;

            font-family: "DM Mono", monospace;
            font-size: 10px;
            font-weight: 400;

            letter-spacing: 0.12em;

            cursor: pointer;

            transition: color 200ms ease;
        }

        .page-nav-toggle:hover {
            color: #ff1744;
        }


        /* ----------------------------------------------------
           PLUS INDICATOR
        ---------------------------------------------------- */

        .nav-dropdown-indicator {
            display: flex;
            align-items: center;
            justify-content: center;

            width: 25px;
            height: 25px;
            flex: 0 0 25px;

            border: none;
            background: transparent;

            color: #ff1744;

            font-family: Arial, sans-serif;
            font-size: 23px;
            font-weight: 300;
            line-height: 1;

            transition:
                transform 350ms ease,
                color 250ms ease;
        }

        .page-nav-toggle:hover .nav-dropdown-indicator {
            color: #f0eadc;
        }

        .page-nav-toggle[aria-expanded="true"]
        .nav-dropdown-indicator {
            transform: rotate(45deg);
            color: #ff1744;
        }


        /* ----------------------------------------------------
           NAVIGATION PANEL
        ---------------------------------------------------- */

        header.site-header > .page-nav-links {
            grid-column: 1 / -1;
            grid-row: 2;

            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));

            gap: 0 clamp(20px, 4vw, 65px);

            width: 100%;
            max-height: 0;

            overflow: hidden;
            visibility: hidden;

            opacity: 0;

            padding: 0;

            border-top: 1px solid transparent;

            transition:
                max-height 450ms cubic-bezier(.2,.7,.2,1),
                opacity 250ms ease,
                visibility 250ms ease,
                padding 450ms cubic-bezier(.2,.7,.2,1),
                border-color 250ms ease;
        }

        header.site-header > .page-nav-links.is-dropdown-open {
            max-height: 620px;

            visibility: visible;
            opacity: 1;

            padding: 27px 0 35px;

            border-top-color: rgba(240, 234, 220, 0.14);
        }


        /* ----------------------------------------------------
           NAVIGATION LINKS
        ---------------------------------------------------- */

        .page-nav-links a {
            position: relative;

            display: flex;
            align-items: baseline;

            gap: 15px;

            min-width: 0;
            padding: 10px 0;

            color: rgba(240, 234, 220, 0.7);

            text-decoration: none;

            font-family: "Manrope", sans-serif;
            font-size: clamp(12px, 1.05vw, 15px);
            font-weight: 600;

            letter-spacing: -0.035em;

            transition:
                color 200ms ease,
                padding-left 250ms ease;
        }

        .page-nav-links a span {
            flex: 0 0 19px;

            color: rgba(255, 23, 68, 0.75);

            font-family: "DM Mono", monospace;
            font-size: 9px;
            font-weight: 400;

            letter-spacing: 0;
        }

        .page-nav-links a:hover {
            color: #f0eadc;
            padding-left: 5px;
        }

        .page-nav-links a.active {
            color: #ff1744;
        }

        .page-nav-links a.active span {
            color: #ff1744;
        }

        .page-nav-links a.active::after {
            content: "";

            position: absolute;
            left: 34px;
            bottom: 3px;

            width: 18px;
            height: 1px;

            background: #ff1744;
        }


        /* ----------------------------------------------------
           SCROLL BEHAVIOR
        ---------------------------------------------------- */

        body.headers-hidden header.site-header {
            transform: translateY(-110%);
        }

        body.headers-hidden header.site-header:focus-within {
            transform: translateY(0);
        }


        /* ----------------------------------------------------
           TABLET
        ---------------------------------------------------- */

        @media (max-width: 950px) {

            header.site-header {
                column-gap: 22px;
            }

            header.site-header > .page-nav-links {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                column-gap: 30px;
            }

        }


        /* ----------------------------------------------------
           MOBILE
        ---------------------------------------------------- */

        @media (max-width: 600px) {

            header.site-header {
                display: grid;

                grid-template-columns: minmax(0, 1fr) auto;
                grid-template-rows: auto auto;

                column-gap: 12px;
                row-gap: 0;

                padding: 16px 18px 16px;
            }

            header.site-header > .header-title {
                grid-column: 1;
                grid-row: 1;

                font-size: 17px;
            }

            header.site-header > .page-nav-toggle {
                grid-column: 2;
                grid-row: 1;

                gap: 10px;

                font-size: 9px;
            }

            .nav-dropdown-indicator {
                width: 25px;
                height: 25px;
                flex: 0 0 25px;

                font-family: Arial, sans-serif;
                font-size: 23px;
                font-weight: 300;
            }

            header.site-header > .header-status {
                grid-column: 1 / -1;
                grid-row: 2;

                padding: 13px 0 15px;

                font-size: 8px;
                letter-spacing: 0.07em;
            }

            header.site-header > .page-nav-links {
                grid-column: 1 / -1;
                grid-row: 3;

                grid-template-columns: 1fr;

                gap: 0;

                max-height: 0;
            }

            header.site-header > .page-nav-links.is-dropdown-open {
                max-height: 75vh;

                overflow-y: auto;

                padding: 15px 0 25px;
            }

            .page-nav-links a {
                padding: 13px 0;

                font-size: 15px;
            }

            .page-nav-links a span {
                font-size: 9px;
            }

            .page-nav-links a.active::after {
                bottom: 5px;
            }

        }


        /* ----------------------------------------------------
           ACCESSIBILITY
        ---------------------------------------------------- */

        .page-nav-toggle:focus-visible,
        .page-nav-links a:focus-visible,
        .header-title:focus-visible {
            outline: 1px solid #ff1744;
            outline-offset: 5px;
        }

        @media (prefers-reduced-motion: reduce) {

            header.site-header,
            header.site-header *,
            .page-nav-links,
            .nav-dropdown-indicator {
                transition: none !important;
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
            <span class="status-dot" aria-hidden="true"></span>
            ${navigationConfig.status}
        </div>

        <button
            class="nav-dropdown-toggle page-nav-toggle"
            id="pageDropdownToggle"
            type="button"
            aria-expanded="false"
            aria-controls="pageNavigation"
        >
            <span>MENU</span>

            <span
                class="nav-dropdown-indicator"
                aria-hidden="true"
            >+</span>
        </button>

        <nav
            class="nav-links page-nav-links"
            id="pageNavigation"
            aria-label="Project pages"
            inert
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
       05 — INSERT NAVIGATION
    ======================================================== */

    const main = document.querySelector("main");

    if (main) {
        document.body.insertBefore(header, main);
    } else {
        document.body.prepend(header);
    }


    /* ========================================================
       06 — INJECT CSS
    ======================================================== */

    const styleElement = document.createElement("style");

    styleElement.id = "dance-division-navigation-styles";
    styleElement.textContent = styles;

    document.head.appendChild(styleElement);


    /* ========================================================
       07 — DROPDOWN FUNCTIONALITY
    ======================================================== */

    const toggle = document.getElementById("pageDropdownToggle");
    const nav = document.getElementById("pageNavigation");

    if (toggle && nav) {

        const closeMenu = () => {

            toggle.setAttribute("aria-expanded", "false");

            nav.classList.remove("is-dropdown-open");
            nav.inert = true;

        };

        const openMenu = () => {

            toggle.setAttribute("aria-expanded", "true");

            nav.classList.add("is-dropdown-open");
            nav.inert = false;

        };

        toggle.addEventListener("click", () => {

            const isOpen =
                toggle.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        /* Close after choosing a page */

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        /* Close when clicking outside */

        document.addEventListener("click", event => {

            if (!header.contains(event.target)) {
                closeMenu();
            }

        });


        /* Keyboard support */

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                const isOpen =
                    toggle.getAttribute("aria-expanded") === "true";

                if (isOpen) {
                    closeMenu();
                    toggle.focus();
                }

            }

        });

    }


    /* ========================================================
       08 — SCROLL HIDE / REVEAL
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

        const menuOpen =
            toggle?.getAttribute("aria-expanded") === "true";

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


    /* ========================================================
       09 — RESIZE
    ======================================================== */

    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure, { once: true });

    measure();

})();
