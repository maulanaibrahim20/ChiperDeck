import { Link } from '@inertiajs/react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'white' | 'ghost' | 'icon';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children: ReactNode;
    className?: string;
}

type LinkButtonProps = SharedButtonProps & {
    href: string;
    external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>;

type NativeButtonProps = SharedButtonProps & {
    href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        'bg-linear-to-r from-brand-cta via-brand-cta-mid to-brand-cta-end text-white shadow-[0_8px_28px_-6px_rgba(124,92,255,0.65)] hover:brightness-110',
    secondary: 'border border-border-elevated bg-surface/90 text-white hover:border-brand/60 hover:bg-elevated/90',
    white: 'bg-white text-canvas hover:bg-white/90',
    ghost: 'text-text-secondary hover:bg-white/5 hover:text-white',
    icon: 'border border-border-subtle bg-elevated/70 text-text-secondary hover:border-brand/50 hover:text-white',
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: 'h-9 px-4 text-xs font-semibold',
    md: 'h-11 px-5 text-sm font-semibold',
    lg: 'h-12 px-6 text-sm font-semibold',
};

const iconSizeClasses: Record<ButtonSize, string> = {
    sm: 'size-8',
    md: 'size-9',
    lg: 'size-10',
};

export function Button(props: ButtonProps) {
    const { variant = 'primary', size = 'md', children, className = '' } = props;

    const base =
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full transition-[transform,background-color,border-color,color,filter,box-shadow] duration-[var(--dur-micro)] ease-[var(--ease-vault-snap)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50';

    const sizing = variant === 'icon' ? iconSizeClasses[size] : sizeClasses[size];
    const classes = `${base} ${variantClasses[variant]} ${sizing} ${className}`.trim();

    if (typeof props.href === 'string') {
        const { href, external, variant: _v, size: _s, children: _c, className: _cl, ...anchorRest } = props;
        const isHashOrExternal = external || href.startsWith('#') || href.startsWith('http');

        if (isHashOrExternal) {
            return (
                <a
                    href={href}
                    className={classes}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    {...anchorRest}
                >
                    {children}
                </a>
            );
        }

        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    const { type = 'button', variant: _v, size: _s, children: _c, className: _cl, ...buttonRest } = props;

    return (
        <button type={type} className={classes} {...buttonRest}>
            {children}
        </button>
    );
}
