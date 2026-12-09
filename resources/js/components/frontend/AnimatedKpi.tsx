import { useEffect, useRef, useState } from 'react';

import { KpiValue } from '@/components/ui';

interface AnimatedKpiProps {
    target: number;
    decimals?: number;
    suffix?: string;
    size?: 'sm' | 'md' | 'lg';
    accent?: boolean;
}

export function AnimatedKpi({ target, decimals = 0, suffix = '', size = 'lg', accent = false }: AnimatedKpiProps) {
    const ref = useRef<HTMLSpanElement | null>(null);
    const [display, setDisplay] = useState(() => `${target.toFixed(decimals)}${suffix}`);

    useEffect(() => {
        const element = ref.current;
        if (!element) {
            return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || typeof IntersectionObserver === 'undefined') {
            return;
        }

        let frameId = 0;

        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0]?.isIntersecting) {
                    return;
                }
                observer.disconnect();

                const duration = 680;
                const start = performance.now();

                const tick = (now: number) => {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - (1 - progress) ** 3;
                    const value = target * eased;

                    setDisplay(`${value.toFixed(decimals)}${suffix}`);

                    if (progress < 1) {
                        frameId = window.requestAnimationFrame(tick);
                    } else {
                        setDisplay(`${target.toFixed(decimals)}${suffix}`);
                    }
                };

                frameId = window.requestAnimationFrame(tick);
            },
            { threshold: 0.35 },
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            if (frameId !== 0) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, [target, decimals, suffix]);

    return (
        <span ref={ref} className="inline-block">
            <KpiValue size={size} accent={accent}>
                {display}
            </KpiValue>
        </span>
    );
}
