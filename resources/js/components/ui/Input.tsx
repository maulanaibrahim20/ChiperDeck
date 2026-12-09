import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    rounded?: 'full' | 'xl';
    leading?: ReactNode;
    trailing?: ReactNode;
    containerClassName?: string;
}

export function Input({
    label,
    error,
    id,
    rounded = 'xl',
    leading,
    trailing,
    className = '',
    containerClassName = '',
    ...props
}: InputProps) {
    const radiusClass = rounded === 'full' ? 'rounded-full' : 'rounded-xl';

    return (
        <div className={`flex flex-col gap-1.5 ${containerClassName}`.trim()}>
            {label && (
                <label htmlFor={id} className="text-xs font-medium text-text-secondary">
                    {label}
                </label>
            )}
            <div
                className={`flex items-center gap-2 border bg-surface/90 px-4 transition-[border-color,box-shadow] duration-[var(--dur-micro)] focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25 ${
                    error ? 'border-red-500/70' : 'border-border-subtle'
                } ${radiusClass}`}
            >
                {leading && <span className="shrink-0 text-text-muted">{leading}</span>}
                <input
                    id={id}
                    className={`h-11 w-full bg-transparent text-base text-white placeholder:text-text-muted focus:outline-none sm:text-sm ${className}`.trim()}
                    {...props}
                />
                {trailing && <span className="shrink-0">{trailing}</span>}
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
    );
}
