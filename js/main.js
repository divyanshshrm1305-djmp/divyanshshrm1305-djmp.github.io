/* =========================================
   THE WORLD OF DIVYANSH SHARMA
   Shared interactions and accessible motion
========================================= */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const hasGSAP = Boolean(window.gsap && window.ScrollTrigger);

/* =========================================
   1. THEME SWITCHER
========================================= */

const themeToggle = document.querySelector("[data-theme-toggle]");
const root = document.documentElement;
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme, persist = true) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  root.dataset.theme = nextTheme;

  if (themeToggle) {
    const isDark = nextTheme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      nextTheme === "dark" ? "#171D1A" : "#F7F4ED"
    );
  }

  if (persist) {
    try {
      localStorage.setItem("divyansh-portfolio-theme", nextTheme);
    } catch (error) {
      /* Theme still works for this page if storage is unavailable. */
    }
  }
}

try {
  const savedTheme = localStorage.getItem("divyansh-portfolio-theme");
  setTheme(savedTheme || "light", false);
} catch (error) {
  setTheme("light", false);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}

/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector("[data-menu-toggle]");
const siteNav = document.querySelector("[data-site-nav]");

function closeMenu() {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  siteNav.classList.remove("is-open");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute(
      "aria-label",
      willOpen ? "Close navigation" : "Open navigation"
    );
    siteNav.classList.toggle("is-open", willOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("pointerdown", (event) => {
    if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* =========================================
   3. SHARED CONTACT DIALOG
========================================= */

const contactDialog = document.querySelector("[data-contact-dialog]");
const contactOpeners = document.querySelectorAll("[data-open-contact]");
const dialogClosers = document.querySelectorAll("[data-dialog-close]");

contactOpeners.forEach((button) => {
  button.addEventListener("click", () => {
    closeMenu();
    if (contactDialog && !contactDialog.open) contactDialog.showModal();
  });
});

dialogClosers.forEach((button) => {
  button.addEventListener("click", () => {
    if (contactDialog && contactDialog.open) contactDialog.close();
  });
});

if (contactDialog) {
  contactDialog.addEventListener("click", (event) => {
    if (event.target === contactDialog) contactDialog.close();
  });
}

/* =========================================
   4. PHOTO GALLERY DIALOG
========================================= */

const galleryDialog = document.querySelector("[data-gallery-dialog]");
const openGalleryButton = document.querySelector("[data-open-gallery]");
const closeGalleryButton = document.querySelector("[data-gallery-close]");

if (galleryDialog && openGalleryButton) {
  openGalleryButton.addEventListener("click", () => galleryDialog.showModal());
}

if (galleryDialog && closeGalleryButton) {
  closeGalleryButton.addEventListener("click", () => galleryDialog.close());
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
}

/* =========================================
   5. VINYL PLAYER
========================================= */

const vinylButton = document.querySelector("[data-vinyl-toggle]");
const vinylPlayer = document.querySelector("[data-vinyl-player]");
const originalTrack = document.querySelector("[data-original-track]");
const vinylLabel = document.querySelector("[data-vinyl-label]");

function syncVinylState(isPlaying) {
  if (vinylPlayer) vinylPlayer.classList.toggle("is-playing", isPlaying);
  if (vinylButton) {
    vinylButton.setAttribute("aria-pressed", String(isPlaying));
    vinylButton.querySelector(".needle-icon").textContent = isPlaying ? "Ⅱ" : "▶";
  }
  if (vinylLabel) {
    vinylLabel.textContent = isPlaying
      ? "Tap to lift the stylus and pause"
      : "Tap to place the stylus and play";
  }
  if (vinylButton) {
    vinylButton.setAttribute(
      "aria-label",
      isPlaying ? "Lift the stylus and pause the track" : "Place the stylus and play the track"
    );
  }
}

if (vinylButton && originalTrack) {
  vinylButton.addEventListener("click", async () => {
    if (originalTrack.paused) {
      try {
        await originalTrack.play();
        syncVinylState(true);
      } catch (error) {
        syncVinylState(false);
        if (vinylLabel) vinylLabel.textContent = "Use the audio controls below to start";
      }
    } else {
      originalTrack.pause();
      syncVinylState(false);
    }
  });

  originalTrack.addEventListener("play", () => syncVinylState(true));
  originalTrack.addEventListener("pause", () => syncVinylState(false));
  originalTrack.addEventListener("ended", () => syncVinylState(false));
}

/* =========================================
   6. LANDOUR STORY DISCLOSURE
========================================= */

const storyToggle = document.querySelector("[data-story-toggle]");
const storyExtra = document.querySelector("#landour-story");

if (storyToggle && storyExtra) {
  storyToggle.addEventListener("click", () => {
    const willOpen = storyExtra.hidden;
    storyExtra.hidden = !willOpen;
    storyToggle.setAttribute("aria-expanded", String(willOpen));
    storyToggle.querySelector("span").textContent = willOpen ? "−" : "+";

    if (willOpen && hasGSAP && !reducedMotion) {
      gsap.fromTo(storyExtra, { autoAlpha: 0, y: 10 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out"
      });
    }
  });
}

/* =========================================
   7. DIVYANSH'S MAGIC CONCEPT
========================================= */

const magicButton = document.querySelector("[data-magic-trigger]");
const magicResult = document.querySelector("#magic-result");

function createConfetti(container) {
  if (reducedMotion || !container) return;
  container.replaceChildren();
  const colors = ["#C8795B", "#A8B5A0", "#8DB4D6", "#B59CCF", "#D8B36B"];

  for (let index = 0; index < 20; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--confetti-x", `${(index % 2 ? 1 : -1) * (30 + (index * 11) % 110)}px`);
    piece.style.setProperty("--confetti-y", `${-45 - (index * 17) % 90}px`);
    piece.style.setProperty("--confetti-r", `${(index % 2 ? 1 : -1) * (80 + index * 13)}deg`);
    piece.style.animationDelay = `${(index % 5) * 0.025}s`;
    container.appendChild(piece);
  }
}

if (magicButton && magicResult) {
  magicButton.addEventListener("click", () => {
    const willOpen = magicResult.hidden;
    magicResult.hidden = !willOpen;
    magicButton.setAttribute("aria-expanded", String(willOpen));
    magicButton.querySelector("span").textContent = willOpen ? "✦" : "↗";
    magicButton.childNodes[0].textContent = willOpen
      ? "Hide the concept "
      : "Tap for Divyansh's magic ";

    if (willOpen) {
      createConfetti(magicResult.querySelector(".confetti-burst"));
      if (hasGSAP && !reducedMotion) {
        gsap.fromTo(magicResult.querySelectorAll(".reel-card"),
          { autoAlpha: 0, y: 24, rotate: -2 },
          { autoAlpha: 1, y: 0, rotate: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }
        );
      }
    }
  });
}

/* =========================================
   8. PHOTOGRAPHY CAMERA MOMENT
========================================= */

const photoCharacter = document.querySelector(".photo-character");
if (photoCharacter && !reducedMotion) {
  const flash = () => {
    photoCharacter.classList.remove("is-flashing");
    void photoCharacter.offsetWidth;
    photoCharacter.classList.add("is-flashing");
  };
  photoCharacter.addEventListener("pointerenter", flash);
  photoCharacter.addEventListener("focusin", flash);
  if (openGalleryButton) openGalleryButton.addEventListener("click", flash);
}

/* =========================================
   9. TECHNOLOGY COMPANION DISCLOSURE
========================================= */

const assistantToggle = document.querySelector("[data-assistant-toggle]");
const assistantAnswer = document.querySelector("#assistant-answer");

if (assistantToggle && assistantAnswer) {
  assistantToggle.addEventListener("click", () => {
    const willOpen = assistantAnswer.hidden;
    assistantAnswer.hidden = !willOpen;
    assistantToggle.setAttribute("aria-expanded", String(willOpen));
    assistantToggle.querySelector("span").textContent = willOpen ? "−" : "+";
    if (willOpen && hasGSAP && !reducedMotion) {
      gsap.fromTo(assistantAnswer, { autoAlpha: 0, y: 10 }, {
        autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out"
      });
    }
  });
}

/* =========================================
   10. YEAR
========================================= */

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

/* =========================================
   11. GSAP SCROLL REVEALS
========================================= */

if (hasGSAP && !reducedMotion) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("js-ready");

  const revealItems = gsap.utils.toArray("[data-reveal]");
  revealItems.forEach((element) => {
    gsap.fromTo(element,
      { autoAlpha: 0, y: 26 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          once: true
        }
      }
    );
  });

  const homePortrait = document.querySelector(".home-portrait-wrap");
  if (homePortrait && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const xTo = gsap.quickTo(homePortrait, "rotation", { duration: 0.6, ease: "power3.out" });
    homePortrait.addEventListener("pointermove", (event) => {
      const bounds = homePortrait.getBoundingClientRect();
      const relative = (event.clientX - bounds.left) / bounds.width - 0.5;
      xTo(relative * 1.4);
    });
    homePortrait.addEventListener("pointerleave", () => xTo(0));
  }

  const progress = document.querySelector(".scroll-progress");
  if (progress) {
    gsap.fromTo(progress, { scaleX: 0 }, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35
      }
    });
  }

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/* If the animation library is blocked, keep all content visible. */
console.info("Portfolio interactions initialised.");


/* =========================================
   12. THE IMMERSIVE LIQUID GLASS MOTION LAYER
   Progressive enhancement, all pages
========================================= */
(() => {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionAllowed = !motionPreference.matches;
  const canAnimate = Boolean(window.gsap && window.ScrollTrigger && motionAllowed);
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Mark the visual surfaces so CSS can create a pointer-following glass highlight.
  const glassTargets = document.querySelectorAll(
    ".dimension-card, .stat-card, .experience-card, .system-card, .memory-card, " +
    ".resource-card, .assistant-card, .training-feature, .education-card, " +
    ".magic-source, .magic-interaction, .experiment-card, .page-hero-illustration, " +
    ".photo-character, .vinyl-panel, .portrait-frame"
  );

  glassTargets.forEach((element) => {
    element.classList.add("glass-pointer");

    if (finePointer) {
      element.addEventListener("pointermove", (event) => {
        const bounds = element.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        element.style.setProperty("--pointer-x", `${x}%`);
        element.style.setProperty("--pointer-y", `${y}%`);
      }, { passive: true });
    }
  });

  // Compact the floating navigation as the visitor moves down the page.
  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 28);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (!canAnimate) {
    // Static content remains readable, and native interactions still work.
    document.querySelectorAll(".music-story-step").forEach((step) => step.classList.add("is-current"));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("motion-enhanced");

  /* -----------------------------------------
     12A. Kinetic editorial typography
  ----------------------------------------- */
  function wrapWords(element) {
    if (element.dataset.wordsWrapped === "true") return;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;

    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !node.nodeValue.trim()) continue;
      if (node.parentElement && node.parentElement.closest("script, style, .no-kinetic")) continue;
      textNodes.push(node);
    }

    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      const pieces = textNode.nodeValue.match(/\s+|[^\s]+/g) || [];
      pieces.forEach((piece) => {
        if (/^\s+$/.test(piece)) {
          fragment.appendChild(document.createTextNode(piece));
        } else {
          const word = document.createElement("span");
          word.className = "kinetic-word";
          word.textContent = piece;
          fragment.appendChild(word);
        }
      });
      textNode.parentNode.replaceChild(fragment, textNode);
    });

    element.dataset.wordsWrapped = "true";
  }

  const kineticHeadings = document.querySelectorAll(
    ".home-copy h1, .page-hero-copy h1, .section-heading h2, .home-story h2, " +
    ".home-end h2, .page-end-inner h2, .personal-ending-inner h2, " +
    ".creative-intro h2, .dj-copy h2, .photo-copy h2, .music-story-step h3, " +
    ".assistant-card h3, .case-title-area h4"
  );

  kineticHeadings.forEach((heading) => {
    wrapWords(heading);
    const words = heading.querySelectorAll(".kinetic-word");
    if (!words.length) return;

    const trigger = heading.closest("[data-reveal]") || heading;
    gsap.fromTo(words,
      { yPercent: 112, opacity: 0, rotateX: -42, transformOrigin: "50% 100%" },
      {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.05,
        stagger: { each: 0.045, from: "start" },
        ease: "power4.out",
        scrollTrigger: {
          trigger,
          start: "top 88%",
          once: true
        }
      }
    );
  });

  /* -----------------------------------------
     12B. Cinematic page entrance
  ----------------------------------------- */
  const pageHero = document.querySelector(".home-hero, .page-hero");
  if (pageHero) {
    const copy = pageHero.querySelector(".home-copy, .page-hero-copy");
    const art = pageHero.querySelector(".home-portrait-wrap, .page-hero-illustration");

    if (copy) {
      gsap.fromTo(copy,
        { autoAlpha: 0, y: 42, filter: "blur(8px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.15, delay: 0.12, ease: "power3.out" }
      );
    }
    if (art) {
      gsap.fromTo(art,
        { autoAlpha: 0, y: 45, scale: 0.94, rotateY: 5, filter: "blur(9px)" },
        { autoAlpha: 1, y: 0, scale: 1, rotateY: 0, filter: "blur(0px)", duration: 1.35, delay: 0.28, ease: "power4.out" }
      );
    }
  }

  /* -----------------------------------------
     12C. Scroll-driven glass card choreography
  ----------------------------------------- */
  const cardGroups = [
    ".dimension-card",
    ".gallery-card"
  ];

  cardGroups.forEach((selector) => {
    const cards = gsap.utils.toArray(selector);
    if (!cards.length) return;

    gsap.fromTo(cards,
      { autoAlpha: 0, y: 44, scale: 0.965, rotateX: 5, transformOrigin: "50% 100%" },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        duration: 0.92,
        stagger: { each: 0.095, grid: "auto" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: cards[0].parentElement,
          start: "top 88%",
          once: true
        }
      }
    );
  });

  /* -----------------------------------------
     12D. Gentle 3D tilt and glass refraction
  ----------------------------------------- */
  if (finePointer) {
    const tiltCards = document.querySelectorAll(
      ".dimension-card, .experience-card, .system-card, .memory-card, .stat-card, " +
      ".resource-card, .assistant-card, .training-feature, .education-card, .magic-source, .magic-interaction"
    );

    tiltCards.forEach((card) => {
      const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.55, ease: "power3.out" });
      const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.55, ease: "power3.out" });
      const z = gsap.quickTo(card, "z", { duration: 0.55, ease: "power3.out" });

      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rotateX(py * -4.5);
        rotateY(px * 5.5);
        z(8);
      }, { passive: true });

      card.addEventListener("pointerleave", () => {
        rotateX(0);
        rotateY(0);
        z(0);
      });
    });

    // Small magnetic response for primary actions, never for text links.
    document.querySelectorAll(".button-primary, .contact-button, .needle-button, .gallery-link").forEach((button) => {
      const xTo = gsap.quickTo(button, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(button, "y", { duration: 0.35, ease: "power3.out" });
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        xTo(((event.clientX - rect.left) / rect.width - 0.5) * 7);
        yTo(((event.clientY - rect.top) / rect.height - 0.5) * 5);
      }, { passive: true });
      button.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  /* -----------------------------------------
     12E. Character and hero parallax
  ----------------------------------------- */
  document.querySelectorAll(".home-portrait-wrap, .page-hero-illustration, .photo-character, .dimension-art").forEach((art) => {
    const image = art.querySelector("img");
    if (!image) return;
    gsap.to(image, {
      yPercent: -5,
      ease: "none",
      scrollTrigger: {
        trigger: art,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.8
      }
    });
  });

  /* -----------------------------------------
     12F. Count-up metrics
  ----------------------------------------- */
  document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    if (!Number.isFinite(target)) return;
    const suffix = counter.dataset.suffix || "";
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.7,
      ease: "power2.out",
      scrollTrigger: { trigger: counter, start: "top 90%", once: true },
      onUpdate: () => {
        counter.textContent = `${Math.round(state.value).toLocaleString("en-US")}${suffix}`;
      }
    });
  });

  /* -----------------------------------------
     12G. Landour story scroll reveals
  ----------------------------------------- */
  const musicSteps = gsap.utils.toArray("[data-music-step]");
  musicSteps.forEach((step, index) => {
    gsap.fromTo(step,
      { autoAlpha: 0.28, y: 38, filter: "blur(4px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: step,
          start: "top 78%",
          end: "bottom 42%",
          toggleActions: "play reverse play reverse",
          onEnter: () => step.classList.add("is-current"),
          onEnterBack: () => step.classList.add("is-current"),
          onLeave: () => step.classList.remove("is-current"),
          onLeaveBack: () => step.classList.remove("is-current")
        }
      }
    );
  });

  /* -----------------------------------------
     12H. Gallery and project section movement
  ----------------------------------------- */
  document.querySelectorAll(".dj-thumbnail, .portrait-frame, .assistant-card, .vinyl-panel").forEach((surface) => {
    gsap.fromTo(surface,
      { y: 24, scale: 0.985 },
      {
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: surface, start: "top 92%", once: true }
      }
    );
  });

  /* -----------------------------------------
     12I. Cinematic page transitions
  ----------------------------------------- */
  const transition = document.createElement("div");
  transition.className = "page-transition";
  transition.setAttribute("aria-hidden", "true");
  const transitionLabel = document.createElement("span");
  transitionLabel.className = "page-transition-label";
  transitionLabel.textContent = "divyansh.";
  transition.appendChild(transitionLabel);
  document.body.appendChild(transition);

  let navigating = false;
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || navigating || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    let destination;
    try { destination = new URL(link.href, window.location.href); } catch { return; }
    if (destination.origin !== window.location.origin) return;
    if (!/\.html$/i.test(destination.pathname)) return;
    if (destination.pathname === window.location.pathname) return;

    event.preventDefault();
    navigating = true;
    closeMenu();
    gsap.timeline({ onComplete: () => { window.location.href = destination.href; } })
      .to(transition, { clipPath: "inset(0% 0 0 0 round 0px)", duration: 0.72, ease: "power4.inOut" })
      .fromTo(transitionLabel, { y: 24, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.42, ease: "power3.out" }, "-=0.35");
  });

  /* -----------------------------------------
     12J. Theme switch micro-transition
  ----------------------------------------- */
  const themeSwitch = document.querySelector("[data-theme-toggle]");
  if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
      document.documentElement.classList.add("theme-morphing");
      window.setTimeout(() => document.documentElement.classList.remove("theme-morphing"), 700);
    });
  }

  // Recalculate pinned and scrubbed scenes after fonts and images settle.
  window.addEventListener("load", () => ScrollTrigger.refresh());

  console.info("Liquid glass motion system enabled.");
})();
