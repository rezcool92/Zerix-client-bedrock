# Feature status — ZERIX Bedrock Resource Pack

| Feature | State | Notes |
|---|---|---|
| Single Resource Pack | Implemented | One .mcpack; no Behavior Pack |
| Pause-screen ZERIX entry | UI prototype | Injected through JSON UI modification; requires in-game verification |
| ZERIX menu panel | UI prototype | Red/black panel layout |
| Settings navigation | UI prototype | Settings and Back controls are present; runtime behavior needs Minecraft testing |
| Mini Keyboard | Static HUD artwork added | White outlined WASD keycaps; visual only, no live physical-key state access |
| CPS / FPS / Ping | Placeholder previews | Resource Pack cannot read reliable live measurements |
| Crosshair | Menu preview only | No in-game reticle replacement in this build |
| Brightness | Not controllable | Use Minecraft video settings |
| Motion Blur | Not available | No Resource Pack-only post-processing control |
| Edit HUD | Visual scaffold | No drag-and-drop positioning or saved coordinates |
| HUD badge | UI prototype | Static Resource Pack UI element |

## Validation

CI validates JSON syntax, referenced UI files, SVG rendering, and .mcpack packaging. It does not run Minecraft; test on the target Bedrock version before treating the UI injection as confirmed.
