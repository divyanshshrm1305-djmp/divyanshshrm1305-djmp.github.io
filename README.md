# The World of Divyansh Sharma

A responsive, static multi-page portfolio built with HTML, CSS and JavaScript. The design is editorial, uses simple 2D character illustrations, supports light and dark themes, and uses GSAP for restrained scroll motion when the library is available.

## Pages and visitor journey

1. `index.html`: personal introduction, portrait, concise highlights and four section tiles.
2. `professional.html`: work history, responsibilities, achievements and training resources.
3. `tech.html`: practical systems explained through problem, approach, flow and outcome, plus AI-assisted learning.
4. `creative.html`: original music and vinyl interaction, DJ set link, scriptwriting concept, photography gallery and creative experiments.
5. `personal.html`: a concise personal story, backpack-inspired memories, timeline and photo journal.

## Run locally

1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Internet access is needed for Google Fonts and the GSAP CDN. Core content, links and native interactions remain available without GSAP.

## Publish with GitHub Pages

The site is static. Keep `index.html` at the repository root. Commit and push changes to the `main` branch. GitHub Pages publishes the update automatically after the push.

## Assets included

- `assets/media/profile/`: supplied portrait.
- `assets/media/characters/`: consistent 2D character illustrations for the four sections and photography feature.
- `assets/media/audio/`: supplied original track.
- `assets/media/photography/`: supplied city and sky photographs.
- `assets/media/video/`: compressed local video clips.
- `assets/media/posters/`: local video preview images.

## Missing resource

The original YouTube source video for the scriptwriting feature, "Divyansh's Magic", has not been supplied. The page therefore shows a clearly marked source placeholder and an illustrative transformation into three short-form story formats. It does not claim real reel views or performance metrics.

## Accuracy notes

- The 120 daily appointment figure is identified as a wider team result, not individual output.
- The Library Database Management System is described as a collaborative group project. Divyansh's contribution is identified as documentation and presentation.
- Website development is accurately described as AI-assisted. The site includes the requested inside-joke credit, "Mr. Chad Gee Bitte".
- The original track is playable from the supplied audio file. Its Landour story is based on the supplied personal details.
- The DJ feature links directly to the supplied GoStops Mussoorie YouTube video. It does not embed a large player.
- The photography gallery uses supplied photographs, not stock images.

## Accessibility and interaction notes

- Navigation works with mouse, touch and keyboard.
- Theme selection is persistent when browser storage is available.
- Dialogs use native HTML `dialog` elements and support Escape to close.
- Controls expose accessible labels and expanded or pressed states.
- `prefers-reduced-motion` disables non-essential motion while keeping content visible and interactions functional.
- If GSAP is blocked or unavailable, content remains visible and the native interactions still work.

## Liquid glass and motion update

This version adds a site-wide liquid-glass visual system, persistent light/dark themes, ambient background lighting, scroll-linked editorial text reveals, pointer-responsive glass highlights, subtle desktop card tilt, animated metric counters, character parallax and page-to-page transitions. The Creative music story now reveals in scrollable chapters while the vinyl remains still until the visitor explicitly presses Play. The stylus moves onto the record only after the play action; pressing again pauses the audio and returns the tonearm.

The record is intentionally styled as a physical vinyl surface rather than a glass panel. Glass effects are used on the deck surround, control button, audio shell, navigation and content surfaces.

All non-essential motion is disabled when `prefers-reduced-motion: reduce` is enabled. The site remains readable and its native controls continue to work if the GSAP CDN cannot load.
