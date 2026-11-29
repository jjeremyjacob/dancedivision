/* ============================================================
DANCE DIVISION
SCRIPT.JS
============================================================ */

(() => {


"use strict";


/* ========================================================
   LOADER
   ======================================================== */

const loader = document.getElementById("loader");
const loaderPercent = document.getElementById("loaderPercent");
const loaderProgress = document.getElementById("loaderProgress");

let loaderValue = 0;

function updateLoader(value) {

    loaderValue = Math.min(100, value);

    if (loaderPercent) {
        loaderPercent.textContent =
            String(Math.round(loaderValue)).padStart(2, "0");
    }

    if (loaderProgress) {
        loaderProgress.style.width = `${loaderValue}%`;
    }
}

function finishLoader() {

    updateLoader(100);

    setTimeout(() => {

        if (loader) {
            loader.classList.add("is-hidden");
        }

    }, 350);
}

let loaderInterval = setInterval(() => {

    if (loaderValue < 90) {
        updateLoader(loaderValue + Math.random() * 8);
    }

}, 120);

window.addEventListener("load", () => {

    clearInterval(loaderInterval);

    updateLoader(100);

    finishLoader();

});


/* ========================================================
   NAVIGATION
   ======================================================== */

const navLinks = document.querySelectorAll(".section-nav-links a[data-target]");
const headerTitle = document.querySelector(".header-title");

function scrollToSection(id) {

    const section = document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


navLinks.forEach(link => {

    link.addEventListener("click", event => {

        const target = link.dataset.target;

        // Only intercept in-page section links. Page links such as
        // calendars.html must navigate normally.
        if (!target) {
            closeSectionNavigation();
            return;
        }

        event.preventDefault();
        scrollToSection(target);
        closeSectionNavigation();

    });

});


/* --------------------------------------------------------
   RESPONSIVE SECTION NAVIGATION
   -------------------------------------------------------- */

const navDropdownToggle =
    document.getElementById("navDropdownToggle");

const siteNavigation =
    document.getElementById("siteNavigation");

function setSectionNavigationOpen(isOpen) {

    if (!navDropdownToggle || !siteNavigation) return;

    navDropdownToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    // Support the existing stylesheet's common open-state selectors.
    siteNavigation.classList.toggle("open", isOpen);
    siteNavigation.classList.toggle("is-open", isOpen);
    navDropdownToggle.classList.toggle("open", isOpen);
    navDropdownToggle.classList.toggle("is-open", isOpen);

    const indicator =
        navDropdownToggle.querySelector(".nav-dropdown-indicator");

    if (indicator) {
        indicator.textContent = isOpen ? "−" : "+";
    }

}

function closeSectionNavigation() {
    setSectionNavigationOpen(false);
}

if (navDropdownToggle && siteNavigation) {

    navDropdownToggle.addEventListener("click", () => {
        const isOpen =
            navDropdownToggle.getAttribute("aria-expanded") === "true";

        setSectionNavigationOpen(!isOpen);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeSectionNavigation();
        }
    });

    document.addEventListener("click", event => {
        if (
            navDropdownToggle.getAttribute("aria-expanded") === "true" &&
            !siteNavigation.contains(event.target) &&
            !navDropdownToggle.contains(event.target)
        ) {
            closeSectionNavigation();
        }
    });

    window.addEventListener("resize", () => {
        // Reset the dropdown when returning to the full desktop navigation.
        if (window.innerWidth > 900) {
            closeSectionNavigation();
        }
    });

}


if (headerTitle) {

    headerTitle.addEventListener("click", () => {
        scrollToSection("opening");
    });

}


/* ========================================================
   CHAPTER INDICATOR
   ======================================================== */

const chapters = document.querySelectorAll(".chapter");
const chapterCurrent = document.getElementById("chapterCurrent");
const chapterProgress = document.getElementById("chapterProgress");

const chapterObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const number =
                entry.target.dataset.chapter || "00";

            if (chapterCurrent) {
                chapterCurrent.textContent = number;
            }

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.dataset.target === entry.target.id
                );

            });

            const index =
                Array.from(chapters).indexOf(entry.target);

            const progress =
                chapters.length > 1
                    ? (index / (chapters.length - 1)) * 100
                    : 0;

            if (chapterProgress) {
                chapterProgress.style.width =
                    `${progress}%`;
            }

        });

    },
    {
        threshold: 0.35
    }
);


