'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * AeroShards - Calibrated 3D Crystalline Shard Canvas Background
 * Features cursor repulsion, proximity telemetry constellation tethers,
 * click impulse shockwaves, dual theme support, and reduced-motion compliance.
 */
export default function AeroShards({
  shardCount = 32,
  speed = 0.8,
  turbulence = 0.6,
  glow = 0.75,
  interactionMode = 'repel',
  grain = true,
  theme = 'dark',
  className = ''
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    screenX: -1000,
    screenY: -1000,
    targetX: -1000,
    targetY: -1000,
    isHovering: false
  });
  const ripplesRef = useRef([]);
  const animFrameId = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette =
      theme === 'dark'
        ? {
            primary: [20, 184, 166], // teal-500
            secondary: [63, 63, 70], // zinc-700
            accent: [45, 212, 191] // teal-400
          }
        : {
            primary: [13, 148, 136], // teal-600
            secondary: [161, 161, 170], // zinc-400
            accent: [20, 184, 166] // teal-500
          };

    const shards = [];
    const count = Math.min(shardCount, 55);

    for (let i = 0; i < count; i++) {
      const z = Math.random() * 800 + 120;
      const x = (Math.random() - 0.5) * (width * 1.5);
      const y = (Math.random() - 0.5) * (height * 1.5);

      const numVertices = Math.floor(Math.random() * 3) + 3;
      const baseRadius = Math.random() * 32 + 18;
      const vertices = [];
      const angleStep = (Math.PI * 2) / numVertices;

      for (let v = 0; v < numVertices; v++) {
        const angle = v * angleStep + (Math.random() - 0.5) * 0.45;
        const radius = baseRadius * (0.65 + Math.random() * 0.7);
        vertices.push({
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          z: (Math.random() - 0.5) * 18
        });
      }

      shards.push({
        x,
        y,
        z,
        vx: (Math.random() - 0.5) * 0.5 * speed,
        vy: (Math.random() - 0.5) * 0.5 * speed,
        vz: (Math.random() - 0.5) * 0.35 * speed,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 0.012 * speed,
        vRotY: (Math.random() - 0.5) * 0.012 * speed,
        vRotZ: (Math.random() - 0.5) * 0.012 * speed,
        vertices,
        opacity: theme === 'dark' ? 0.12 + Math.random() * 0.32 : 0.08 + Math.random() * 0.2
      });
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      mouseRef.current.screenX = sx;
      mouseRef.current.screenY = sy;
      mouseRef.current.targetX = sx - width / 2;
      mouseRef.current.targetY = sy - height / 2;
      mouseRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
      mouseRef.current.targetX = -10000;
      mouseRef.current.targetY = -10000;
    };

    const handlePointerDown = (e) => {
      if (prefersReducedMotion) return;
      if (e.target && typeof e.target.closest === 'function') {
        if (e.target.closest('[role="dialog"], input, textarea, select')) return;
      }
      const rect = canvas.getBoundingClientRect();
      const clickScreenX = e.clientX - rect.left;
      const clickScreenY = e.clientY - rect.top;
      const worldX = clickScreenX - width / 2;
      const worldY = clickScreenY - height / 2;

      // Cap active ripples to 4 for constant-time rendering
      ripplesRef.current = [
        ...ripplesRef.current.slice(-3),
        { x: clickScreenX, y: clickScreenY, radius: 8, maxRadius: 260, alpha: 0.42 }
      ];

      // Impart radial shockwave impulse to nearby 3D shards
      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        const dx = s.x - worldX;
        const dy = s.y - worldY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 380 && dist > 1) {
          const impulse = (1 - dist / 380) * 5.2;
          s.vx += (dx / dist) * impulse;
          s.vy += (dy / dist) * impulse;
          s.vRotX += (Math.random() - 0.5) * 0.03;
          s.vRotY += (Math.random() - 0.5) * 0.03;
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    function rotate3D(v, rx, ry, rz) {
      const y1 = v.y * Math.cos(rx) - v.z * Math.sin(rx);
      const z1 = v.y * Math.sin(rx) + v.z * Math.cos(rx);
      const x2 = v.x * Math.cos(ry) + z1 * Math.sin(ry);
      const z2 = -v.x * Math.sin(ry) + z1 * Math.cos(ry);
      const x3 = x2 * Math.cos(rz) - y1 * Math.sin(rz);
      const y3 = x2 * Math.sin(rz) + y1 * Math.cos(rz);
      return { x: x3, y: y3, z: z2 };
    }

    let lastTime = performance.now();

    const drawFrame = (time) => {
      const dt = prefersReducedMotion ? 0 : Math.min((time - lastTime) / 16.66, 2.0);
      lastTime = time;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const bgGrad = ctx.createRadialGradient(
        cx,
        cy * 0.7,
        40,
        cx,
        cy,
        Math.max(width, height) * 0.75
      );
      bgGrad.addColorStop(
        0,
        `rgba(${palette.primary.join(',')}, ${theme === 'dark' ? 0.055 : 0.04})`
      );
      bgGrad.addColorStop(
        0.5,
        `rgba(${palette.secondary.join(',')}, ${theme === 'dark' ? 0.025 : 0.015})`
      );
      bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw expanding click telemetry ripples
      if (!prefersReducedMotion && ripplesRef.current.length > 0) {
        const [ar, ag, ab] = palette.accent;
        const nextRipples = [];
        for (let r = 0; r < ripplesRef.current.length; r++) {
          const rip = ripplesRef.current[r];
          const nextRadius = rip.radius + 5.5 * dt;
          const nextAlpha = rip.alpha * Math.pow(0.94, dt);
          if (nextRadius < rip.maxRadius && nextAlpha > 0.015) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(rip.x, rip.y, nextRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${nextAlpha})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
            ctx.restore();
            nextRipples.push({ ...rip, radius: nextRadius, alpha: nextAlpha });
          }
        }
        ripplesRef.current = nextRipples;
      }

      const fov = 420;
      shards.sort((a, b) => b.z - a.z);

      const screenNodes = [];

      for (let i = 0; i < shards.length; i++) {
        const shard = shards[i];

        if (!prefersReducedMotion) {
          shard.x += shard.vx * dt;
          shard.y += shard.vy * dt;
          shard.z += shard.vz * dt;

          shard.vx += Math.sin(time * 0.001 * turbulence + i) * 0.03 * dt;
          shard.vy += Math.cos(time * 0.0012 * turbulence + i) * 0.03 * dt;

          shard.rotX += shard.vRotX * dt;
          shard.rotY += shard.vRotY * dt;
          shard.rotZ += shard.vRotZ * dt;

          if (mouseRef.current.isHovering) {
            const dx = shard.x - mouseRef.current.x;
            const dy = shard.y - mouseRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 260;

            if (dist < maxDist && dist > 1) {
              const force = (1 - dist / maxDist) * 3.0;
              if (interactionMode === 'repel') {
                shard.vx += (dx / dist) * force * 0.22;
                shard.vy += (dy / dist) * force * 0.22;
                shard.vRotZ += 0.003 * force;
              } else if (interactionMode === 'attract') {
                shard.vx -= (dx / dist) * force * 0.18;
                shard.vy -= (dy / dist) * force * 0.18;
              }
            }
          }

          shard.vx *= 0.982;
          shard.vy *= 0.982;
          shard.vRotX *= 0.996;
          shard.vRotY *= 0.996;
          shard.vRotZ *= 0.996;

          const boundX = width * 0.8;
          const boundY = height * 0.8;

          if (shard.x < -boundX) shard.x = boundX;
          if (shard.x > boundX) shard.x = -boundX;
          if (shard.y < -boundY) shard.y = boundY;
          if (shard.y > boundY) shard.y = -boundY;
          if (shard.z < 60) shard.z = 850;
          if (shard.z > 850) shard.z = 60;
        }

        const scale = fov / (fov + shard.z);
        const projX = cx + shard.x * scale;
        const projY = cy + shard.y * scale;

        if (projX < -100 || projX > width + 100 || projY < -100 || projY > height + 100) continue;

        screenNodes.push({ x: projX, y: projY, scale });

        const projectedVerts = shard.vertices.map((v) => {
          const rot = rotate3D(v, shard.rotX, shard.rotY, shard.rotZ);
          return {
            x: projX + rot.x * scale,
            y: projY + rot.y * scale
          };
        });

        if (projectedVerts.length < 3) continue;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(projectedVerts[0].x, projectedVerts[0].y);
        for (let v = 1; v < projectedVerts.length; v++) {
          ctx.lineTo(projectedVerts[v].x, projectedVerts[v].y);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(
          projectedVerts[0].x,
          projectedVerts[0].y,
          projectedVerts[projectedVerts.length - 1].x,
          projectedVerts[projectedVerts.length - 1].y
        );

        const alpha = Math.min(Math.max(shard.opacity * scale * 1.4, 0.05), 0.55);
        const [r1, g1, b1] = palette.primary;
        const [r2, g2, b2] = palette.secondary;
        const [r3, g3, b3] = palette.accent;

        grad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${alpha * 0.35})`);
        grad.addColorStop(0.5, `rgba(${r2}, ${g2}, ${b2}, ${alpha * 0.14})`);
        grad.addColorStop(1, `rgba(${r3}, ${g3}, ${b3}, ${alpha * 0.45})`);

        ctx.fillStyle = grad;
        ctx.fill();

        ctx.lineWidth = Math.max(1.0 * scale, 0.6);
        ctx.strokeStyle = `rgba(${r3}, ${g3}, ${b3}, ${alpha * glow * 0.95})`;
        ctx.stroke();

        ctx.restore();
      }

      // Proximity telemetry constellation near pointer
      if (!prefersReducedMotion && mouseRef.current.isHovering) {
        const mx = mouseRef.current.screenX;
        const my = mouseRef.current.screenY;
        const [r3, g3, b3] = palette.accent;
        const cursorRadius = 225;

        ctx.save();
        const nearCursor = [];
        for (let i = 0; i < screenNodes.length; i++) {
          const n = screenNodes[i];
          const dx = n.x - mx;
          const dy = n.y - my;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < cursorRadius) {
            nearCursor.push({ ...n, d });
            const tetherAlpha = (1 - d / cursorRadius) * (theme === 'dark' ? 0.18 : 0.14);
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(${r3}, ${g3}, ${b3}, ${tetherAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        for (let i = 0; i < nearCursor.length; i++) {
          for (let j = i + 1; j < nearCursor.length; j++) {
            const a = nearCursor[i];
            const b = nearCursor[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const pairDist = Math.sqrt(dx * dx + dy * dy);
            if (pairDist < 160) {
              const linkAlpha = (1 - pairDist / 160) * (theme === 'dark' ? 0.16 : 0.12);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(${r3}, ${g3}, ${b3}, ${linkAlpha})`;
              ctx.lineWidth = 0.65;
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animFrameId.current = requestAnimationFrame(drawFrame);
      }
    };

    animFrameId.current = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [shardCount, speed, turbulence, glow, interactionMode, theme, prefersReducedMotion]);

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle architectural dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.14] dark:opacity-[0.16]"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)'
              : 'radial-gradient(rgba(24, 24, 27, 0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      />
      {/* Fixed pointer-events-none SVG noise overlay per DOM Cost guardrail */}
      {grain && (
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.025] dark:opacity-[0.035]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
          }}
        />
      )}
    </div>
  );
}
