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
  glowColor = "rgba(73, 135, 164, 0.35)",
  perspective = 1000,
  stiffness = 180,
  damping = 12,
  mass = 0.5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for normalized mouse position [0, 1], centered at 0.5
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Silky smooth spring physics with gentle elastic recoil on release
  const springOptions = { stiffness, damping, mass };
  const mouseXSpring = useSpring(x, springOptions);
  const mouseYSpring = useSpring(y, springOptions);

  // Map mouse range [0, 1] to rotation angles [-maxTilt, maxTilt]
  const rotateX = useTransform(mouseYSpring, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(mouseXSpring, [0, 1], [-maxTilt, maxTilt]);

  // Glare spotlight position percentage
  const glareX = useTransform(mouseXSpring, [0, 1], [0, 100]);
  const glareY = useTransform(mouseYSpring, [0, 1], [0, 100]);

  const glareBackground = useMotionTemplate`radial-gradient(circle 350px at ${glareX}% ${glareY}%, ${glowColor} 0%, transparent 80%)`;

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
    // Spring returns to 0.5 with a subtle elastic bounce back to center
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
        {/* Dynamic glare lighting overlay */}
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
        {children}
      </motion.div>
    </div>
  );
}
