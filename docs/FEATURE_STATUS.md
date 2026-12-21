# Feature status — ZERIX Bedrock Add-On

| Feature | State | Notes |
|---|---|---|
| Single-file install | Implemented | One .mcaddon contains both packs |
| Settings menu | Implemented | ActionForm/ModalForm UI |
| Edit HUD menu | Implemented | Toggles supported action-bar modules |
| Coordinates | Implemented | Live player coordinates |
| In-game clock | Implemented | World time |
| Interaction counter | Partial | Counts block/entity interaction events; not true CPS |
| Graphics theme | Implemented | Changes ZERIX menu preset only |
| Live FPS | Not available | Stable Script API does not expose reliable client FPS |
| Raw WASD keys | Not available | Raw physical key states are not exposed |
| Brightness / Motion Blur | Not available | No supported global controls in this add-on |
| Drag-and-drop HUD positioning | Not available | Action bar position is fixed by Minecraft |

## Open menu

Type `!zerix` in chat, or use `/scriptevent zerix:open` with cheats enabled.

Settings are stored per player. Test on the exact Bedrock release before distribution.
