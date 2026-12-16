import { useEffect, useRef } from "react";
import { fitCanvas } from "./canvas";
import { drawStreak, makeStreak, type Streak } from "./streaks";

const FILL = "pointer-events-none fixed inset-0 h-full w-full";

/** Cielo de estrellas fijas y estelas de luz detrás de todo el contenido (todas las páginas). */
export function Starfield() {
  const stars = useRef<HTMLCanvasElement>(null);
  const streaks = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const draw = () => {
      if (!stars.current) return;
      const [c, w, h] = fitCanvas(stars.current);
      c.clearRect(0, 0, w, h);
      let seed = 5;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < (window.innerWidth < 720 ? 90 : 200); i++) {
        c.globalAlpha = 0.25 + rnd() * 0.6;
        c.fillStyle = i % 9 ? "#f1eeff" : "#22d3ee";
        const size = rnd() < 0.93 ? 1 : 2;
        c.fillRect(rnd() * w, rnd() * h, size, size);
      }
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  useEffect(() => {
    const canvas = streaks.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const count = () => (window.innerWidth < 720 ? 22 : 46);
    let set: Streak[] = Array.from({ length: count() }, makeStreak);
    let frame = 0;
    let previous = 0;

    const render = (time: number) => {
      frame = 0;
      const [c, w, h] = fitCanvas(canvas);
      c.clearRect(0, 0, w, h);
      c.globalAlpha = 0.6;
      const dt = Math.min(0.05, (time - previous) / 1000 || 0.016);
      previous = time;
      for (const s of set) {
        if (reduced.matches) {
          const r = (Math.hypot(w, h) / 2) * (0.1 + s.p * 0.9);
          c.fillStyle = s.c;
          c.fillRect(w / 2 + Math.cos(s.a) * r, h / 2 + Math.sin(s.a) * r, 2, 2);
          continue;
        }
        s.p += s.v * dt * (0.35 + s.p * 1.4);
        if (s.p > 1) Object.assign(s, makeStreak(), { p: 0 });
        drawStreak(c, w, h, s, 1);
      }
      if (!reduced.matches && !document.hidden) frame = requestAnimationFrame(render);
    };
    const kick = () => {
      if (frame) return;
      previous = performance.now();
      frame = requestAnimationFrame(render);
    };
    const onResize = () => {
      if (set.length !== count()) set = Array.from({ length: count() }, makeStreak);
      kick();
    };
    const onVisible = () => !document.hidden && kick();

    kick();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisible);
    reduced.addEventListener("change", kick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisible);
      reduced.removeEventListener("change", kick);
    };
  }, []);

  return (
    <>
      <canvas ref={stars} aria-hidden="true" className={FILL} />
      <canvas ref={streaks} aria-hidden="true" className={FILL} />
    </>
  );
}
