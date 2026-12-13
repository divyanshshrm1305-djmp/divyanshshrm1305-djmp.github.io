/* =========================================
   1. SITE SETTINGS
========================================= */

/* Add your real details here before publishing. */
const CONTACT_DETAILS = {
    email: "divyansh.shrm1305@gmail.com",
    phone: "+91-7983850646"
};

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const hasGSAP = Boolean(
    window.gsap && window.ScrollTrigger
);


/* =========================================
   2. SHARED SITE ELEMENTS
========================================= */

const currentYear = document.querySelector("[data-year]");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   3. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation" : "Close navigation"
        );

        navigation.classList.toggle("is-open", !isExpanded);

    });

    navigation.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            navigation.classList.remove("is-open");

        });

    });

    document.addEventListener("click", (event) => {

        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            navigation.classList.remove("is-open");

        }

    });

}


/* =========================================
   4. CONTACT PANEL
========================================= */

const contactDialog = document.querySelector(
    "[data-contact-dialog]"
);

const openContactButtons = document.querySelectorAll(
    "[data-open-contact]"
);

const emailText = document.querySelector(
    "[data-contact-email]"
);

const phoneText = document.querySelector(
    "[data-contact-phone]"
);

const emailLink = document.querySelector(
    "[data-email-link]"
);

const phoneLink = document.querySelector(
    "[data-phone-link]"
);


if (emailText) {

    emailText.textContent = CONTACT_DETAILS.email ||
        "Email details coming soon";

}

if (phoneText) {

    phoneText.textContent = CONTACT_DETAILS.phone ||
        "Phone details coming soon";

}

if (emailLink && CONTACT_DETAILS.email) {

    emailLink.href = "mailto:" + CONTACT_DETAILS.email;
    emailLink.hidden = false;

}

if (phoneLink && CONTACT_DETAILS.phone) {

    const cleanPhone = CONTACT_DETAILS.phone.replace(/[^\d+]/g, "");

    phoneLink.href = "tel:" + cleanPhone;
    phoneLink.hidden = false;

}

openContactButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (contactDialog && !contactDialog.open) {
            contactDialog.showModal();
        }

    });

});

if (contactDialog) {

    contactDialog.addEventListener("click", (event) => {

        if (event.target === contactDialog) {
            contactDialog.close();
        }

    });

}


/* =========================================
   5. GALLERY CONTROLS AND DRAGGING
========================================= */

const galleryTrack = document.querySelector(
    "[data-gallery-track]"
);

const previousButton = document.querySelector(
    "[data-gallery-prev]"
);

const nextButton = document.querySelector(
    "[data-gallery-next]"
);


function updateGalleryControls() {

    if (!galleryTrack) return;

    const maximumScroll =
        galleryTrack.scrollWidth - galleryTrack.clientWidth;

    if (previousButton) {

        previousButton.disabled =
            galleryTrack.scrollLeft <= 5;

    }

    if (nextButton) {

        nextButton.disabled =
            galleryTrack.scrollLeft >= maximumScroll - 5;

    }

}


if (galleryTrack) {

    galleryTrack.addEventListener(
        "scroll",
        updateGalleryControls,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateGalleryControls
    );

    updateGalleryControls();

}


function moveGallery(direction) {

    if (!galleryTrack) return;

    const firstCard = galleryTrack.querySelector(
        ".gallery-card"
    );

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;

    const styles = window.getComputedStyle(galleryTrack);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;

    galleryTrack.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: reducedMotion ? "auto" : "smooth"
    });

}

if (previousButton) {

    previousButton.addEventListener("click", () => {
        moveGallery(-1);
    });

}

if (nextButton) {

    nextButton.addEventListener("click", () => {
        moveGallery(1);
    });

}


/* Desktop mouse dragging */

