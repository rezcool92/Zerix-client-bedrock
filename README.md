# ZERIX CLIENT — Bedrock Add-On

ZERIX now ships as one **.mcaddon** import containing a Resource Pack and a Behavior Pack. Import the file with Minecraft, then activate both packs for the world.

## Open the client menu

Join a world with both ZERIX packs enabled and type:

`!zerix`

You can also run `/scriptevent zerix:open` if cheats are enabled.

## Included

- **SETTINGS:** enable/disable the ZERIX action-bar HUD, coordinates, interaction counter, and in-game clock.
- **EDIT HUD:** choose which supported HUD modules appear and use a compact text layout.
- **GRAPHICS:** select a ZERIX interface color preset.
- Settings are saved per player using dynamic properties.

## Honest feature limits

Bedrock's stable Script API does not expose a reliable live FPS counter, raw keyboard WASD key states, global brightness control, or a Motion Blur switch. The interaction counter counts block/entity interaction events; it is **not** a true mouse/touch CPS meter. The HUD uses the action bar, whose screen position is controlled by Minecraft. These features are not presented as working controls.

The Resource Pack's custom JSON HUD badge is experimental and may vary by Bedrock version. The script-driven menus are provided by the Behavior Pack in the same .mcaddon.

## Build

GitHub Actions validates the manifests and JavaScript syntax, then packages both packs into `ZERIX-CLIENT.mcaddon`. CI validation does not replace an in-game test on the target Minecraft version.
