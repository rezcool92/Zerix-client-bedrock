# Feature status

| Feature | State | Compatibility |
|---|---|---|
| ZERIX menu | Implemented | In-world form opened with `/scriptevent zerix:open` |
| SETTINGS | Implemented | Session-only toggles |
| EDIT HUD | Implemented | Visibility and spacing presets |
| GRAPHICS | Implemented | ZERIX HUD theme and spacing; not global game rendering |
| Keyboard Mini | Conditional | Live movement direction on clients exposing InputInfo (1.21.60-era API); graceful fallback on 1.21.50 |
| Coordinates | Implemented | Player location |
| FPS | Demo only | Fixed 60, clearly labeled DEMO |
| CPS | Not implemented | No universal click counter in the stable baseline |
| Motion Blur | Not implemented | No global post-processing toggle in stable server Script API |
| Brightness | Not implemented | No global client brightness setter in stable server Script API |
| Crosshair | Not implemented | Requires a separate resource/HUD implementation |

## API compatibility

The pack keeps the 1.21.50 stable dependency baseline. InputInfo is accessed defensively because it was added in the 1.21.60-era `@minecraft/server` 1.17.0 API. Microsoft documents 1.16.0 as the server API version for Minecraft 1.21.50 and 1.17.0 for 1.21.60. See the official [Script Module Versioning](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/versioning?view=minecraft-bedrock-stable) documentation.
