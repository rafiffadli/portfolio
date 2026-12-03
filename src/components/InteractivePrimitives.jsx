'use client';

import React, { useRef, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useInView,
  useReducedMotion,
  animate
} from 'framer-motion';

/**
 * SpotlightTiltCard
 * Cursor-tracking radial refraction border + optional subtle 3D spring tilt.
 * Driven strictly by MotionValues (zero React re-renders on pointer move).
 */
export function SpotlightTiltCard({
  children,
  className = '',
  enableTilt = true,
  maxTilt = 3.2,
  spotlightSize = 380,
  onClick,
  role,
  tabIndex,
  onKeyDown,
  ariaExpanded,
  ariaLabel
}) {
  const cardRef = useRef(null);
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const spotlightAlpha = useMotionValue(0);

  const smoothAlpha = useSpring(spotlightAlpha, { stiffness: 300, damping: 30 });
  const rawRotateX = useTransform(normY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rawRotateY = useTransform(normX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 26, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 26, mass: 0.5 });

  const spotlightBg = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${mouseX}px ${mouseY}px, rgba(45, 212, 191, 0.12), transparent 75%)`;

  const handlePointerMove = (e) => {
    if (reduce || !cardRef.current || e.pointerType === 'touch') return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    if (enableTilt && rect.width > 0 && rect.height > 0) {
      normX.set(x / rect.width - 0.5);
      normY.set(y / rect.height - 0.5);
    }
  };

  const handlePointerEnter = (e) => {
    if (reduce || e.pointerType === 'touch') return;
    spotlightAlpha.set(1);
  };

  const handlePointerLeave = () => {
    spotlightAlpha.set(0);
    normX.set(0);
    normY.set(0);
  };

  const shouldTilt = enableTilt && !reduce;

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      aria-expanded={ariaExpanded}
      aria-label={ariaLabel}
      style={
        shouldTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1100
            }
          : undefined
      }
      className={`relative overflow-hidden ${className}`}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
          style={{
            background: spotlightBg,
            opacity: smoothAlpha
          }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

/**
 * MagneticWrap
 * Subtle spring-physics magnetic pull wrapper for primary CTAs and interactive controls.
 * Uses MotionValues exclusively (never React state).
 */
export function MagneticWrap({ children, strength = 0.22, className = 'inline-flex' }) {
  const wrapRef = useRef(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 250, damping: 18, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 250, damping: 18, mass: 0.2 });

  const handlePointerMove = (e) => {
    if (reduce || !wrapRef.current || e.pointerType === 'touch') return;
    const rect = wrapRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    x.set(Math.max(-8, Math.min(8, deltaX)));
    y.set(Math.max(-6, Math.min(6, deltaY)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reduce ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScrambleText
 * Brief hex/cipher decode micro-interaction on hover or mount without shifting layout width.
 */
const CIPHER_CHARS = '0123456789ABCDEF/#*';

export function ScrambleText({ text, className = '', triggerOnMount = false }) {
  const spanRef = useRef(null);
  const frameRef = useRef(null);
  const reduce = useReducedMotion();

  const runScramble = () => {
    if (reduce || !spanRef.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const start = performance.now();
    const duration = 340;

    const tick = (now) => {
      if (!spanRef.current) return;
      const progress = Math.min((now - start) / duration, 1);
      const revealedCount = Math.floor(progress * text.length);

      let nextStr = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '&' || ch === '/' || i < revealedCount) {
          nextStr += ch;
        } else {
          nextStr += CIPHER_CHARS[(i + Math.floor(now / 32)) % CIPHER_CHARS.length];
        }
      }

      spanRef.current.textContent = progress >= 1 ? text : nextStr;

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (triggerOnMount && !reduce) {
      runScramble();
    }
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [text, triggerOnMount, reduce]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={runScramble}
      className={className}
    >
      {text}
    </span>
  );
}

/**
 * AnimatedCounter
 * Viewport-triggered tabular numeric count-up writing directly to DOM textContent (0 re-renders).
 */
export function AnimatedCounter({ target, suffix = '', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const reduce = useReducedMotion();
  const countVal = useMotionValue(0);

  useEffect(() => {
    if (!ref.current) return;
    if (reduce) {
      ref.current.textContent = `${target}${suffix}`;
      return;
    }
    if (!inView) return;

    const controls = animate(countVal, target, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${Math.round(latest)}${suffix}`;
        }
      }
    });

    return () => controls.stop();
  }, [inView, target, suffix, reduce, countVal]);

  return (
    <span ref={ref} className={className}>
      {target}
      {suffix}
    </span>
  );
}
