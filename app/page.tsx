/**
 * The landing page: hero with a real editor screenshot, the key demo, how the apps connect, install, and the README-style technical part.
 */
import type { Metadata } from "next";
import { AppHub } from "@/components/AppHub";
import { Backdrop } from "@/components/Backdrop";
import { ContactLink } from "@/components/ContactLink";
import { Docs } from "@/components/Docs";
import { Header } from "@/components/Header";
import { Install } from "@/components/Install";
import { KeyDemo } from "@/components/KeyDemo";
import { StructuredData } from "@/components/StructuredData";
import { DESCRIPTION, ISSUES_URL, REPOSITORY_URL, VERSION } from "@/lib/content";

const TITLE = "Godot Wingman: free Godot MCP server for Claude, Codex, Cursor";
const PREVIEW_IMAGE = {
  url: "/images/preview.jpg",
  width: 1200,
  height: 630,
  alt: "The Godot editor with a harbour village in 3D and the Godot Wingman panel on the right.",
};

export const metadata: Metadata = {
  title: TITLE,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Godot Wingman",
    title: TITLE,
    description: DESCRIPTION,
    images: [PREVIEW_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [PREVIEW_IMAGE] },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <Backdrop />
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero__spacer" aria-hidden="true" />
          <div className="wrap hero__text">
            <h1>
              Let your AI use the Godot editor.
              <span className="hero__second"> It builds, plays and fixes your game.</span>
            </h1>
            <p className="hero__lead">
              Godot Wingman is a free Godot MCP server that runs on your computer. Your AI app sees the
              editor, builds scenes, writes and checks scripts, runs the game, plays it with real input, then
              reads the errors.
            </p>
            <div className="hero__actions">
              <a className="button button--solid" href="#install">
                Install
              </a>
              <a className="button" href={REPOSITORY_URL}>
                Source on GitHub
              </a>
              <span className="hero__meta">v{VERSION} · AGPL-3.0 · Godot 4.5+</span>
            </div>
          </div>
          <div className="wrap hero__shot">
            {/* biome-ignore lint/performance/noImgElement: static export, images are served as they are. */}
            <img
              src="/images/editor.webp"
              width={1920}
              height={1080}
              fetchPriority="high"
              alt="The Godot editor with a harbour village in 3D, and the Godot Wingman panel on the right with a chat between the person and Claude Code."
            />
            <p className="caption">
              The Godot editor, with the Wingman panel on the right: you write to your AI there.
            </p>
          </div>
        </section>

        <section id="demo" className="section">
          <div className="wrap">
            <h2 className="title">
              Press 1, 2, 3.
              <span className="title__second"> A real session, step by step.</span>
            </h2>
            <KeyDemo />
          </div>
        </section>

        <section id="how" className="section">
          <div className="wrap">
            <h2 className="title">
              One server between your AI and Godot.
              <span className="title__second"> Godot Wingman runs on your computer.</span>
            </h2>
            <AppHub />
            <p className="how__builtin">
              No AI app? <strong>Wingman AI</strong> is built into the panel. It starts with a free model that
              needs no account, or uses your own API key.
            </p>
            <ul className="how__facts">
              <li>
                <strong>Your AI app starts it.</strong> It talks to Godot Wingman over MCP, like to any other
                MCP server.
              </li>
              <li>
                <strong>The addon opens the editor to it.</strong> Only on 127.0.0.1, and only with a secret
                token.
              </li>
              <li>
                <strong>Several AIs, one editor.</strong> They tell each other what they are changing.
              </li>
              <li>
                <strong>No account, no cloud.</strong> Usage counts are sent only if you say yes. What your AI
                reads goes to its model&apos;s provider.
              </li>
            </ul>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact__inner">
            <p className="contact__text">
              <strong>An idea, a question or a bug?</strong> Tell us.
            </p>
            <div className="contact__links">
              <ContactLink className="button button--solid" />
              <a className="button" href={ISSUES_URL}>
                GitHub issues
              </a>
            </div>
          </div>
        </section>

        <section id="install" className="section">
          <div className="wrap">
            <h2 className="title">
              Install with one command.
              <span className="title__second"> Then restart your AI app.</span>
            </h2>
            <p className="section__lead">
              The installer downloads the newest release, checks its SHA-256 checksum and adds Godot Wingman
              to the AI apps it finds: Codex, Claude Desktop, Claude Code, Cursor, Windsurf, Antigravity, Kimi
              Code, Qwen Code, Grok Build and Hermes Agent.
            </p>
            <Install />
            <ol className="next-steps">
              <li>
                <strong>Run the command.</strong> A copy of every settings file it changes is kept next to it.
              </li>
              <li>
                <strong>Restart your AI app.</strong> It loads Godot Wingman when it starts.
              </li>
              <li>
                <strong>Ask for a game.</strong> “Create a new Godot game in C:/games/my-game”, or “Open my
                Godot project in D:/games/platformer”.
              </li>
            </ol>
          </div>
        </section>

        <section id="docs" className="section">
          <div className="wrap">
            <Docs />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <p>
            Godot Wingman is a community project. It is not made by, affiliated with or endorsed by the Godot
            Foundation or the Godot Engine project. “Godot” is a trademark of the Godot Foundation. App names
            and logos belong to their owners.
          </p>
          <p>
            Wing shape: “Feathered wing” by Lorc,{" "}
            <a href="https://game-icons.net/1x1/lorc/feathered-wing.html">game-icons.net</a>, CC BY 3.0. The
            game in the pictures is the author's own. App logos come from their makers and Simple Icons. No
            tracking on this page.
          </p>
          <p>
            <a href={REPOSITORY_URL}>GitHub</a> · GNU AGPL-3.0
          </p>
        </div>
      </footer>
    </>
  );
}
