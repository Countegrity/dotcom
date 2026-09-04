# countegrity.com

Landing page and documentation for Countegrity, built with
[Lume](https://lume.land) (static site generator for Deno).

The landing page sells Countegrity Enterprise; the public docs cover Countegrity
Community Edition, the free open-source core. Enterprise docs are private and
gated. A separate pricing page compares Community Edition (CE) with Enterprise
(EE).

- Landing page: `src/index.md` (front matter drives the layout).
- Pricing page: `src/pricing/index.md`, rendered by
  `src/_includes/layouts/pricing.vto`.
- Docs: `src/docs/`, rendered with a GitBook-style sidebar layout in
  `src/_includes/layouts/docs.vto`. Each docs page is labeled
  "Community Edition"; a banner points Enterprise customers at the private
  portal and sales.
- Shared header/footer: `src/_includes/partials/` (`logo.vto` includes
  `logo.svg`, the theme-adaptive logo; `theme-toggle.vto` is the Light/Dark/System
  control; `icon.vto` holds the feature stroke icons keyed by name).
- Brand assets: `logo.svg` (light) and `logo-dark.svg` (lightness-inverted
  wordmark) at the repo root are the static renders. Everything the site
  actually ships lives under `src/`: `src/mark.svg` is the single source for
  the isolated C-flowchart mark (favicon and bot avatar), `src/mark-512.png`
  and `src/mark-1024.png` are the transparent square renders used for socials,
  and `src/favicon.png` is the png favicon.
- Site metadata: `src/_data.yml` (`salesUrl` drives every contact CTA; it
  currently points at the Twitch channel).
- Styles: `src/css/main.css` (plain CSS, light and dark theme).

## Run locally

```sh
deno task serve   # dev server with live reload on http://localhost:3000
deno task build   # static build to _site/
```

## Structure

```
_config.ts                      Lume configuration (plugins, helpers)
deno.json                       Deno tasks and permissions
src/
  _data.yml                     site-wide data
  css/main.css                  styles (Manrope type scale, tokens)
  css/discord.css               Discord chat demo palette and layout
  js/discord-demo.js            Discord chat demo timeline engine + scenes
  index.md                      landing page
  404.md                        not-found page
  _includes/components/
    discord-chat.vto            reusable Discord-style chat demo component
                                (hero demo: one comprehensive sequence with
                                replay, plus mini single-scene demos for the
                                landing feature rows)
  _includes/partials/
    dc-frame.vto                single chat frame shared by both demo modes
    theme-toggle.vto            Light/Dark/System theme control
  _includes/layouts/
    base.vto                    HTML shell (head, pre-paint theme bootstrap,
                                footer hooks)
    landing.vto                 landing page layout
    docs.vto                    GitBook-style docs layout (sidebar, search,
                                prev/next pagination)
    layouts/404.vto              not-found layout
  docs/
    _data.yml                   docs defaults (layout, body class)
    index.md                    docs home
    getting-started/            installation, enabling a channel
    reference/                  commands, data and privacy
```

## Deploy

The workflow in `.github/workflows/deploy.yml` builds with Deno and publishes
`_site/` to GitHub Pages on every push to `main`. `src/CNAME` ships the custom
domain (`countegrity.com`) inside the published artifact, and
`src/mark-1024.png` powers the Open Graph social card.

### One-time setup

1. Create the repo `countegrity/dotcom` on GitHub. Make it public
   so Pages is free (org-private repos need a paid plan). Do not add a
   README/license — this repo already contains the full history.
2. Add the remote and publish the main bookmark (jj 0.45 uses "bookmark"
   instead of "branch"):

   ```sh
   jj git remote add origin git@github.com:countegrity/dotcom.git
   jj git push --remote origin --bookmark main
   ```

   Using plain git instead: commit the working copy, then
   `git branch -m main && git remote add origin <url> && git push -u origin main`.
3. In the repo: Settings → Pages → Source: **GitHub Actions**. Wait for the
   first deployment to finish before configuring the domain.
4. Settings → Pages → Custom domain: enter `countegrity.com`. The DNS A
   records already point at GitHub, so it verifies automatically (if GitHub
   ever asks, add the `_github-pages-challenge-countegrity` TXT record it
   shows you). The `CNAME` file in the artifact also carries the domain, so
   deploys keep it even if settings are changed.
5. Tick "Enforce HTTPS" once the certificate is issued (can take a few minutes
   to an hour after DNS resolves).

### DNS

Already done: the apex `@` A records point at the four GitHub Pages addresses
(`185.199.108.153`–`185.199.111.153`), `www` CNAMEs to `countegrity.github.io`
(which GitHub redirects to the apex), and the leftover `_acme-challenge` TXT
records were removed. Email on Porkbun (MX + SPF) was left untouched. Verify
anytime with `host countegrity.com`.

Previewing from `<org>.github.io/dotcom/` (instead of the custom
domain) requires the base path; see the note in `_config.ts`.