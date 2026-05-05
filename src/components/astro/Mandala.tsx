"use client";

import { cn } from "@/lib/utils";

interface MandalaProps {
  size?: number;
  className?: string;
  rotate?: boolean;
  variant?: "lotus" | "navagraha" | "nakshatra";
  opacity?: number;
}

/**
 * Decorative SVG mandala — pure CSS, no external assets.
 * Used as a background flourish behind hero sections and questions.
 */
export function Mandala({
  size = 400,
  className,
  rotate = true,
  variant = "lotus",
  opacity = 0.22,
}: MandalaProps) {
  return (
    <div
      className={cn("pointer-events-none select-none", rotate && "animate-rotate-slow", className)}
      style={{ width: size, height: size, opacity }}
      aria-hidden="true"
    >
      {variant === "lotus" && <LotusMandala />}
      {variant === "navagraha" && <NavagrahaMandala />}
      {variant === "nakshatra" && <NakshatraMandala />}
    </div>
  );
}

function LotusMandala() {
  return (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
      <g stroke="#C9A961" strokeWidth="0.8" fill="none">
        <circle cx="200" cy="200" r="180" />
        <circle cx="200" cy="200" r="160" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="140" />
        <circle cx="200" cy="200" r="100" />
        <circle cx="200" cy="200" r="60" />
        <circle cx="200" cy="200" r="20" fill="#C9A961" fillOpacity="0.4" />
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          return (
            <line
              key={i}
              x1="200"
              y1="200"
              x2="200"
              y2="40"
              transform={`rotate(${angle} 200 200)`}
              strokeDasharray="1 8"
            />
          );
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          return (
            <path
              key={i}
              d="M 200 100 Q 220 150 200 200 Q 180 150 200 100 Z"
              transform={`rotate(${angle} 200 200)`}
              strokeWidth="1"
              fill="#C9A961"
              fillOpacity="0.05"
            />
          );
        })}
      </g>
    </svg>
  );
}

function NavagrahaMandala() {
  return (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
      <g stroke="#C9A961" strokeWidth="0.8" fill="none">
        <circle cx="200" cy="200" r="180" />
        <circle cx="200" cy="200" r="20" fill="#C9A961" fillOpacity="0.6" />
        {Array.from({ length: 9 }).map((_, i) => {
          const angle = ((i * 360) / 9) - 90;
          const x = 200 + 140 * Math.cos((angle * Math.PI) / 180);
          const y = 200 + 140 * Math.sin((angle * Math.PI) / 180);
          return (
            <g key={i}>
              <line x1="200" y1="200" x2={x} y2={y} strokeDasharray="2 4" />
              <circle cx={x} cy={y} r="14" fill="#FBF7F0" />
              <circle cx={x} cy={y} r="14" />
              <circle cx={x} cy={y} r="3" fill="#C9A961" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function NakshatraMandala() {
  return (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
      <g stroke="#C9A961" strokeWidth="0.6" fill="none">
        <circle cx="200" cy="200" r="180" />
        <circle cx="200" cy="200" r="120" strokeDasharray="3 5" />
        {Array.from({ length: 27 }).map((_, i) => {
          const angle = ((i * 360) / 27) - 90;
          const x = 200 + 180 * Math.cos((angle * Math.PI) / 180);
          const y = 200 + 180 * Math.sin((angle * Math.PI) / 180);
          return <circle key={i} cx={x} cy={y} r="2.5" fill="#C9A961" />;
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = ((i * 360) / 12) - 90;
          const x1 = 200 + 50 * Math.cos((angle * Math.PI) / 180);
          const y1 = 200 + 50 * Math.sin((angle * Math.PI) / 180);
          const x2 = 200 + 180 * Math.cos((angle * Math.PI) / 180);
          const y2 = 200 + 180 * Math.sin((angle * Math.PI) / 180);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
    </svg>
  );
}

export function StarField({ count = 20, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const delay = Math.random() * 4;
        const size = 1 + Math.random() * 2;
        return (
          <span
            key={i}
            className="animate-twinkle absolute rounded-full bg-gold"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
