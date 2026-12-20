# three.js (vendored)

Version **0.187.0**, copied unmodified from the npm package `three`, MIT licence (see `LICENSE`).

- `three.module.js` — the entry the page's import map points `three` at.
- `three.core.js` — imported by `three.module.js`; must sit beside it.

Only the 3D view (`src/view3d.js`) uses it, and only when that view is opened.

## Updating

```fish
set tmp (mktemp -d); and npm pack three@<version> --pack-destination $tmp; and tar -xzf $tmp/three-*.tgz -C $tmp
cp $tmp/package/build/three.module.js $tmp/package/build/three.core.js $tmp/package/LICENSE vendor/three/
```

Then change the version above, run `npm test`, and go through the 3D steps of the manual checklist in
`docs/specs/editor.md`.
