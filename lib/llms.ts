/** The texts of llms.txt and llms-full.txt, built from the facts of the page so they stay equal. */
import {
  CHANGELOG_URL,
  COMPARISON_URL,
  INSTALL_COMMANDS,
  INSTALL_GUIDE_URL,
  REPOSITORY_URL,
  SITE_URL,
  STORE_URL,
  TELEMETRY_URL,
  TOOLS_LIST_URL,
  TOOLSETS,
  VERSION,
} from "./content";
import { QUESTIONS } from "./faq";

const TOOL_COUNT = TOOLSETS.reduce((sum, toolset) => sum + toolset.count, 0);

const INTRODUCTION = `# Godot Wingman

> Godot Wingman is a free, open-source MCP server and Godot editor addon that lets AI apps (Claude Code, Claude Desktop, Codex, Cursor, Windsurf and other MCP clients) use the Godot 4 editor: build scenes, write scripts, run and play the game, read errors. It runs on your own computer.

- Newest version: ${VERSION}
- Works with: Godot 4.5 and newer; Windows, macOS and Linux; GDScript and C#
- Tools: ${TOOL_COUNT} in ${TOOLSETS.length} toolsets
- License: AGPL-3.0, no price, no account
- Unofficial community project, not affiliated with the Godot Foundation

## Install

${Object.values(INSTALL_COMMANDS)
  .map(({ label, shell, command }) => `${label} (${shell}): \`${command}\``)
  .join("\n\n")}

Then restart the AI app and ask it to open or create a Godot project.
`;

const LINKS = `## Links

- [Website](${SITE_URL}/): what it does and how to install it
- [Source code and README](${REPOSITORY_URL}): the MCP server
- [Installation guide](${INSTALL_GUIDE_URL}): every AI app, also by hand
- [All tools](${TOOLS_LIST_URL}): each tool with its description
- [Comparison](${COMPARISON_URL}): other Godot MCP servers, facts with sources and dates
- [Changelog](${CHANGELOG_URL}): what changed in each version
- [Telemetry](${TELEMETRY_URL}): off unless you say yes once; exactly what is sent
- [Godot Asset Store](${STORE_URL}): the addon, which can be a version behind
`;

export const LLMS_OVERVIEW = `${INTRODUCTION}
${LINKS}- [Full text](${SITE_URL}/llms-full.txt): the toolsets and all questions with answers
`;

export const LLMS_FULL = `${INTRODUCTION}
## Toolsets

${TOOLSETS.map(({ name, count, summary }) => `- ${name} (${count} tools): ${summary}`).join("\n")}

## Permission modes

- full (default): the AI uses every enabled tool.
- confirm: the AI looks freely; before every change Godot shows it and the person clicks Allow or Deny.
- read-only: the AI only looks.

## Questions

${QUESTIONS.map(({ question, answer }) => `### ${question}\n\n${answer.replaceAll("](#", `](${SITE_URL}/#`)}`).join("\n\n")}

${LINKS}`;
