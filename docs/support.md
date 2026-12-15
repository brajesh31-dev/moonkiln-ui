# Support

Begin with the [component API](components.md) for values, events, and native inputs. To isolate a problem, reproduce it in the standalone demo before retrying in the full gallery or a host application.

| Control | Check first |
| --- | --- |
| Glaze Pull | Note the value before the drag, where you released, and whether the pointer was cancelled. The rendered preview is not a committed change. Verify the same range keyboard action. |
| Kiln Damper | Capture the `open` state before and after activation. A short ember animation does not represent a second state change. |
| Moon Press | Report the announced count and whether you pressed a native button, called `press()`, or assigned a value elsewhere. |
| Ink Rinse | Check the boolean `inked` state as well as the three pigment layers. Turning on reduced motion should not change the boolean result. |

For an installation problem, include the exact package name, version, and registry or archive source. The umbrella and each leaf have distinct entries. GitHub Packages authentication is separate from npmjs.com; never include a token in an issue or attachment.

Use the [control issue form](https://github.com/brajesh31-dev/moonkiln-ui/issues/new/choose). Include the gallery or standalone URL, browser version, viewport or device, input method and motion preference, then describe the shortest reproduction and expected result. A clip is helpful for motion differences; include text describing the committed state too. Report potential vulnerabilities or exposed sensitive material only through [the security process](../SECURITY.md).
