import type { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'surface' | 'glass' | 'highlight' | 'panel';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: CardVariant;
    children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
    surface: 'border-border-subtle bg-surface',
    glass: 'border-white/[0.11] bg-white/[0.05] backdrop-blur-md',
    highlight: 'border-brand/80 bg-surface shadow-[0_0_48px_-14px_rgba(124,92,255,0.5)]',
    panel: 'border-border-subtle bg-[#0F0C1B]/95',
};

export function Card({ variant = 'surface', children, className = '', ...props }: CardProps) {
    return (
        <div className={`rounded-2xl border ${variantClasses[variant]} ${className}`.trim()} {...props}>
            {children}
        </div>
    );
}
