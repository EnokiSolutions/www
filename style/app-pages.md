# App sub-page style (`src/pages/<app>/`)

Each app has its own folder: `src/pages/<app>/index.astro` → `/<app>/`. Images go in `public/images/<app>/`. All pages use `src/layouts/Base.astro`, which holds the shared head, topbar, footer, fonts, and all CSS (global).

## App landing page (`/<app>/`)

Left-aligned, full detail, inside one `<section class="product">`:

1. `.product-intro` — kicker (e.g. "Android app"), `h2` app name, `.product-lede`.
2. `.features` — list of `h3` and `p` pairs, each with the orange left border.
3. `.screens` — screenshots with `width`/`height` set to the file's real pixel size (aspect ratios may differ, e.g. phone vs tablet; CSS gives them a shared height), `loading="lazy"`, descriptive `alt` text.
4. `.cta` — status line and buttons (`.button-primary` for the main action, `.button-secondary` for the alternative; peer downloads, like two variants of a device, are all `.button-primary`). Beta and sign-up links go **here only, never in the topbar**.
   VST plugins: the main `.cta` has the signed macOS build only; Windows and Linux go in an `.experimental` box below it, buttons `.button-secondary`, saying plainly what hasn't been tested.
5. Optional `.howto` block — `h3` plus short `p`/`ol` instructions (e.g. HKMJ's "Updating the app").
6. Footer links such as "Privacy policy" (`.nav-link .product-link`). Every music device page ends with a link to its shared terms, `/music/terms/`.

An app with nothing released yet uses a single centred `.upcoming` section instead.

## Legal pages (`/<app>/privacy/`)

- File: `src/pages/<app>/privacy.astro` (builds to `/<app>/privacy/`, which is a stable URL for store listings).
- Use `<article class="legal">`: kicker (app name), `h1` "Privacy Policy", `h2` per section, `p` body. Left-aligned, max width 680px.
- Topbar `nav` slot: a link back to the app page.
- Keep the policy text as the owner supplied it; only fix obvious typos, and say what you changed.
- A support page (`src/pages/<app>/support.astro` → `/<app>/support/`, the App Store's required support URL) uses the same `legal` layout: kicker, `h1` "Support", the contact email first, then a short `h2` section per common question. Link it from the app page's footer links, before "Privacy policy".

## Shared rules

- The topbar nav slot (`<a slot="nav" class="nav-link">`) is for navigation only, never for calls to action.
- Kickers, colours, and type follow the brand section in `CLAUDE.md`; don't add page-local `<style>` blocks. Add new classes to `Base.astro`.
- Set a `title` ("<App> — Enoki Solutions") and a one-sentence `description` on `<Base>`.
- When adding an app: create its folder, add a teaser, and link its title to the new page. Games get their teaser on `/games/`, plus `<a slot="nav" class="nav-link" href="/games/">Games</a>` in their topbar. Music devices (Max for Live, VST/AU plugins) get their teaser on `/music/` instead of the home page, plus `<a slot="nav" class="nav-link" href="/music/">Music devices</a>` in their topbar.
