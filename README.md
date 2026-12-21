# ZERIX CLIENT — Bedrock Resource Pack

ZERIX is packaged as one **.mcpack** Resource Pack. Its UI is built with Bedrock JSON UI definitions, following the resource-pack-only approach used by CM Client.

## Current UI prototype

- Adds a **ZERIX CLIENT** entry to the Pause screen.
- Opens a dark red-accented ZERIX panel.
- Includes Settings, Edit HUD, and Graphics section surfaces.
- Includes a minimal ZERIX HUD badge.

## Important limitations

This is a Resource Pack UI implementation, not a Script API add-on. UI buttons and visual toggles do not automatically grant access to game internals. In particular, a Resource Pack alone cannot reliably read live FPS, raw WASD key states, true CPS, or apply global Motion Blur/Brightness settings. The current Settings/Edit HUD/Graphics surfaces are UI scaffolding and are not yet wired to gameplay settings or draggable HUD controls.

Bedrock's internal UI schema can change between releases. GitHub Actions checks JSON syntax and packaging, but only an in-game test on the target Bedrock version can confirm that the Pause-screen injection and menu render correctly.

## Install

Import ZERIX-CLIENT.mcpack, then activate it under Resource Packs for the world (or globally where supported).
