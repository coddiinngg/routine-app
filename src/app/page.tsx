"use client";

import { useState, useEffect, useCallback } from "react";
import Home from "@/components/Home";
import StartFlow from "@/components/StartFlow";
import MoveFlow from "@/components/MoveFlow";
import EndFlow from "@/components/EndFlow";
import { loadDay, saveDay, todayKey, loadMode, saveMode, type DayData, type Mode } from "@/lib/storage";

export type Flow = "home" | "start" | "move" | "end";
export type DoneState = { start: boolean; move: boolean; end: boolean };

export default function Page() {
  const [flow, setFlow] = useState<Flow>("home");
  const [day, setDay] = useState<DayData | null>(null);
  const [mode, setMode] = useState<Mode>("calm");

  useEffect(() => {
    setDay(loadDay(todayKey()));
    setMode(loadMode());
  }, []);

  const persist = useCallback((d: DayData) => {
    setDay(d);
    saveDay(d);
  }, []);

  const toggleMode = useCallback(() => {
    setMode((m) => {
      const next = m === "calm" ? "brutal" : "calm";
      saveMode(next);
      return next;
    });
  }, []);

  if (!day) return null;

  const done: DoneState = {
    start: day.startDone,
    move: day.move.squat >= day.move.goal.squat && day.move.calf >= day.move.goal.calf,
    end: day.endDone,
  };

  const completeStart = () => {
    persist({ ...day, startDone: true });
    setFlow("home");
  };

  const completeMove = (squat: number, calf: number) => {
    persist({ ...day, move: { ...day.move, squat, calf } });
    setFlow("home");
  };

  const completeEnd = (routine: string, notes: string[]) => {
    persist({ ...day, endDone: true, routine, note1: notes[0], note2: notes[1], note3: notes[2] });
    setFlow("home");
  };

  if (flow === "start") return <StartFlow onComplete={completeStart} onBack={() => setFlow("home")} />;
  if (flow === "move") return <MoveFlow day={day} onComplete={completeMove} onBack={() => setFlow("home")} />;
  if (flow === "end") return <EndFlow mode={mode} onComplete={completeEnd} onBack={() => setFlow("home")} />;

  return <Home done={done} mode={mode} onSelect={setFlow} onToggleMode={toggleMode} />;
}