if (galleryTrack) {

    let isDragging = false;
    let startX = 0;
    let startingScroll = 0;

    galleryTrack.addEventListener("pointerdown", (event) => {

        if (event.pointerType !== "mouse") return;
        if (event.target.closest("a, button")) return;

        isDragging = true;
        startX = event.clientX;
        startingScroll = galleryTrack.scrollLeft;

        galleryTrack.setPointerCapture(event.pointerId);
        galleryTrack.classList.add("is-dragging");

    });

    galleryTrack.addEventListener("pointermove", (event) => {

        if (!isDragging) return;

        const distance = event.clientX - startX;
        galleryTrack.scrollLeft = startingScroll - distance;

    });

    function stopGalleryDrag(event) {

        if (!isDragging) return;

        isDragging = false;
        galleryTrack.classList.remove("is-dragging");

        if (
            event.pointerId !== undefined &&
            galleryTrack.hasPointerCapture(event.pointerId)
        ) {

            galleryTrack.releasePointerCapture(event.pointerId);

        }

    }

    galleryTrack.addEventListener("pointerup", stopGalleryDrag);
    galleryTrack.addEventListener("pointercancel", stopGalleryDrag);
    galleryTrack.addEventListener("lostpointercapture", () => {
        isDragging = false;
        galleryTrack.classList.remove("is-dragging");
    });

}


/* =========================================
   6. EXPANDABLE CASE STUDIES
========================================= */

const caseStudies = document.querySelectorAll(
    "[data-case-study]"
);

caseStudies.forEach((caseStudy) => {

    caseStudy.addEventListener("toggle", () => {

        if (!caseStudy.open) return;

        caseStudies.forEach((otherCase) => {

            if (otherCase !== caseStudy && otherCase.open) {
                otherCase.open = false;
            }

        });

        const details = caseStudy.querySelector(
            ".case-study-details"
        );

        if (hasGSAP && !reducedMotion && details) {

            gsap.fromTo(
                details,
                { autoAlpha: 0, y: 12 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.45,
                    ease: "power2.out"
                }
            );

        }

    });

});


/* =========================================
   7. GSAP ANIMATIONS
========================================= */

