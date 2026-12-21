# Feature status — standalone Resource Pack

| Feature | State | Notes |
|---|---|---|
| Single .mcpack install | Implemented in build pipeline | Resource Pack only |
| ZERIX HUD brand badge | Implemented as JSON UI | Requires in-game verification on target version |
| SETTINGS screen | Not available | Needs executable logic; Resource Packs cannot run scripts |
| EDIT HUD | Not available | Needs executable logic |
| GRAPHICS controls | Not available | Pack can replace supported visual assets, not expose script settings |
| Keyboard Mini / live WASD | Not available | Requires live input access |
| CPS | Not available | No Resource Pack API for click counting |
| Live FPS | Not available | No Resource Pack API for performance measurement |
| Brightness / Motion Blur toggles | Not available | Not exposed as Resource Pack controls |
| Crosshair replacement | Possible future asset work | Requires a custom texture asset |

## Scope

The previous Behavior Pack prototype has been removed from the standalone build. This repository now packages only ResourcePack/ into ZERIX-CLIENT.mcpack.

The UI badge is a minimal JSON UI modification and must be tested in Minecraft Bedrock 1.21.50+; UI internals can change between game versions.
