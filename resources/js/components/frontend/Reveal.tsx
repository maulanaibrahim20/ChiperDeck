import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    delayMs?: number;
    y?: number;
    className?: string;
}

export function Reveal({ children, delayMs = 0, y = 22, className = '' }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
                duration: 0.52,
                delay: delayMs / 1000,
                ease: [0.16, 1, 0.3, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
