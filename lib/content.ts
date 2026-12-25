/**
 * Facts shown on the page, kept in one place so they are easy to check against the
 * Godot Wingman README. Only verified statements belong here.
 */
import { siClaude, siGithubcopilot, siOllama, siOpenai } from "simple-icons";

export const VERSION = "0.6.2";
export const SITE_URL = "https://wingman.albis.dev";
/** One sentence for search results, link previews and structured data. */
export const DESCRIPTION =
  "Free, open-source Godot MCP server: Claude Code, Codex, Cursor and other AI apps build scenes, write scripts, play your game and fix errors in the Godot 4 editor.";
export const STORE_URL = "https://store.godotengine.org/asset/albis0/godot-wingman/";
export const REPOSITORY_URL = "https://github.com/Godot-Wingman/godot-wingman";
export const INSTALL_GUIDE_URL = `${REPOSITORY_URL}/blob/main/docs/INSTALL.md`;
export const CHANGELOG_URL = `${REPOSITORY_URL}/blob/main/CHANGELOG.md`;
export const ISSUES_URL = `${REPOSITORY_URL}/issues`;
export const TOOLS_LIST_URL = `${REPOSITORY_URL}/blob/main/docs/TOOLS.md`;
export const COMPARISON_URL = `${REPOSITORY_URL}/blob/main/docs/COMPARISON.md`;
export const TELEMETRY_URL = `${REPOSITORY_URL}/blob/main/docs/TELEMETRY.md`;

/** Mail sent here is forwarded to the maintainer (Cloudflare Email Routing). The address is put together in the browser, see ContactLink. */
export const CONTACT_NAME = "wingman";
export const CONTACT_DOMAIN = "albis.dev";

/**
 * How an app's icon is drawn, in its own colors: a full official tile (an image file in
 * public/logos), an official symbol on a dark tile, or a one-color symbol (from Simple
 * Icons) on a tile of the app's color.
 */
export type AppLogo =
  | { kind: "tile-image"; src: string }
  | {
      kind: "symbol-image";
      src: string /** Bigger than the default 64% of the tile, for thin symbols. */;
      size?: string;
    }
  | { kind: "symbol-path"; path: string; color: string; tileColor?: string };

export interface AiApp {
  name: string;
  logo: AppLogo;
  /** Colors of the label over the icon, taken from the logo: its tile and its symbol. */
  label: { background: string; color: string };
}

/** The Godot logo (from the Godot press kit), used only to stand for Godot. */
export const GODOT_LOGO: AppLogo = { kind: "symbol-image", src: "/logos/godot.svg" };

const CLAUDE_LOGO: AppLogo = { kind: "symbol-path", path: siClaude.path, color: "#D97757" };
const OPENAI_LOGO: AppLogo = {
  kind: "symbol-path",
  path: siOpenai.path,
  color: "#FFFFFF",
  tileColor: "#3143FF",
};
const GEMINI_LOGO: AppLogo = { kind: "symbol-image", src: "/logos/gemini.svg" };
const KIMI_LOGO: AppLogo = { kind: "tile-image", src: "/logos/kimi.png" };
const QWEN_LOGO: AppLogo = { kind: "symbol-image", src: "/logos/qwen.png" };

/** The models that do the thinking: from the big providers, or running on your own computer. */
export const MODELS: AiApp[] = [
  { name: "Claude", logo: CLAUDE_LOGO, label: { background: "#1d2430", color: "#E8845F" } },
  // The Codex app's own tile: the OpenAI symbol on its blue (#3143FF in the app's manifest).
  { name: "GPT", logo: OPENAI_LOGO, label: { background: "#3143FF", color: "#FFFFFF" } },
  { name: "Gemini", logo: GEMINI_LOGO, label: { background: "#1d2430", color: "#7BAAF7" } },
  {
    name: "DeepSeek",
    logo: { kind: "tile-image", src: "/logos/deepseek.png" },
    label: { background: "#FFFFFF", color: "#4D6BFE" },
  },
  { name: "Kimi", logo: KIMI_LOGO, label: { background: "#000000", color: "#FFFFFF" } },
  { name: "Qwen", logo: QWEN_LOGO, label: { background: "#082DFF", color: "#FFFFFF" } },
  {
    name: "Ollama",
    logo: { kind: "symbol-path", path: siOllama.path, color: "#FFFFFF" },
    label: { background: "#1d2430", color: "#FFFFFF" },
  },
  {
    name: "LM Studio",
    logo: { kind: "tile-image", src: "/logos/lmstudio.png" },
    label: { background: "#6459E0", color: "#FFFFFF" },
  },
];

/**
 * Apps with their own MCP support that Godot Wingman sets up. One icon per provider: the Claude
 * app, Claude Code and Claude's other tools all show as "Claude". Kimi Code, Qwen Code,
 * Antigravity, Grok Build and Hermes Agent are set up since 0.4.7.
 */
