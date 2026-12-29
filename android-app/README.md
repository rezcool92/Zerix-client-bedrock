# ZERIX BEDROCK Android App

Native Android companion launcher for Minecraft Bedrock 1.20+.

## Build
Requires JDK 17, Android SDK platform 35, build-tools 35.0.0, and Gradle 8.9.

```bash
cd android-app
gradle assembleDebug
```

APK: `app/build/outputs/apk/debug/app-debug.apk`

## Scanner
The app scans installed packages visible through Android's package visibility API, filters Minecraft-named apps, and includes only versions whose version name parses as 1.20 or newer. It launches each result through its Android launch intent.

This is a sideload/debug build. QUERY_ALL_PACKAGES is used so the scanner can discover installed Minecraft variants. Google Play distribution would require a policy review of this permission.

## Scope
HUD switches and graphics settings are saved as local preferences. They do not inject overlays into Minecraft or alter Bedrock rendering. Live CPS/FPS/Ping, real in-game brightness control, and motion blur require game-side integration not provided by a standalone launcher.


CI note: Android SDK is provisioned from the GitHub-hosted runner image and platform 35 is installed by the workflow.
