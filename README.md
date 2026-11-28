# Himalaya Speaks — Homepage V3

A mobile-first refinement of the original V1 homepage. The visual language is intentionally preserved: near-black and charcoal backgrounds, antique gold, warm ivory, Cormorant Garamond editorial headings, generous spacing, and restrained sepia imagery.

## Preview locally

Open `index.html` in a modern browser. The page uses local artwork assets. Google Fonts load when an internet connection is available; system fallbacks are included.

## What's in this version

- V1's editorial visual design, retained and refined.
- Updated header tagline: **MUSCLE GROWTH · STORIES · ART**.
- Story Library moved before Art Gallery in navigation and collection cards.
- Hero copy restored to the owner's preferred wording.
- "Sanctuary of Muscle" introduction and revised, specific copy.
- Story-first featured section labelled **FROM THE STORY DESK**.
- Story concept artwork retained in `assets/` for future individual story pages; not displayed on the homepage.
- A continuous, slow-moving gallery strip with a pause control and reduced-motion support.
- Closing copy and contact link: `mailto:hello@himalayaspeaks.net`.

## Editing content

`content.js` contains the featured-story details and story-card information separately from the page layout. Change the `featuredStory` values and the `stories` array to update those sections. Keep image files inside `assets/` and use their relative paths.

Story cover artwork is retained in `assets/` for future individual story pages. Do not present works in progress as published releases until they are ready.

## Project files

- `index.html` — page structure.
- `styles.css` — visual design and responsive layout.
- `content.js` — featured story and story-card content.
- `script.js` — mobile navigation, current year, and gallery pause control.
- `assets/` — supplied artwork and concept covers.
- `AGENTS.md` — project instructions for future coding assistants.

## Important limitations

This is still a static front-end prototype. It does not yet include a real publishing CMS, admin authentication, member accounts, age/access controls, private content, payments, or a database. The content separation is a foundation for a future publishing studio, not a secure publishing system by itself. Those features should be designed with proper authentication, authorization, hosting and provider-policy review before any restricted material is published.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of the `himalayaspeaks-website` repository.
2. In GitHub, open **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. GitHub Pages will provide a preview URL. Connect `himalayaspeaks.net` later, after DNS and hosting are configured.

Keep unpublished manuscripts, private material, credentials, and personal identifying details out of this public repository.
