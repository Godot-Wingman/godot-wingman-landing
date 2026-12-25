/**
 * Questions people ask about Godot and AI, with their answers. One source for three readers:
 * the page (components/Docs.tsx), the structured data for search engines
 * (components/StructuredData.tsx) and the text for AI assistants (llms-full.txt).
 *
 * Answers use a little Markdown: [text](address) and `code`. The first sentence answers the
 * question by itself, because search engines and AI assistants often quote only that one.
 * Every statement matches the Godot Wingman README.
 */
import {
  CHANGELOG_URL,
  COMPARISON_URL,
  INSTALL_GUIDE_URL,
  REPOSITORY_URL,
  TELEMETRY_URL,
  TOOLSETS,
} from "./content";

export interface Question {
  question: string;
  answer: string;
}

const TOOL_COUNT = TOOLSETS.reduce((sum, toolset) => sum + toolset.count, 0);

export const QUESTIONS: Question[] = [
  {
    question: "What is a Godot MCP server?",
    answer: `A Godot MCP server is a program that gives an AI app tools for the Godot game engine, over the Model Context Protocol (MCP). Godot Wingman is one: ${TOOL_COUNT} tools that let the AI build scenes, write scripts, run and play the game and read its errors in the open Godot editor.`,
  },
  {
    question: "How do I use Claude Code, Codex or Cursor with Godot?",
    answer: `Run the [install command](#install), restart your AI app and ask it to open your Godot project. The installer adds Godot Wingman to Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Antigravity, Kimi Code, Qwen Code, Grok Build and Hermes Agent when it finds them. GitHub Copilot in VS Code is connected from the panel in Godot, and other MCP apps [by hand](${INSTALL_GUIDE_URL}).`,
  },
  {
    question: "Can an AI play and test my Godot game?",
    answer:
      "Yes. The AI starts the game from the editor, presses keys, clicks and drags, waits until something happens, takes screenshots and reads the errors, then fixes what went wrong.",
  },
  {
    question: "Is Godot Wingman free?",
    answer:
      "Yes. Godot Wingman is free and open source under the AGPL-3.0, without an account. Your AI app or model may cost money; the built-in Wingman AI starts with a free model.",
  },
  {
    question: "Which Godot versions does it support?",
    answer:
      "Godot 4.5 and newer, on Windows, macOS and Linux. Every change is tested with Godot 4.5.2, 4.6.3, 4.7.2 and 4.8.",
  },
  {
    question: "Does Godot Wingman send my project anywhere?",
    answer: `No. It runs on your computer: no accounts, no cloud. The only thing it can send are anonymous usage counts, and only if you say yes once in Godot: which tools ran, how often and with how many errors, never your project, files or prompts ([exactly what is sent](${TELEMETRY_URL})). To tell you about new versions it downloads the list of its releases from GitHub at most once a day (turn it off with \`--no-update-check\`). The AI is a different matter: what it reads, whether in your AI app or in Wingman AI, goes to the AI model you use, under that provider's rules.`,
  },
  {
    question: "How is it different from other Godot MCP servers?",
    answer: `Godot Wingman needs no Node, Python or uv, each connected AI has its own permission mode, and an AI is told when you undo or change something yourself. Other servers make different choices, for example more tools or a breakpoint debugger. We keep a dated list of facts with sources: [how Godot Wingman and the others differ](${COMPARISON_URL}).`,
  },
  {
    question: "Can I sell a game I made with it?",
    answer:
      "Yes. The addon is an editor tool and is not included in exported games (a test checks this on every change). Your game's code and assets are yours, under any license you choose.",
  },
  {
    question: "Is the code the AI writes for me under the AGPL?",
    answer:
      "No. The AGPL-3.0 covers Godot Wingman's own files: the server and the `addons/godot_wingman` folder. This is a summary, not legal advice.",
  },
  {
    question: "How does it get updated?",
    answer: `When a new version is out, the AI tells you and installs it if you agree. The download is checked against the release's SHA-256 checksums. You can also run \`godot-wingman update\`. From 0.6.2, the AI also updates an older addon in your project: it saves your work, restarts Godot and goes on. See the [changelog](${CHANGELOG_URL}) and the [source](${REPOSITORY_URL}).`,
  },
];

/** The answer without Markdown, for structured data. */
export function toPlainText(answer: string): string {
  return answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replaceAll("`", "");
}
