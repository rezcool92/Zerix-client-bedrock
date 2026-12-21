import { world, system } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

const PREFIX = "§c[ZERIX]§r ";
const DEFAULTS = {
  badge: true,
  coordinates: true,
  dimension: false,
  theme: 0,
  layout: 0
};

const THEMES = [
  { name: "Red", code: "§c" },
  { name: "Green", code: "§a" },
  { name: "Purple", code: "§d" }
];

function read(player, key) {
  const value = player.getDynamicProperty("zerix:" + key);
  return value === undefined ? DEFAULTS[key] : value;
}

function write(player, key, value) {
  player.setDynamicProperty("zerix:" + key, value);
}

function showMain(player) {
  new ActionFormData()
    .title("ZERIX CLIENT V3")
    .body("Configure your ZERIX HUD and settings.")
    .button("SETTINGS")
    .button("EDIT HUD")
    .button("CLOSE")
    .show(player)
    .then((result) => {
      if (result.canceled) return;
      if (result.selection === 0) showSettings(player);
      if (result.selection === 1) showHudEditor(player);
    })
    .catch((error) => player.sendMessage(PREFIX + "Could not open menu: " + error));
}

function showSettings(player) {
  new ModalFormData()
    .title("ZERIX SETTINGS")
    .toggle("Show ZERIX badge", read(player, "badge"))
    .toggle("Show coordinates", read(player, "coordinates"))
    .toggle("Show dimension", read(player, "dimension"))
    .dropdown("HUD accent color", THEMES.map((theme) => theme.name), read(player, "theme"))
    .show(player)
    .then((result) => {
      if (result.canceled || !result.formValues) return;
      write(player, "badge", Boolean(result.formValues[0]));
      write(player, "coordinates", Boolean(result.formValues[1]));
      write(player, "dimension", Boolean(result.formValues[2]));
      write(player, "theme", Number(result.formValues[3]) || 0);
      player.sendMessage(PREFIX + "Settings saved.");
      showMain(player);
    })
    .catch((error) => player.sendMessage(PREFIX + "Settings error: " + error));
}

function showHudEditor(player) {
  new ModalFormData()
    .title("EDIT HUD")
    .toggle("ZERIX badge", read(player, "badge"))
    .toggle("Coordinates", read(player, "coordinates"))
    .toggle("Dimension name", read(player, "dimension"))
    .dropdown("HUD arrangement", ["Compact", "Detailed"], read(player, "layout"))
    .show(player)
    .then((result) => {
      if (result.canceled || !result.formValues) return;
      write(player, "badge", Boolean(result.formValues[0]));
      write(player, "coordinates", Boolean(result.formValues[1]));
      write(player, "dimension", Boolean(result.formValues[2]));
      write(player, "layout", Number(result.formValues[3]) || 0);
      player.sendMessage(PREFIX + "HUD options saved.");
      showMain(player);
    })
    .catch((error) => player.sendMessage(PREFIX + "HUD editor error: " + error));
}

function dimensionLabel(player) {
  const id = player.dimension.id;
  if (id === "minecraft:overworld") return "OVERWORLD";
  if (id === "minecraft:nether") return "NETHER";
  if (id === "minecraft:the_end") return "THE END";
  return id;
}

function updateHud(player) {
  const themeIndex = Math.max(0, Math.min(THEMES.length - 1, Number(read(player, "theme")) || 0));
  const accent = THEMES[themeIndex].code;
  const parts = [];

  if (read(player, "badge")) parts.push(accent + "ZERIX");
  if (read(player, "coordinates")) {
    const p = player.location;
    const coords = "§fX " + Math.floor(p.x) + "  Y " + Math.floor(p.y) + "  Z " + Math.floor(p.z);
    parts.push(coords);
  }
  if (read(player, "dimension")) parts.push("§7" + dimensionLabel(player));

  if (parts.length === 0) {
    player.onScreenDisplay.setActionBar("");
    return;
  }

  const detailed = Number(read(player, "layout")) === 1;
  const separator = detailed ? " §8| " : " §7• ";
  player.onScreenDisplay.setActionBar(parts.join(separator));
}

world.beforeEvents.chatSend.subscribe((event) => {
  if (event.message.trim().toLowerCase() !== "!zerix") return;
  event.cancel = true;
  const player = event.sender;
  system.run(() => showMain(player));
});

system.runInterval(() => {
  for (const player of world.getPlayers()) {
    try {
      updateHud(player);
    } catch (error) {
      // A player can leave while the HUD is being refreshed.
    }
  }
}, 10);
