import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 220,
        damping: 32,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-linear-to-r from-brand-cta via-brand to-brand-glow shadow-[0_0_12px_rgba(124,92,255,0.9)]"
        />
    );
}
