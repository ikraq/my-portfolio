import React, { useEffect, useRef } from 'react';

const SECTION_WEIGHTS = {
  home: { constellation: 1, hex: 0.12, circuit: 0.15, radar: 0.1 },
  education: { constellation: 0.45, hex: 0.25, circuit: 0.65, radar: 0.2 },
  skills: { constellation: 0.2, hex: 1, circuit: 0.3, radar: 0.15 },
  projects: { constellation: 0.15, hex: 0.25, circuit: 1, radar: 0.2 },
  datalab: { constellation: 0.2, hex: 0.35, circuit: 0.95, radar: 0.35 },
  experience: { constellation: 0.2, hex: 0.2, circuit: 0.4, radar: 0.9 },
  contact: { constellation: 0.25, hex: 0.2, circuit: 0.35, radar: 1 },
};

const SECTION_HUD_TAG = {
  home: 'SYS // NEURAL_CONSTELLATION_MATRIX',
  education: 'ARCH // ACADEMIC_BLUEPRINT_GRID',
  skills: 'MESH // SYNAPTIC_HEX_TOPOLOGY',
  projects: 'BUS // PCB_DATA_PACKETS_ACTIVE',
  datalab: 'PIPE // SQL_TELEMETRY_STREAM',
  experience: 'ORBIT // TIMELINE_HORIZON_SYNC',
  contact: 'TX // DISPATCH_RADAR_BEACON',
};

/**
 * Full-viewport GPU-friendly living engineering canvas that smoothly morphs procedural geometry
 * (neural constellation, hex lattice, PCB circuit packet bus, and orbital radar) per active section.
 */
