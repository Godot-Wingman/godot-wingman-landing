"use client";
/**
 * The page background: the grid of Godot's 2D editor viewport. Fine lines every cell, a
 * stronger line every few cells and a small cross where strong lines meet. The grid moves
 * slower than the page when you scroll, so it sits behind the content like a canvas does.
 * Nothing animates by itself; it is redrawn only when the window is resized or scrolled.
 */
import { useEffect, useRef } from "react";

const CELL_SIZE = 32;
const CELLS_PER_STRONG_LINE = 6;
const SCROLL_FOLLOW = 0.25;
const BLUE = "125, 184, 230";

export function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return;
    }
    let width = 0;
    let height = 0;
    let frame = 0;

    function draw() {
      frame = 0;
      if (!context) {
        return;
      }
      context.clearRect(0, 0, width, height);
      const strongSize = CELL_SIZE * CELLS_PER_STRONG_LINE;
      const offsetY = -(window.scrollY * SCROLL_FOLLOW);
      const firstColumn = 0;
      const lastColumn = Math.ceil(width / CELL_SIZE);
      const firstRow = Math.floor(-offsetY / CELL_SIZE);
      const lastRow = Math.ceil((height - offsetY) / CELL_SIZE);

      context.lineWidth = 1;
      for (let column = firstColumn; column <= lastColumn; column += 1) {
        const isStrong = (column * CELL_SIZE) % strongSize === 0;
        context.strokeStyle = `rgba(${BLUE}, ${isStrong ? 0.075 : 0.03})`;
        const x = Math.round(column * CELL_SIZE) + 0.5;
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let row = firstRow; row <= lastRow; row += 1) {
        const isStrong = (row * CELL_SIZE) % strongSize === 0;
        context.strokeStyle = `rgba(${BLUE}, ${isStrong ? 0.075 : 0.03})`;
        const y = Math.round(row * CELL_SIZE + offsetY) + 0.5;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      context.strokeStyle = `rgba(${BLUE}, 0.22)`;
      for (let column = firstColumn; column <= lastColumn; column += 1) {
        if ((column * CELL_SIZE) % strongSize !== 0) {
          continue;
        }
        for (let row = firstRow; row <= lastRow; row += 1) {
          if ((row * CELL_SIZE) % strongSize !== 0) {
            continue;
          }
          const x = Math.round(column * CELL_SIZE) + 0.5;
          const y = Math.round(row * CELL_SIZE + offsetY) + 0.5;
          context.beginPath();
          context.moveTo(x - 5, y);
          context.lineTo(x + 5, y);
          context.moveTo(x, y - 5);
          context.lineTo(x, y + 5);
          context.stroke();
        }
      }
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(draw);
      }
    }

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
      schedule();
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
