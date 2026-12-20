#!/usr/bin/env bash
# Publish lab projects' artifacts (the pages, not the source) into the website
# repo, under site/lab/<slug>/. Nothing is committed, pushed or deployed there.
#
#   scripts/export-to-site.sh                 export every published artifact
#   scripts/export-to-site.sh pianoscribe     only these slugs
#   scripts/export-to-site.sh --list          list the slugs
#
# Only committed work is exported: everything is read from HEAD, so unfinished
# edits in the working tree never reach the site.
#
# SITE=/path/to/rchampourlier-com overrides the website checkout, which is
# expected next to this repo.
#
# To publish a new project: add its slug to SLUGS and an export_<slug> function
# (dashes become underscores). Functions run from the root of the exported tree
# and write to $OUT, which replaces site/lab/<slug>/ as a whole.
set -euo pipefail

SLUGS="boussole-budget focus-retraites cardputer-remote pianoscribe mechanica"

# Explore France's budget: two sub-projects, one page each.
export_boussole_budget() {
  wrap explore-france-budget/boussole-budget/app/index.html index.html fr \
    "Boussole budgétaire : explorer le budget de la France et construire son propre scénario pour réduire le déficit."
}
export_focus_retraites() {
  wrap explore-france-budget/focus-retraites/app/index.html index.html fr \
    "Focus retraites : ce que coûtent les pensions versées aux retraités qui gagnent déjà bien leur vie sans elles."
}

# Cardputer remote: an article that embeds the project's two interfaces in iframes:
# device/ = the on-device UI mock, remote/ = the phone page with its simulated Cardputer.
export_cardputer_remote() {
  copy cardputer-remote/lab/index.html index.html
  copy cardputer-remote/lab/cardputer.webp cardputer.webp
  wrap cardputer-remote/docs/ui-mock/index.html device/index.html en \
    "Interactive mock of the Cardputer remote's on-device interface."
  copy cardputer-remote/web/index.html remote/index.html
  copy cardputer-remote/web/mock/sim.js remote/mock/sim.js
  copy cardputer-remote/web/icon.png remote/icon.png
}

# Pianoscribe: a Vite project whose single-file build is the page.
export_pianoscribe() {
  (cd pianoscribe && bun install --frozen-lockfile && bun run build) >&2
  copy pianoscribe/dist/index.html index.html
}

# Mechanica: plain HTML and ES modules with no build, so the page is the source.
# Only what the browser loads is published: no docs, no tests. three.js travels
# with its licence.
export_mechanica() {
  copy mechanica/index.html index.html
  copy mechanica/style.css style.css
  cp -R mechanica/src "$OUT/src"
  for f in three.module.js three.core.js LICENSE; do
    copy "mechanica/vendor/three/$f" "vendor/three/$f"
  done
}

# --- helpers -----------------------------------------------------------------

die() { echo "error: $*" >&2; exit 1; }

# copy SRC DEST: a file that is already a full page (or an asset), copied as is
copy() {
  [[ -f "$1" ]] || die "$1 not found in HEAD"
  mkdir -p "$(dirname "$OUT/$2")"
  cp "$1" "$OUT/$2"
}

# wrap SRC DEST LANG DESCRIPTION: a Claude artifact page is a fragment (no
# doctype, <html>, charset or viewport), so it is wrapped into a full page
wrap() {
  [[ -f "$1" ]] || die "$1 not found in HEAD"
  mkdir -p "$(dirname "$OUT/$2")"
  {
    printf '<!doctype html>\n<html lang="%s">\n<head>\n' "$3"
    printf '<meta charset="utf-8">\n'
    printf '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    printf '<meta name="description" content="%s">\n' "$4"
    printf '<link rel="icon" href="/favicon.ico">\n'
    cat "$1"
    printf '\n</html>\n'
  } >"$OUT/$2"
}

# --- main --------------------------------------------------------------------

if [[ "${1:-}" == "--list" ]]; then
  printf '%s\n' $SLUGS
  exit 0
fi

for slug in "$@"; do
  [[ " $SLUGS " == *" $slug "* ]] || die "unknown slug '$slug' (known: $SLUGS)"
done
[[ $# -gt 0 ]] || set -- $SLUGS

LAB="$(cd "$(dirname "$0")/.." && pwd)"
SITE="$(cd "${SITE:-$LAB/../rchampourlier-com}" 2>/dev/null && pwd)" ||
  die "website repo not found; set SITE=/path/to/rchampourlier-com"
[[ -f "$SITE/site/index.html" ]] || die "$SITE doesn't look like the website repo"

if [[ -n "$(git -C "$LAB" status --porcelain)" ]]; then
  echo "note: this repo has uncommitted changes; they are not exported" >&2
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir "$TMP/src"
git -C "$LAB" archive HEAD | tar -x -C "$TMP/src"
cd "$TMP/src"

# Build everything first, so a failure leaves the site untouched.
for slug in "$@"; do
  OUT="$TMP/out/$slug"
  mkdir -p "$OUT"
  "export_${slug//-/_}"
done
for slug in "$@"; do
  mkdir -p "$SITE/site/lab"
  rm -rf "${SITE:?}/site/lab/$slug"
  cp -R "$TMP/out/$slug" "$SITE/site/lab/$slug"
  echo "$slug -> $SITE/site/lab/$slug/"
done

echo
git -C "$SITE" status --short -- site/lab
echo "Review the diff in $SITE, then commit and deploy there."
