import { system, world } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

/*
 * ZERIX Bedrock prototype.
 * API baseline: @minecraft/server 1.16.0 and @minecraft/server-ui 1.3.0.
 * Optional Player.inputInfo is checked at runtime because it was added after
 * the 1.21.50 baseline; older clients still get the menus and non-input HUD.
 */

const DEFAULTS = {
  keyboardMini: true,
  fpsDemo: true,
  coordinates: false,
  hudLayout: 0,
  theme: 0
};

const configs = new Map();
const THEMES = ["§c", "§a", "§f"];
const LAYOUTS = ["Compact", "Standard", "Spaced"];

function getConfig(player) {
  if (!configs.has(player.id)) {
    configs.set(player.id, { ...DEFAULTS });
  }
  return configs.get(player.id);
}

function getTheme(config) {
  return THEMES[config.theme] || THEMES[0];
}

function showMenu(player) {
  new ActionFormData()
    .title("§l§cZERIX CLIENT")
    .body("§8━━━━━━━━━━━━━━━━━━\n§7CLIENT CONTROL CENTER\n§8━━━━━━━━━━━━━━━━━━\n§7Choose a section.")
    .button("§cSETTINGS")
    .button("§aEDIT HUD")
    .button("§bGRAPHICS")
    .button("§7CLOSE")
    .show(player)
    .then((result) => {
      if (result.canceled || result.selection === 3) return;
      if (result.selection === 0) showSettings(player);
      else if (result.selection === 1) showHudEditor(player);
      else if (result.selection === 2) showGraphics(player);
    })
    .catch((error) => {
      try { player.sendMessage("§c[ZERIX] Could not open menu: " + error); } catch {}
    });
}

function showSettings(player) {
  const config = getConfig(player);

  new ModalFormData()
    .title("§l§cZERIX SETTINGS")
    .toggle("KEYBOARD MINI", config.keyboardMini)
    .toggle("FPS (demo value: 60)", config.fpsDemo)
    .toggle("COORDINATES", config.coordinates)
    .submitButton("SAVE SETTINGS")
    .show(player)
    .then((result) => {
      if (result.canceled || !result.formValues) return;
      config.keyboardMini = Boolean(result.formValues[0]);
      config.fpsDemo = Boolean(result.formValues[1]);
      config.coordinates = Boolean(result.formValues[2]);
      player.sendMessage("§c[ZERIX] §7Settings saved for this session.");
      showMenu(player);
    })
    .catch(() => {});
}

function showHudEditor(player) {
  const config = getConfig(player);

  new ModalFormData()
    .title("§l§aEDIT HUD")
    .toggle("Show Keyboard Mini", config.keyboardMini)
    .toggle("Show FPS demo", config.fpsDemo)
    .toggle("Show Coordinates", config.coordinates)
    .dropdown("HUD spacing", LAYOUTS, config.hudLayout)
    .submitButton("APPLY HUD")
    .show(player)
    .then((result) => {
      if (result.canceled || !result.formValues) return;
      config.keyboardMini = Boolean(result.formValues[0]);
      config.fpsDemo = Boolean(result.formValues[1]);
      config.coordinates = Boolean(result.formValues[2]);
      config.hudLayout = Math.max(0, Math.min(2, Number(result.formValues[3]) || 0));
      player.sendMessage("§a[ZERIX] §7HUD settings applied.");
      showMenu(player);
    })
    .catch(() => {});
}

function showGraphics(player) {
  const config = getConfig(player);
  let graphicsMode = "Not available on this game build";

  // graphicsMode is read-only and may not exist in the 1.21.50 baseline.
  try {
    const mode = player["graphicsMode"];
    if (mode !== undefined) graphicsMode = String(mode);
  } catch {}

  new ModalFormData()
    .title("§l§bZERIX GRAPHICS")
    .dropdown("ZERIX HUD accent", ["Neon Red", "Neon Green", "Clean White"], config.theme)
    .dropdown("HUD spacing", LAYOUTS, config.hudLayout)
    .submitButton("APPLY GRAPHICS")
    .show(player)
    .then((result) => {
      if (result.canceled || !result.formValues) return;
      config.theme = Math.max(0, Math.min(2, Number(result.formValues[0]) || 0));
      config.hudLayout = Math.max(0, Math.min(2, Number(result.formValues[1]) || 0));
      player.sendMessage("§b[ZERIX] §7HUD appearance updated.");
      player.sendMessage("§8Minecraft graphics mode (read-only): " + graphicsMode);
      player.sendMessage("§8Brightness and Motion Blur are not exposed as global client controls by this stable script API.");
      showMenu(player);
    })
    .catch(() => {});
}

function readMovement(player) {
  // InputInfo was added after the 1.21.50 API baseline. Access it defensively:
  // 1.21.50 remains usable, while newer versions can show movement direction.
  try {
    const inputInfo = player["inputInfo"];
    if (inputInfo && typeof inputInfo.getMovementVector === "function") {
      const movement = inputInfo.getMovementVector();
      return { x: movement.x, y: movement.y, available: true };
    }
  } catch {}
  return { x: 0, y: 0, available: false };
}

function renderHud(player) {
  const config = getConfig(player);
  const theme = getTheme(config);
  const sections = [];

  if (config.keyboardMini) {
    const movement = readMovement(player);
    const active = (isDown, key) => isDown ? theme + "[" + key + "]§r" : "§7[" + key + "]§r";
    if (movement.available) {
      sections.push(
        active(movement.y > 0.15, "W") +
        active(movement.x < -0.15, "A") +
        active(movement.y < -0.15, "S") +
        active(movement.x > 0.15, "D")
      );
    } else {
      sections.push("§7[W][A][S][D] §8(input API unavailable)");
    }
  }

  if (config.fpsDemo) sections.push("§7FPS §f60§8 (DEMO)");

  if (config.coordinates) {
    const location = player.location;
    sections.push(
      "§7XYZ §f" +
      Math.floor(location.x) + " " +
      Math.floor(location.y) + " " +
      Math.floor(location.z)
    );
  }

  if (sections.length > 0) {
    const separator = config.hudLayout === 2 ? "   " : " §8| ";
    player.onScreenDisplay.setActionBar(sections.join(separator));
  }
}

world.afterEvents.scriptEventReceive.subscribe((event) => {
  if (event.id !== "zerix:open") return;
  const player = event.sourceEntity;
  if (!player || player.typeId !== "minecraft:player") return;
  showMenu(player);
});

system.runInterval(() => {
  for (const player of world.getPlayers()) {
    try { renderHud(player); } catch {}
  }
}, 2);