export const AI_APPS: AiApp[] = [
  { name: "Claude", logo: CLAUDE_LOGO, label: { background: "#1d2430", color: "#E8845F" } },
  { name: "Codex", logo: OPENAI_LOGO, label: { background: "#3143FF", color: "#FFFFFF" } },
  {
    name: "Cursor",
    logo: { kind: "tile-image", src: "/logos/cursor.svg" },
    label: { background: "#F4F4F1", color: "#1C1C10" },
  },
  {
    name: "Antigravity",
    logo: { kind: "symbol-image", src: "/logos/antigravity.png" },
    label: { background: "#1d2430", color: "#5B96F5" },
  },
  {
    name: "Windsurf",
    logo: { kind: "tile-image", src: "/logos/windsurf.svg" },
    label: { background: "#F9F3E9", color: "#0B1000" },
  },
  {
    name: "GitHub Copilot",
    logo: { kind: "symbol-path", path: siGithubcopilot.path, color: "#FFFFFF" },
    label: { background: "#1d2430", color: "#FFFFFF" },
  },
  { name: "Kimi Code", logo: KIMI_LOGO, label: { background: "#000000", color: "#FFFFFF" } },
  { name: "Qwen Code", logo: QWEN_LOGO, label: { background: "#082DFF", color: "#FFFFFF" } },
  {
    name: "Grok Build",
    logo: { kind: "symbol-image", src: "/logos/grok.svg", size: "68%" },
    label: { background: "#1d2430", color: "#FFFFFF" },
  },
  {
    name: "Hermes Agent",
    logo: { kind: "tile-image", src: "/logos/hermes.png" },
    label: { background: "#0D1117", color: "#FFFFFF" },
  },
];

/** Other apps that speak MCP; Godot Wingman is added to them by hand (docs/INSTALL.md). */
export const OTHER_APPS: AiApp[] = [
  {
    name: "OpenCode",
    logo: { kind: "tile-image", src: "/logos/opencode.png" },
    label: { background: "#131010", color: "#F0F0F0" },
  },
  {
    name: "Cline",
    logo: { kind: "tile-image", src: "/logos/cline.png" },
    label: { background: "#282524", color: "#F0F0F0" },
  },
  {
    name: "Roo Code",
    logo: { kind: "tile-image", src: "/logos/roo.png" },
    label: { background: "#D8F14B", color: "#000000" },
  },
  {
    name: "Kilo Code",
    logo: { kind: "tile-image", src: "/logos/kilo.png" },
    label: { background: "#FAF74F", color: "#000000" },
  },
  {
    name: "DeepSeek Harness",
    logo: { kind: "tile-image", src: "/logos/deepseek.png" },
    label: { background: "#FFFFFF", color: "#4D6BFE" },
  },
];

export interface Toolset {
  name: string;
  count: number;
  summary: string;
}

/** From the server's list_toolsets answer (130 tools in 20 toolsets). */
export const TOOLSETS: Toolset[] = [
  {
    name: "core",
    count: 21,
    summary:
      "Status, checkpoints, opening projects, toolset switching, editor GDScript, logs, editor screenshots, Godot docs. Always on.",
  },
  {
    name: "scene",
    count: 12,
    summary:
      "Open, create and save scenes; add, delete, duplicate, move, rename and select nodes; batch edits.",
  },
  {
    name: "inspector",
    count: 4,
    summary: "Read and change node properties and groups, with undo.",
  },
  {
    name: "script",
    count: 5,
    summary: "Create, read, edit, check and attach GDScript and C# scripts, checked by Godot's parser.",
  },
  {
    name: "project",
    count: 10,
    summary: "Project settings, input map, autoloads and editor plugins.",
  },
  {
    name: "signals",
    count: 3,
    summary: "List, connect and disconnect signals between nodes.",
  },
  {
    name: "resources",
    count: 3,
    summary: "Materials, collision shapes, gradients, themes, label settings and .tres files.",
  },
  {
    name: "filesystem",
    count: 11,
    summary: "List, read, write, search, move and delete project files; dependencies; reimport.",
  },
  {
    name: "viewport",
    count: 2,
    summary: "Switch between 2D, 3D and Script, and render the scene from any angle.",
  },
  {
    name: "play",
    count: 8,
    summary: "Run, stop and pause the game, step frames, change speed, wait until something happens.",
  },
  {
    name: "input",
    count: 6,
    summary: "Keys, actions, gamepad buttons, clicks, drags, typing and timed sequences.",
  },
  {
    name: "game_inspect",
    count: 8,
    summary: "Screenshots, frame series, live node tree and values, method calls inside the running game.",
  },
  {
    name: "debug",
    count: 2,
    summary: "The running game's output and errors with stack traces, and performance numbers.",
  },
  {
    name: "animation",
    count: 8,
    summary: "AnimationPlayer tracks and keys, pose preview and AnimationTree state machines.",
  },
  {
    name: "tilemap",
    count: 5,
    summary: "TileSets from tile sheets, placing and erasing tiles, terrain painting, levels as text.",
  },
  {
    name: "ui",
    count: 4,
    summary: "Control trees in one step, anchor presets, theme overrides and a layout check.",
  },
  {
    name: "3d",
    count: 9,
    summary:
      "Primitive meshes, sky and sun, model collision, aiming cameras and lights, camera setups, GridMaps, particles and navigation baking.",
  },
  {
    name: "shader",
    count: 3,
    summary: "Write .gdshader files with compile errors, read uniforms, set ShaderMaterial values.",
  },
  {
    name: "audio",
    count: 3,
    summary: "Audio buses and effects, and sound file details.",
  },
  {
    name: "export",
    count: 3,
    summary: "Export presets, template check and building the game for each platform.",
  },
];