chapters.forEach(chapter => {
    chapterObserver.observe(chapter);
});


/* ========================================================
   SCROLL REVEALS
   ======================================================== */

const motionTargets = document.querySelectorAll(
    ".chapter .section-header, .chapter .design-grid1, .chapter .sound-intro, " +
    ".chapter .audio-player, .chapter .audio-track-list, .chapter .character-browser, " +
    ".chapter .inspiration-carousel, .chapter .inspiration-references, .chapter .closing-heading"
);

if (
    motionTargets.length &&
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    document.documentElement.classList.add("motion-ready");

    const motionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in-view");
            motionObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    motionTargets.forEach((target, index) => {
        target.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
        motionObserver.observe(target);
    });
}


/* ========================================================
   INSPIRATION GRID
   ======================================================== */

const inspirationTrack =
    document.getElementById("inspirationTrack");

const inspirationCaption =
    document.getElementById("inspirationCaption");

const inspirationCurrent =
    document.getElementById("inspirationCurrent");

const inspirationTotal =
    document.getElementById("inspirationTotal");


const INSPIRATION_IMAGE_COUNT = 358;

const INSPIRATION_EXTENSIONS = [
    "jpg",
    "jpeg",
    "gif",
    "png"
];


const inspirationImages =
    Array.from(
        {
            length:
                INSPIRATION_IMAGE_COUNT
        },
        (_, index) => {

            const number =
                index + 1;

            return {

                number,

                extensions:
                    INSPIRATION_EXTENSIONS,

                alt:
                    `Dance Division inspiration reference ${number}`,

                label:
                    `${String(number).padStart(3, "0")} / REFERENCE`

            };

        }
    );


let inspirationSlides = [];

let inspirationLightbox = null;

let inspirationLightboxImage = null;

let inspirationLightboxCurrent = null;

let inspirationLightboxTotal = null;

let inspirationLightboxIndex = 0;


if (inspirationTotal) {

    inspirationTotal.textContent =
        String(INSPIRATION_IMAGE_COUNT)
            .padStart(2, "0");

}


/* --------------------------------------------------------
   CREATE LIGHTBOX
   -------------------------------------------------------- */

