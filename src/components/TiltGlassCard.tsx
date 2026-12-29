import React, { useRef, useState } from "react";

interface TiltGlassCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  variant?: "default" | "composer" | "highlight";
  onClick?: () => void;
}

export function TiltGlassCard({
  children,
  className = "",
  maxTilt = 4.5,
  variant = "default",
  onClick
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [spot, setSpot] = useState({ x: 50, y: 20, opacity: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - relY) * maxTilt * 2;

    setTransform(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0px)`
    );
    setSpot({
      x: relX * 100,
      y: relY * 100,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  const surfaceClass =
    variant === "composer"
      ? "glass-composer"
      : variant === "highlight"
        ? "glass-result-highlight"
        : "glass-panel";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden rounded-[28px] transition-transform duration-200 ease-out will-change-transform ${surfaceClass} ${className}`}
      style={{ transform, transformStyle: "preserve-3d" }}
    >
      {/* Top specular prism edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px glass-specular-line opacity-90"
      />

      {/* Pointer-reactive glass refraction highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(500px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.11), rgba(139,92,246,0.10) 30%, transparent 66%)`
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
