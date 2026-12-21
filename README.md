# ZERIX CLIENT — Bedrock Resource Pack

ZERIX is being converted into a **single standalone Minecraft Bedrock Resource Pack**. Install the generated .mcpack and activate it from **Settings → Global Resources** or the world's **Resource Packs** screen.

## Current build

- One Resource Pack only; no Behavior Pack dependency.
- Minimum target: Minecraft Bedrock 1.21.50.
- Adds a small ZERIX brand badge to the HUD through JSON UI.
- Uses the built-in Minecraft black UI texture; no external assets are required.

## Important limitations

A resource pack can replace textures, sounds, fonts, and supported JSON UI layouts. It cannot run JavaScript or access live gameplay input and performance counters.

Therefore these features are **not implemented by this standalone pack**:
- Interactive SETTINGS / EDIT HUD screens and script-driven buttons.
- Live CPS, FPS measurement, and live WASD input detection.
- Global brightness or Motion Blur controls.

The previous prototype used a Behavior Pack for scripts. That script pack has been removed from this standalone branch so users only install one .mcpack. Features that require code execution must not be represented as working resource-pack features.

## Install

1. Download ZERIX-CLIENT.mcpack from the latest successful GitHub Actions run.
2. Open the .mcpack with Minecraft to import it.
3. Enable **ZERIX CLIENT** under Global Resources or a world's Resource Packs.
4. Enter a world and check whether the ZERIX HUD badge appears.

## Build validation

GitHub Actions checks the manifest and JSON UI files, packages the Resource Pack as .mcpack, and validates the archive. A successful CI build confirms packaging and JSON syntax only; it does not replace an in-game compatibility test.
