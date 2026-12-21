# ZERIX CLIENT V2 — Bedrock Resource Pack

ZERIX V2 is a single **.mcpack Resource Pack**. It does not install a Behavior Pack or Script API module.

## V2 menu

- Adds a ZERIX OPTIONS entry to the in-game Pause screen.
- Opens a dark red/black menu with SETTINGS and EDIT HUD sections.
- SETTINGS contains a working UI toggle for its ZERIX badge preview.
- EDIT HUD contains independent visibility toggles for CPS, FPS, Keystrokes, and Ping preview labels.
- Back/Close controls use the same toggle state as their matching page/menu.

## Important limits (not hidden)

The CPS/FPS/Keystrokes/Ping labels are **visual previews only**. A Resource Pack alone cannot read true live CPS, raw keyboard state, FPS, or ping, persist custom settings, or implement draggable HUD positioning. Those require game-side code or supported APIs; this pack does not fake live values.

The GitHub workflow validates JSON structure and packages the .mcpack. It cannot run Minecraft. The Pause screen injection and control behavior still need an in-game test on the target Bedrock version (minimum engine version 1.21.50).
