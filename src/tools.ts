import { COMMANDS_DOCS } from "./knowledge/commands.js";
import { COMPONENTS_DOCS } from "./knowledge/components.js";
import { EVENTS_DOCS } from "./knowledge/events.js";
import { ITEMS_DOCS } from "./knowledge/items.js";
import { BLOCKS_DOCS } from "./knowledge/blocks.js";
import { UI_DOCS } from "./knowledge/ui.js";
import { WORLDGEN_DOCS } from "./knowledge/worldgen.js";
import { PERMISSIONS_DOCS } from "./knowledge/permissions.js";
import { CONFIG_DOCS } from "./knowledge/config.js";
import { TELEPORT_DOCS } from "./knowledge/teleport.js";
import { SETUP_DOCS } from "./knowledge/setup.js";

export interface KnowledgeModule {
  topic: string;
  aliases: string[];
  content: string;
}

const modules: KnowledgeModule[] = [
  {
    topic: "commands",
    aliases: ["command", "commandbase", "abstractplayercommand", "abstractasynccommand", "abstracttargetplayercommand", "abstracttargetentitycommand", "abstractcommandcollection", "subcommand", "arguments", "argtype", "argtypes", "requiredarg", "optionalarg", "defaultarg", "flagarg", "validator", "validators"],
    content: COMMANDS_DOCS,
  },
  {
    topic: "components",
    aliases: ["component", "ecs", "entitystore", "store", "ref", "commandbuffer", "buildercodec", "keyedcodec", "codec", "tickingsystem", "entitytickingsystem", "persistent", "persistence", "putcomponent", "addcomponent", "ensureandgetcomponent"],
    content: COMPONENTS_DOCS,
  },
  {
    topic: "events",
    aliases: ["event", "listener", "eventregistry", "entityeventsystem", "playerreadyevent", "craftrecipeevent", "cancellable", "registerglobal"],
    content: EVENTS_DOCS,
  },
  {
    topic: "items",
    aliases: ["item", "customitem", "interaction", "simpleinstantinteraction", "interactioncontext", "interactiontype", "cooldownhandler", "itemstack", "crafting", "recipe"],
    content: ITEMS_DOCS,
  },
  {
    topic: "blocks",
    aliases: ["block", "customblock", "blocktype", "blocktexture", "gathering", "blockymodel"],
    content: BLOCKS_DOCS,
  },
  {
    topic: "ui",
    aliases: ["customui", "markup", "layout", "layoutmode", "anchor", "padding", "flexweight", "label", "textbutton", "group", "panel", "textfield", "itemgrid", "itemicon", "sprite", "slider", "checkbox", "progressbar", "tabnavigation", "dropdown", "dropdownbox", "styling", "style", "uifile"],
    content: UI_DOCS,
  },
  {
    topic: "worldgen",
    aliases: ["worldgeneration", "iworldgen", "generatedchunk", "chunkstorge", "terrain"],
    content: WORLDGEN_DOCS,
  },
  {
    topic: "permissions",
    aliases: ["permission", "permissionsmodule", "permissionprovider", "permissionholder", "hytalepermissions", "permissionrules", "group", "op"],
    content: PERMISSIONS_DOCS,
  },
  {
    topic: "config",
    aliases: ["configuration", "configfile", "withconfig"],
    content: CONFIG_DOCS,
  },
  {
    topic: "teleport",
    aliases: ["teleportation", "teleporting", "vector3d", "vector3i", "transform", "rotation", "position"],
    content: TELEPORT_DOCS,
  },
  {
    topic: "setup",
    aliases: ["projectsetup", "dependencies", "gradle", "maven", "manifest", "javaplugin", "plugin", "registry", "registries", "sdk"],
    content: SETUP_DOCS,
  },
];

export function lookupTopic(topic: string): string {
  const normalized = topic.toLowerCase().replace(/[^a-z0-9]/g, "");

  // Exact topic match
  const exact = modules.find((m) => m.topic === normalized);
  if (exact) return exact.content;

  // Alias match
  const aliased = modules.find((m) => m.aliases.includes(normalized));
  if (aliased) return aliased.content;

  // Fuzzy: find modules where topic appears in content
  const fuzzy = modules.filter(
    (m) =>
      m.content.toLowerCase().includes(normalized) ||
      m.topic.includes(normalized) ||
      m.aliases.some((a) => a.includes(normalized))
  );

  if (fuzzy.length > 0) {
    return fuzzy.map((m) => `--- ${m.topic.toUpperCase()} ---\n${m.content}`).join("\n\n");
  }

  return `No documentation found for topic "${topic}". Available topics: ${modules.map((m) => m.topic).join(", ")}`;
}

export function searchAll(query: string): string {
  const normalized = query.toLowerCase();
  const results: string[] = [];

  for (const mod of modules) {
    const lines = mod.content.split("\n");
    const matchingLines: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].toLowerCase().includes(normalized)) {
        // Include context: 2 lines before, the match, 2 lines after
        const start = Math.max(0, i - 2);
        const end = Math.min(lines.length - 1, i + 2);
        const contextLines = lines.slice(start, end + 1);
        matchingLines.push(contextLines.join("\n"));
      }
    }

    if (matchingLines.length > 0) {
      // Deduplicate overlapping contexts
      const unique = [...new Set(matchingLines)];
      results.push(`## ${mod.topic.toUpperCase()}\n\n${unique.join("\n...\n")}`);
    }
  }

  if (results.length === 0) {
    return `No results found for "${query}". Try searching for: commands, components, events, items, blocks, ui, permissions, config, teleport, worldgen, setup`;
  }

  return results.join("\n\n---\n\n");
}

export function lookupUIElement(element: string): string {
  const normalized = element.toLowerCase();

  // Search the UI docs for the specific element
  const lines = UI_DOCS.split("\n");
  const results: string[] = [];
  let inSection = false;
  let sectionContent: string[] = [];

  for (const line of lines) {
    if (line.toLowerCase().includes(normalized)) {
      inSection = true;
      sectionContent = [line];
    } else if (inSection) {
      if (line.startsWith("**") && !line.toLowerCase().includes(normalized)) {
        results.push(sectionContent.join("\n"));
        inSection = false;
        sectionContent = [];
      } else {
        sectionContent.push(line);
      }
    }
  }
  if (sectionContent.length > 0) {
    results.push(sectionContent.join("\n"));
  }

  if (results.length > 0) {
    return `# UI Element: ${element}\n\n${results.join("\n\n")}`;
  }

  // If no specific section found, return what we can find via search
  const searchResult = searchAll(element);
  if (!searchResult.startsWith("No results")) {
    return searchResult;
  }

  return `No documentation found for UI element "${element}". Known elements include: Label, TextButton, Group, Panel, TextField, ItemGrid, ItemIcon, Sprite, Slider, CheckBox, ProgressBar, TabNavigation, DropdownBox, Button, ActionButton, DynamicPane, FloatSlider, CircularProgressBar, and more. Try 'hytale_api_lookup' with topic "ui" for the full UI documentation.`;
}

