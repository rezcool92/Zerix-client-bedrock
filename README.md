# ZERIX CLIENT V3 — Bedrock

ZERIX V3 expands the V2 Resource Pack into a paired **Resource Pack + Behavior Pack** project.

## V3 additions

- A Script API menu opened by sending `!zerix` in chat.
- Visible SETTINGS form with persistent per-player controls for the ZERIX badge, coordinates, dimension label, and accent color.
- EDIT HUD form with persistent visibility controls and compact/detailed text arrangement.
- An actionbar HUD that reads the player's actual coordinates and dimension.
- The existing V2 pause-menu Resource Pack interface is retained.

## Important implementation limits

- The current HUD is rendered through Bedrock's actionbar API; it is not a free-floating overlay.
- EDIT HUD currently changes visible elements and text arrangement. It does **not** claim free drag-and-drop positioning.
- Script API forms are dialog-based and do not expose arbitrary touch-drag coordinates for custom JSON UI elements.
- FPS, CPS, and network ping are not fabricated or displayed as live values.
- GitHub Actions validates JSON and JavaScript syntax and packages the add-on. It cannot launch Minecraft, so an in-game test is still required.

## Install

1. Download the `.mcaddon` artifact from the GitHub Actions run.
2. Open it with Minecraft to import both packs.
3. In world settings, activate **ZERIX CLIENT V3 - Behavior** and **ZERIX CLIENT V2** (Resource Pack).
4. If the world requests it, enable the scripting/cheat settings required by the target Minecraft build.
5. Enter the world and send `!zerix` in chat to open the menu.

Minimum engine version declared by the packs: 1.21.50.
