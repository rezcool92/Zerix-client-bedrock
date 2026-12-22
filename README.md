# ZERIX CLIENT — Bedrock Resource Pack

![ZERIX CLIENT cover](docs/zerix-cover.svg)

ZERIX CLIENT is distributed as **one Minecraft Bedrock Resource Pack** (`.mcpack`).

## Included

- ZERIX OPTIONS entry in the pause screen.
- Red/black ZERIX menu with SETTINGS and EDIT HUD pages.
- HUD preview switches for CPS, FPS, Keystrokes, and Ping.
- ZERIX badge preview and the existing custom UI textures.

## Important limits

This project is a Resource Pack only. Bedrock Resource Packs can replace supported UI layouts and textures, but they cannot run custom game logic or read live input/network/performance data.

Therefore:
- CPS, FPS, and Ping currently remain preview placeholders, not live measurements.
- The Keystrokes display is a visual preview, not a live keyboard-state reader.
- Free drag-and-drop positioning with saved coordinates is not available to a Resource Pack alone.
- A Resource Pack cannot change global graphics settings such as brightness or enable true motion blur. Those controls are not presented as working features.

## Install

1. Download the **ZERIX-CLIENT-MCPACK** artifact from a successful GitHub Actions run.
2. Open the `.mcpack` file with Minecraft to import it.
3. Enable **ZERIX CLIENT V2** under Global Resources or the world's Resource Packs.
4. Join a world and open the pause menu. Select **ZERIX OPTIONS**.

## Build

GitHub Actions validates the Resource Pack JSON/UI references, renders the supplied SVG textures to PNG, packages the Resource Pack as a `.mcpack`, and uploads it as an artifact. It does not launch Minecraft, so in-game compatibility still needs to be checked on the target Bedrock version.