function createInspirationLightbox() {

    if (inspirationLightbox) {
        return;
    }


    inspirationLightbox =
        document.createElement("div");

    inspirationLightbox.className =
        "inspiration-lightbox";


    inspirationLightbox.setAttribute(
        "aria-hidden",
        "true"
    );


    inspirationLightbox.innerHTML = `

        <button
            class="inspiration-lightbox-close"
            type="button"
            aria-label="Close image"
        >
            ×
        </button>

        <button
            class="inspiration-lightbox-prev"
            type="button"
            aria-label="Previous image"
        >
            ←
        </button>

        <div class="inspiration-lightbox-content">

            <img
                class="inspiration-lightbox-image"
                src=""
                alt=""
            >

            <div class="inspiration-lightbox-info">

                <span
                    class="inspiration-lightbox-current"
                >
                    001
                </span>

                <span>/</span>

                <span
                    class="inspiration-lightbox-total"
                >
                    343
                </span>

            </div>

        </div>

        <button
            class="inspiration-lightbox-next"
            type="button"
            aria-label="Next image"
        >
            →
        </button>

    `;


    document.body.appendChild(
        inspirationLightbox
    );


    inspirationLightboxImage =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-image"
        );


    inspirationLightboxCurrent =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-current"
        );


    inspirationLightboxTotal =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-total"
        );


    const closeButton =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-close"
        );


    const previousButton =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-prev"
        );


    const nextButton =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-next"
        );


    const content =
        inspirationLightbox.querySelector(
            ".inspiration-lightbox-content"
        );


    if (inspirationLightboxTotal) {

        inspirationLightboxTotal.textContent =
            String(INSPIRATION_IMAGE_COUNT)
                .padStart(3, "0");

    }


    closeButton.addEventListener(
        "click",
        closeInspirationLightbox
    );


    previousButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            showInspirationLightboxImage(
                inspirationLightboxIndex - 1
            );

        }
    );


    nextButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            showInspirationLightboxImage(
                inspirationLightboxIndex + 1
            );

        }
    );


    inspirationLightbox.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                inspirationLightbox
            ) {

                closeInspirationLightbox();

            }

        }
    );


    content.addEventListener(
        "click",
        event => {

            event.stopPropagation();

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                !inspirationLightbox ||
                !inspirationLightbox.classList.contains(
                    "open"
                )
            ) {
                return;
            }


            if (event.key === "Escape") {

                event.preventDefault();

                closeInspirationLightbox();

                return;

            }


            if (event.key === "ArrowLeft") {

                event.preventDefault();

                showInspirationLightboxImage(
                    inspirationLightboxIndex - 1
                );

                return;

            }


            if (event.key === "ArrowRight") {

                event.preventDefault();

                showInspirationLightboxImage(
                    inspirationLightboxIndex + 1
                );

            }

        }
    );

}


/* --------------------------------------------------------
   CREATE GRID
   -------------------------------------------------------- */

function createInspirationGrid() {

    if (!inspirationTrack) {
        return;
    }


    inspirationTrack.innerHTML = "";

    inspirationSlides = [];


    inspirationImages.forEach(
        (image, imageIndex) => {

            const slide =
                document.createElement("button");


            slide.type =
                "button";


            slide.className =
                "inspiration-slide";


            slide.dataset.index =
                String(imageIndex);


            slide.setAttribute(
                "aria-label",
                `Open inspiration image ${image.number}`
            );


            const img =
                document.createElement("img");


            img.alt =
                image.alt;


            img.loading =
                imageIndex < 24
                    ? "eager"
                    : "lazy";


            img.decoding =
                "async";


            img.draggable =
                false;


            let extensionIndex = 0;


            function tryNextExtension() {

                if (
                    extensionIndex >=
                    image.extensions.length
                ) {

                    console.error(
                        "Unable to find inspiration image:",
                        image.number
                    );

                    slide.classList.add(
                        "image-missing"
                    );

                    return;

                }


                const extension =
                    image.extensions[
                        extensionIndex
                    ];


                extensionIndex++;


                img.src =
                    `images/inspiration-${image.number}.${extension}`;

            }


            img.addEventListener(
                "error",
                () => {

                    tryNextExtension();

                }
            );


            slide.appendChild(
                img
            );


            const number =
                document.createElement("span");


            number.className =
                "inspiration-slide-number";


            number.textContent =
                String(image.number)
                    .padStart(3, "0");


            slide.appendChild(
                number
            );


            slide.addEventListener(
                "click",
                () => {

                    openInspirationLightbox(
                        imageIndex
                    );

                }
            );


            inspirationTrack.appendChild(
                slide
            );


            inspirationSlides.push(
                slide
            );


            tryNextExtension();

        }
    );

}


/* --------------------------------------------------------
   OPEN LIGHTBOX
   -------------------------------------------------------- */

function openInspirationLightbox(index) {

    if (
        index < 0 ||
        index >= INSPIRATION_IMAGE_COUNT
    ) {
        return;
    }


    createInspirationLightbox();


    inspirationLightboxIndex =
        index;


    showInspirationLightboxImage(
        index
    );


    inspirationLightbox.classList.add(
        "open"
    );


    inspirationLightbox.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "inspiration-lightbox-open"
    );


    document.body.style.overflow =
        "hidden";

}


/* --------------------------------------------------------
   SHOW LIGHTBOX IMAGE
   -------------------------------------------------------- */

