# lab

My experiments, one folder each. Every project is self-contained, with its own
README, docs and tooling; there is no shared build.

These are vibe-coded projects: quick experiments, mostly built with
[Claude Code](https://claude.com/claude-code). You're welcome to use them as
they are, but don't expect maintainability, support or updates: code quality,
tests and docs vary from one project to the next.

| Folder | What | On the site |
| --- | --- | --- |
| [`atelier-chaudieres/`](atelier-chaudieres/README.md) | Kids' game about building and running boilers (French, offline PWA) | – |
| [`cardputer-remote/`](cardputer-remote/README.md) | M5Stack Cardputer as a universal IR remote and HomeKit accessory | [`/lab/cardputer-remote/`](https://rchampourlier.com/lab/cardputer-remote/) |
| [`explore-france-budget/`](explore-france-budget/README.md) | Sourced tools to understand France's public budget (French) | [`/lab/boussole-budget/`](https://rchampourlier.com/lab/boussole-budget/), [`/lab/focus-retraites/`](https://rchampourlier.com/lab/focus-retraites/) |
| [`hush/`](hush/README.md) | Silent dictation by lip reading, for a Mac laptop | – |
| [`mechanica/`](mechanica/README.md) | Browser sandbox for building mechanisms that work, starting with a clock | [`/lab/mechanica/`](https://rchampourlier.com/lab/mechanica/) |
| [`pianoscribe/`](pianoscribe/README.md) | Piano or flute to sheet music, in the browser | [`/lab/pianoscribe/`](https://rchampourlier.com/lab/pianoscribe/) |

## Publish to rchampourlier.com

The source lives here; the `rchampourlier-com` repo only holds the resulting
pages, in `site/lab/<slug>/`. With that repo checked out next to this one (or
`SITE` set to its path), commit the change here, then:

```fish
scripts/export-to-site.sh
```

Pass slugs to export only some of them (`--list` shows them). The script reads
committed files only, so work in progress is never exported. It needs `bun`, for
Pianoscribe. It doesn't commit or deploy: review the diff in the website repo,
then follow its README.

To publish another project, add its slug and an `export_<slug>` function at the
top of the script, then link it from the homepage (see the website's README).

## History

Merged on 2026-12-17 from separate repos (`cardputer-remote`,
`explore-france-budget`, `hush`, a local `mechanica`) and from
`rchampourlier-com` (`lab/pianoscribe`). Each project's commits were rewritten
under its folder, so `git log -- <folder>` works but commit hashes differ from
the old repos, and `#n` in old messages refers to the old repos' pull requests.

## License

[MIT](LICENSE). `mechanica/vendor/three/` is three.js, under its own MIT license.
