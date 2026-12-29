# ZERIX CLIENT — Bedrock Resource Pack

![ZERIX CLIENT cover](docs/zerix-cover.svg)

ZERIX CLIENT is distributed as **one Minecraft Bedrock Resource Pack** (`.mcpack`). No Behavior Pack or add-on module is included.

## Current interface

- ZERIX OPTIONS entry in the pause screen.
- Red/black ZERIX menu with SETTINGS and EDIT HUD pages.
- Edit HUD preview switches for Mini Keyboard, CPS, FPS, and Ping.
- Settings page with a Crosshair visual preview and notes for unsupported graphics controls.
- Static ZERIX status badge.

## Resource Pack-only limitations

This is intentionally a Resource Pack, not a mod or script add-on. Its UI controls can switch local visual previews, but they do not add game-engine functionality.

- Mini Keyboard is a static preview; it cannot detect live pressed keys.
- CPS, FPS, and Ping are placeholders, not live measurements.
- Edit HUD does not provide free drag-and-drop movement or saved positions.
- Crosshair is currently a menu preview only; it does not replace the in-game reticle.
- Brightness must be changed in Minecraft's own video settings.
- True motion blur cannot be enabled by this Resource Pack.

These limitations are shown in the interface rather than presenting fake live features.

## Install

1. Download the **ZERIX-CLIENT-MCPACK** artifact from the latest successful GitHub Actions run.
2. Open the `.mcpack` file with Minecraft to import it.
3. Enable **ZERIX CLIENT V3** under Global Resources or the world's Resource Packs.
4. Join a world and open the pause menu. Select **ZERIX OPTIONS**.

## Build and verification

A push to `main` runs GitHub Actions. The workflow validates JSON and UI references, renders the SVG textures to PNG, packages the Resource Pack as a `.mcpack`, and uploads it as an artifact. CI does not launch Minecraft, so the final UI still needs in-game verification on the target Bedrock version.


## Android companion app

The native Android launcher source is in `android-app/`. It scans installed Minecraft packages and can launch detected Bedrock installations (1.20+). Build artifacts are produced by the `ZERIX Android APK` GitHub Actions workflow when the workflow is enabled and a run succeeds. The APK is a companion launcher; it does not inject live HUD elements into the game.
