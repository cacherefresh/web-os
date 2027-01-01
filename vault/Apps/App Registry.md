---
tags: [registry]
---

# App Registry

The 9 slots on the web-os grid. This table is the human-readable mirror of
`web/src/config/apps.json` — keep them in sync (or eventually generate one from the other).

| Slot | Name (repo name) | GitHub repo | Subdomain | Status |
|------|-------------------|-------------|-----------|--------|
| 1    | InsulinPlant      | [cacherefresh/InsulinPlant](https://github.com/cacherefresh/InsulinPlant) | insulinplant.cacherefresh.io | active — domain confirmed by the comment in `.github/workflows/ci_deploy.yml` and the live site returning 200; the repo has no CNAME file, so the domain comes from Settings → Pages |
| 2    | IT-Consulting     | — (repo pending) | [consulting@cacherefresh.com](mailto:consulting@cacherefresh.com) | active — placeholder until the owner creates the `IT-Consulting` repo. `"kind": "link"` opens the visitor's email client in the same tab (no new tab). Placeholder laptop icon is local: `web/public/it-consulting.svg`. Description: "IT consulting from Cache Refresh. Click to email." |
| 3    | AI-Paladin        | [cacherefresh/AI-Paladin](https://github.com/cacherefresh/AI-Paladin) | — (no site yet) | active — temporary `"kind": "link"` to the GitHub repo (GitHub sends `x-frame-options: deny`). Icon is local: `web/public/ai-paladin.svg`. **When the site ships:** set `kind` to `"app"`, `url` to the real subdomain, and `faviconUrl` to its declared icon |
| 4    | AI-Ranger        | [cacherefresh/AI-Ranger](https://github.com/cacherefresh/AI-Ranger) | — (no site yet) | active — temporary `"kind": "link"` to the GitHub repo (GitHub sends `x-frame-options: deny`). Icon is local: `web/public/ai-ranger.svg`. Description: "Your bot gives the steps, a local model drives the website, and you click submit." White-label copy; the icon shows the shorter "Self-driving browser, you approve every submit." with an optional Fenrir sub-label. **When the site ships:** set `kind` to `"app"`, `url` to the real subdomain, and `faviconUrl` to its declared icon. `Guilds` moved to slot 9 at the owner's request on 2026-12-30. |
| 5    | Peace-On-Earth    | [cacherefresh/Peace-On-Earth](https://github.com/cacherefresh/Peace-On-Earth) | — (no site yet) | active — temporary `"kind": "link"` to the GitHub repo (GitHub sends `x-frame-options: deny`), same pattern as AI-Paladin (slot 3). Icon is local: `web/public/peace-on-earth.gif`, copied unchanged from `cacherefresh/cacherefresh-branding` (`feature/ai-ranger-badge`, `source/animated-logo-raven/dove-4b-flap-raven-256.gif`). The live repo name is `Peace-On-Earth` (not `piece-on-earth`). **When the site ships:** set `kind` to `"app"`, `url` to the real subdomain, and `faviconUrl` to its declared icon. A `peace-on-earth.cacherefresh.io` GoDaddy forward (the same mechanism as `ai-paladin.cacherefresh.io`) is an open item and needs the owner's go-ahead; it is not configured here. |
| 6    | America_TwoDotZero | [cacherefresh/America_TwoDotZero](https://github.com/cacherefresh/America_TwoDotZero) | america2dot0.cacherefresh.io | active — confirmed by the repo homepage field and the live site returning 200; the repo-root `CNAME` file says bare `cacherefresh.io`, but the Actions deploy (`actions/deploy-pages`) ignores that file |
| 7    | Donate (link slot) | — (not a repo) | [buymeacoffee.com/cacherefresh](https://buymeacoffee.com/cacherefresh) | active — `"kind": "link"`: Buy Me a Coffee sends `X-Frame-Options: SAMEORIGIN`, so it opens in a new tab instead of the frame. Icon is local: `web/public/buymeacoffee-donate.svg`. Was Cash App until 2026-12-15. Slot 7 chosen by owner on purpose |
| 8    | About Me (repo `robertcoffman`) | [cacherefresh/robertcoffman](https://github.com/cacherefresh/robertcoffman) | robertcoffman.cacherefresh.io | active |
| 9    | Guilds            | [cacherefresh/Guilds](https://github.com/cacherefresh/Guilds) | guilds.cacherefresh.io | active — domain given by owner, live site 200; no CNAME file in the repo, which is fine (Actions deploy, domain set in Settings → Pages) |

## Changes 2026-12-30

- The final slot order was set by Rob on Dec 30, 2026. `vm-N` tags follow the app's slot; accent colors stay with the slot numbers.
- `YuVi_Rays` was removed per Rob on Dec 30, 2026.
- The `IT-Consulting` repo is pending; Rob will create it later. Until then, slot 2 is a placeholder that opens an email to `consulting@cacherefresh.com`.
- `Peace-On-Earth` (`cacherefresh/Peace-On-Earth`) is in slot 5, ported from `feature/piece-on-earth`. All 9 slots are filled.
- `Peace-On-Earth` icon: the animated purple ℂℝ logo with the gold dove and a raven perched on ℝ, copied unchanged from `cacherefresh/cacherefresh-branding` (`feature/ai-ranger-badge`, `source/animated-logo-raven/dove-4b-flap-raven-256.gif`).

## Conventions per app repo

- **The subdomain does *not* have to match the repo name.** `repo` (GitHub `owner/name`) and `url`
  (the live `https://<subdomain>.cacherefresh.io`) are tracked as two independent fields in
  `apps.json` — e.g. repo `cacherefresh/America_TwoDotZero` deploys to `america2dot0.cacherefresh.io`, not
  `america_twodotzero.cacherefresh.io`. Verify the subdomain against the live site (200) and the owner or
  the repo's homepage field / deploy workflow — never assume it by transforming the repo name.
- The repo's `CNAME` *file* is **not** required or authoritative. Every app repo here deploys via
  `actions/deploy-pages`, which ignores it; the custom domain is set in the repo's Settings → Pages,
  and routing is the GoDaddy DNS CNAME record → `cacherefresh.github.io`. The file only matters for
  branch-based Pages deploys. See [[../Decisions/2026-11-19 - CNAME file is not the source of truth]].
- `faviconUrl` should be the icon the live page's `<link rel="icon">` / `apple-touch-icon` tags
  declare (largest PNG preferred), not whatever happens to exist at `/favicon.png`. Flutter web builds
  always ship the default Flutter-logo `favicon.png` at the root, even when the app declares a custom
  icon under `icons/favicon/`; that's what made an earlier registered app show the Flutter logo until 2026-11-19.
- `name` shown in the nav/UI is the literal GitHub repo name (not the subdomain) — except for
  **link slots** (`"kind": "link"` in `apps.json`), which aren't app repos: they point at an external
  URL that can't be framed, use `caption` for the second line, and open in a new tab on select.
  A `mailto:` link instead opens the email client from the same tab.
- Owner-approved display overrides: a slot may set `name` to something other than the repo name
  (slot 8 is "About Me", repo `robertcoffman`), and an optional `tag` replaces the drawer's
  "Slot N" label verbatim in monospace (slot 8: `vm-8 ~$ whoami`). `repo` always stays
  the real repo.

An optional `description` field in `apps.json` shows product copy in the navigation rail and on the
link screens of the 3D scene, replacing the `caption` there. Without it, the existing display is unchanged.

Use the `add-app` Claude Skill (`.claude/skills/add-app/`) to fill a slot — it updates this table
and `apps.json` together.
