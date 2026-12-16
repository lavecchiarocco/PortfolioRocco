export type Streak = { a: number; p: number; v: number; l: number; w: number; c: string };

const COLORS = ["#f1eeff", "#22d3ee", "#22d3ee", "#a78bfa"];

export const makeStreak = (): Streak => ({
  a: Math.random() * Math.PI * 2,
  p: Math.random(),
  v: 0.16 + Math.random() * 0.5,
  l: 0.04 + Math.random() * 0.2,
  w: 0.6 + Math.random() * 1.8,
  c: COLORS[(Math.random() * COLORS.length) | 0]!,
});

export function drawStreak(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  s: Streak,
  boost: number,
) {
  const r = Math.hypot(w, h) / 2;
  const from = r * (0.08 + s.p * s.p);
  const length = r * s.l * (0.3 + s.p) * boost;
  const x = Math.cos(s.a);
  const y = Math.sin(s.a);
  const ax = w / 2 + x * from;
  const ay = h / 2 + y * from;
  const bx = w / 2 + x * (from + length);
  const by = h / 2 + y * (from + length);
  const gradient = c.createLinearGradient(ax, ay, bx, by);
  gradient.addColorStop(0, `${s.c}00`);
  gradient.addColorStop(1, s.c);
  c.strokeStyle = gradient;
  c.lineWidth = s.w * (0.4 + s.p);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(ax, ay);
  c.lineTo(bx, by);
  c.stroke();
}
