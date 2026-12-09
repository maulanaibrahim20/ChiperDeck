import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '0123456789ABCDEF';

interface CipherCodeProps {
    code: string;
    className?: string;
}

export function CipherCode({ code, className = '' }: CipherCodeProps) {
    const [display, setDisplay] = useState(code);
    const frameRef = useRef<number | null>(null);
    const prevCodeRef = useRef(code);

    const runScramble = useCallback((target: string) => {
        if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplay(target);
            return;
        }

        if (frameRef.current !== null) {
            window.cancelAnimationFrame(frameRef.current);
        }

        const duration = 260;
        const start = performance.now();

        const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const settledCount = Math.floor(progress * target.length);

            const next = target
                .split('')
                .map((char, index) => {
                    if (char === ' ' || index < settledCount) {
                        return char;
                    }
                    return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                })
                .join('');

            setDisplay(next);

            if (progress < 1) {
                frameRef.current = window.requestAnimationFrame(step);
            } else {
                setDisplay(target);
                frameRef.current = null;
            }
        };

        frameRef.current = window.requestAnimationFrame(step);
    }, []);

    useEffect(() => {
        if (prevCodeRef.current !== code) {
            prevCodeRef.current = code;
            runScramble(code);
        }
    }, [code, runScramble]);

    useEffect(() => {
        return () => {
            if (frameRef.current !== null) {
                window.cancelAnimationFrame(frameRef.current);
            }
        };
    }, []);

    return (
        <span onMouseEnter={() => runScramble(code)} className={`tabular-nums ${className}`.trim()}>
            {display}
        </span>
    );
}
