# Compatibility matrix

| Bedrock version | Pack import | Menu/forms | Live movement keys |
|---|---|---|---|
| 1.21.50 | Targeted; validate in-game | Uses stable Script API baseline | Graceful fallback; InputInfo is not part of server API 1.16.0 |
| 1.21.60+ | Targeted; validate per release | Uses stable Script API baseline | Attempts Player.inputInfo movement vector when exposed |

The pack requests `@minecraft/server` 1.16.0 (the documented 1.21.50 baseline) and `@minecraft/server-ui` 1.3.0. Newer compatible game versions may provide additive APIs, but the project does not claim universal compatibility with every future Bedrock release.

## Known platform boundaries

A Bedrock Script API add-on runs in the world scripting environment. It cannot freely inject a persistent button into the game's native main/pause menus, read raw operating-system touch events, or set global client rendering controls such as brightness and motion blur. Those features need client UI/resource mechanisms and must be validated separately.
