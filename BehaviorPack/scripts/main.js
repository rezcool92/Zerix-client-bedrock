import { system, world } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

const defaults = { cps: false, fps: true, keyboardMini: true, motionBlur: false, brightness: false, crosshair: false };
const settings = new Map();

function config(player) {
  if (!settings.has(player.id)) settings.set(player.id, { ...defaults });
  return settings.get(player.id);
}

function openMenu(player) {
  new ActionFormData()
    .title("§l§cZERIX CLIENT")
    .body("§7Select a section")
    .button("§cSETTINGS")
    .button("§aEDIT HUD")
    .show(player)
    .then(r => {
      if (r.canceled) return;
      if (r.selection === 0) openSettings(player);
      if (r.selection === 1) openHud(player);
    })
    .catch(() => {});
}

function openSettings(player) {
  const c = config(player);
  new ModalFormData()
    .title("§l§cZERIX SETTINGS")
    .toggle("CPS (not available through this API)", { defaultValue: c.cps })
    .toggle("FPS (demo: fixed 60)", { defaultValue: c.fps })
    .toggle("KEYBOARD MINI", { defaultValue: c.keyboardMini })
    .toggle("MOTION BLUR (planned)", { defaultValue: c.motionBlur })
    .toggle("BRIGHTNESS (planned)", { defaultValue: c.brightness })
    .toggle("CROSSHAIR (planned)", { defaultValue: c.crosshair })
    .submitButton("SAVE")
    .show(player)
    .then(r => {
      if (r.canceled || !r.formValues) return;
      c.cps = Boolean(r.formValues[0]);
      c.fps = Boolean(r.formValues[1]);
      c.keyboardMini = Boolean(r.formValues[2]);
      c.motionBlur = Boolean(r.formValues[3]);
      c.brightness = Boolean(r.formValues[4]);
      c.crosshair = Boolean(r.formValues[5]);
      player.sendMessage("§c[ZERIX] §7Settings saved for this session.");
      openMenu(player);
    })
    .catch(() => {});
}

function openHud(player) {
  const c = config(player);
  new ModalFormData()
    .title("§l§aZERIX HUD EDITOR")
    .toggle("Keyboard Mini", { defaultValue: c.keyboardMini })
    .toggle("FPS demo", { defaultValue: c.fps })
    .submitButton("SAVE HUD")
    .show(player)
    .then(r => {
      if (r.canceled || !r.formValues) return;
      c.keyboardMini = Boolean(r.formValues[0]);
      c.fps = Boolean(r.formValues[1]);
      player.sendMessage("§a[ZERIX] §7HUD settings saved for this session.");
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
    const c = config(player);
    const lines = [];

    if (c.keyboardMini) {
      let x = 0, y = 0;
      try {
        const movement = player.inputInfo.getMovementVector();
        x = movement.x;
        y = movement.y;
      } catch {}
      const key = (active, label) => active ? "§c[" + label + "]§r" : "§7[" + label + "]§r";
      lines.push(
        key(y > 0.15, "W") + " " +
        key(x < -0.15, "A") + " " +
        key(y < -0.15, "S") + " " +
        key(x > 0.15, "D")
      );
    }
    if (c.fps) lines.push("§7FPS: §f60 §8(DEMO)");
    if (c.cps) lines.push("§7CPS: §fN/A");
    if (lines.length) player.onScreenDisplay.setActionBar(lines.join(" §8| "));
  }
}, 2);
