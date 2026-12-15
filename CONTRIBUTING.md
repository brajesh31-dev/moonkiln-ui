# Contributing to Moonkiln

Use Node 22 or later and Chromium. Reproduce an issue in an individual demo and then the root gallery. Keep each control's original artwork, public event shape and keyboard behavior unless the change deliberately revises the documented contract.

## Verify the change

~~~sh
npm test
npm run build
npm run pack
CHROMIUM_BIN=/path/to/chromium npm run test:browser
~~~

Package tests install the five local archives in independent consumers. That checks export and custom element registration without publishing anything. Local build output is generated under `dist/`. For manual checks, serve the demo over local HTTP rather than opening files directly.

## Review motion and state together

- Glaze Pull: check a gentle drag, fast release and cancelled pointer. A cancelled preview must not change the committed number. Check the range with keyboard and narrow-touch input.
- Kiln Damper: confirm one action produces one boolean transition and that the frame animation settles.
- Moon Press: compare the visible print, the announced count and the public event. The explicit `press()` action emits; direct property writes are not user actions.
- Ink Rinse: check both boolean states and make sure reduced motion still produces the correct final pigment state.

Run at least the affected standalone route, keyboard and pointer or touch input, and the reduced-motion path. Capture before, transition and settled states for intentional visual changes. Do not infer accessibility from animation alone. Include only original or properly licensed assets and preserve required notices.

Use one changed file per meaningful commit. Link the exact route and report what passed or couldn't run. For a concise repro template use the [control issue form](https://github.com/brajesh31-dev/moonkiln-ui/issues/new/choose); for confidential issues use [security reporting](SECURITY.md), not a public issue. See [community expectations](docs/code-of-conduct.md), [support](docs/support.md), and the [release gates](docs/release.md). A commit or test run does not authorize a new release.
