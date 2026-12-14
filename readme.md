## This fork

Branch `main` is upstream's master plus:

* Auto mark as read setting (app menu, "Auto mark as read": Yes/No)
* Mark all as read (button and `R`) works on every view, not only "unread"
* Key bindings: `n`/`p` next/prev feed, `m` toggle read/unread, `r` reload page
* Keeps 100 items per feed and items up to 10 years old (upstream: 50 and 90 days)

Upstream already has: settings for folders, new feeds default to the current folder,
and the feed's own `<?xml encoding>` wins over HTTP's charset (test in `src/parser/charset_test.go`).

`./task update` rebases `main` onto upstream; `./task docker` builds and pushes the image
to `lenin.gum.ts.net:5000/yarr` (lenin's Unraid `yarr` container pulls it).
Branch `old` is the fork on the pre-v2.9 upstream (Vue 2 frontend).

# yarr

**yarr** (yet another rss reader) is a web-based feed aggregator.

* Single binary, no dependencies
* Cross-platform - Windows / macOS / Linux
* Desktop app, Self-hosted or [Hosted](https://yarrd.co/)
* SQLite or Postgres

![screenshot](etc/promo.png)

<div align="center">
  <a href="https://nkanaev.github.io/yarr/en/">documentation</a> /
  <a href="https://github.com/nkanaev/yarr/releases">releases</a>
    (<a href="https://github.com/nkanaev/yarr/releases.atom">feed</a>)
</div>
