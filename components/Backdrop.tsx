"use client";
/**
 * The page background: thin map contour lines, like the terrain of a game level seen from
 * above. Every fifth line is a little stronger, like on a real map. The lines move very
 * slowly: they flow out from the hills and the terrain changes its shape a little, so the
 * page feels alive without pulling the eye. Nothing glows. With "reduce motion" turned on in
 * the system, the lines stand still.
 */
import { useEffect, useRef } from "react";

const GRID_STEP = 6;
const FIRST_LEVEL = 0.2;
const LAST_LEVEL = 0.85;
const LEVEL_SPACING = 0.045;
const STRONG_LEVEL_EVERY = 5;
const BLUE = "125, 184, 230";
const NOISE_SIZE = 64;
/** How many seconds one contour line needs to move to the place of the next one. */
const SECONDS_PER_LEVEL = 9;
/** How fast the small hills drift, in noise cells per second. */
const DRIFT_PER_SECOND = 0.025;
/** The lines move a few pixels a second, so 15 frames a second looks smooth and saves battery. */
const FRAME_INTERVAL_MS = 1000 / 15;
/** Lines fade in and out over this height range near the first and last level. */
const FADE_RANGE = 0.08;

/** Smooth value noise from a seeded table, so the terrain is always the same. */
function createNoise(seed: number): (x: number, y: number) => number {
  let state = seed >>> 0;
  const nextRandom = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const table = Array.from({ length: NOISE_SIZE * NOISE_SIZE }, nextRandom);
  const valueAt = (x: number, y: number) =>
    table[
      (((y % NOISE_SIZE) + NOISE_SIZE) % NOISE_SIZE) * NOISE_SIZE +
        (((x % NOISE_SIZE) + NOISE_SIZE) % NOISE_SIZE)
    ] as number;
  return (x, y) => {
    const cellX = Math.floor(x);
    const cellY = Math.floor(y);
    const fractionX = x - cellX;
    const fractionY = y - cellY;
    const smoothX = fractionX * fractionX * (3 - 2 * fractionX);
    const smoothY = fractionY * fractionY * (3 - 2 * fractionY);
    return (
      valueAt(cellX, cellY) * (1 - smoothX) * (1 - smoothY) +
      valueAt(cellX + 1, cellY) * smoothX * (1 - smoothY) +
      valueAt(cellX, cellY + 1) * (1 - smoothX) * smoothY +
      valueAt(cellX + 1, cellY + 1) * smoothX * smoothY
    );
  };
}

const noise = createNoise(11);

/** The terrain height (0 to 1) at a point in screen pixels, after `seconds` of drifting. */
function heightAt(x: number, y: number, seconds: number): number {
  const drift = seconds * DRIFT_PER_SECOND;
  return (
    noise(x / 150 + drift * 0.4, y / 150) * 0.7 + noise(x / 60 + 9 + drift, y / 60 + 4 - drift * 0.5) * 0.3
  );
}

/** How visible a line at this height is: full in the middle, fading out near the ends. */
function fadeAt(level: number): number {
  const fromStart = (level - FIRST_LEVEL) / FADE_RANGE;
  const fromEnd = (LAST_LEVEL - level) / FADE_RANGE;
  return Math.max(0, Math.min(1, fromStart, fromEnd));
}

export function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return;
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastFrameTime = -Infinity;
    const startTime = performance.now();

    function resize() {
      if (!canvas || !context) {
        return;
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(seconds: number) {
      if (!context) {
        return;
      }
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;

      const columns = Math.ceil(width / GRID_STEP) + 1;
      const rows = Math.ceil(height / GRID_STEP) + 1;
      const heights = new Float32Array(columns * rows);
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          heights[row * columns + column] = heightAt(column * GRID_STEP, row * GRID_STEP, seconds);
        }
      }
      const heightIn = (column: number, row: number) => heights[row * columns + column] as number;

      // The levels slide down over time, so every line flows outward from the hills.
      // A line keeps its number while it moves, so the strong lines stay strong.
      const flow = seconds / SECONDS_PER_LEVEL;
      const firstNumber = Math.ceil(FIRST_LEVEL / LEVEL_SPACING + flow);
      const lastNumber = Math.floor(LAST_LEVEL / LEVEL_SPACING + flow);
      for (let number = firstNumber; number <= lastNumber; number += 1) {
        const level = (number - flow) * LEVEL_SPACING;
        const isStrong = ((number % STRONG_LEVEL_EVERY) + STRONG_LEVEL_EVERY) % STRONG_LEVEL_EVERY === 0;
        const opacity = (isStrong ? 0.15 : 0.07) * fadeAt(level);
        if (opacity <= 0) {
          continue;
        }
        context.strokeStyle = `rgba(${BLUE}, ${opacity.toFixed(3)})`;
        context.beginPath();
        for (let row = 0; row < rows - 1; row += 1) {
          for (let column = 0; column < columns - 1; column += 1) {
            const corners = [
              heightIn(column, row),
              heightIn(column + 1, row),
              heightIn(column + 1, row + 1),
              heightIn(column, row + 1),
            ] as const;
            const lowest = Math.min(corners[0], corners[1], corners[2], corners[3]);
            const highest = Math.max(corners[0], corners[1], corners[2], corners[3]);
            if (level < lowest || level >= highest) {
              continue;
            }
            const crossings: Array<[number, number]> = [];
            const addCrossing = (
              from: number,
              to: number,
              fromX: number,
              fromY: number,
              toX: number,
              toY: number,
            ) => {
              const fromHeight = corners[from];
              const toHeight = corners[to];
              if (fromHeight < level !== toHeight < level) {
                const fraction = (level - fromHeight) / (toHeight - fromHeight);
                crossings.push([
                  (fromX + (toX - fromX) * fraction) * GRID_STEP,
                  (fromY + (toY - fromY) * fraction) * GRID_STEP,
                ]);
              }
            };
            addCrossing(0, 1, column, row, column + 1, row);
            addCrossing(1, 2, column + 1, row, column + 1, row + 1);
            addCrossing(2, 3, column + 1, row + 1, column, row + 1);
            addCrossing(3, 0, column, row + 1, column, row);
            for (let pair = 0; pair + 1 < crossings.length; pair += 2) {
              const start = crossings[pair] as [number, number];
              const end = crossings[pair + 1] as [number, number];
              context.moveTo(start[0], start[1]);
              context.lineTo(end[0], end[1]);
            }
          }
        }
        context.stroke();
      }
    }

    function frame(now: number) {
      animationFrame = requestAnimationFrame(frame);
      if (now - lastFrameTime < FRAME_INTERVAL_MS) {
        return;
      }
      lastFrameTime = now;
      draw((now - startTime) / 1000);
    }

    function start() {
      cancelAnimationFrame(animationFrame);
      resize();
      if (reducedMotion.matches) {
        draw(0);
      } else {
        lastFrameTime = -Infinity;
        animationFrame = requestAnimationFrame(frame);
      }
    }

    start();
    window.addEventListener("resize", start);
    reducedMotion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", start);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
