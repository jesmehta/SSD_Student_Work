# shared/

Resources used by more than one gallery.

- `libs/p5.min.js`: p5.js v1.11.13, the official minified build.
- `libs/p5.sound.min.js`: the matching p5.sound.

All sketches in the three Creative Coding galleries load these as
`../../shared/libs/...`. Libraries only one sketch needs stay in that
gallery's own `_shared/libs/` (2024-25: `p5.dom.min.js`, `p5.svg.js`).
Emergent Technology 2026-27 keeps its own p5 v1.9.4 in `vendor/`.

**Changing a file here affects every sketch**, so test all of them. On Cabinet
this folder is its own mount at `/teaching/shared/`, beside the galleries:
move its pin together with theirs, and don't rename or move the folder.

The minified build leaves out p5's friendly error messages. When debugging a
sketch, load the full `p5.js` temporarily.
