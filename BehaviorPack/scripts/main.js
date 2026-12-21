import { system, world } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

const defaults = {
  fps: true,
  keyboardMini: true,
  cps: false,
  hudStyle: 0,
  accent: 0,
  showCoordinates: false
};
const playerSettings = new Map();

function cfg(player) {
  if (!playerSettings.has(player.id)) playerSettings.set(player.id, { ...defaults });
  return playerSettings.get(player.id);
}

const accents = ["§c", "§a", "§f"];
function color(c) { return accents[c.accent] ?? "§c"; }

function openMenu(player) {
  new ActionFormData()
    .title("§l§cZERIX CLIENT")
    .body("§8━━━━━━━━━━━━━━━━\n§7CLIENT CONTROL CENTER\n§8Choose a category")
    .button("§cSETTINGS")
    .button("§aEDIT HUD")
    .button("§bGRAPHICS")
    .button("§7CLOSE")
    .show(player)
    .then(r => {
      if (r.canceled || r.selection === 3) return;
      if (r.selection === 0) openSettings(player);
      if (r.selection === 1) openHud(player);
      if (r.selection === 2) openGraphics(player);
    })
    .catch(() => {});
}

function openSettings(player) {
  const c = cfg(player);
  new ModalFormData()
    .title("§l§cSETTINGS")
    .toggle("Keyboard Mini", { defaultValue: c.keyboardMini })
    .toggle("FPS display (demo value: 60)", { defaultValue: c.fps })
    .toggle("Coordinates display", { defaultValue: c.showCoordinates })
    .submitButton("SAVE")
    .show(player)
    .then(r => {
      if (r.canceled || !r.formValues) return;
      c.keyboardMini = Boolean(r.formValues[0]);
      c.fps = Boolean(r.formValues[1]);
      c.showCoordinates = Boolean(r.formValues[2]);
      player.sendMessage("§c[ZERIX] §7Settings saved for this session.");
      openMenu(player);
    })
    .catch(() => {});
}

function openHud(player) {
  const c = cfg(player);
  new ModalFormData()
    .title("§l§aEDIT HUD")
    .toggle("Show Keyboard Mini", { defaultValue: c.keyboardMini })
    .toggle("Show FPS demo", { defaultValue: c.fps })
    .toggle("Show Coordinates", { defaultValue: c.showCoordinates })
    .dropdown("HUD layout", ["Compact", "Standard", "Spaced"], { defaultValueIndex: c.hudStyle })
    .submitButton("APPLY HUD")
    .show(player)
    .then(r => {
      if (r.canceled || !r.formValues) return;
      c.keyboardMini = Boolean(r.formValues[0]);
      c.fps = Boolean(r.formValues[1]);
      c.showCoordinates = Boolean(r.formValues[2]);
      c.hudStyle = Number(r.formValues[3]) || 0;
      player.sendMessage("§a[ZERIX] §7HUD layout applied.");
      openMenu(player);
    })
    .catch(() => {});
}

function openGraphics(player) {
  const c = cfg(player);
  let mode = "Unavailable";
  try { mode = String(player.graphicsMode); } catch {}
  new ModalFormData()
    .title("§l§bGRAPHICS")
    .dropdown("ZERIX HUD theme", ["Neon Red", "Neon Green", "Clean White"], { defaultValueIndex: c.accent })
    .toggle("Compact HUD spacing", { defaultValue: c.hudStyle === 0 })
    .show(player)
    .then(r => {
      if (r.canceled || !r.formValues) return;
      c.accent = Number(r.formValues[0]) || 0;
      c.hudStyle = r.formValues[1] ? 0 : 1;
      player.sendMessage("§b[ZERIX GRAPHICS] §7HUD theme updated. Client graphics mode: " + mode);
      player.sendMessage("§8Note: Minecraft controls render quality, brightness and motion blur outside the Script API.");
      openMenu(player);
    })
    .catch(() => {});
}

world.afterEvents.scriptEventReceive.subscribe(event => {
  if (event.id !== "zerix:open") return;
  const player = event.sourceEntity;
  if (!player || player.typeId !== "minecraft:player") return;
  openMenu(player);
});

system.runInterval(() => {
  for (const player of world.getPlayers()) {
    const c = cfg(player);
    const tint = color(c);
    const parts = [];

    if (c.keyboardMini) {
      let x = 0, y = 0;
      try {
        const movement = player.inputInfo.getMovementVector();
        x = movement.x;
        y = movement.y;
      } catch {}
      const key = (active, label) => active ? tint + "[" + label + "]§r" : "§7[" + label + "]§r";
      const gap = c.hudStyle === 0 ? "" : " ";
      parts.push(key(y > 0.15, "W") + gap + key(x < -0.15, "A") + gap + key(y < -0.15, "S") + gap + key(x > 0.15, "D"));
    }
    if (c.fps) parts.push("§7FPS §f60§8*");
    if (c.showCoordinates) {
      const p = player.location;
      parts.push("§7XYZ §f" + Math.floor(p.x) + " " + Math.floor(p.y) + " " + Math.floor(p.z));
    }
    if (parts.length) {
      const separator = c.hudStyle === 2 ? "   " : " §8| ";
      player.onScreenDisplay.setActionBar(parts.join(separator));
    }
  }
}, 2);
