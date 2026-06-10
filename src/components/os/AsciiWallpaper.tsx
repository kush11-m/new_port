"use client";

import React, { useEffect, useRef } from "react";

interface ButterflyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  theta: number;
  trail: { x: number; y: number }[];
}

export const AsciiWallpaper: React.FC = () => {
  const preRef = useRef<HTMLPreElement>(null);

  // Persistent physics state for the butterflies
  const stateRef = useRef<{ b1: ButterflyState; b2: ButterflyState }>({
    b1: { x: 100, y: 100, vx: 2, vy: 0, theta: 0, trail: [] },
    b2: { x: 300, y: 250, vx: -2, vy: 0, theta: Math.PI, trail: [] }
  });

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    let cols = 120;
    let rows = 50;
    let pixelWidth = cols * 2;
    let pixelHeight = rows * 4;

    const updateSize = () => {
      // Create a temporary span to measure exact character dimensions
      const span = document.createElement("span");
      span.style.fontFamily = "monospace";
      span.style.fontSize = "11px";
      span.style.lineHeight = "12px";
      span.style.position = "absolute";
      span.style.visibility = "hidden";
      span.innerText = "X";
      document.body.appendChild(span);
      const charW = span.getBoundingClientRect().width;
      const charH = 12; // defined by leading-[12px]
      document.body.removeChild(span);

      cols = Math.ceil(window.innerWidth / charW);
      rows = Math.ceil(window.innerHeight / charH);
      pixelWidth = cols * 2;
      pixelHeight = rows * 4;
      
      initStaticStars();
    };

    let staticStars: { x: number; y: number }[] = [];
    const initStaticStars = () => {
      staticStars = [];
      const numStars = Math.floor((pixelWidth * pixelHeight) / 500);
      for (let i = 0; i < numStars; i++) {
        staticStars.push({
          x: Math.floor(Math.random() * pixelWidth),
          y: Math.floor(Math.random() * pixelHeight)
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    const drawLine = (grid: boolean[][], x1: number, y1: number, x2: number, y2: number, value: boolean = true) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      for (let i = 0; i <= steps; i++) {
        const t = steps === 0 ? 0 : i / steps;
        const rx = Math.round(x1 + dx * t);
        const ry = Math.round(y1 + dy * t);
        if (rx >= 0 && rx < pixelWidth && ry >= 0 && ry < pixelHeight) {
          grid[ry][rx] = value;
        }
      }
    };

    const fillPolygon = (grid: boolean[][], points: {x: number, y: number}[], value: boolean) => {
      let minY = Infinity, maxY = -Infinity;
      points.forEach(p => {
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      });
      
      minY = Math.max(0, Math.floor(minY));
      maxY = Math.min(pixelHeight - 1, Math.ceil(maxY));

      for (let y = minY; y <= maxY; y++) {
        let nodes: number[] = [];
        let j = points.length - 1;
        for (let i = 0; i < points.length; i++) {
          const pi = points[i];
          const pj = points[j];
          if ((pi.y < y && pj.y >= y) || (pj.y < y && pi.y >= y)) {
            const x = pi.x + (y - pi.y) / (pj.y - pi.y) * (pj.x - pi.x);
            nodes.push(x);
          }
          j = i;
        }
        nodes.sort((a, b) => a - b);
        for (let i = 0; i < nodes.length; i += 2) {
          if (i + 1 < nodes.length) {
            let x1 = Math.max(0, Math.floor(nodes[i]));
            let x2 = Math.min(pixelWidth - 1, Math.floor(nodes[i + 1]));
            for (let x = x1; x <= x2; x++) {
              grid[y][x] = value;
            }
          }
        }
      }
    };

    const transform = (px: number, py: number, side: number, flap: number, theta: number, cx: number, cy: number, scale: number) => {
      const x1 = px * side * flap * scale;
      const y1 = py * scale;
      const a = theta - Math.PI / 2;
      const x2 = x1 * Math.cos(a) - y1 * Math.sin(a);
      const y2 = x1 * Math.sin(a) + y1 * Math.cos(a);
      return { x: cx + x2, y: cy + y2 };
    };

    const drawWing = (
      grid: boolean[][], 
      basePoints: {x: number, y: number}[], 
      veinEndpoints: {x: number, y: number}[], 
      side: number, flap: number, theta: number, cx: number, cy: number, scale: number
    ) => {
      const transformedPoints = basePoints.map(p => transform(p.x, p.y, side, flap, theta, cx, cy, scale));
      fillPolygon(grid, transformedPoints, true);
      
      for (let i = 0; i < transformedPoints.length; i++) {
        const p1 = transformedPoints[i];
        const p2 = transformedPoints[(i + 1) % transformedPoints.length];
        drawLine(grid, p1.x, p1.y, p2.x, p2.y, true);
      }

      const origin = transform(1, 0, side, flap, theta, cx, cy, scale);
      veinEndpoints.forEach(vep => {
        const ep = transform(vep.x, vep.y, side, flap, theta, cx, cy, scale);
        drawLine(grid, origin.x, origin.y, ep.x, ep.y, false);
      });
    };

    const drawButterfly = (grid: boolean[][], b: ButterflyState, flap: number, scale: number) => {
      const { x: cx, y: cy, theta } = b;

      const bodyPoints = [
        {x: -1.2, y: 12}, {x: 1.2, y: 12}, 
        {x: 1.2, y: -15}, {x: -1.2, y: -15}
      ];
      const transformedBody = bodyPoints.map(p => transform(p.x, p.y, 1, 1, theta, cx, cy, scale));
      fillPolygon(grid, transformedBody, true);

      const rightAntenna = transform(8, 25, 1, 1, theta, cx, cy, scale);
      const leftAntenna = transform(8, 25, -1, 1, theta, cx, cy, scale);
      const head = transform(0, 14, 1, 1, theta, cx, cy, scale);
      drawLine(grid, head.x, head.y, rightAntenna.x, rightAntenna.y, true);
      drawLine(grid, head.x, head.y, leftAntenna.x, leftAntenna.y, true);

      // Exact matching polygon points for the reference image's upper wing
      const upperWing = [
        {x: 1, y: 8}, {x: 40, y: 20}, {x: 28, y: -2}, {x: 1, y: -2}
      ];
      const upperVeins = [
        {x: 40, y: 20}, {x: 35, y: 8}, {x: 28, y: -2}, {x: 20, y: 14}
      ];

      // Exact matching polygon points for the reference image's lower wing
      const lowerWing = [
        {x: 1, y: -2}, {x: 24, y: -2}, {x: 28, y: -15}, {x: 16, y: -26}, {x: 1, y: -15}
      ];
      const lowerVeins = [
        {x: 24, y: -2}, {x: 28, y: -15}, {x: 16, y: -26}, {x: 20, y: -10}
      ];

      [-1, 1].forEach(side => {
        drawWing(grid, upperWing, upperVeins, side, flap, theta, cx, cy, scale);
        drawWing(grid, lowerWing, lowerVeins, side, flap, theta, cx, cy, scale);
      });
    };

    let frame = 0;
    let lastTime = Date.now();
    let frameId: number;

    const render = () => {
      const now = Date.now();
      if (now - lastTime >= 50) { // ~20 FPS for smoothness
        frame++;
        lastTime = now;

        const subGrid: boolean[][] = Array.from({ length: pixelHeight }, () => Array(pixelWidth).fill(false));

        staticStars.forEach(({ x, y }) => {
          if (x < pixelWidth && y < pixelHeight) subGrid[y][x] = true;
        });

        const { b1, b2 } = stateRef.current;
        const t = frame * 0.03;

        const baitX = pixelWidth / 2 + (pixelWidth / 2 - 80) * Math.sin(t * 0.6) * Math.cos(t * 0.3);
        const baitY = pixelHeight / 2 + (pixelHeight / 2 - 50) * Math.cos(t * 0.7) * Math.sin(t * 0.4);

        const target1X = baitX + 70 * Math.cos(t * 1.5);
        const target1Y = baitY + 40 * Math.sin(t * 1.5);
        const target2X = baitX + 70 * Math.cos(t * 1.5 + Math.PI);
        const target2Y = baitY + 40 * Math.sin(t * 1.5 + Math.PI);

        const speedLimit = 4.0; 

        [ {b: b1, tx: target1X, ty: target1Y}, {b: b2, tx: target2X, ty: target2Y} ].forEach(({b, tx, ty}) => {
          const dx = tx - b.x;
          const dy = ty - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          b.vx += ((dx / dist) * speedLimit - b.vx) * 0.1;
          b.vy += ((dy / dist) * speedLimit - b.vy) * 0.1;
          b.x += b.vx;
          b.y += b.vy;
          b.theta = Math.atan2(b.vy, b.vx);

          b.x = Math.max(50, Math.min(pixelWidth - 50, b.x));
          b.y = Math.max(50, Math.min(pixelHeight - 50, b.y));

          if (frame % 2 === 0) {
            b.trail.push({ x: Math.round(b.x), y: Math.round(b.y) });
            if (b.trail.length > 12) b.trail.shift();
          }
        });

        [b1, b2].forEach((b) => {
          b.trail.forEach((pos) => {
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (Math.abs(dx) + Math.abs(dy) < 2) {
                  const tx = pos.x + dx;
                  const ty = pos.y + dy;
                  if (tx >= 0 && tx < pixelWidth && ty >= 0 && ty < pixelHeight && Math.random() > 0.5) {
                    subGrid[ty][tx] = true;
                  }
                }
              }
            }
          });
        });

        const flap1 = 0.2 + 0.8 * Math.abs(Math.sin(frame * 0.35));
        const flap2 = 0.2 + 0.8 * Math.abs(Math.sin(frame * 0.32 + 1.2));

        drawButterfly(subGrid, b1, flap1, 1.2);
        drawButterfly(subGrid, b2, flap2, 0.8);

        let asciiText = "";
        for (let r = 0; r < pixelHeight; r += 4) {
          let line = "";
          for (let c = 0; c < pixelWidth; c += 2) {
            let code = 0;
            if (subGrid[r]?.[c]) code |= 1;       
            if (subGrid[r + 1]?.[c]) code |= 2;   
            if (subGrid[r + 2]?.[c]) code |= 4;   
            if (subGrid[r]?.[c + 1]) code |= 8;   
            if (subGrid[r + 1]?.[c + 1]) code |= 16;
            if (subGrid[r + 2]?.[c + 1]) code |= 32;
            if (subGrid[r + 3]?.[c]) code |= 64;  
            if (subGrid[r + 3]?.[c + 1]) code |= 128;
            line += code === 0 ? " " : String.fromCharCode(0x2800 + code);
          }
          asciiText += line + "\n";
        }
        
        pre.textContent = asciiText;
      }
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("resize", updateSize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-0 bg-black">
      <pre 
        ref={preRef}
        className="font-mono text-[11px] leading-[12px] tracking-normal text-white/40 whitespace-pre absolute inset-0 w-full h-full p-0 m-0"
        style={{
          textShadow: "0 0 4px rgba(255, 255, 255, 0.8), 0 0 10px rgba(255, 255, 255, 0.4)"
        }}
      />
    </div>
  );
};

export default AsciiWallpaper;