if (hasGSAP && !reducedMotion) {

    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("js-ready");


    /* Hero entrance */

    const heroContent = document.querySelector(
        ".hero-content"
    );

    if (heroContent) {

        const timeline = gsap.timeline({
            defaults: { ease: "power3.out" }
        });

        timeline.fromTo(
            heroContent.querySelector(".eyebrow"),
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.7 }
        );

        timeline.fromTo(
            heroContent.querySelector(".hero-title"),
            { autoAlpha: 0, y: 35 },
            { autoAlpha: 1, y: 0, duration: 1.1 },
            "-=0.35"
        );

        timeline.fromTo(
            heroContent.querySelector(".hero-description"),
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.8 },
            "-=0.55"
        );

        timeline.fromTo(
            heroContent.querySelector(".hero-actions"),
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            "-=0.45"
        );

    }


    /* General reveal animations */

    const revealElements = gsap.utils.toArray(
        "[data-reveal]"
    );

    revealElements.forEach((element) => {

        gsap.fromTo(
            element,
            { autoAlpha: 0, y: 32 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    once: true
                }
            }
        );

    });


    /* Home hero artwork */

    const heroScene = document.querySelector(
        "[data-hero-scene]"
    );

    if (heroScene) {

        gsap.fromTo(
            heroScene,
            { autoAlpha: 0, scale: 0.94, y: 22 },
            {
                autoAlpha: 1,
                scale: 1,
                y: 0,
                duration: 1.25,
                delay: 0.25,
                ease: "power3.out"
            }
        );

        const rings = heroScene.querySelectorAll("[data-orbit]");

        if (rings[0]) {
            gsap.to(rings[0], {
                rotation: 12,
                duration: 18,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }

        if (rings[1]) {
            gsap.to(rings[1], {
                rotation: -12,
                duration: 22,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }

        gsap.to(heroScene.querySelectorAll(".scene-label, .scene-sticker"), {
            y: -6,
            duration: 3.5,
            stagger: 0.25,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

    }


    /* Hero pointer movement on fine pointer devices */

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (min-width: 901px)"
    ).matches;

    if (heroScene && finePointer) {

        const rotateX = gsap.quickTo(heroScene, "rotationX", {
            duration: 0.7,
            ease: "power3.out"
        });

        const rotateY = gsap.quickTo(heroScene, "rotationY", {
            duration: 0.7,
            ease: "power3.out"
        });

        const depthElements = heroScene.querySelectorAll("[data-depth]");

        const depthControls = Array.from(depthElements).map((element) => ({
            element,
            x: gsap.quickTo(element, "x", {
                duration: 0.8,
                ease: "power3.out"
            }),
            y: gsap.quickTo(element, "y", {
                duration: 0.8,
                ease: "power3.out"
            })
        }));

        heroScene.addEventListener("pointermove", (event) => {

            const bounds = heroScene.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;

            rotateX(y * -6);
            rotateY(x * 8);

            depthControls.forEach((control) => {

                const depth = Number(
                    control.element.dataset.depth || 1
                );

                control.x(x * depth * 10);
                control.y(y * depth * 10);

            });

        });

        heroScene.addEventListener("pointerleave", () => {

            rotateX(0);
            rotateY(0);

            depthControls.forEach((control) => {
                control.x(0);
                control.y(0);
            });

        });

    }


    /* Home story section, pinned on desktop */

    const storyStage = document.querySelector(
        "[data-story-stage]"
    );

    const storyPanels = gsap.utils.toArray(
        "[data-story-panel]"
    );

    if (storyStage && storyPanels.length === 3) {

        const storyMedia = gsap.matchMedia();

        storyMedia.add("(min-width: 901px)", () => {

            gsap.set(storyPanels, {
                autoAlpha: 0,
                y: 28
            });

            gsap.set(storyPanels[0], {
                autoAlpha: 1,
                y: 0
            });

            const storyTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: storyStage,
                    start: "top top+=76",
                    end: () => "+=" + Math.round(window.innerHeight * 1.7),
                    pin: true,
                    scrub: 0.85,
                    anticipatePin: 1,
                    invalidateOnRefresh: true
                }
            });

            storyTimeline.to(storyPanels[0], {
                autoAlpha: 0,
                y: -25,
                duration: 1
            }, 1);

            storyTimeline.to(storyPanels[1], {
                autoAlpha: 1,
                y: 0,
                duration: 1
            }, 1.15);

            storyTimeline.to(storyPanels[1], {
                autoAlpha: 0,
                y: -25,
                duration: 1
            }, 2.15);

            storyTimeline.to(storyPanels[2], {
                autoAlpha: 1,
                y: 0,
                duration: 1
            }, 2.3);

            storyTimeline.to(".story-meter-fill", {
                scaleX: 1,
                duration: 3.3,
                ease: "none"
            }, 0);

        });

        storyMedia.add("(max-width: 900px)", () => {

            storyPanels.forEach((panel) => {

                gsap.fromTo(
                    panel,
                    { autoAlpha: 0, y: 25 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: panel,
                            start: "top 88%",
                            once: true
                        }
                    }
                );

            });

        });

    }


    /* Staggered gallery cards */

    const galleryCards = gsap.utils.toArray(
        ".gallery-card"
    );

    if (galleryCards.length) {

        gsap.fromTo(
            galleryCards,
            { autoAlpha: 0, y: 35 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: galleryCards[0],
                    start: "top 88%",
                    once: true
                }
            }
        );

    }


    /* Animated statistic counters */

    const counters = document.querySelectorAll(
        "[data-count]"
    );

    counters.forEach((element) => {

        const target = Number(element.dataset.count);
        const suffix = element.dataset.suffix || "";
        const counter = { value: 0 };

        gsap.to(counter, {
            value: target,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 90%",
                once: true
            },
            onUpdate: () => {
                element.textContent =
                    Math.round(counter.value).toLocaleString("en-US") + suffix;
            }
        });

    });


    /* Page hero animation */

    const pageHero = document.querySelector(
        ".page-hero"
    );

    if (pageHero) {

        const pageCopy = pageHero.querySelector(
            ".page-hero-copy"
        );

        const pageArt = pageHero.querySelector(
            ".page-hero-art"
        );

        if (pageCopy) {

            gsap.fromTo(
                pageCopy.children,
                { autoAlpha: 0, y: 24 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.85,
                    stagger: 0.12,
                    ease: "power3.out"
                }
            );

        }

        if (pageArt) {

            gsap.fromTo(
                pageArt,
                { autoAlpha: 0, scale: 0.94 },
                {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 1.1,
                    delay: 0.2,
                    ease: "power3.out"
                }
            );

        }

    }


    /* Global scroll progress */

    const progressBar = document.querySelector(
        ".scroll-progress"
    );

    if (progressBar) {

        gsap.fromTo(
            progressBar,
            { scaleX: 0 },
            {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: document.documentElement,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.35
                }
            }
        );

    }


    /* Refresh calculations after fonts and images settle */

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

}
