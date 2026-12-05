import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/useMotion";

/** Soft glow that trails the cursor on devices with a real pointer. */
export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;

    const glow = glowRef.current;
    if (!glow) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let currentX = x;
    let currentY = y;
    let frame;
    let visible = false;

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        glow.classList.add("is-active");
      }
    };

    const loop = () => {
      currentX += (x - currentX) * 0.12;
      currentY += (y - currentY) * 0.12;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
