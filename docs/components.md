# Component API and accessibility

All tags are browser-only ES modules. Import a leaf package to register just one tag. Imports are idempotent. Use the `moonkiln-change` event to consume committed user intent: it bubbles through shadow roots. Direct property assignment does not emit a change event. Programmatic `press()` is an action and does emit it.

| Tag | User interaction | Property/method | Detail |
| --- | --- | --- | --- |
| `moonkiln-glaze-pull` | Drag porcelain sideways or focus and adjust the range with arrows/Home/End. Cancelling a pointer restores the pre-drag value. | `value`: 0–100, snaps in tens | `{value}` on release/native change |
| `moonkiln-kiln-damper` | Click, Enter, or Space | `open`: boolean | `{open}` |
| `moonkiln-moon-press` | Click, Enter, or Space. Count is announced via a polite status element. | `press()`, read-only `count` | `{count}` |
| `moonkiln-ink-rinse` | Click, Enter, or Space | `inked`: boolean | `{inked}` |

The first control uses a native range, the others use native buttons. Illustrations are hidden from assistive technology. State changes do not require distinguishing colors or following movement. With reduced motion, spring work stops and CSS effects settle without animation. Keyboard users retain visible focus. Mobile users can scroll outside the draggable glazed surface; the native range also supports touch.
