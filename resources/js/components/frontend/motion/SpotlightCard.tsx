import { useRef } from 'react';
import type { HTMLAttributes, PointerEvent, ReactNode } from 'react';

type SpotlightVariant = 'surface' | 'glass' | 'highlight' | 'panel';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: SpotlightVariant;
    beam?: boolean;
    children: ReactNode;
}

const variantClasses: Record<SpotlightVariant, string> = {
    surface: 'border-border-subtle bg-surface',
    glass: 'border-white/[0.11] bg-white/[0.05] backdrop-blur-md',
    highlight: 'border-brand/75 bg-surface shadow-[0_0_48px_-14px_rgba(124,92,255,0.5)]',
    panel: 'border-border-subtle bg-[#0F0C1B]/95',
};

export function SpotlightCard({
    variant = 'surface',
    beam = false,
    children,
    className = '',
    onPointerMove,
    onPointerLeave,
    ...props
}: SpotlightCardProps) {
    const cardRef = useRef<HTMLDivElement | null>(null);

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === 'mouse' && cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
            cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
            cardRef.current.style.setProperty('--spot-opacity', '1');
        }
        onPointerMove?.(event);
    };

    const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
        if (cardRef.current) {
            cardRef.current.style.setProperty('--spot-opacity', '0');
        }
        onPointerLeave?.(event);
    };

    return (
        <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className={`group/spot relative rounded-2xl border transition-[border-color,box-shadow] duration-[var(--dur-state)] hover:border-brand/55 ${
                beam ? 'border-beam' : ''
            } ${variantClasses[variant]} ${className}`.trim()}
            {...props}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
                style={{
                    opacity: 'var(--spot-opacity, 0)',
                    background:
                        'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(124, 92, 255, 0.16), rgba(147, 51, 234, 0.05) 45%, transparent 72%)',
                }}
            />
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
}
