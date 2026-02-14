"use client";

import { useState } from "react";

interface Props {
  onComplete: () => void;
  onBack: () => void;
}

export default function StartFlow({ onComplete, onBack }: Props) {
  const [water, setWater] = useState(false);
  const [light, setLight] = useState(false);
  const [sentence, setSentence] = useState("");

  const canFinish = water && light && sentence.trim().length > 0;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-warm-bg px-6 gap-8">
      <button onClick={onBack} className="absolute top-6 left-6 text-warm-sub text-sm">← 돌아가기</button>

      <h2 className="text-2xl font-bold text-warm-text">☀ START</h2>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <label className="flex items-center gap-3 bg-warm-card rounded-2xl px-5 py-4 cursor-pointer">
          <input
            type="checkbox"
            checked={water}
            onChange={(e) => setWater(e.target.checked)}
            className="w-5 h-5 accent-warm-accent"
          />
          <span className="text-warm-text text-lg">💧 물 한 잔</span>
        </label>

        <label className="flex items-center gap-3 bg-warm-card rounded-2xl px-5 py-4 cursor-pointer">
          <input
            type="checkbox"
            checked={light}
            onChange={(e) => setLight(e.target.checked)}
            className="w-5 h-5 accent-warm-accent"
          />
          <span className="text-warm-text text-lg">☀️ 빛 쬐기</span>
        </label>

        <input
          type="text"
          placeholder="오늘 1문장"
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          className="bg-warm-card rounded-2xl px-5 py-4 text-warm-text text-lg placeholder:text-warm-sub/50 outline-none w-full"
        />
      </div>

      <button
        onClick={onComplete}
        disabled={!canFinish}
        className="w-full max-w-xs rounded-2xl py-4 text-lg font-semibold bg-warm-accent text-white transition-opacity disabled:opacity-30"
      >
        완료
      </button>
    </div>
  );
}
