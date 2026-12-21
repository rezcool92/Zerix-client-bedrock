# ZERIX CLIENT — Bedrock

A Bedrock add-on prototype with a conservative stable Script API baseline for Minecraft 1.21.50+.

## Included
- In-world ZERIX menu with SETTINGS, EDIT HUD, GRAPHICS.
- Keyboard Mini movement-direction indicator when the client exposes Player InputInfo.
- Optional coordinates display.
- FPS display fixed at 60 and clearly marked DEMO (not measured FPS).
- HUD accent themes and spacing presets.
- Paired Resource Pack and Behavior Pack.

## Open the menu
Enable the Behavior Pack in a test world, then run:

```mcfunction
/scriptevent zerix:open
```

This is an in-world script form, not a replacement for the Bedrock main menu or pause screen. Cheats/command permission may be required to run the script event.

## Compatibility notes
- Minimum target: Minecraft Bedrock 1.21.50.
- Script dependencies: `@minecraft/server` 1.16.0 and `@minecraft/server-ui` 1.3.0.
- Player InputInfo was added in the 1.21.60-era API (server 1.17.0). It is checked defensively, so 1.21.50 still loads the pack but cannot show live movement input through that API.
- CPS is not faked. The stable API baseline does not expose a universal mouse/touch click counter.
- FPS is not measured by the server Script API; the 60 display is a demo only.
- Global brightness and Motion Blur controls are not exposed by the stable server Script API. The GRAPHICS page changes ZERIX HUD appearance only.
- HUD settings are currently session-only.

## Build
GitHub Actions validates the manifests and JavaScript syntax, packages separate `.mcpack` files, then bundles them into `.mcaddon`.