export const INSTALL_COMMANDS = {
  windows: {
    label: "Windows",
    shell: "PowerShell",
    command:
      "irm https://raw.githubusercontent.com/Godot-Wingman/godot-wingman/main/install/install.ps1 | iex",
    place: "Installs to %LOCALAPPDATA%\\Programs\\godot-wingman and adds it to your PATH.",
  },
  unix: {
    label: "macOS and Linux",
    shell: "Terminal",
    command:
      "curl -fsSL https://raw.githubusercontent.com/Godot-Wingman/godot-wingman/main/install/install.sh | sh",
    place: "Installs to ~/.local/bin/godot-wingman.",
  },
} as const;

export interface DemoCall {
  tool: string;
  input: string;
  result: string;
}

export interface DemoStep {
  key: string;
  prompt: string;
  calls: DemoCall[];
  /** How many more calls of the same kind ran in this step (not listed). */
  moreCalls: number;
  image: string;
  imageAlt: string;
}

/**
 * A real session on the author's own game: these calls ran against the editor and the running
 * game, and returned these results and pictures (long inputs and results are shortened with \u2026).
 */
export const DEMO_STEPS: DemoStep[] = [
  {
    key: "1",
    prompt: "Make it night and light the lanterns.",
    calls: [
      {
        tool: "set_properties",
        input: '{"node_path": "Sun", "properties": {"light_energy": 0.45, "light_color": "#7f9dff"}}',
        result: '{"changed": {"light_color": \u2026, "light_energy": 0.45}}',
      },
      {
        tool: "add_node",
        input: '{"type": "OmniLight3D", "name": "TavernLight", "parent_path": "Lights", \u2026}',
        result: '{"added": "Lights/TavernLight"}',
      },
      {
        tool: "run_game",
        input: '{"scene": "res://scenes/harbour.tscn"}',
        result: '{"running": true, \u2026}',
      },
      { tool: "take_game_screenshot", input: "{}", result: "Game view 1280x720" },
    ],
    moreCalls: 10,
    image: "/images/harbour-night.webp",
    imageAlt:
      "The harbour village at night: warm light from the campfire, the tavern and the lanterns, a ship at the pier on dark blue water.",
  },
  {
    key: "2",
    prompt: "Play the game: go and talk to the merchant.",
    calls: [
      { tool: "run_game", input: "{}", result: '{"running": true, \u2026}' },
      {
        tool: "input_sequence",
        input:
          '{"steps": [{"press": "action:move_left"}, {"wait_until": "\'Talk\' in scene.prompt_text"}, \u2026, {"tap": "key:F"}]}',
        result:
          '{"performed": ["pressed action:move_left", "waited until \'Talk\' in scene.prompt_text (0.9s)", \u2026, "tapped key:F"]}',
      },
      { tool: "take_game_screenshot", input: "{}", result: "Game view 1280x720" },
    ],
    moreCalls: 2,
    image: "/images/merchant-talk.webp",
    imageAlt:
      "The running game: the player stands by the merchant in a town square, and the conversation is open with its answers.",
  },
  {
    key: "3",
    prompt: "Speed up the player, then fell a tree.",
    calls: [
      {
        tool: "edit_script",
        input: '{"path": "res://scripts/player.gd", "old_text": "speed := 6.5", "new_text": "speed := 7.5"}',
        result: '{"edited": "res://scripts/player.gd", "valid": true}',
      },
      {
        tool: "input_sequence",
        input:
          '{"steps": [{"mouse_drag": {\u2026, "seconds": 4.2}}, {"wait_until": "\u2026.count(\'wood\') > 12"}]}',
        result: '{"performed": ["dragged \u2026", "waited until \u2026.count(\'wood\') > 12"]}',
      },
      { tool: "take_game_screenshot", input: "{}", result: "Game view 1280x720" },
    ],
    moreCalls: 3,
    image: "/images/tree-felled.webp",
    imageAlt: "The running game: a tree falls next to the player in a forest, and the game shows +5 Wood.",
  },
];
