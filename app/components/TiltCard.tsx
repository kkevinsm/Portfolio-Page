"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  scale?: number;
  glowColor?: string;
  showGlare?: boolean;
  holographic?: boolean;
  sheenOpacity?: number;
  perspective?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
  /** Snow settles on the tilting element itself (Snow.tsx). Not with `overflow: hidden`, which would cut it off. */
  snow?: boolean;
}

export default function TiltCard({
  children,
  className = "",
  style = {},
  maxTilt = 5,
  scale = 1,
  glowColor = "rgba(165, 161, 245, 0.35)",
  showGlare = true,
  holographic = false,
  sheenOpacity = 1,
  perspective = 1000,
  stiffness = 180,
  damping = 12,
  mass = 0.5,
  snow = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springOptions = { stiffness, damping, mass };
  const mouseXSpring = useSpring(x, springOptions);
  const mouseYSpring = useSpring(y, springOptions);

  const rotateX = useTransform(mouseYSpring, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(mouseXSpring, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(mouseXSpring, [0, 1], [0, 100]);
  const glareY = useTransform(mouseYSpring, [0, 1], [0, 100]);
  const foilAngle = useTransform(mouseXSpring, [0, 1], [105, 155]);

  const glareBackground = useMotionTemplate`radial-gradient(circle 340px at ${glareX}% ${glareY}%, ${glowColor} 0%, transparent 78%)`;
  const holoSheenBackground = useMotionTemplate`linear-gradient(${foilAngle}deg, transparent 15%, rgba(203, 239, 108, 0.14) 36%, rgba(124, 232, 255, 0.18) 50%, rgba(165, 161, 245, 0.18) 64%, rgba(244, 155, 139, 0.12) 78%, transparent 92%)`;

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    if (width === 0 || height === 0) return;

    const xPct = Math.max(0, Math.min(1, (clientX - rect.left) / width));
    const yPct = Math.max(0, Math.min(1, (clientY - rect.top) / height));

    x.set(xPct);
    y.set(yPct);
  };

  const resetTilt = () => {
    setIsActive(false);
    x.set(0.5);
    y.set(0.5);
  };

  const overlayClipPath =
    typeof style.borderRadius === "string" || typeof style.borderRadius === "number"
      ? `inset(0 round ${style.borderRadius})`
      : undefined;

  return (
    <div
      style={{
        perspective: `${perspective}px`,
        width: "100%",
        height: "100%",
      }}
    >
      <motion.div
        ref={cardRef}
        data-snow={snow || undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          setIsActive(true);
          updateTiltFromClient(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          updateTiltFromClient(e.clientX, e.clientY);
        }}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") resetTilt();
        }}
        onTouchStart={(e) => {
          setIsActive(true);
          if (e.touches[0]) {
            updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) {
            updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={resetTilt}
        onTouchCancel={resetTilt}
        animate={{
          scale: isActive ? scale : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 14,
          mass: 0.5,
        }}
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          position: "relative",
          width: "100%",
          height: "100%",
          willChange: isActive ? "transform" : "auto",
          ...style,
        }}
        className={className}
      >
        {/* Dynamic glare spotlight (mounted only while active to save mobile GPU memory) */}
        {showGlare && isActive && (
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: style.borderRadius ?? "inherit",
              clipPath: overlayClipPath,
              overflow: "hidden",
              pointerEvents: "none",
              zIndex: 10,
              opacity: sheenOpacity,
              transition: "opacity 0.25s ease-out",
              background: glareBackground,
            }}
          />
        )}

        {/* Optional Holographic Foil Sheen layer (mounted only while active to save mobile GPU memory) */}
        {holographic && isActive && (
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: style.borderRadius ?? "inherit",
              clipPath: overlayClipPath,
              overflow: "hidden",
              pointerEvents: "none",
              zIndex: 11,
              opacity: 0.95 * sheenOpacity,
              transition: "opacity 0.25s ease-out",
              background: holoSheenBackground,
              mixBlendMode: "screen",
            }}
          />
        )}

        {children}
      </motion.div>
    </div>
  );
}
