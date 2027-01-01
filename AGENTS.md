# AGENTS.md — web-os

Instructions for any AI coding agent (Claude Code, or otherwise) working in this repository.

## What this repo is

`web-os` is the top-level "operating system" shell for a personal ecosystem of apps. It is a
phone-sized web page, hosted at `web-os.cacherefresh.io`, that renders a futuristic Three.js scene:
up to 9 app "screens" orbiting a center point (like a person standing in the middle of 9 floating
displays). Each screen represents one independent app that lives in its **own** GitHub repo, deployed
to its own subdomain (`<reponame>.cacherefresh.io` via CNAME). web-os does not contain app source —
it links out to them and shows a live favicon + mini preview for each.

A thin Flutter wrapper packages the hosted web app for mobile/desktop distribution.

## Original vision (as given by the project owner, 2026-07-13)

> I want this in threejs very futuristic with a border around each app circling around a center
> person, like there are 9 display screens, and they can move or click on a screen to then open
> that app. At the top there should always be a purple menu that has Home and About, and a left
> hover — a menu that slides out from the left side — where they can pick any of the apps. It
> should show the app name, which is the repo name.
>
> So either they can have a menu slide in from the right for navigation, or click on the Three.js
> spinning windows that show a mini version of navigating to each website, across the 9 different
> viewports.
>
> This web-os should look like a phone-sized webpage with up to 9 apps for now, each with an icon
> pulled from the nested repo as the favicon.
>
> I'm building a repo that will have nested repos: this repo is the main top-level repo, like a web
> operating system, that has a screen with various apps — and each app is yet another repo on
> GitHub. I have my own domain, and each repo will have a CNAME pointed at
> `<reponame>.cacherefresh.io`. This repo should be hosted at `web-os.cacherefresh.io`.
>
> This should be done as a Flutter wrapper with separate modules.

## Author context

The project owner is a 20-year full-stack developer, strong in Node.js, HTML5, the Web Audio API,
and Three.js. Flutter/Dart is a newer tool being used specifically as a distribution shell, not the
primary UI framework — do not push Dart-first patterns onto the core scene/rendering logic. Default
to idiomatic modern JS (ESM, Vite) for anything in `web/`.

## Architecture decisions (locked in — see `vault/Decisions/` for full rationale)

1. **Flutter is a thin app shell, not the renderer.** The Three.js scene is a normal web app in
   `web/`, hosted standalone at `web-os.cacherefresh.io`. `flutter_shell/` wraps that hosted URL in
   a WebView for native app-store distribution. Do not attempt to port the Three.js scene into
   Flutter widgets or Flutter Web canvas.
2. **Apps are linked, not vendored.** The 9 app repos are never checked into this repo (no
   submodules). web-os only knows each app's subdomain URL and fetches its `favicon.ico` at
   render/build time for the icon. Opening an app means navigating to (or iframing) its live
   subdomain.
3. **Project memory lives in `vault/`**, an Obsidian-vault-formatted folder checked into this repo.
   Open it directly in Obsidian for human editing. Agents should read `vault/Home.md` first when
   they need project context beyond what's in this file.
4. **`web/` is Next.js + React Three Fiber, not vanilla Three.js/Vite.** Reversed from the initial
   scaffolding pass after finding `github.com/cacherefresh/robertcoffman` (the owner's personal site,
   deployed the same way — static export + custom-domain CNAME on GitHub Pages) already has a
   production-quality implementation of exactly this pattern: a center hero `Figure`, holographic
   `ScreenPanel`s on an orbit ring, particle field, camera rig, bloom/vignette post-processing. `web/`
   ports and adapts those components directly rather than rebuilding the same thing in vanilla
   Three.js. Static-export to GitHub Pages (`next build` with `GITHUB_PAGES=true`) is the deploy
   target, matching robertcoffman's proven `next.config.ts` pattern.
