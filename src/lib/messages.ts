import type { Mode } from "./storage";

const CALM_COMPLETE: Record<string, string[]> = {
  start: ["좋은 아침.", "하루가 시작됐어.", "차분하게."],
  move: ["잘 움직였어.", "몸이 깨어났어.", "충분해."],
  end: ["수면 신호 전송됨.", "오늘도 마무리.", "잘 했어."],
};

const BRUTAL_COMPLETE: Record<string, string[]> = {
  start: ["일어났으면 됐다.", "눈 떴으면 시작이다.", "각성 완료."],
  move: ["이 정도는 기본.", "근육이 기억한다.", "끝. 다음."],
  end: ["오늘 종료.", "내일 또 온다.", "수면 모드 진입."],
};

const CALM_FAIL: Record<string, string> = {
  start: "내일 다시.",
  move: "괜찮아, 내일.",
  end: "쉬어도 돼.",
};

const BRUTAL_FAIL: Record<string, string> = {
  start: "안 한 건 안 한 거다.",
  move: "몸은 거짓말 안 한다.",
  end: "빠진 건 빠진 거다.",
};

export function getCompleteMsg(mode: Mode, flow: string): string {
  const pool = mode === "calm" ? CALM_COMPLETE[flow] : BRUTAL_COMPLETE[flow];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getFailMsg(mode: Mode, flow: string): string {
  return mode === "calm" ? CALM_FAIL[flow] : BRUTAL_FAIL[flow];
}