const FuturisticStageCanvas = ({ activeSection = 'home', layoutMode = 'exploratory', theme = 'dark', dataMood = 'obsidian' }) => {
  const canvasRef = useRef(null);
  const stateRef = useRef({ activeSection, layoutMode, theme, dataMood });

  useEffect(() => {
    stateRef.current = { activeSection, layoutMode, theme, dataMood };
  }, [activeSection, layoutMode, theme, dataMood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let time = 0;

    const pointer = { x: width * 0.5, y: height * 0.4, sx: width * 0.5, sy: height * 0.4, active: false };
    const weights = { constellation: 1, hex: 0.12, circuit: 0.15, radar: 0.1 };

    let nodes = [];
    let circuits = [];

    const buildGeometry = () => {
      const nodeCount = width < 640 ? 22 : 40;
      nodes = Array.from({ length: nodeCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: idx % 5 === 0 ? 2.4 : 1.5,
        accent: idx % 4 === 0,
      }));

      // Build clean orthogonal + 45-deg chamfered PCB traces along outer & mid lanes
      const traceCount = width < 640 ? 8 : 16;
      circuits = Array.from({ length: traceCount }, (_, idx) => {
        const horizontal = idx % 2 === 0;
        if (horizontal) {
          const yBase = ((idx + 0.5) / traceCount) * height;
          const xStart = idx % 4 === 0 ? 0 : width * 0.08;
          const midX = width * (0.28 + (idx % 5) * 0.11);
          const jog = (idx % 3 === 0 ? 1 : -1) * 32;
          return {
            pts: [
              { x: xStart, y: yBase },
              { x: midX, y: yBase },
              { x: midX + Math.abs(jog), y: yBase + jog },
              { x: width, y: yBase + jog },
            ],
            progress: (idx * 0.19) % 1,
            speed: 0.0016 + (idx % 4) * 0.00055,
            accent: idx % 3 === 0,
          };
        }
        const xBase = ((idx + 0.5) / traceCount) * width;
        const midY = height * (0.3 + (idx % 4) * 0.14);
        const jogX = (idx % 3 === 0 ? -1 : 1) * 28;
        return {
          pts: [
            { x: xBase, y: 0 },
            { x: xBase, y: midY },
            { x: xBase + jogX, y: midY + Math.abs(jogX) },
            { x: xBase + jogX, y: height },
          ],
          progress: (idx * 0.23) % 1,
          speed: 0.0014 + (idx % 3) * 0.0005,
          accent: idx % 2 === 0,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGeometry();
    };

    const onMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const getPalette = () => {
      const { theme: curTheme, dataMood: curMood } = stateRef.current;
      if (curTheme === 'light') {
        return {
          isDark: false,
          primary: '2, 132, 199',
          secondary: '79, 70, 229',
          emerald: '5, 150, 105',
          alphaBoost: 0.62,
        };
      }
      if (curMood === 'midnight') {
        return {
          isDark: true,
          primary: '245, 158, 11',
          secondary: '45, 212, 191',
          emerald: '45, 212, 191',
          alphaBoost: 0.95,
        };
      }
      return {
        isDark: true,
        primary: '56, 189, 248',
        secondary: '129, 140, 248',
        emerald: '52, 211, 153',
        alphaBoost: 1,
      };
    };

    const samplePointOnPolyline = (pts, t) => {
      let total = 0;
      const segs = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
        segs.push(len);
        total += len;
      }
      let target = t * total;
      for (let i = 0; i < segs.length; i++) {
        if (target <= segs[i] || i === segs.length - 1) {
          const frac = segs[i] > 0 ? target / segs[i] : 0;
          return {
            x: pts[i].x + (pts[i + 1].x - pts[i].x) * frac,
            y: pts[i].y + (pts[i + 1].y - pts[i].y) * frac,
          };
        }
        target -= segs[i];
      }
      return pts[0];
    };

    const drawHexMesh = (wHex, pal) => {
      if (wHex < 0.04) return;
      const r = width < 640 ? 46 : 56;
      const dx = r * 1.5;
      const dy = r * Math.sqrt(3);
      const cols = Math.ceil(width / dx) + 2;
      const rows = Math.ceil(height / dy) + 2;

      ctx.lineWidth = 1;
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const cx = col * dx;
          const cy = row * dy + (col % 2 === 1 ? dy / 2 : 0);
          const distToPointer = pointer.active
            ? Math.hypot(cx - pointer.sx, cy - pointer.sy)
            : 9999;
          const wave = 0.5 + 0.5 * Math.sin(time * 0.02 + col * 0.45 + row * 0.35);
          const pointerGlow = distToPointer < 200 ? (1 - distToPointer / 200) * 0.32 : 0;
          const strokeAlpha = (0.045 * wave + pointerGlow) * wHex * pal.alphaBoost;
          if (strokeAlpha < 0.02) continue;

          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const ang = (Math.PI / 3) * s;
            const vx = cx + (r - 2) * Math.cos(ang);
            const vy = cy + (r - 2) * Math.sin(ang);
            if (s === 0) ctx.moveTo(vx, vy);
            else ctx.lineTo(vx, vy);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(${pointerGlow > 0.08 ? pal.emerald : pal.primary}, ${strokeAlpha.toFixed(3)})`;
          ctx.stroke();
        }
      }
    };

    const drawCircuits = (wCircuit, pal) => {
      if (wCircuit < 0.04) return;
      for (let i = 0; i < circuits.length; i++) {
        const c = circuits[i];
        if (!prefersReducedMotion) {
          c.progress = (c.progress + c.speed) % 1;
        }
        const rgb = c.accent ? pal.emerald : i % 2 === 0 ? pal.primary : pal.secondary;

        ctx.beginPath();
        c.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = `rgba(${rgb}, ${(0.19 * wCircuit * pal.alphaBoost).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Solder node pads
        const corner = c.pts[1];
        ctx.beginPath();
        ctx.arc(corner.x, corner.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(0.38 * wCircuit * pal.alphaBoost).toFixed(3)})`;
        ctx.fill();

        // Traveling luminous data packet + subtle glow halo
        const pkt = samplePointOnPolyline(c.pts, c.progress);
        ctx.beginPath();
        ctx.arc(pkt.x, pkt.y, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(0.22 * wCircuit * pal.alphaBoost).toFixed(3)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pkt.x, pkt.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(0.92 * wCircuit * pal.alphaBoost).toFixed(3)})`;
        ctx.fill();
      }
    };

    const drawConstellation = (wConst, pal) => {
      if (wConst < 0.04) return;
      const maxLink = 140;
      const ptrLink = 180;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < maxLink) {
            const alpha = (1 - d / maxLink) * 0.24 * wConst * pal.alphaBoost;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${pal.primary}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dp = Math.hypot(n.x - pointer.sx, n.y - pointer.sy);
          if (dp < ptrLink) {
            const alpha = (1 - dp / ptrLink) * 0.45 * wConst * pal.alphaBoost;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.sx, pointer.sy);
            ctx.strokeStyle = `rgba(${pal.emerald}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();
          }
        }

        const dotRgb = n.accent ? pal.emerald : i % 2 === 0 ? pal.primary : pal.secondary;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${(0.7 * wConst * pal.alphaBoost).toFixed(3)})`;
        ctx.fill();
      }
    };

    const drawRadarOrbital = (wRadar, pal) => {
      if (wRadar < 0.04) return;
      const cx = width * 0.82;
      const cy = height * 0.56;
      const baseR = Math.min(width, height) * 0.34;

      for (let ring = 1; ring <= 3; ring++) {
        const radius = baseR * (ring / 3);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((time * 0.004) * (ring % 2 === 0 ? -1 : 1));
        ctx.beginPath();
        ctx.setLineDash([8, 12]);
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ring === 2 ? pal.emerald : pal.secondary}, ${(0.18 * wRadar * pal.alphaBoost).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // Expanding signal beacon pulse
      const pulseFrac = (time * 0.008) % 1;
      const pulseR = pulseFrac * baseR * 1.15;
      const pulseAlpha = (1 - pulseFrac) * 0.28 * wRadar * pal.alphaBoost;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${pal.primary}, ${pulseAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const render = () => {
      time += 1;
      const { activeSection: curSec, layoutMode: curLayout } = stateRef.current;
      const targetWeights =
        curLayout === 'essentials'
          ? { constellation: 0.25, hex: 0.08, circuit: 0.08, radar: 0.15 }
          : SECTION_WEIGHTS[curSec] || SECTION_WEIGHTS.home;

      const lerpRate = prefersReducedMotion ? 1 : 0.045;
      weights.constellation += (targetWeights.constellation - weights.constellation) * lerpRate;
      weights.hex += (targetWeights.hex - weights.hex) * lerpRate;
      weights.circuit += (targetWeights.circuit - weights.circuit) * lerpRate;
      weights.radar += (targetWeights.radar - weights.radar) * lerpRate;

      pointer.sx += (pointer.x - pointer.sx) * 0.14;
      pointer.sy += (pointer.y - pointer.sy) * 0.14;

      const pal = getPalette();
      ctx.clearRect(0, 0, width, height);

      // Interactive Cursor Aurora Spotlight
      if (pointer.active && curLayout !== 'essentials') {
        const spot = ctx.createRadialGradient(pointer.sx, pointer.sy, 0, pointer.sx, pointer.sy, 290);
        spot.addColorStop(0, `rgba(${pal.primary}, ${(pal.isDark ? 0.095 : 0.075).toFixed(3)})`);
        spot.addColorStop(0.55, `rgba(${pal.secondary}, ${(pal.isDark ? 0.04 : 0.03).toFixed(3)})`);
        spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      drawHexMesh(weights.hex, pal);
      drawCircuits(weights.circuit, pal);
      drawConstellation(weights.constellation, pal);
      drawRadarOrbital(weights.radar, pal);

      // Subtle Corner HUD Watermark Tag (Desktop wide screens only, top-right margin)
      if (width >= 1180 && curLayout !== 'essentials') {
        const hudText = SECTION_HUD_TAG[curSec] || SECTION_HUD_TAG.home;
        ctx.save();
        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillStyle = `rgba(${pal.primary}, ${(0.34 * pal.alphaBoost).toFixed(3)})`;
        ctx.fillText(hudText, width - 22, 98);
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="futuristic-stage-canvas" aria-hidden="true" />;
};

export default FuturisticStageCanvas;
