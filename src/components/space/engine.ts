import { fitCanvas } from "./canvas";
import { drawStreak, makeStreak } from "./streaks";

const isSmall = () => window.innerWidth < 720;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Animaciones de la portada: salto entre sectores, intro inclinada (crawl) y
 * muñeco (salta al tocarlo). Las estelas de fondo viven en <Starfield />. No captura el scroll: solo lo lee.
 * Devuelve la función de limpieza.
 */
export function startSpaceEngine(root: HTMLElement) {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const $$ = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));

  const top = $("#top");
  const deep = $(".deep");
  const wrap = $("#crawl");
  const stage = $("#stage");
  const rollEl = $("#roll");
  const pal = $("#pal");
  const modeButton = $<HTMLButtonElement>("#mode");
  const jumpCanvas = $<HTMLCanvasElement>("#jump");
  const sectors = $$(".sector");
  const hud = $$("#hud button");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const abort = new AbortController();
  const { signal } = abort;

  let reading = false;
  let current = 0;
  let jumpFrame = 0;

  /** Salto corto de estrellas (700 ms) que no bloquea nada. */
  function jump() {
    if (reduced.matches) return;
    cancelAnimationFrame(jumpFrame);
    const [c, w, h] = fitCanvas(jumpCanvas);
    const set = Array.from({ length: isSmall() ? 26 : 60 }, makeStreak);
    const start = performance.now();
    const frame = (time: number) => {
      const k = clamp((time - start) / 700);
      c.clearRect(0, 0, w, h);
      if (k >= 1) return;
      const wave = Math.sin(k * Math.PI);
      c.globalAlpha = wave * 0.75;
      for (const s of set) {
        drawStreak(c, w, h, { ...s, p: Math.min(1, 0.15 + s.p * 0.35 + k * 0.7) }, 0.6 + wave * 2);
      }
      jumpFrame = requestAnimationFrame(frame);
    };
    frame(start);
  }

  /* ── Intro inclinada ── */
  const crawling = () => root.classList.contains("crawl");
  const crawlStart = () => wrap.getBoundingClientRect().top + window.scrollY;

  const offsetInRoll = (el: HTMLElement) => {
    let y = 0;
    let node: HTMLElement | null = el;
    while (node && node !== rollEl) {
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return y;
  };

  const size = () => {
    wrap.style.height = crawling() ? `${rollEl.offsetHeight + stage.offsetHeight * 1.15}px` : "";
  };

  const moveRoll = () => {
    rollEl.style.transform = crawling()
      ? `translateY(${stage.offsetHeight - Math.max(0, window.scrollY - crawlStart())}px)`
      : "";
  };

  /** El hero se aleja hacia el fondo mientras se scrollea. */
  const recede = () => {
    const p = reduced.matches ? 0 : clamp(window.scrollY / (window.innerHeight * 0.8));
    deep.style.transform = p ? `scale(${1 - 0.93 * Math.pow(p, 0.8)})` : "";
    deep.style.opacity = String(1 - p * p);
    deep.style.visibility = p >= 1 ? "hidden" : "";
  };

  const go = (el: HTMLElement) => {
    if (el === top) return window.scrollTo(0, 0);
    if (!crawling()) return el.scrollIntoView();
    window.scrollTo(0, crawlStart() + offsetInRoll(el) + stage.offsetHeight * 0.52);
  };

  /* ── Muñeco: quieto en su lugar; al tocarlo salta como un Jedi ── */
  const figure = pal.firstElementChild as SVGElement;
  let jumping = false;

  const jediJump = () => {
    if (reduced.matches || jumping) return;
    jumping = true;
    const up = Math.min(window.innerHeight * 0.45, 360);
    const spin = figure.animate(
      [
        { transform: "translateY(0) scale(1.2,.78)" },
        {
          transform: `translateY(${-up * 0.6}px) scale(.9,1.12) rotate(-90deg)`,
          offset: 0.25,
          easing: "ease-out",
        },
        { transform: `translateY(${-up}px) rotate(-200deg)`, offset: 0.5, easing: "ease-in" },
        { transform: `translateY(${-up * 0.35}px) rotate(-320deg)`, offset: 0.75 },
        { transform: "translateY(0) rotate(-360deg) scale(.95,1.08)", offset: 0.86 },
        { transform: "rotate(-360deg) scale(1.22,.76)", offset: 0.92 },
        { transform: "rotate(-360deg)" },
      ],
      { duration: 1000 },
    );
    spin.onfinish = spin.oncancel = () => {
      jumping = false;
    };
  };

  pal.addEventListener("click", jediJump, { signal });

  /* ── Inclinación 3D de las tarjetas siguiendo el mouse (no en modo película) ── */
  if (window.matchMedia("(hover: hover)").matches) {
    $$(".ficha, .card, .coords > div, #contacto, .glass").forEach((el) => {
      el.addEventListener(
        "pointermove",
        (event) => {
          if (reduced.matches || crawling()) return;
          const box = el.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width - 0.5;
          const y = (event.clientY - box.top) / box.height - 0.5;
          el.style.transform = `perspective(1100px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
        },
        { signal },
      );
      el.addEventListener("pointerleave", () => (el.style.transform = ""), { signal });
    });
  }

  const track = () => {
    const travelled = crawling() ? window.scrollY - crawlStart() : 0;
    const h = window.innerHeight;
    let index = 0;
    sectors.forEach((s, k) => {
      const reached = crawling()
        ? travelled >= offsetInRoll(s) + h * 0.2
        : s.getBoundingClientRect().top <= h * 0.45;
      if (k && reached) index = k;
    });
    if (index !== current) {
      current = index;
      jump();
    }
    hud.forEach((dot, k) => dot.classList.toggle("on", k === current));
  };

  const setMode = () => {
    root.classList.toggle("crawl", !reading && !reduced.matches);
    modeButton.textContent = reading ? "Modo película" : "Modo lectura";
    size();
    moveRoll();
  };

  const onScroll = () => {
    moveRoll();
    recede();
    track();
  };

  window.addEventListener("scroll", onScroll, { passive: true, signal });
  window.addEventListener(
    "resize",
    () => {
      size();
      onScroll();
    },
    { signal },
  );
  reduced.addEventListener(
    "change",
    () => {
      setMode();
      recede();
    },
    { signal },
  );

  modeButton.addEventListener(
    "click",
    () => {
      const at = sectors[current]!;
      reading = !reading;
      setMode();
      go(at);
      track();
    },
    { signal },
  );

  hud.forEach((dot, k) => dot.addEventListener("click", () => go(sectors[k]!), { signal }));

  root.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element).closest('a[href^="#"]');
      if (!link || !crawling()) return;
      const target = document.getElementById(link.getAttribute("href")!.slice(1));
      if (!target) return;
      event.preventDefault();
      go(target);
    },
    { signal },
  );

  // Con teclado, el elemento enfocado se trae a la parte legible del plano.
  rollEl.addEventListener(
    "focusin",
    (event) => {
      const el = event.target as HTMLElement;
      if (crawling() && el.matches(":focus-visible")) go(el);
    },
    { signal },
  );

  const resize = new ResizeObserver(() => {
    size();
    moveRoll();
  });
  resize.observe(rollEl);

  setMode();
  onScroll();

  // Llegada con ancla (por ejemplo, "Volver a Proyectos" desde un caso de estudio).
  const hashTimer = window.setTimeout(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) go(target);
  }, 80);

  return () => {
    abort.abort();
    resize.disconnect();
    cancelAnimationFrame(jumpFrame);
    window.clearTimeout(hashTimer);
    root.classList.remove("crawl");
  };
}
