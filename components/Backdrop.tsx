"use client";
/**
 * A calm moving background: a few dozen small points drift very slowly and are joined by
 * faint lines when they come near each other, like the apps, server and editor of the
 * "how it works" picture. It sits behind the page, ignores the mouse, stops while the tab
 * is hidden and is drawn once, still, for people who ask their system for less motion.
 */
import { useEffect, useRef } from "react";

const POINT_DENSITY = 1 / 26000;
const LINK_DISTANCE = 150;
const DRIFT_SPEED = 6;
const BLUE = "125, 184, 230";

interface Point {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
}

export function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return;
    }
    const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let points: Point[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;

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
      const count = Math.round(width * height * POINT_DENSITY);
      points = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = DRIFT_SPEED * (0.4 + Math.random() * 0.6);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed,
        };
      });
    }

    function draw() {
      if (!context) {
        return;
      }
      context.clearRect(0, 0, width, height);
      for (let first = 0; first < points.length; first += 1) {
        const pointA = points[first] as Point;
        for (let second = first + 1; second < points.length; second += 1) {
          const pointB = points[second] as Point;
          const distance = Math.hypot(pointA.x - pointB.x, pointA.y - pointB.y);
          if (distance < LINK_DISTANCE) {
            context.strokeStyle = `rgba(${BLUE}, ${0.1 * (1 - distance / LINK_DISTANCE)})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(pointA.x, pointA.y);
            context.lineTo(pointB.x, pointB.y);
            context.stroke();
          }
        }
      }
      context.fillStyle = `rgba(${BLUE}, 0.22)`;
      for (const point of points) {
        context.beginPath();
        context.arc(point.x, point.y, 1.6, 0, Math.PI * 2);
        context.fill();
      }
    }

    function step(time: number) {
      const elapsedSeconds = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      for (const point of points) {
        point.x = (point.x + point.velocityX * elapsedSeconds + width) % width;
        point.y = (point.y + point.velocityY * elapsedSeconds + height) % height;
      }
      draw();
      frame = requestAnimationFrame(step);
    }

    function handleVisibility() {
      cancelAnimationFrame(frame);
      if (!document.hidden && !prefersLessMotion) {
        lastTime = performance.now();
        frame = requestAnimationFrame(step);
      }
    }

    resize();
    draw();
    if (!prefersLessMotion) {
      frame = requestAnimationFrame((time) => {
        lastTime = time;
        step(time);
      });
    }
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
