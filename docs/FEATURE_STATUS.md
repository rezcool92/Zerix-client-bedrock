# Feature status

| Area | Current state | Notes |
|---|---|---|
| ZERIX menu | Implemented prototype | Open with `/scriptevent zerix:open` |
| SETTINGS | Implemented prototype | Session-only toggles for Keyboard Mini, demo FPS and coordinates |
| EDIT HUD | Implemented prototype | Visibility toggles and three HUD spacing presets |
| GRAPHICS page | Implemented prototype | Changes ZERIX HUD accent theme and spacing; reads client graphics mode |
| Keyboard Mini | Prototype | Reads movement vector; indicates direction, not raw physical key identity |
| FPS | Demo only | Fixed 60 with a * marker; not measured FPS |
| CPS | Not implemented | No universal click counter exposed to this script |
| Motion Blur | Not implemented | Script API does not provide a client post-processing toggle |
| Brightness | Not implemented | Script API does not expose a global client brightness setter |
| Crosshair | Not implemented | Requires a separate resource/HUD implementation |

## Important graphics distinction

The GRAPHICS page currently styles ZERIX's own HUD output. It does not change Minecraft's global render quality, brightness, anti-aliasing, or motion blur. The player's current graphics mode is read-only through the API.
