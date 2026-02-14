"use client";

import { useEffect, useState, useRef } from "react";

interface TimerRingProps {
  duration: number; // seconds
  size?: number;
  dark?: boolean;
  label: string;
  onComplete: () => void;
}

export default function TimerRing({ duration, size = 220, dark, label, onComplete }: TimerRingProps) {
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      const e = (Date.now() - startRef.current) / 1000;
      if (e >= duration) {
        setElapsed(duration);
        clearInterval(id);
        setTimeout(onComplete, 400);
      } else {
        setElapsed(e);
      }
    }, 50);
    return () => clearInterval(id);
  }, [duration, onComplete]);

  const r = size / 2 - 12;
  const circumference = 2 * Math.PI * r;
  const progress = elapsed / duration;
  const dashoffset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center gap-4">
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={dark ? "#4A4A4A" : "#E8DDD0"}
          strokeWidth={6}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={dark ? "#A89888" : "#E8A87C"}
          strokeWidth={6}
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-[stroke-dashoffset] duration-100 ease-linear"
        />
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          dominantBaseline="central"
          className={`text-sm font-medium ${dark ? "fill-dark-sub" : "fill-warm-sub"}`}
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
