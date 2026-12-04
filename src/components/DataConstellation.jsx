import React, { useEffect, useRef } from 'react';

/**
 * Interactive pointer-reactive node constellation background rendered on HTML5 Canvas.
 * Adapts stroke and particle opacity to active light/dark theme and respects reduced motion.
 */
const DataConstellation = ({ pointerRef }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let nodes = [];

    const initNodes = () => {
      const count = width < 640 ? 24 : 46;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: idx % 5 === 0 ? 2.4 : 1.6,
        accent: idx % 4 === 0,
      }));
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = () => {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const primaryRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const secondaryRgb = isDark ? '129, 140, 248' : '79, 70, 229';
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';

      ctx.clearRect(0, 0, width, height);

      const pointer = pointerRef?.current;
      const maxLinkDist = 135;
      const pointerLinkDist = 175;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        // Connect pairs
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Pointer magnetic link
        if (pointer && pointer.active) {
          const dxp = node.x - pointer.x;
          const dyp = node.y - pointer.y;
          const distP = Math.hypot(dxp, dyp);
          if (distP < pointerLinkDist) {
            const alpha = (1 - distP / pointerLinkDist) * (isDark ? 0.5 : 0.36);
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${emeraldRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();
          }
        }

        // Node dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        const rgb = node.accent ? emeraldRgb : i % 2 === 0 ? primaryRgb : secondaryRgb;
        ctx.fillStyle = `rgba(${rgb}, ${isDark ? 0.65 : 0.48})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [pointerRef]);

  return <canvas ref={canvasRef} className="hero-constellation-canvas" aria-hidden="true" />;
};

export default DataConstellation;
