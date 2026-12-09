import { Link } from '@inertiajs/react';

interface BrandLogoProps {
    variant?: 'emblem' | 'lockup';
    subtitle?: string;
    href?: string;
    className?: string;
}

export function BrandLogo({ variant = 'lockup', subtitle, href = '/', className = '' }: BrandLogoProps) {
    const emblem = (
        <span className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-elevated/90 shadow-[0_0_24px_rgba(124,92,255,0.4)] transition-transform duration-150 group-hover:scale-105">
            <img
                src="/images/brand/logo/cipherdeck-logo-64.png"
                alt="CipherDeck"
                width={28}
                height={28}
                className="size-7 rounded-md object-contain"
            />
        </span>
    );

    const content =
        variant === 'emblem' ? (
            emblem
        ) : (
            <span className="inline-flex items-center gap-3">
                <span className="relative inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-brand/35 bg-elevated/90 shadow-[0_0_18px_rgba(124,92,255,0.3)]">
                    <img
                        src="/images/brand/logo/cipherdeck-logo-64.png"
                        alt=""
                        width={24}
                        height={24}
                        className="size-6 object-contain"
                    />
                </span>
                <span className="flex flex-col leading-tight">
                    <span className="text-[17px] font-bold tracking-tight text-white">CipherDeck</span>
                    {subtitle && (
                        <span className="text-[10px] font-semibold tracking-[0.14em] text-brand-soft uppercase">
                            {subtitle}
                        </span>
                    )}
                </span>
            </span>
        );

    return (
        <Link
            href={href}
            aria-label="CipherDeck Home"
            className={`group inline-flex items-center focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${className}`}
        >
            {content}
        </Link>
    );
}
