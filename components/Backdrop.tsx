"use client";
/**
 * The page background: thin map contour lines, like the terrain of a game level seen from
 * above. The shape is fixed (the same on every visit) and drawn once, again only when the
 * window is resized. Every fifth line is a little stronger, like on a real map. Nothing
 * moves and nothing glows.
 */
import { useEffect, useRef } from "react";

const GRID_STEP = 6;
const FIRST_LEVEL = 0.2;
const LAST_LEVEL = 0.85;
const LEVEL_SPACING = 0.045;
const STRONG_LEVEL_EVERY = 5;
const BLUE = "125, 184, 230";
const NOISE_SIZE = 64;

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

/** The terrain height (0 to 1) at a point, in screen pixels. */
function heightAt(x: number, y: number): number {
  return noise(x / 150, y / 150) * 0.7 + noise(x / 60 + 9, y / 60 + 4) * 0.3;
}

export function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return;
    }

    function draw() {
      if (!canvas || !context) {
        return;
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;

      const columns = Math.ceil(width / GRID_STEP) + 1;
      const rows = Math.ceil(height / GRID_STEP) + 1;
      const heights: number[] = [];
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          heights.push(heightAt(column * GRID_STEP, row * GRID_STEP));
        }
      }
      const heightIn = (column: number, row: number) => heights[row * columns + column] as number;

      let levelIndex = 0;
      for (let level = FIRST_LEVEL; level < LAST_LEVEL; level += LEVEL_SPACING) {
        const isStrong = levelIndex % STRONG_LEVEL_EVERY === 0;
        context.strokeStyle = `rgba(${BLUE}, ${isStrong ? 0.15 : 0.07})`;
        context.beginPath();
        for (let row = 0; row < rows - 1; row += 1) {
          for (let column = 0; column < columns - 1; column += 1) {
            const corners = [
              heightIn(column, row),
              heightIn(column + 1, row),
              heightIn(column + 1, row + 1),
              heightIn(column, row + 1),
            ] as const;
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
        levelIndex += 1;
      }
    }

    draw();
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("resize", draw);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
