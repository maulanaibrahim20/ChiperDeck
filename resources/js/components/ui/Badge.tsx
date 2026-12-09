import type { ReactNode } from 'react';

type BadgeVariant = 'default' | 'brand' | 'pixel' | 'status';

interface BadgeProps {
    variant?: BadgeVariant;
    dot?: boolean;
    children: ReactNode;
    className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
    default: 'border-border-subtle bg-elevated/80 text-text-secondary',
    brand: 'border-brand/45 bg-brand/15 text-brand-soft',
    pixel: 'border-brand/40 bg-brand/12 font-pixel tracking-[0.06em] text-brand-soft',
    status: 'border-brand/40 bg-elevated/90 text-brand-soft uppercase tracking-[0.08em]',
};

export function Badge({ variant = 'default', dot = false, children, className = '' }: BadgeProps) {
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${variantClasses[variant]} ${className}`.trim()}
        >
            {dot && <span className="size-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_8px_#7C5CFF]" />}
            {children}
        </span>
    );
}
