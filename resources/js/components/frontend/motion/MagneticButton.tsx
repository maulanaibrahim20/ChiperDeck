import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';

interface MagneticButtonProps {
    children: ReactNode;
    strength?: number;
    className?: string;
}

export function MagneticButton({ children, strength = 6, className = '' }: MagneticButtonProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.45 });
    const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.45 });

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse' || !ref.current) {
            return;
        }
        const rect = ref.current.getBoundingClientRect();
        const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

        rawX.set(Math.max(-1, Math.min(1, relX)) * strength);
        rawY.set(Math.max(-1, Math.min(1, relY)) * strength);
    };

    const handlePointerLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return (
        <motion.div
            ref={ref}
            style={{ x, y }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className={`inline-flex ${className}`.trim()}
        >
            {children}
        </motion.div>
    );
}
