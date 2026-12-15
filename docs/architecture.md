# Architecture

The root entry point imports each independent ES module. Each top-level directory is a standalone package and contains matching sample markup. No framework, asset downloads or runtime dependencies are required. Shadow DOM scopes layouts, styles and SVG filter identifiers. The gallery uses semantic HTML and one original decorative SVG illustration.

Glaze Pull separates committed position from rendered position. A pointer drag stores initial position; release projects recent velocity to a bounded ten-point snap; a damped spring renders roll and tilt. Frames sleep when settled, cancellation restores initial state, and reduced motion snaps immediately. The other controls use a state class to transition named physical layers. The press and ember work runs once per relevant activation, never as ambient loops.

`npm run build` copies only Pages inputs and emits the exact commit in `version.json`. `npm run pack` packs leaf packages and the umbrella from their original paths, plus SHA-256 checksums. Each leaf includes only its module, README and MIT License.

## Gesture to state

Each visual is a consequence of a public state transition, not the source of that state. Glaze Pull previews a continuous position during drag, while the host receives the bounded committed value.

~~~mermaid
flowchart TD
  A[Native control input] --> B{Pointer or native keyboard change}
  B -->|Pointer| C[Capture pointer and store previous value]
  C --> D[Render drag preview without early commit]
  D -->|Cancel| E[Restore previous committed value]
  D -->|Release| F[Project velocity and clamp to a ten-point snap]
  B -->|Native change| F
  F --> G[Commit user value and emit moonkiln-change]
  G --> H{Reduced motion?}
  H -->|Yes| I[Snap to the final visual position]
  H -->|No| J[Run the damped spring until settled]
~~~

The other three components use button activations. Damper and Rinse emit their new boolean state. Moon Press emits its incremented count, including when the explicit `press()` action is invoked. A property assignment is silent. See [Component API](components.md) for event payloads and keyboard details; do not infer state from SVG color, outlines or intermediate transforms.

## What stays isolated

The umbrella imports the control modules but does not coordinate them. A standalone package never requires the gallery script. If a host needs to persist state or connect instruments, handle the composed event in the host. This is an illustrated porcelain simulation, not a way to control a physical kiln or measure pigments. There is no sensor input, backend, telemetry or framework runtime in the four components.
