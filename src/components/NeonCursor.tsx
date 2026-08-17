"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TrailPoint {
  id: number;
  x: number;
  y: number;
}

export default function NeonCursor() {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const pointIdRef = useRef(0);

  useEffect(() => {
    // Check if device supports hover (desktop)
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;

    let lastX = 0;
    let lastY = 0;

    const moveCursor = (e: MouseEvent) => {
      const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      
      // Spawn a new neon dot if moved enough distance
      if (distance > 12) {
        lastX = e.clientX;
        lastY = e.clientY;

        const newPoint: TrailPoint = {
          id: pointIdRef.current++,
          x: e.clientX,
          y: e.clientY,
        };

        setTrail((prev) => [...prev, newPoint]);

        // Remove the point after the animation finishes
        setTimeout(() => {
          setTrail((prev) => prev.filter((p) => p.id !== newPoint.id));
        }, 600); // 600ms lifetime matching the transition
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[10000] overflow-hidden">
      <AnimatePresence>
        {trail.map((point) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute rounded-full bg-[#00ccff] shadow-[0_0_20px_4px_rgba(0,204,255,0.8)] mix-blend-screen"
            style={{
              left: point.x - 6, // center the 12px dot
              top: point.y - 6,
              width: "12px",
              height: "12px",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