function showInspirationLightboxImage(index) {

    if (!inspirationLightboxImage) {
        return;
    }


    let normalizedIndex =
        index %
        INSPIRATION_IMAGE_COUNT;


    if (normalizedIndex < 0) {

        normalizedIndex +=
            INSPIRATION_IMAGE_COUNT;

    }


    inspirationLightboxIndex =
        normalizedIndex;


    const image =
        inspirationImages[
            inspirationLightboxIndex
        ];


    if (!image) {
        return;
    }


    inspirationLightboxImage.src =
        "";


    inspirationLightboxImage.alt =
        image.alt;


    let extensionIndex = 0;


    function tryNextExtension() {

        if (
            extensionIndex >=
            image.extensions.length
        ) {

            console.error(
                "Unable to find inspiration image:",
                image.number
            );

            return;

        }


        const extension =
            image.extensions[
                extensionIndex
            ];


        extensionIndex++;


        inspirationLightboxImage.src =
            `images/inspiration-${image.number}.${extension}`;

    }


    inspirationLightboxImage.onerror =
        () => {

            tryNextExtension();

        };


    tryNextExtension();


    if (inspirationLightboxCurrent) {

        inspirationLightboxCurrent.textContent =
            String(
                inspirationLightboxIndex + 1
            ).padStart(3, "0");

    }


    if (inspirationLightboxTotal) {

        inspirationLightboxTotal.textContent =
            String(
                INSPIRATION_IMAGE_COUNT
            ).padStart(3, "0");

    }


    if (inspirationCurrent) {

        inspirationCurrent.textContent =
            String(
                inspirationLightboxIndex + 1
            ).padStart(2, "0");

    }


    if (inspirationCaption) {

        inspirationCaption.textContent =
            image.label;

    }

}


/* --------------------------------------------------------
   CLOSE LIGHTBOX
   -------------------------------------------------------- */

function closeInspirationLightbox() {

    if (!inspirationLightbox) {
        return;
    }


    inspirationLightbox.classList.remove(
        "open"
    );


    inspirationLightbox.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "inspiration-lightbox-open"
    );


    document.body.style.overflow =
        "";

}


/* --------------------------------------------------------
   INITIALIZE GRID
   -------------------------------------------------------- */

if (inspirationTrack) {

    createInspirationGrid();

}


/* ========================================================
   LOCATION
   ======================================================== */

const locationTrack =
    document.getElementById("locationTrack");

const locationCaption =
    document.getElementById("locationCaption");

const locationCurrent =
    document.getElementById("locationCurrent");

const locationTotal =
    document.getElementById("locationTotal");

const LOCATION_IMAGE_COUNT = 13;

const LOCATION_EXTENSIONS = [
    "webp",
    "jpg",
    "jpeg",
    "png",
    "gif"
];

let locationLightbox = null;
let locationLightboxImage = null;
let locationLightboxCurrent = null;
let locationLightboxTotal = null;
let locationLightboxIndex = 0;


/* --------------------------------------------------------
   CREATE LOCATION LIGHTBOX
   -------------------------------------------------------- */

