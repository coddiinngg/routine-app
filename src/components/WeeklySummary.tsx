"use client";

import { useMemo } from "react";
import { loadWeek } from "@/lib/storage";

interface Props {
  onClose: () => void;
}

export default function WeeklySummary({ onClose }: Props) {
  const stats = useMemo(() => {
    const week = loadWeek();
    let start = 0, move = 0, end = 0;
    for (const d of week) {
      if (d.startDone) start++;
      if (d.move.squat >= d.move.goal.squat && d.move.calf >= d.move.goal.calf) move++;
      if (d.endDone) end++;
    }
    return { start, move, end };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20" />
      <div
        className="relative w-full max-w-sm bg-warm-card rounded-t-3xl px-6 py-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-warm-sub/30 rounded-full mx-auto mb-6" />
        <p className="text-warm-sub text-xs mb-4">최근 7일</p>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-warm-text text-lg">
            <span>☀ START</span>
            <span className="font-bold">{stats.start}/7</span>
          </div>
          <div className="flex justify-between text-warm-text text-lg">
            <span>💪 MOVE</span>
            <span className="font-bold">{stats.move}/7</span>
          </div>
          <div className="flex justify-between text-warm-text text-lg">
            <span>🌙 END</span>
            <span className="font-bold">{stats.end}/7</span>
          </div>
        </div>
      </div>
    </div>
  );
}
