"use client";

import { useState, useCallback } from "react";
import TimerRing from "./TimerRing";
import { getCompleteMsg } from "@/lib/messages";
import type { Mode } from "@/lib/storage";

interface Props {
  mode: Mode;
  onComplete: (routine: string, notes: string[]) => void;
  onBack: () => void;
}

type Step = "routine" | "breathe" | "stretch" | "journal" | "done";

const ROUTINES = ["풀수면", "러닝", "헬스상체", "헬스하체", "거북목", "라운드숄더"];

export default function EndFlow({ mode, onComplete, onBack }: Props) {
  const [step, setStep] = useState<Step>("routine");
  const [routine, setRoutine] = useState("풀수면");
  const [lines, setLines] = useState(["", "", ""]);
  const [doneMsg, setDoneMsg] = useState("");

  const onBreatheComplete = useCallback(() => setStep("stretch"), []);
  const onStretchComplete = useCallback(() => setStep("journal"), []);

  const stretchDuration = routine === "풀수면" ? 60 : 90;

  const handleFinish = () => {
    setDoneMsg(getCompleteMsg(mode, "end"));
    setStep("done");
  };

  if (step === "done") {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-dark-bg px-6">
        <p className="text-dark-text text-xl font-semibold mb-8">{doneMsg}</p>
        <button
          onClick={() => onComplete(routine, lines)}
          className="rounded-2xl px-8 py-4 bg-dark-card text-dark-text text-lg font-semibold"
        >
          홈으로
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-dark-bg px-6 gap-8">
      <button onClick={onBack} className="absolute top-6 left-6 text-dark-sub text-sm">← 돌아가기</button>

      <h2 className="text-2xl font-bold text-dark-text">🌙 END</h2>

      {step === "routine" && (
        <>
          <div className="w-full max-w-xs">
            <select
              value={routine}
              onChange={(e) => setRoutine(e.target.value)}
              className="w-full bg-dark-card text-dark-text rounded-2xl px-5 py-4 text-lg outline-none appearance-none cursor-pointer"
            >
              {ROUTINES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => setStep("breathe")}
            className="w-full max-w-xs rounded-2xl py-4 text-lg font-semibold bg-dark-accent text-dark-text"
          >
            시작
          </button>
        </>
      )}

      {step === "breathe" && (
        <TimerRing duration={60} label="호흡" dark onComplete={onBreatheComplete} />
      )}

      {step === "stretch" && (
        <TimerRing duration={stretchDuration} label="스트레칭" dark onComplete={onStretchComplete} />
      )}

      {step === "journal" && (
        <div className="flex flex-col gap-4 w-full max-w-xs">
          {lines.map((line, i) => (
            <input
              key={i}
              type="text"
              placeholder={`${i + 1}줄`}
              value={line}
              onChange={(e) => {
                const next = [...lines];
                next[i] = e.target.value;
                setLines(next);
              }}
              className="bg-dark-card text-dark-text rounded-2xl px-5 py-4 text-lg placeholder:text-dark-sub/50 outline-none"
            />
          ))}
          <button
            onClick={handleFinish}
            disabled={lines.every((l) => l.trim() === "")}
            className="w-full rounded-2xl py-4 text-lg font-semibold bg-dark-accent text-dark-text transition-opacity disabled:opacity-30"
          >
            완료
          </button>
        </div>
      )}
    </div>
  );
}