function createLocationLightbox() {

    if (locationLightbox) return;

    locationLightbox =
        document.createElement("div");

    locationLightbox.className =
        "inspiration-lightbox location-lightbox";

    locationLightbox.setAttribute(
        "aria-hidden",
        "true"
    );

    locationLightbox.innerHTML = `
        <button
            class="inspiration-lightbox-close"
            type="button"
            aria-label="Close image"
        >×</button>

        <button
            class="inspiration-lightbox-prev"
            type="button"
            aria-label="Previous image"
        >←</button>

        <div class="inspiration-lightbox-content">
            <img
                class="inspiration-lightbox-image"
                src=""
                alt=""
            >

            <div class="inspiration-lightbox-info">
                <span class="inspiration-lightbox-current">01</span>
                <span>/</span>
                <span class="inspiration-lightbox-total">13</span>
            </div>
        </div>

        <button
            class="inspiration-lightbox-next"
            type="button"
            aria-label="Next image"
        >→</button>
    `;

    document.body.appendChild(locationLightbox);

    locationLightboxImage =
        locationLightbox.querySelector(
            ".inspiration-lightbox-image"
        );

    locationLightboxCurrent =
        locationLightbox.querySelector(
            ".inspiration-lightbox-current"
        );

    locationLightboxTotal =
        locationLightbox.querySelector(
            ".inspiration-lightbox-total"
        );

    locationLightbox.querySelector(
        ".inspiration-lightbox-total"
    ).textContent =
        String(LOCATION_IMAGE_COUNT).padStart(2, "0");

    locationLightbox.querySelector(
        ".inspiration-lightbox-close"
    ).addEventListener(
        "click",
        closeLocationLightbox
    );

    locationLightbox.querySelector(
        ".inspiration-lightbox-prev"
    ).addEventListener(
        "click",
        event => {
            event.stopPropagation();

            showLocationLightboxImage(
                locationLightboxIndex - 1
            );
        }
    );

    locationLightbox.querySelector(
        ".inspiration-lightbox-next"
    ).addEventListener(
        "click",
        event => {
            event.stopPropagation();

            showLocationLightboxImage(
                locationLightboxIndex + 1
            );
        }
    );

    locationLightbox.addEventListener(
        "click",
        event => {
            if (event.target === locationLightbox) {
                closeLocationLightbox();
            }
        }
    );

    locationLightbox.querySelector(
        ".inspiration-lightbox-content"
    ).addEventListener(
        "click",
        event => event.stopPropagation()
    );

    document.addEventListener(
        "keydown",
        event => {

            if (
                !locationLightbox ||
                !locationLightbox.classList.contains("open")
            ) {
                return;
            }

            if (event.key === "Escape") {
                event.preventDefault();
                closeLocationLightbox();
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();

                showLocationLightboxImage(
                    locationLightboxIndex - 1
                );
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();

                showLocationLightboxImage(
                    locationLightboxIndex + 1
                );
            }
        }
    );
}


/* --------------------------------------------------------
   LOAD LOCATION IMAGE
   -------------------------------------------------------- */

function loadLocationImage(imageElement, number) {

    let extensionIndex = 0;

    imageElement.onerror = () => {

        if (extensionIndex >= LOCATION_EXTENSIONS.length) {
            imageElement.onerror = null;

            console.error(
                "Unable to load location image:",
                number
            );

            return;
        }

        imageElement.src =
            `images/location-${number}.${LOCATION_EXTENSIONS[extensionIndex++]}`;
    };

    imageElement.src =
        `images/location-${number}.${LOCATION_EXTENSIONS[extensionIndex++]}`;
}


/* --------------------------------------------------------
   CREATE LOCATION GRID
   -------------------------------------------------------- */

function createLocationGrid() {

    if (!locationTrack) return;

    locationTrack.innerHTML = "";

    for (
        let imageIndex = 0;
        imageIndex < LOCATION_IMAGE_COUNT;
        imageIndex++
    ) {

        const number = imageIndex + 1;

        const slide =
            document.createElement("button");

        slide.type = "button";
        slide.className = "location-slide";
        slide.dataset.index = String(imageIndex);

        slide.setAttribute(
            "aria-label",
            `Open location image ${number}`
        );

        const img =
            document.createElement("img");

        img.alt = `Dance Division location ${number}`;
        img.loading = imageIndex < 6 ? "eager" : "lazy";
        img.decoding = "async";
        img.draggable = false;

        loadLocationImage(img, number);

        const numberLabel =
            document.createElement("span");

        numberLabel.className = "location-slide-number";

        numberLabel.textContent =
            String(number).padStart(2, "0");

        slide.appendChild(img);
        slide.appendChild(numberLabel);

        slide.addEventListener(
            "click",
            () => openLocationLightbox(imageIndex)
        );

        locationTrack.appendChild(slide);
    }

    if (locationTotal) {
        locationTotal.textContent =
            String(LOCATION_IMAGE_COUNT).padStart(2, "0");
    }

    if (locationCurrent) {
        locationCurrent.textContent = "01";
    }

    if (locationCaption) {
        locationCaption.textContent = "01 / LOCATION";
    }
}


