import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const PARTICLE_COLORS = ["#D9FF36", "#EDEAE4", "#FFFFFF", "#F5A1C7", "#E5B49A"];

export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = { x: width / 2, y: height / 2, active: false };
    const ring = { x: width / 2, y: height / 2 };
    let hovered = false;
    let pressed = false;
    let rafId = 0;

    /** @type {Array<{x:number,y:number,vx:number,vy:number,size:number,life:number,decay:number,color:string,rot:number,vRot:number,outlined:boolean}>} */
    const particles = [];

    const spawnDiamond = (x, y, size, vx, vy, outlined = false) => {
      if (particles.length > 130) particles.shift();
      particles.push({
        x,
        y,
        vx,
        vy,
        size,
        life: 1,
        decay: outlined ? 0.016 : 0.02 + Math.random() * 0.015,
        color:
          PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        rot: (Math.random() - 0.5) * 0.6,
        vRot: (Math.random() - 0.5) * 0.06,
        outlined,
      });
    };

    const drawDiamond = (p) => {
      const s = p.size * p.life;
      if (s <= 0.4) return;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life * (p.outlined ? 0.55 : 0.92));

      // Crisp 4-point faceted diamond silhouette
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.72, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.72, 0);
      ctx.closePath();

      if (p.outlined) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.fill();

        // Subtle inner facet glint on larger diamonds
        if (s > 5) {
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.25, -s * 0.15);
          ctx.lineTo(-s * 0.72, 0);
          ctx.closePath();
          ctx.fillStyle = "rgba(255,255,255,0.45)";
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${pressed ? 0.75 : 1})`;
      }

      const el = document.elementFromPoint(mouse.x, mouse.y);
      hovered = Boolean(
        el?.closest(
          "a, button, input, textarea, select, [role='tab'], [role='button']",
        ),
      );

      // Subtle trailing sparkle on mouse movement
      if (Math.random() > 0.35) {
        const size = 2.5 + Math.random() * 5.5;
        spawnDiamond(
          mouse.x + (Math.random() - 0.5) * 10,
          mouse.y + (Math.random() - 0.5) * 10,
          size,
          (Math.random() - 0.5) * 1.1,
          (Math.random() - 0.5) * 1.1,
          Math.random() > 0.75,
        );
      }
    };

    const onMouseDown = () => {
      pressed = true;
      if (!mouse.active) return;
      // Radial burst on click
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const speed = 1.6 + Math.random() * 1.8;
        spawnDiamond(
          mouse.x,
          mouse.y,
          i % 2 === 0 ? 7.5 : 4,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          i % 3 === 0,
        );
      }
    };

    const onMouseUp = () => {
      pressed = false;
    };

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      if (!mouse.active) return;
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      const velocity = Math.min(24, Math.abs(dy));
      const dir = dy > 0 ? -1 : 1;

      // XXL -> Small cascading diamond stream driven by scroll speed
      const count = velocity > 10 ? 5 : 3;
      for (let i = 0; i < count; i++) {
        const isXXL = i === 0 && velocity > 6;
        const size = isXXL
          ? 11 + Math.random() * 10
          : 2.5 + Math.random() * 6.5;
        spawnDiamond(
          mouse.x + (Math.random() - 0.5) * (isXXL ? 24 : 18),
          mouse.y + (Math.random() - 0.5) * 16,
          size,
          (Math.random() - 0.5) * 1.8,
          dir * (1.4 + Math.random() * (velocity * 0.14 + 1.2)),
          isXXL,
        );
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth outer diamond frame lag
      ring.x += (mouse.x - ring.x) * 0.15;
      ring.y += (mouse.y - ring.y) * 0.15;

      if (ringRef.current && mouse.active) {
        const scale = pressed ? 0.85 : hovered ? 1.8 : 1;
        ringRef.current.style.opacity = "1";
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) rotate(45deg) scale(${scale})`;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
        } else {
          drawDiamond(p);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
    >
      {/* XXL -> Small Faceted Diamond Flow Canvas */}
      <canvas ref={canvasRef} className="h-full w-full" />

      {/* Outer Trailing Diamond Frame */}
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 h-8 w-8 border border-accent/90 transition-[opacity,border-color] duration-200 will-change-transform mix-blend-difference"
      />

      {/* Crisp Faceted SVG Diamond Core */}
      <svg
        ref={dotRef}
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 will-change-transform mix-blend-difference"
      >
        <path d="M12 2L20 12L12 22L4 12L12 2Z" fill="#D9FF36" />
        <path
          d="M12 2L16 12L12 22L8 12L12 2Z"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />
      </svg>
    </div>
  );
}
