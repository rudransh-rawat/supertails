import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] bg-forest-900/5 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="relative h-full w-full origin-left bg-gradient-to-r from-tangerine-500 via-tangerine-400 to-forest-700"
        style={{ scaleX }}
      >
        {/* Tiny glowing orange paw-dot leading edge */}
        <span className="absolute -right-1 -top-[4px] h-[11px] w-[11px] rounded-full bg-tangerine-500 shadow-[0_0_12px_rgba(255,107,26,0.75)] ring-2 ring-mint-50" />
      </motion.div>
    </div>
  );
}
