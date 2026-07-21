import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1200; // 1200ms (Faster load)
    const startTime = performance.now();
    let animFrame: number;
    let timeoutId: number;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);

      setCount(currentCount);

      if (progress < 1) {
        animFrame = requestAnimationFrame(updateCounter);
      } else {
        timeoutId = window.setTimeout(() => {
          onComplete();
        }, 400);
      }
    };

    animFrame = requestAnimationFrame(updateCounter);
    return () => {
      if (animFrame) {
        cancelAnimationFrame(animFrame);
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [onComplete]);

  // Tech-focused rotating words
  const words = ["Code", "Secure", "Evolve"];
  const wordIndex = Math.min(Math.floor(count / 33.4), 2);

  return (
    <div id="loading-screen" className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-16 overflow-hidden select-none">
      {/* Top Left Label */}
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xs text-muted uppercase tracking-[0.3em] font-body"
        >
          Mohammed Almarzooq — Portfolio
        </motion.div>
        <div className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">
          System: Active
        </div>
      </div>

      {/* Center Word Rotator */}
      <div className="flex items-center justify-center my-auto">
        <div className="h-24 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ y: 40, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 0.8, filter: "blur(0px)" }}
              exit={{ y: -40, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary text-center tracking-widest uppercase font-semibold"
            >
              {words[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Counter and Progress */}
      <div className="flex flex-col gap-8">
        <div className="flex items-end justify-between">
          <div className="text-xs text-muted max-w-xs leading-relaxed hidden md:block font-body">
            Securing digital frontiers and engineering intelligent systems at King Saud University.
          </div>
          <div className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums tracking-tighter leading-none">
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative w-full h-[3px] bg-stroke/50 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full accent-gradient rounded-full"
            style={{
              width: `${count}%`,
              boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
