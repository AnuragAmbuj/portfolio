"use client";

import { ReactNode, useRef, useState } from "react";

interface TiltCard3DProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export default function TiltCard3D({ children, className = "" }: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1100px) rotateX(0deg) rotateY(0deg)");
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 6;
    const rotateX = -(py - 0.5) * 6;
    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`
    );
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handlePointerLeave = () => {
    setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)");
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform, transformStyle: "preserve-3d" }}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: sheen.opacity,
          background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(var(--primary-rgb), 0.08), transparent 65%)`,
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
