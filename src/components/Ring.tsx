"use client";

interface RingProps {
  segments: { done: boolean; label: string }[];
  size?: number;
  dark?: boolean;
}

export default function Ring({ segments, size = 200, dark = false }: RingProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 12;
  const circumference = 2 * Math.PI * r;
  const gap = 8;
  const segLen = (circumference - gap * segments.length) / segments.length;

  return (
    <svg width={size} height={size} className="block">
      {segments.map((seg, i) => {
        const offset = i * (segLen + gap);
        const color = seg.done
          ? dark ? "#A89888" : "#E8A87C"
          : dark ? "#4A4A4A" : "#E8DDD0";
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={6}
            strokeDasharray={`${segLen} ${circumference - segLen}`}
            strokeDashoffset={-offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${cx} ${cy})`}
            className="transition-colors duration-500"
          />
        );
      })}
      {segments.map((seg, i) => {
        const angle = ((i * (360 / segments.length)) + (360 / segments.length / 2) - 90) * (Math.PI / 180);
        const tx = cx + (r - 24) * Math.cos(angle);
        const ty = cy + (r - 24) * Math.sin(angle);
        return (
          <text
            key={`t${i}`}
            x={tx}
            y={ty}
            textAnchor="middle"
            dominantBaseline="central"
            className={`text-[11px] font-medium ${dark ? "fill-dark-sub" : "fill-warm-sub"}`}
          >
            {seg.label}
          </text>
        );
      })}
    </svg>
  );
}