/* --------------------------------------------------------
   OPEN LOCATION LIGHTBOX
   -------------------------------------------------------- */

function openLocationLightbox(index) {

    createLocationLightbox();

    locationLightboxIndex = index;

    showLocationLightboxImage(index);

    locationLightbox.classList.add("open");

    locationLightbox.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "inspiration-lightbox-open"
    );

    document.body.style.overflow = "hidden";
}


/* --------------------------------------------------------
   SHOW LOCATION LIGHTBOX IMAGE
   -------------------------------------------------------- */

function showLocationLightboxImage(index) {

    if (!locationLightboxImage) return;

    locationLightboxIndex =
        (
            index % LOCATION_IMAGE_COUNT +
            LOCATION_IMAGE_COUNT
        ) % LOCATION_IMAGE_COUNT;

    const number = locationLightboxIndex + 1;

    loadLocationImage(
        locationLightboxImage,
        number
    );

    locationLightboxImage.alt =
        `Dance Division location ${number}`;

    if (locationLightboxCurrent) {
        locationLightboxCurrent.textContent =
            String(number).padStart(2, "0");
    }

    if (locationLightboxTotal) {
        locationLightboxTotal.textContent =
            String(LOCATION_IMAGE_COUNT).padStart(2, "0");
    }

    if (locationCurrent) {
        locationCurrent.textContent =
            String(number).padStart(2, "0");
    }

    if (locationCaption) {
        locationCaption.textContent =
            `${String(number).padStart(2, "0")} / LOCATION`;
    }
}


/* --------------------------------------------------------
   CLOSE LOCATION LIGHTBOX
   -------------------------------------------------------- */

function closeLocationLightbox() {

    if (!locationLightbox) return;

    locationLightbox.classList.remove("open");

    locationLightbox.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "inspiration-lightbox-open"
    );

    document.body.style.overflow = "";
}


/* --------------------------------------------------------
   INITIALIZE LOCATION
   -------------------------------------------------------- */

if (locationTrack) {
    createLocationGrid();
}


/* ========================================================
   AUDIO
   ======================================================== */

const audio =
    document.getElementById("audio");

const playButton =
    document.getElementById("playButton");

const audioProgress =
    document.querySelector(".audio-progress");

const audioProgressFill =
    document.getElementById(
        "audioProgressFill"
    );

const audioTime =
    document.getElementById("audioTime");

const audioDuration =
    document.getElementById(
        "audioDuration"
    );

const trackNumber =
    document.getElementById("trackNumber");

const trackTitle =
    document.getElementById("trackTitle");

const audioItems =
    document.querySelectorAll(
        ".audio-item"
    );


const tracks = [

    {
        src:
            "audio/dns dvsn.mp3",

        title:
            "DNS DVSN"

    },

    {
        src:
            "audio/fun.mp3",

        title:
            "F U N"

    },

    {
        src:
            "audio/starstarstar2.mp3",

        title:
            "STAR STAR STAR (BEATS VERSION)"

    },

    {
        src:
            "audio/star star star.mp3",

        title:
            "STAR STAR STAR (ACOUSTIC)",

        lyrics: []

    }

];


let currentTrackIndex = 0;
let pendingAutoplay = false;


function formatTime(seconds) {

    if (
        !Number.isFinite(seconds) ||
        seconds < 0
    ) {
        return "00:00";
    }


    const minutes =
        Math.floor(seconds / 60);

    const remaining =
        Math.floor(seconds % 60);


    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remaining).padStart(2, "0")
    );

}


