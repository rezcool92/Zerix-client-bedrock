# Feature status — ZERIX Bedrock Resource Pack

| Feature | State | Notes |
|---|---|---|
| Single Resource Pack | Implemented | One .mcpack; no Behavior Pack |
| Pause-screen ZERIX entry | UI prototype | Injected through JSON UI modification; requires in-game verification |
| ZERIX menu panel | UI prototype | Red/black panel layout |
| Settings navigation | Implemented in UI prototype | Settings control opens a dedicated panel; Back control returns to the main ZERIX panel. Runtime behavior still requires Minecraft testing |
| Settings values | Informational only | Theme/HUD/gameplay rows are labels, not persistent switches or engine settings |
| Edit HUD surface | Visual scaffold | No drag-and-drop positioning yet |
| Graphics surface | Visual scaffold | Visual section only; no engine-level graphics controls |
| HUD badge | UI prototype | Static Resource Pack UI element |
| Live FPS | Not available | Resource Pack has no reliable live FPS API |
| Raw WASD states | Not available | Raw physical key states are not exposed to Resource Pack UI |
| True CPS | Not available | No reliable click/touch event stream in Resource Pack UI |
| Motion Blur / global Brightness | Not available | Cannot be controlled by a Resource Pack alone |

## Validation

CI validates JSON syntax, referenced UI files, and .mcpack packaging. It does not run Minecraft; test on the target Bedrock version before treating the UI injection as confirmed.