5. **Navigation is DOM chrome, not the 3D scene.** A ~12px translucent sliver at the left edge
   expands into a drawer listing all 9 slots, each with a live preview of the app; selecting one
   loads it in place in a full-viewport iframe. The Three.js scene is the Home/idle view and the
   atmosphere behind that frame — clicking an orbiting panel is a shortcut to a selection, not a
   separate path, and nothing opens in a new tab. See
   [[vault/Decisions/2026-08-06b - Rail and frame UI redesign]]. Because apps are embedded, an app
   repo that serves `X-Frame-Options` or a CSP `frame-ancestors` directive will render blank in
   both the preview and the frame. The one exception is a **link slot** (`"kind": "link"` in
   `apps.json`, e.g. slot 7's Buy Me a Coffee donate), which opens its URL in a new tab because the
   destination refuses framing — see
   [[vault/Decisions/2026-11-19b - Link slots for non-embeddable destinations]]. A `mailto:` link slot opens the email client from the same tab instead.

## Repo structure

```
web-os/
├── AGENTS.md              # this file
├── vault/                 # Obsidian vault — architecture notes, decisions, app registry, roadmap
├── web/                   # Next.js + React Three Fiber app, hosted at web-os.cacherefresh.io
│   ├── src/app/            # Next.js app router: layout, globals.css, page.tsx
│   ├── src/components/scene/  # R3F scene: Figure (center hero), OrbitingScreens, ScreenPanel,
│   │                           # ParticleField, CameraRig, holographic shader material
│   ├── src/components/shell/  # the OS chrome: WebOsShell (state owner), RailTab (edge sliver),
│   │                           # AppRail (drawer), AppList (carousel), AppListItem (row),
│   │                           # AppPreviewFrame (reusable embed), AppFrame (main viewport)
│   ├── src/components/ui/     # AboutModal
│   ├── src/data/apps.ts       # typed accessor over the registry below
│   ├── src/config/apps.json   # the 9-app registry (name, repo, subdomain, favicon, status)
│   └── public/                 # CNAME (web-os.cacherefresh.io), .nojekyll
├── flutter_shell/         # Flutter wrapper, split into separate modules (Android + iOS for now)
│   ├── app/                # main Flutter application: MaterialApp + one screen (lib/main.dart)
│   └── packages/webos_webview/  # WebOsWebView widget (webview_flutter) pointed at web-os.cacherefresh.io
└── .claude/skills/         # project-local Claude Skills
```

## Current app slots

The final order was set by Rob on Dec 30, 2026. `web/src/config/apps.json` and
[[vault/Apps/App Registry]] must stay in sync. `vm-N` tags follow the slot number; accent colors
belong to the slot.

| Slot | App |
|------|-----|
| 1 | InsulinPlant |
| 2 | IT-Consulting (placeholder; repo pending, opens email) |
| 3 | AI-Paladin |
| 4 | AI-Ranger |
| 5 | Peace-On-Earth |
| 6 | America_TwoDotZero |
| 7 | Donate |
| 8 | About Me |
| 9 | Guilds |

`YuVi_Rays` was removed per Rob on Dec 30, 2026.

## Adding a new app to the grid

Each of the 9 slots in `web/src/config/apps.json` needs: `name` (repo name, shown in the nav), `repo`
(GitHub `owner/name`), `url` (`https://<subdomain>.cacherefresh.io`), and `faviconUrl`. **`repo` and
`url` are independent — the subdomain does not have to match the repo name.** `cacherefresh/America_TwoDotZero`
deploys to `america2dot0.cacherefresh.io`, not `america_twodotzero.cacherefresh.io`. Never derive the
subdomain from the repo name — verify it against the live site (it must return 200) plus the repo's
own evidence (homepage field, deploy workflow, or owner's word). **Don't treat the repo's `CNAME`
file as the source of truth:** every app repo here deploys through `actions/deploy-pages`, which
ignores that file — the custom domain lives in the repo's Settings → Pages, and the file can be
missing or stale while the site works fine. Routing itself is the GoDaddy DNS CNAME record →
`cacherefresh.github.io`. See [[vault/Decisions/2026-11-19 - CNAME file is not the source of truth]].
For the favicon, use
what the live page's `<link rel="icon">`/`apple-touch-icon` tags point at — a Flutter web build
serves the default Flutter-logo `favicon.png` at its root even when it declares a custom icon
elsewhere. There is an
`add-app` Claude Skill in `.claude/skills/add-app/` that automates registering a slot — prefer it
over hand-editing when a human asks to "add an app."

## Conventions for agents

- `web/` is Next.js + React Three Fiber (see decision 4 above) — don't reintroduce a vanilla
  Vite/Three.js path. When extending the scene, check
  `github.com/cacherefresh/robertcoffman`'s `src/components/hero/` first; it's the source these
  components were ported from and may already have a pattern worth reusing. Note that its framing
  assumes desktop width — web-os renders into a portrait `max-w-md` viewport where the horizontal
  FOV is only ~23°, so ported radii/scales usually need pulling in.
- New shell UI goes in `web/src/components/shell/`. Reuse `AppPreviewFrame` for anything that shows
  an app — it's the single component that knows how to embed one, at any size (`fit="scale"` for
  thumbnails, `fit="native"` to fill a container). Keep the "exactly one live iframe at a time" rule
  in `AppList`; nine concurrent embeds stutter badly on a phone.
- Node.js here is under nvm — `source ~/.nvm/nvm.sh` before `npm`, or it's not on `PATH`.
- `flutter_shell` stays Android/iOS-only until there's an actual reason to add desktop — see
  [[vault/Decisions/2026-08-06 - flutter_shell implementation]]. Extend `webos_webview`'s
  `NavigationDelegate` callbacks for native bridging rather than adding logic to `webos_app`.
- Treat each app repo as a black box reached only by URL. Never assume access to its source from
  within this repo.
- When you make a non-obvious architectural call, add a dated note under `vault/Decisions/` (same
  format as the existing entries) so future sessions — human or agent — know why.
- Update `vault/Roadmap.md` when scaffolding items get implemented so it stays a true source of
  "what's actually built" rather than drifting into aspiration.
