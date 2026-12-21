# ZERIX CLIENT — Bedrock

A Bedrock add-on prototype targeting Minecraft 1.21.50+.

## Prototype features
- In-world ZERIX menu opened with `/scriptevent zerix:open`.
- Interactive SETTINGS and EDIT HUD forms.
- Keyboard Mini prototype based on the player's movement vector.
- FPS demo label fixed at 60 (not a measured frame rate).
- CPS is shown as unavailable until a supported click-input source exists.

## Development install
1. Import `BehaviorPack/` as a behavior pack.
2. Enable it in a test world.
3. Run `/scriptevent zerix:open` in chat.

This prototype does not replace the Bedrock main or pause menu.

## Known limitations
- Movement vectors indicate direction of movement, not the identity of physical keyboard keys.
- The script API does not provide a universal global mouse-click counter, so CPS is not fabricated.
- Motion Blur, global brightness control, and a custom crosshair are not implemented in this initial prototype.
- Settings are session-only in this prototype.

See `docs/FEATURE_STATUS.md` for status.