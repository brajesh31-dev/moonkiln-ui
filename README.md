# Moonkiln UI

[![Pages workflow](https://github.com/brajesh31-dev/moonkiln-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/moonkiln-ui/actions/workflows/pages.yml) · [MIT](LICENSE)

![Moonkiln lettering and porcelain studio mark](moonrise.svg)

Four browser-native controls set in a moonlit porcelain studio. Each gesture drives a different material response: pulling a glaze rolls indigo around a bowl, opening a damper admits a pulse of heat, pressing a wooden seal leaves a crescent, and dipping a brush sets three pigment layers spreading in water.

[Open the gallery](https://brajesh31-dev.github.io/moonkiln-ui/) · [Component API](docs/components.md) · [Accessibility](docs/accessibility.md) · [Release checklist](docs/release.md)

## Contents

- [Controls](#controls)
- [Use one component](#use-one-component)
- [Develop](#develop)
- [Architecture](docs/architecture.md)
- [Accessibility](docs/accessibility.md)
- [Release checklist](docs/release.md)
- [Troubleshooting and support](docs/support.md)
- [Contributor guide](CONTRIBUTING.md)
- [Project checklist](docs/checklist.csv)

## Controls

| Control | Demo | Package |
| --- | --- | --- |
| Glaze Pull | [Open](https://brajesh31-dev.github.io/moonkiln-ui/glaze-pull/) | `@brajesh31-dev/moonkiln-ui-glaze-pull` |
| Kiln Damper | [Open](https://brajesh31-dev.github.io/moonkiln-ui/kiln-damper/) | `@brajesh31-dev/moonkiln-ui-kiln-damper` |
| Moon Press | [Open](https://brajesh31-dev.github.io/moonkiln-ui/moon-press/) | `@brajesh31-dev/moonkiln-ui-moon-press` |
| Ink Rinse | [Open](https://brajesh31-dev.github.io/moonkiln-ui/ink-rinse/) | `@brajesh31-dev/moonkiln-ui-ink-rinse` |

## Use one component

| Channel | Verified v1.0.0 option |
| --- | --- |
| Gallery and standalone demos | [Open Pages](https://brajesh31-dev.github.io/moonkiln-ui/), no account or install needed. |
| GitHub Packages | [The umbrella and four standalone packages](https://github.com/users/brajesh31-dev/packages?repo_name=moonkiln-ui) are listed at `1.0.0`. |
| GitHub Release | [v1.0.0](https://github.com/brajesh31-dev/moonkiln-ui/releases/tag/v1.0.0) contains five package archives, a source ZIP and `SHA256SUMS`. Compare the checksum before installing a downloaded archive. |
| Public npm | This is a separate registry. Availability on GitHub Packages does not establish publication on npmjs.com. |

Add a scope mapping to your consumer project's `.npmrc`:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Authenticate through [GitHub's npm registry guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry) and keep credentials out of source control. Then install the control or umbrella you need:

~~~sh
npm install @brajesh31-dev/moonkiln-ui-glaze-pull@1.0.0
# For all four controls instead:
npm install @brajesh31-dev/moonkiln-ui@1.0.0
~~~

A release tarball is an alternative to registry authentication: download the matching archive, verify it against `SHA256SUMS`, then use its local path with `npm install`.

```js
import '@brajesh31-dev/moonkiln-ui-glaze-pull';
```
```html
<moonkiln-glaze-pull></moonkiln-glaze-pull>
```

Via a static server or GitHub Pages, import `./glaze-pull/glaze-pull.js` in a module script instead; the standalone component has no runtime dependencies.

## Develop

Node 22+ and Chromium for the browser check. No npm install is needed.

```sh
npm test
npm run build
npm run pack
CHROMIUM_BIN=chromium npm run test:browser
```

The gallery lives at the root; each component has its own top-level folder, source, license, package manifest and demo. `dist/` is generated. See [the architecture](docs/architecture.md).

Original artwork and code by Brajesh Kumar, under the [MIT License](LICENSE). See [community expectations](docs/code-of-conduct.md) and [support](docs/support.md).