function updateAudioDisplay() {

    const track =
        tracks[currentTrackIndex];


    if (trackNumber) {

        trackNumber.textContent =
            String(currentTrackIndex + 1)
                .padStart(2, "0");

    }


    if (trackTitle) {

        trackTitle.textContent =
            track.title;

    }


    if (audioTime) {

        audioTime.textContent =
            formatTime(
                audio
                    ? audio.currentTime
                    : 0
            );

    }


    if (audioDuration) {

        audioDuration.textContent =
            formatTime(
                audio
                    ? audio.duration
                    : 0
            );

    }


    if (audioProgressFill) {

        const percent =
            audio &&
            Number.isFinite(audio.duration) &&
            audio.duration > 0

                ? (
                    audio.currentTime /
                    audio.duration
                ) * 100

                : 0;


        audioProgressFill.style.width =
            `${percent}%`;

    }


    audioItems.forEach(
        (item, index) => {

            item.classList.toggle(
                "active",
                index === currentTrackIndex
            );

        }
    );

}


function updatePlayButton() {

    if (!playButton || !audio) {
        return;
    }


    playButton.textContent =
        audio.paused
            ? "PLAY"
            : "PAUSE";

}


function loadTrack(
    index,
    autoplay = false
) {

    if (!audio) return;


    if (
        index < 0 ||
        index >= tracks.length
    ) {
        return;
    }


    currentTrackIndex =
        index;

    pendingAutoplay =
        autoplay;


    audio.pause();


    audio.removeAttribute("src");

    audio.load();


    audio.src =
        tracks[index].src;

    audio.preload =
        "metadata";


    updateAudioDisplay();

    updateLyrics();


    audio.load();

    updatePlayButton();

}


if (audio) {

    audio.addEventListener(
        "loadedmetadata",
        () => {

            updateAudioDisplay();

        }
    );


    audio.addEventListener(
        "durationchange",
        () => {

            updateAudioDisplay();

        }
    );


    audio.addEventListener(
        "timeupdate",
        () => {

            updateAudioDisplay();

        }
    );


    audio.addEventListener(
        "play",
        () => {

            updatePlayButton();

        }
    );


    audio.addEventListener(
        "pause",
        () => {

            updatePlayButton();

        }
    );


    audio.addEventListener(
        "canplay",
        () => {

            if (!pendingAutoplay) {
                return;
            }


            pendingAutoplay =
                false;


            audio.play()
                .catch(error => {

                    console.warn(
                        "Audio playback was blocked:",
                        error
                    );

                });

        }
    );


    audio.addEventListener(
        "ended",
        () => {

            if (
                currentTrackIndex <
                tracks.length - 1
            ) {

                loadTrack(
                    currentTrackIndex + 1,
                    true
                );

            } else {

                updatePlayButton();

            }

        }
    );


    audio.addEventListener(
        "error",
        () => {

            console.error(
                "Audio error:",
                audio.error
            );

        }
    );

}


if (playButton && audio) {

    playButton.addEventListener(
        "click",
        () => {

            if (audio.paused) {

                audio.play()
                    .catch(error => {

                        console.warn(
                            "Playback failed:",
                            error
                        );

                    });

            } else {

                audio.pause();

            }

        }
    );

}


audioItems.forEach(
    (item, index) => {

        item.addEventListener(
            "click",
            () => {

                const dataTrack =
                    Number(
                        item.dataset.track
                    );


                const targetTrack =
                    Number.isInteger(dataTrack)
                        ? dataTrack
                        : index;


                loadTrack(
                    targetTrack,
                    true
                );

            }
        );

    }
);


if (audioProgress && audio) {

    audioProgress.addEventListener(
        "click",
        event => {

            if (
                !Number.isFinite(
                    audio.duration
                ) ||
                audio.duration <= 0
            ) {
                return;
            }


            const rect =
                audioProgress
                    .getBoundingClientRect();


            const ratio =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width;


            audio.currentTime =
                Math.max(
                    0,
                    Math.min(
                        1,
                        ratio
                    )
                ) *
                audio.duration;

        }
    );

}




/* ========================================================
   LYRICS
   ======================================================== */

const lyricsPanel =
    document.getElementById(
        "lyricsPanel"
    );

