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
  perspective?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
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
  perspective = 1000,
  stiffness = 180,
  damping = 12,
  mass = 0.5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    if (width === 0 || height === 0) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = Math.max(0, Math.min(1, mouseX / width));
    const yPct = Math.max(0, Math.min(1, mouseY / height));

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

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
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={{
          scale: isHovered ? scale : 1,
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
          willChange: "transform",
          ...style,
        }}
        className={className}
      >
        {/* Dynamic glare spotlight */}
        {showGlare && (
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              pointerEvents: "none",
              zIndex: 10,
              opacity: isHovered ? 1 : 0,
              transition: "opacity 0.35s ease-out",
              background: glareBackground,
            }}
          />
        )}

        {/* Optional Holographic Foil Sheen layer */}
        {holographic && (
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              pointerEvents: "none",
              zIndex: 11,
              opacity: isHovered ? 0.95 : 0.28,
              transition: "opacity 0.35s ease-out",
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
