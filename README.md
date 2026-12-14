# Moonkiln UI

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

## Controls

| Control | Demo | Package |
| --- | --- | --- |
| Glaze Pull | [Open](https://brajesh31-dev.github.io/moonkiln-ui/glaze-pull/) | `@brajesh31-dev/moonkiln-ui-glaze-pull` |
| Kiln Damper | [Open](https://brajesh31-dev.github.io/moonkiln-ui/kiln-damper/) | `@brajesh31-dev/moonkiln-ui-kiln-damper` |
| Moon Press | [Open](https://brajesh31-dev.github.io/moonkiln-ui/moon-press/) | `@brajesh31-dev/moonkiln-ui-moon-press` |
| Ink Rinse | [Open](https://brajesh31-dev.github.io/moonkiln-ui/ink-rinse/) | `@brajesh31-dev/moonkiln-ui-ink-rinse` |

## Use one component

The GitHub Packages install command after the first release is:

```sh
npm install @brajesh31-dev/moonkiln-ui-glaze-pull --registry=https://npm.pkg.github.com
```

GitHub Packages requires an authorized token for installs; configure it in your npm user settings or CI secret, never in source control. Use `npm install @brajesh31-dev/moonkiln-ui-glaze-pull` against npmjs.com only after that registry shows the published version. For all four controls, install the umbrella `@brajesh31-dev/moonkiln-ui`.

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

Original artwork and code by Brajesh Kumar, under the [MIT License](LICENSE).
