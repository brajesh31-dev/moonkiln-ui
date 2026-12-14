# Accessibility and motion

Moonkiln's theatrical layer is optional: the controls keep native input paths and expose values independently of the art. For code examples and events, see [Components](components.md).

| Control | Accessible path | Motion alternative |
| --- | --- | --- |
| Glaze Pull | Focus the range and use the arrow keys or Home/End. The native range is also available beside the optional illustrated touch grip. | Reduced motion updates the glaze directly instead of letting the pool roll and settle. |
| Kiln Damper | Operate the native button with Space or Enter and use its pressed state to read whether the damper is open. | The open state sets heat and floor illumination directly. |
| Moon Press | Activate the native button with Space or Enter. The control does not depend on a pointer-only gesture. | The stamped state appears without the full illustrated motion. |
| Ink Rinse | Activate the native rinse button with Space or Enter; the pressed state exposes the current rinse mode. | The illustrated plume updates without a prolonged transition. |

On touch, Glaze Pull only claims horizontal drags over the grip; vertical page scrolling is left intact. A touch cancellation ends the gesture without sending another change. The visible native range remains the simplest choice when the illustrated grip is hard to use.

Run `CHROMIUM_BIN=chromium npm run test:browser` to check the isolated demo routes, keyboard behavior, mobile touch cancellation and reduced motion. These tests do not replace testing with your browser and assistive technology. Give the components space to wrap at narrow widths, avoid removing their focus indicator, and use a visible text label when the effect alone would not explain the setting.
