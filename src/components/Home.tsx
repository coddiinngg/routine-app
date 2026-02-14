"use client";

import { useMemo, useState } from "react";
import Ring from "./Ring";
import WeeklySummary from "./WeeklySummary";
import RareQuote from "./RareQuote";
import type { DoneState, Flow } from "@/app/page";
import type { Mode } from "@/lib/storage";

const QUOTES = [
  "오늘도 한 걸음.",
  "작은 루틴이 큰 변화를 만든다.",
  "꾸준함이 재능을 이긴다.",
  "지금 이 순간에 집중.",
  "어제보다 나은 오늘.",
  "몸이 먼저, 마음이 따라온다.",
  "시작이 반이다.",
  "쉬어가도 괜찮아.",
  "나를 위한 시간.",
  "하루를 디자인하자.",
];

interface HomeProps {
  done: DoneState;
  mode: Mode;
  onSelect: (f: Flow) => void;
  onToggleMode: () => void;
}

export default function Home({ done, mode, onSelect, onToggleMode }: HomeProps) {
  const quote = useMemo(() => QUOTES[Math.floor(Math.random() * QUOTES.length)], []);
  const [showWeekly, setShowWeekly] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const segments = [
    { done: done.start, label: "START" },
    { done: done.move, label: "MOVE" },
    { done: done.end, label: "END" },
  ];

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-between bg-warm-bg px-6 py-12">
      <button
        onClick={() => setShowSettings((p) => !p)}
        className="absolute top-5 right-5 text-warm-sub text-xl leading-none"
      >
        ⋯
      </button>

      {showSettings && (
        <div className="absolute top-12 right-5 bg-warm-card rounded-2xl p-4 shadow-lg z-10 min-w-[140px]">
          <p className="text-warm-sub text-xs mb-2">모드</p>
          <button
            onClick={onToggleMode}
            className="w-full text-left text-warm-text text-sm font-semibold py-1"
          >
            {mode === "calm" ? "☁ Calm" : "⚡ Brutal"} → 탭하여 전환
          </button>
        </div>
      )}

      <div className="flex-1 flex items-center">
        <button onClick={() => setShowWeekly(true)} className="focus:outline-none">
          <Ring segments={segments} size={220} />
        </button>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={() => onSelect("start")}
          disabled={done.start}
          className="w-full rounded-2xl py-4 text-lg font-semibold bg-warm-card text-warm-text transition-opacity disabled:opacity-40"
        >
          ☀ START
        </button>
        <button
          onClick={() => onSelect("move")}
          disabled={done.move}
          className="w-full rounded-2xl py-4 text-lg font-semibold bg-warm-card text-warm-text transition-opacity disabled:opacity-40"
        >
          💪 MOVE
        </button>
        <button
          onClick={() => onSelect("end")}
          disabled={done.end}
          className="w-full rounded-2xl py-4 text-lg font-semibold bg-warm-card text-warm-text transition-opacity disabled:opacity-40"
        >
          🌙 END
        </button>
      </div>

      <RareQuote fallback={quote} />

      {showWeekly && <WeeklySummary onClose={() => setShowWeekly(false)} />}
    </div>
  );
}
