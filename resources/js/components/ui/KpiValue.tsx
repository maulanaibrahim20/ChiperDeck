import type { ReactNode } from 'react';

type KpiSize = 'sm' | 'md' | 'lg';

interface KpiValueProps {
    children: ReactNode;
    size?: KpiSize;
    accent?: boolean;
    className?: string;
}

const sizeClasses: Record<KpiSize, string> = {
    sm: 'text-2xl sm:text-3xl leading-tight tracking-[-0.02em]',
    md: 'text-3xl sm:text-4xl leading-none tracking-[-0.02em]',
    lg: 'text-4xl sm:text-[52px] leading-[1.08] tracking-[-0.02em]',
};

export function KpiValue({ children, size = 'lg', accent = false, className = '' }: KpiValueProps) {
    return (
        <span
            className={`font-pixel font-normal ${accent ? 'text-brand' : 'text-white'} ${sizeClasses[size]} ${className}`.trim()}
        >
            {children}
        </span>
    );
}
