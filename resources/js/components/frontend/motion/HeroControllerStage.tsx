import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';

const maskStyle = {
    maskImage: 'radial-gradient(40% 47% at 50% 50%, #000 0%, #000 62%, rgba(0,0,0,0.33) 88%, transparent 100%)',
    WebkitMaskImage: 'radial-gradient(40% 47% at 50% 50%, #000 0%, #000 62%, rgba(0,0,0,0.33) 88%, transparent 100%)',
};

export function HeroControllerStage() {
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);

    const springConfig = { stiffness: 110, damping: 22, mass: 0.8 };
    const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-8, 8]), springConfig);
    const rotateX = useSpring(useTransform(pointerY, [-1, 1], [7, -7]), springConfig);
    const shiftX = useSpring(useTransform(pointerX, [-1, 1], [-12, 12]), springConfig);
    const shiftY = useSpring(useTransform(pointerY, [-1, 1], [-8, 8]), springConfig);

    const { scrollY } = useScroll();
    const scrollParallaxY = useTransform(scrollY, [0, 720], [0, 64]);
    const scrollScale = useTransform(scrollY, [0, 720], [1, 0.94]);

    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const finePointer = window.matchMedia('(pointer: fine)').matches;
        if (reducedMotion || !finePointer) {
            return;
        }

        const handlePointerMove = (event: MouseEvent) => {
            if (window.scrollY > 900) {
                return;
            }
            const nx = (event.clientX / window.innerWidth) * 2 - 1;
            const ny = (event.clientY / window.innerHeight) * 2 - 1;
            pointerX.set(nx);
            pointerY.set(ny);
        };

        const handleLeave = () => {
            pointerX.set(0);
            pointerY.set(0);
        };

        window.addEventListener('mousemove', handlePointerMove, { passive: true });
        document.addEventListener('mouseleave', handleLeave);

        return () => {
            window.removeEventListener('mousemove', handlePointerMove);
            document.removeEventListener('mouseleave', handleLeave);
        };
    }, [pointerX, pointerY]);

    return (
        <motion.div
            aria-hidden="true"
            style={{ y: scrollParallaxY, scale: scrollScale, perspective: 1100 }}
            className="pointer-events-none absolute -top-6 left-1/2 z-0 hidden w-[740px] -translate-x-[36%] lg:block xl:-top-8 xl:w-[860px]"
        >
            <div
                className="animate-vault-aura pointer-events-none absolute inset-x-16 inset-y-8 rounded-full"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(124,92,255,0.38) 0%, rgba(147,51,234,0.16) 52%, rgba(10,8,18,0) 76%)',
                }}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: 'preserve-3d' }}
            >
                <img
                    src="/images/landing/controller-hero.png"
                    alt=""
                    width={830}
                    height={467}
                    style={maskStyle}
                    className="animate-vault-float relative z-10 h-auto w-full object-cover mix-blend-lighten"
                />
            </motion.div>
        </motion.div>
    );
}
