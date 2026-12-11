"use client";
/**
 * "How it works" picture: plates in slight perspective that lean toward the cursor. Top plate:
 * the models and the AI apps (set up for you, or added by hand); below it the MCP server, then
 * the Godot Wingman addon and the Godot editor. Dashed lines carry a slow flow toward the editor.
 */
import { type CSSProperties, type PointerEvent, useRef } from "react";
import { AI_APPS, type AiApp, type AppLogo, GODOT_LOGO, MODELS, OTHER_APPS } from "@/lib/content";
import { WingMark } from "./WingMark";

/** Material Design "extension" (puzzle piece) icon, Apache-2.0; stands for the addon. */
const PUZZLE_PATH =
  "M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z";

const BASE_TILT_DEGREES = 7;

export function AppIcon({ logo }: { logo: AppLogo }) {
  if (logo.kind === "tile-image") {
    return (
      <span className="app-icon app-icon--image">
        {/* biome-ignore lint/performance/noImgElement: static export, images are served as they are. */}
        <img src={logo.src} alt="" />
      </span>
    );
  }
  if (logo.kind === "symbol-image") {
    return (
      <span className="app-icon">
        {/* biome-ignore lint/performance/noImgElement: static export, images are served as they are. */}
        <img
          className="app-icon__symbol"
          src={logo.src}
          alt=""
          style={logo.size ? { width: logo.size, height: logo.size } : undefined}
        />
      </span>
    );
  }
  return (
    <span
      className="app-icon"
      style={logo.tileColor ? { background: logo.tileColor, borderColor: logo.tileColor } : undefined}
    >
      <svg className="app-icon__symbol" viewBox="0 0 24 24" aria-hidden="true">
        <path fill={logo.color} d={logo.path} />
      </svg>
    </span>
  );
}

function PuzzleIcon() {
  return (
    <svg className="hub__bare hub__puzzle" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d={PUZZLE_PATH} />
    </svg>
  );
}

/** A curly brace that gathers what is above it into what is below it (or, flipped, spreads one thing out). */
function Brace({ flipped, narrow }: { flipped?: boolean; narrow?: boolean }) {
  const className = `hub__brace${flipped ? " hub__brace--flipped" : ""}${narrow ? " hub__brace--narrow" : ""}`;
  return (
    <div className={className} aria-hidden="true">
      <svg aria-hidden="true" className="hub__brace-cap" viewBox="0 0 14 26">
        <path d="M1 0 C1 7 5 11.5 14 11.5" />
      </svg>
      <span className="hub__brace-line" />
      <svg aria-hidden="true" className="hub__brace-tip" viewBox="0 0 48 26">
        <path d="M0 11.5 C14 11.5 20 14 24 25 C28 14 34 11.5 48 11.5" />
      </svg>
      <span className="hub__brace-line" />
      <svg aria-hidden="true" className="hub__brace-cap hub__brace-cap--right" viewBox="0 0 14 26">
        <path d="M1 0 C1 7 5 11.5 14 11.5" />
      </svg>
    </div>
  );
}

/** Icons in a centered grid that is `columns` wide, so the last row sits in the middle. */
function IconGrid({ apps, columns, dashed }: { apps: AiApp[]; columns: number; dashed?: boolean }) {
  return (
    <ul
      className={`hub__icons${dashed ? " hub__icons--dashed" : ""}`}
      style={{ maxWidth: `calc(${columns} * var(--hub-icon) + ${columns - 1} * 8px)` }}
    >
      {apps.map((app) => (
        <li
          key={app.name}
          aria-label={app.name}
          style={
            { "--tip-background": app.label.background, "--tip-color": app.label.color } as CSSProperties
          }
        >
          <AppIcon logo={app.logo} />
          <span className="hub__tip" aria-hidden="true">
            {app.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function AppHub() {
  const tiltRef = useRef<HTMLDivElement>(null);

  function lean(event: PointerEvent<HTMLElement>) {
    const tilt = tiltRef.current;
    if (!tilt || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const horizontal = ((event.clientX - box.left) / box.width) * 2 - 1;
    const vertical = ((event.clientY - box.top) / box.height) * 2 - 1;
    tilt.style.setProperty("--tilt-x", `${BASE_TILT_DEGREES - vertical * 3}deg`);
    tilt.style.setProperty("--tilt-y", `${horizontal * 4}deg`);
  }

  function settle() {
    const tilt = tiltRef.current;
    tilt?.style.setProperty("--tilt-x", `${BASE_TILT_DEGREES}deg`);
    tilt?.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <figure
      className="hub"
      onPointerMove={lean}
      onPointerLeave={settle}
      aria-label="Models run in AI apps. The apps connect to the Godot Wingman MCP server, which talks to the Godot Wingman addon inside the Godot editor."
    >
      <div className="hub__tilt" ref={tiltRef}>
        <div className="hub__plate hub__plate--apps">
          <div className="hub__col">
            <p>
              Models <small>cloud or your computer</small>
            </p>
            <IconGrid apps={MODELS} columns={4} />
          </div>
          <div className="hub__col">
            <p>
              Apps with MCP <small>set up for you</small>
            </p>
            <IconGrid apps={AI_APPS} columns={4} />
          </div>
          <div className="hub__col hub__col--other">
            <p>
              Other MCP apps <small>add it by hand</small>
            </p>
            <IconGrid apps={OTHER_APPS} columns={3} dashed />
          </div>
        </div>
        <Brace />
        <div className="hub__plate hub__plate--node hub__plate--server">
          <WingMark className="hub__bare" />
          <span>
            <strong>MCP server</strong>
            <small>runs on your computer</small>
          </span>
        </div>
        <Brace flipped narrow />
        <div className="hub__plate hub__plate--node hub__plate--editor">
          <PuzzleIcon />
          <span>
            <strong>Godot Wingman addon</strong>
            <small>the editor plugin</small>
          </span>
          {/* biome-ignore lint/performance/noImgElement: static export, images are served as they are. */}
          <img
            className="hub__bare hub__bare--godot"
            src={GODOT_LOGO.kind === "symbol-image" ? GODOT_LOGO.src : ""}
            alt=""
          />
          <span>
            <strong>Godot editor</strong>
          </span>
        </div>
      </div>
    </figure>
  );
}
