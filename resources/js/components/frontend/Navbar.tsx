import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';

import { BrandLogo, Button, GridDotsIcon, InstagramIcon, PlayIcon, SocialXIcon, XIcon } from '@/components/ui';

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface SharedProps {
    auth?: {
        user: AuthUser | null;
    };
    [key: string]: unknown;
}

const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Vault', href: '#vault' },
    { label: 'Platforms', href: '#platforms' },
    { label: 'Security', href: '#security' },
    { label: 'Pricing', href: '#pricing' },
];

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;

    const handleLogout = () => {
        setMenuOpen(false);
        router.post('/logout');
    };

    return (
        <header className="sticky top-0 z-40 border-b border-white/[0.04] bg-canvas/80 backdrop-blur-xl">
            <div className="flex h-20 w-full items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
                <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((item, idx) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className={`text-sm font-medium transition-colors duration-[var(--dur-micro)] hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
                                idx === 0 ? 'text-white' : 'text-text-secondary'
                            }`}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center lg:hidden">
                    <BrandLogo variant="lockup" />
                </div>

                <div className="hidden lg:flex">
                    <BrandLogo variant="emblem" />
                </div>

                <div className="flex items-center gap-2.5">
                    <div className="hidden items-center gap-2 sm:flex">
                        <Button variant="icon" size="sm" href="https://x.com" external aria-label="CipherDeck on X">
                            <SocialXIcon />
                        </Button>
                        <Button
                            variant="icon"
                            size="sm"
                            href="https://instagram.com"
                            external
                            aria-label="CipherDeck on Instagram"
                        >
                            <InstagramIcon />
                        </Button>
                        <Button
                            variant="icon"
                            size="sm"
                            href="https://youtube.com"
                            external
                            aria-label="CipherDeck on YouTube"
                        >
                            <PlayIcon />
                        </Button>
                    </div>

                    <div className="hidden items-center gap-2.5 lg:flex">
                        {user ? (
                            <>
                                <span className="max-w-[160px] truncate rounded-full border border-brand/35 bg-elevated/80 px-3.5 py-2 text-xs font-medium text-brand-soft">
                                    {user.name}
                                </span>
                                <Button variant="secondary" size="sm" onClick={handleLogout} className="px-4">
                                    Log Out
                                </Button>
                            </>
                        ) : (
                            <Button variant="secondary" size="sm" href="/login" className="px-4">
                                Sign In
                            </Button>
                        )}
                    </div>

                    <div className="lg:hidden">
                        <Button
                            variant="secondary"
                            size="md"
                            aria-expanded={menuOpen}
                            aria-controls="frontend-nav-menu"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="px-4 text-xs"
                        >
                            {menuOpen ? (
                                <XIcon className="size-4" />
                            ) : (
                                <GridDotsIcon className="size-3.5 text-brand-soft" />
                            )}
                            <span>{menuOpen ? 'Close' : 'Menu'}</span>
                        </Button>
                    </div>
                </div>
            </div>

            {menuOpen && (
                <div
                    id="frontend-nav-menu"
                    className="border-t border-border-subtle bg-surface/95 backdrop-blur-xl lg:hidden"
                >
                    <div className="flex w-full flex-col gap-4 px-5 py-5 sm:px-8">
                        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                            {navLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-text-secondary transition-colors hover:bg-white/5 hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-4">
                            {user ? (
                                <>
                                    <span className="rounded-full border border-brand/35 bg-elevated/80 px-3.5 py-2 text-xs font-medium text-brand-soft">
                                        {user.name}
                                    </span>
                                    <Button variant="secondary" size="md" onClick={handleLogout}>
                                        Log Out
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        variant="secondary"
                                        size="md"
                                        href="/login"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        Sign In
                                    </Button>
                                    <Button
                                        variant="primary"
                                        size="md"
                                        href="/register"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        Create Free Vault
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
