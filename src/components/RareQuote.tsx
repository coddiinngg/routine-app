"use client";

import { useMemo } from "react";
import { getEndStreak } from "@/lib/storage";

interface Props {
  fallback: string;
}

export default function RareQuote({ fallback }: Props) {
  const rare = useMemo(() => {
    const streak = getEndStreak();
    if (streak >= 30 && Math.random() < 0.05) return true;
    return false;
  }, []);

  if (rare) {
    return (
      <div className="mt-6 text-center">
        <p className="text-2xl font-bold text-warm-text">인정.</p>
        <p className="text-xs text-warm-sub mt-1">(30일 연속인 너를 보며)</p>
      </div>
    );
  }

  return <p className="mt-6 text-sm text-warm-sub text-center">{fallback}</p>;
}
