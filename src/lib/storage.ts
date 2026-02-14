export interface DayData {
  date: string;
  startDone: boolean;
  move: { squat: number; calf: number; goal: { squat: number; calf: number } };
  endDone: boolean;
  routine: string;
  note1: string;
  note2: string;
  note3: string;
}

const KEY_PREFIX = "routine_";

export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dayKey(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function emptyDay(date: string): DayData {
  return { date, startDone: false, move: { squat: 0, calf: 0, goal: { squat: 30, calf: 30 } }, endDone: false, routine: "풀수면", note1: "", note2: "", note3: "" };
}

export function loadDay(date: string): DayData {
  if (typeof window === "undefined") return emptyDay(date);
  const raw = localStorage.getItem(KEY_PREFIX + date);
  if (!raw) return emptyDay(date);
  return JSON.parse(raw) as DayData;
}

export function saveDay(data: DayData) {
  localStorage.setItem(KEY_PREFIX + data.date, JSON.stringify(data));
}

export function loadWeek(): DayData[] {
  return Array.from({ length: 7 }, (_, i) => loadDay(dayKey(i - 6)));
}

export function getEndStreak(): number {
  let count = 0;
  for (let i = -1; ; i--) {
    const d = loadDay(dayKey(i));
    if (d.endDone) count++;
    else break;
  }
  const today = loadDay(todayKey());
  if (today.endDone) count++;
  return count;
}

export type Mode = "calm" | "brutal";

export function loadMode(): Mode {
  if (typeof window === "undefined") return "calm";
  return (localStorage.getItem("routine_mode") as Mode) || "calm";
}

export function saveMode(m: Mode) {
  localStorage.setItem("routine_mode", m);
}
