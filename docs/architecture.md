# Architecture

The root entry point imports each independent ES module. Each top-level directory is a standalone package and contains matching sample markup. No framework, asset downloads or runtime dependencies are required. Shadow DOM scopes layouts, styles and SVG filter identifiers. The gallery uses semantic HTML and one original decorative SVG illustration.

Glaze Pull separates committed position from rendered position. A pointer drag stores initial position; release projects recent velocity to a bounded ten-point snap; a damped spring renders roll and tilt. Frames sleep when settled, cancellation restores initial state, and reduced motion snaps immediately. The other controls use a state class to transition named physical layers. The press and ember work runs once per relevant activation, never as ambient loops.

`npm run build` copies only Pages inputs and emits the exact commit in `version.json`. `npm run pack` packs leaf packages and the umbrella from their original paths, plus SHA-256 checksums. Each leaf includes only its module, README and MIT License.
