# Compatibility — standalone Resource Pack

| Bedrock version | Pack format | UI compatibility |
|---|---|---|
| 1.21.50 | Resource Pack manifest v2 | JSON UI override included; verify in-game |
| 1.21.60+ | Resource Pack manifest v2 | Verify after each game update because vanilla UI internals can change |

The standalone build contains only the Resource Pack module. It does not request @minecraft/server or @minecraft/server-ui and does not include a Behavior Pack.

## Platform boundaries

Resource Packs can provide textures, sounds, fonts, and supported JSON UI definitions. They cannot execute JavaScript, read live player input, measure runtime FPS/CPS, or provide arbitrary script-driven settings forms. The ZERIX HUD badge is a UI customization and must be tested in the target Bedrock version.

The project intentionally does not claim that script-only features from the former prototype work in a Resource Pack.
