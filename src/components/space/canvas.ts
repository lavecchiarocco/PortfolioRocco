/** Ajusta el canvas a su tamaño en pantalla (hasta 2x de densidad). */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const density = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * density) || canvas.height !== Math.round(h * density)) {
    canvas.width = w * density;
    canvas.height = h * density;
  }
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(density, 0, 0, density, 0, 0);
  return [ctx, w, h] as const;
}