const lyricsToggle =
    document.getElementById(
        "lyricsToggle"
    );

const lyricsTrackNumber =
    document.getElementById(
        "lyricsTrackNumber"
    );

const lyricsToggleIcon =
    document.getElementById(
        "lyricsToggleIcon"
    );

const lyricsInner =
    document.getElementById(
        "lyricsInner"
    );


function updateLyrics() {

    if (!lyricsInner) {
        return;
    }


    const track =
        tracks[currentTrackIndex];


    lyricsInner.innerHTML = "";


    if (
        !track ||
        !track.lyrics ||
        track.lyrics.length === 0
    ) {

        const placeholder =
            document.createElement(
                "div"
            );

        placeholder.className =
            "lyrics-placeholder";

        placeholder.textContent =
            "NO LYRICS AVAILABLE.";

        lyricsInner.appendChild(
            placeholder
        );

    } else {

        track.lyrics.forEach(
            line => {

                if (line === "") {

                    const spacer =
                        document.createElement(
                            "div"
                        );

                    spacer.className =
                        "lyrics-spacer";

                    lyricsInner.appendChild(
                        spacer
                    );

                } else {

                    const lyricLine =
                        document.createElement(
                            "div"
                        );

                    lyricLine.className =
                        "lyrics-line";

                    lyricLine.textContent =
                        line;

                    lyricsInner.appendChild(
                        lyricLine
                    );

                }

            }
        );

    }


    if (lyricsTrackNumber) {

        lyricsTrackNumber.textContent =
            String(currentTrackIndex + 1)
                .padStart(2, "0");

    }

}


if (
    lyricsToggle &&
    lyricsPanel
) {

    lyricsToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                lyricsPanel.classList
                    .toggle("open");


            lyricsToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );


            if (lyricsToggleIcon) {

                lyricsToggleIcon.textContent =
                    isOpen
                        ? "−"
                        : "+";

            }

        }
    );

}


updateLyrics();

if (audio && tracks.length) {
    loadTrack(0, false);
}

/* ========================================================
   REDUCED MOTION
   ======================================================== */

const reducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (reducedMotion.matches) {

    document.documentElement
        .classList
        .add("reduced-motion");

}



/* ============================================================
   DESIGN LIGHTBOX
   ============================================================ */

(() => {
    const lightbox = document.getElementById("designLightbox");
    const lightboxImage = document.getElementById("designLightboxImage");
    const closeButton = document.getElementById("designLightboxClose");
    const previousButton = document.getElementById("designLightboxPrev");
    const nextButton = document.getElementById("designLightboxNext");
    const counter = document.getElementById("designLightboxCounter");
    const designButtons = Array.from(document.querySelectorAll(".design-image"));

    if (!lightbox || !lightboxImage || !closeButton || !previousButton || !nextButton) return;

    let currentIndex = 0;

    const showImage = (index) => {
        if (!designButtons.length) return;

        currentIndex = (index + designButtons.length) % designButtons.length;

        const button = designButtons[currentIndex];
        const thumbnail = button.querySelector("img");
        const source = button.dataset.designImage || (thumbnail && thumbnail.src);

        lightboxImage.src = source;
        lightboxImage.alt = thumbnail ? thumbnail.alt : `Design ${currentIndex + 1}`;
        if (counter) {
            counter.textContent =
                `${String(currentIndex + 1).padStart(2, "0")} / ${String(designButtons.length).padStart(2, "0")}`;
        }
    };

    const openLightbox = (index) => {
        showImage(index);
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    };

    const closeLightbox = () => {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImage.src = "";
        document.body.style.overflow = "";
    };

    designButtons.forEach((button, index) => {
        button.addEventListener("click", () => openLightbox(index));
    });

    previousButton.addEventListener("click", () => showImage(currentIndex - 1));
    nextButton.addEventListener("click", () => showImage(currentIndex + 1));
    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            showImage(currentIndex - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showImage(currentIndex + 1);
        }
    });
})();


})();
