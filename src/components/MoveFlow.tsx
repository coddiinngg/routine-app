"use client";

import { useState } from "react";
import type { DayData } from "@/lib/storage";

interface Props {
  day: DayData;
  onComplete: (squat: number, calf: number) => void;
  onBack: () => void;
}

export default function MoveFlow({ day, onComplete, onBack }: Props) {
  const [squat, setSquat] = useState(day.move.squat);
  const [calf, setCalf] = useState(day.move.calf);
  const squatGoal = day.move.goal.squat;
  const calfGoal = day.move.goal.calf;

  const squatDone = squat >= squatGoal;
  const calfDone = calf >= calfGoal;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-warm-bg px-6 gap-8">
      <button onClick={onBack} className="absolute top-6 left-6 text-warm-sub text-sm">← 돌아가기</button>

      <h2 className="text-2xl font-bold text-warm-text">💪 MOVE</h2>

      <div className="flex flex-col gap-6 w-full max-w-xs">
        <div className="bg-warm-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-warm-text text-lg font-semibold">스쿼트</span>
            <span className={`text-lg font-bold ${squatDone ? "text-green-600" : "text-warm-accent"}`}>
              {squat}/{squatGoal}
            </span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setSquat((p) => p + 5)} disabled={squatDone} className="flex-1 rounded-xl py-3 bg-warm-bg text-warm-text font-semibold disabled:opacity-30">+5</button>
            <button onClick={() => setSquat((p) => p + 10)} disabled={squatDone} className="flex-1 rounded-xl py-3 bg-warm-bg text-warm-text font-semibold disabled:opacity-30">+10</button>
          </div>
        </div>

        <div className="bg-warm-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-warm-text text-lg font-semibold">카프레이즈</span>
            <span className={`text-lg font-bold ${calfDone ? "text-green-600" : "text-warm-accent"}`}>
              {calf}/{calfGoal}
            </span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setCalf((p) => p + 5)} disabled={calfDone} className="flex-1 rounded-xl py-3 bg-warm-bg text-warm-text font-semibold disabled:opacity-30">+5</button>
            <button onClick={() => setCalf((p) => p + 10)} disabled={calfDone} className="flex-1 rounded-xl py-3 bg-warm-bg text-warm-text font-semibold disabled:opacity-30">+10</button>
          </div>
        </div>
      </div>

      <button
        onClick={() => onComplete(squat, calf)}
        disabled={!squatDone || !calfDone}
        className="w-full max-w-xs rounded-2xl py-4 text-lg font-semibold bg-warm-accent text-white transition-opacity disabled:opacity-30"
      >
        완료
      </button>
    </div>
  );
}
