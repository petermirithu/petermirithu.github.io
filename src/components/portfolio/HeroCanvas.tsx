import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./fx";

const GLYPHS = ["0", "1", "{", "}", "<", ">", "/", ";", "=", "(", ")", "[", "]", "+", "*"];
const SPACING = 38;
const RADIUS = 150;

interface Slash {
  x: number;
  y: number;
  ang: number;
  born: number;
}

export function HeroCanvas({ onSlash }: { onSlash?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onSlashRef = useRef(onSlash);
  onSlashRef.current = onSlash;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue("--foreground").trim() || "white";
    const red = styles.getPropertyValue("--signal").trim() || "red";
    const reduced = prefersReducedMotion();

    let w = 0;
    let h = 0;
    let n = 0;
    let hx = new Float32Array(0);
    let hy = new Float32Array(0);
    let x = new Float32Array(0);
    let y = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let glyph = new Uint8Array(0);

    const build = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      n = cols * rows;
      hx = new Float32Array(n);
      hy = new Float32Array(n);
      x = new Float32Array(n);
      y = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      glyph = new Uint8Array(n);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          hx[i] = x[i] = c * SPACING;
          hy[i] = y[i] = r * SPACING;
          glyph[i] = Math.floor(Math.random() * GLYPHS.length);
        }
      }
    };

    const pointer = { x: -9999, y: -9999 };
    const slashes: Slash[] = [];
    let lastInteraction = performance.now();
    let lastAuto = 0;
    let visible = true;
    let raf = 0;

    const addSlash = (sx: number, sy: number, now: number) => {
      const ang = (Math.random() - 0.5) * 1.2 + (Math.random() < 0.5 ? 0 : Math.PI);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      const tx = Math.cos(ang);
      const ty = Math.sin(ang);
      for (let i = 0; i < n; i++) {
        const s = ((x[i] ?? 0) - sx) * nx + ((y[i] ?? 0) - sy) * ny;
        const a = Math.abs(s);
        if (a < 110) {
          const f = (1 - a / 110) * 16 * (s < 0 ? -1 : 1);
          const jitter = (Math.random() - 0.5) * 6;
          vx[i] = (vx[i] ?? 0) + nx * f + tx * jitter;
          vy[i] = (vy[i] ?? 0) + ny * f + ty * jitter;
        }
      }
      slashes.push({ x: sx, y: sy, ang, born: now });
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = "12px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < n; i++) {
        let px = x[i] ?? 0;
        let py = y[i] ?? 0;
        let pvx = vx[i] ?? 0;
        let pvy = vy[i] ?? 0;
        const ox = hx[i] ?? 0;
        const oy = hy[i] ?? 0;

        const dx = px - pointer.x;
        const dy = py - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < RADIUS * RADIUS && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = (1 - d / RADIUS) * 2.2;
          pvx += (dx / d) * f;
          pvy += (dy / d) * f;
        }
        pvx += (ox - px) * 0.035;
        pvy += (oy - py) * 0.035;
        pvx *= 0.86;
        pvy *= 0.86;
        px += pvx;
        py += pvy;
        x[i] = px;
        y[i] = py;
        vx[i] = pvx;
        vy[i] = pvy;

        const disp = Math.min(Math.hypot(px - ox, py - oy) / 36, 1);
        ctx.globalAlpha = 0.09 + disp * 0.8;
        ctx.fillStyle = disp > 0.3 ? red : fg;
        ctx.fillText(GLYPHS[glyph[i] ?? 0] ?? "0", px, py);
      }

      for (let s = slashes.length - 1; s >= 0; s--) {
        const sl = slashes[s];
        if (!sl) continue;
        const life = Math.max(0, (now - sl.born) / 750);
        if (life >= 1) {
          slashes.splice(s, 1);
          continue;
        }
        const len = Math.hypot(w, h);
        const grow = Math.min(life / 0.18, 1);
        const cx = Math.cos(sl.ang);
        const cy = Math.sin(sl.ang);
        ctx.save();
        ctx.globalAlpha = 1 - life;
        ctx.strokeStyle = fg;
        ctx.shadowColor = red;
        ctx.shadowBlur = 24;
        ctx.lineWidth = 2.5 * (1 - life) + 0.5;
        ctx.beginPath();
        ctx.moveTo(sl.x - cx * len, sl.y - cy * len);
        ctx.lineTo(sl.x - cx * len + cx * 2 * len * grow, sl.y - cy * len + cy * 2 * len * grow);
        ctx.stroke();
        ctx.globalAlpha = (1 - life) * 0.6;
        ctx.strokeStyle = red;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(sl.x, sl.y, life * 280, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (visible) {
        if (now - lastInteraction > 3500 && now - lastAuto > 2600) {
          lastAuto = now;
          addSlash(w * (0.15 + Math.random() * 0.7), h * (0.2 + Math.random() * 0.6), now);
        }
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };

    const local = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      pointer.x = p.x;
      pointer.y = p.y;
      lastInteraction = performance.now();
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest("a, button")) return;
      const p = local(e);
      const now = performance.now();
      lastInteraction = now;
      addSlash(p.x, p.y, now);
      onSlashRef.current?.();
    };

    build();
    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw(performance.now());
    });
    ro.observe(host);

    if (reduced) {
      draw(performance.now());
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
