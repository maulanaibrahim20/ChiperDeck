interface EyebrowProps {
    children: string;
    centered?: boolean;
    className?: string;
}

export function Eyebrow({ children, centered = false, className = '' }: EyebrowProps) {
    return (
        <p
            className={`inline-flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-text-secondary ${
                centered ? 'justify-center' : ''
            } ${className}`.trim()}
        >
            <span aria-hidden="true" className="text-text-muted">
                —
            </span>
            <span>{children}</span>
        </p>
    );
}
