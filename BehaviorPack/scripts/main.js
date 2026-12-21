import { world, system } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

const PREFIX = "§l§cZERIX §r§8» §r";
const DEFAULTS = {
  hud: true,
  coordinates: true,
  interactions: false,
  clock: false,
  compact: false,
  theme: 0
};
const clickBuckets = new Map();

function getSettings(player) {
  try {
    const raw = player.getDynamicProperty("zerix:settings");
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}
function saveSettings(player, settings) {
  try { player.setDynamicProperty("zerix:settings", JSON.stringify(settings)); }
  catch (e) { player.sendMessage(PREFIX + "Could not save settings: " + e); }
}
function tell(player, message) { player.sendMessage(PREFIX + message); }

async function openMain(player) {
  const form = new ActionFormData()
    .title("§l§cZERIX CLIENT")
    .body("§7Bedrock Edition  •  Client Control Center\n§8Choose a section.")
    .button("§cSETTINGS\n§8Client preferences")
    .button("§aEDIT HUD\n§8Choose visible HUD modules")
    .button("§6GRAPHICS\n§8Visual options")
    .button("§8CLOSE");
  try {
    const response = await form.show(player);
    if (response.canceled) return;
    if (response.selection === 0) await openSettings(player);
    if (response.selection === 1) await openHudEditor(player);
    if (response.selection === 2) await openGraphics(player);
  } catch { tell(player, "Open the menu while you are in a world."); }
}

async function openSettings(player) {
  const s = getSettings(player);
  const form = new ModalFormData()
    .title("§l§cZERIX SETTINGS")
    .toggle("Enable ZERIX HUD", s.hud)
    .toggle("Show coordinates", s.coordinates)
    .toggle("Show interaction counter*", s.interactions)
    .toggle("Show in-game clock", s.clock);
  const r = await form.show(player);
  if (r.canceled) return openMain(player);
  [s.hud, s.coordinates, s.interactions, s.clock] = r.formValues;
  saveSettings(player, s);
  tell(player, "Settings saved.");
  openMain(player);
}

async function openHudEditor(player) {
  const s = getSettings(player);
  const form = new ModalFormData()
    .title("§l§cEDIT HUD")
    .toggle("Main HUD line", s.hud)
    .toggle("Coordinates module", s.coordinates)
    .toggle("Interaction counter*", s.interactions)
    .toggle("Clock module", s.clock)
    .toggle("Compact layout", s.compact);
  const r = await form.show(player);
  if (r.canceled) return openMain(player);
  [s.hud, s.coordinates, s.interactions, s.clock, s.compact] = r.formValues;
  saveSettings(player, s);
  tell(player, "HUD preferences saved. The Bedrock action bar remains in its fixed position.");
  openMain(player);
}

async function openGraphics(player) {
  const s = getSettings(player);
  const form = new ActionFormData()
    .title("§l§6GRAPHICS")
    .body("§7Choose the ZERIX interface style.\n§8These options do not change Minecraft's global brightness or render engine.")
    .button(s.theme === 0 ? "§c● Neon Red / Green" : "§7Neon Red / Green")
    .button(s.theme === 1 ? "§c● Minimal Red" : "§7Minimal Red")
    .button("§8Back");
  const r = await form.show(player);
  if (r.canceled || r.selection === 2) return openMain(player);
  s.theme = r.selection;
  saveSettings(player, s);
  tell(player, "Interface theme saved.");
  openMain(player);
}

world.beforeEvents.chatSend.subscribe((event) => {
  if (event.message.trim().toLowerCase() === "!zerix") {
    event.cancel = true;
    const player = event.sender;
    system.run(() => openMain(player));
  }
});

world.afterEvents.scriptEventReceive.subscribe((event) => {
  if (event.id === "zerix:open" && event.sourceEntity?.typeId === "minecraft:player") {
    system.run(() => openMain(event.sourceEntity));
  }
});

world.afterEvents.playerInteractWithBlock.subscribe((event) => {
  const id = event.player.id;
  clickBuckets.set(id, (clickBuckets.get(id) ?? 0) + 1);
});
world.afterEvents.playerInteractWithEntity.subscribe((event) => {
  const id = event.player.id;
  clickBuckets.set(id, (clickBuckets.get(id) ?? 0) + 1);
});

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const s = getSettings(player);
    const count = clickBuckets.get(player.id) ?? 0;
    clickBuckets.set(player.id, 0);
    if (!s.hud) continue;
    const parts = [];
    if (s.coordinates) {
      const p = player.location;
      parts.push(`§cXYZ §f${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}`);
    }
    if (s.interactions) parts.push(`§aINT §f${count}`);
    if (s.clock) parts.push(`§6TIME §f${Math.floor(world.getTimeOfDay() / 1000)}h`);
    if (parts.length) {
      const line = s.compact ? parts.join(" §8| ") : "§l§cZERIX §r§8» §r" + parts.join(" §8• ");
      try { player.onScreenDisplay.setActionBar(line); } catch {}
    }
  }
}, 20);

world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    system.runTimeout(() => tell(event.player, "Type §f!zerix §7in chat to open the client menu."), 40);
  }
});
