import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { Badge, BrandLogo, Button, Card, ChevronLeftIcon, KpiValue, Toast } from '@/components/ui';

interface AuthShowcase {
    badge: string;
    imageSrc: string;
    imageAlt: string;
    title: string;
    description: string;
    statValue: string;
    statLabel: string;
}

interface AuthLayoutProps {
    children: ReactNode;
    showcase: AuthShowcase;
}

export function AuthLayout({ children, showcase }: AuthLayoutProps) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-screen bg-canvas text-text-primary">
                <div className="grid min-h-screen w-full lg:grid-cols-2">
                    {/* Left Column — Header + Form */}
                    <div className="flex flex-col px-6 py-7 sm:px-10 lg:px-14">
                        <header className="flex items-center justify-between gap-4">
                            <BrandLogo variant="lockup" />
                            <Button variant="secondary" size="md" href="/" className="px-4 text-xs text-text-secondary">
                                <ChevronLeftIcon className="size-3.5" />
                                <span>Back to Home</span>
                            </Button>
                        </header>

                        <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-6 sm:py-8">
                            {children}
                        </main>
                    </div>

                    {/* Right Column — Encrypted Vault Visual Panel */}
                    <aside className="hidden p-6 lg:flex lg:flex-col">
                        <Card
                            variant="panel"
                            className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl p-8 xl:p-10"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                                style={{
                                    background:
                                        'radial-gradient(circle, rgba(124,92,255,0.26) 0%, rgba(147,51,234,0.1) 48%, rgba(15,12,27,0) 74%)',
                                }}
                            />

                            <div className="relative z-10">
                                <Badge variant="status" dot className="px-3.5 py-1.5 text-[11px]">
                                    {showcase.badge}
                                </Badge>
                            </div>

                            <div className="relative z-10 my-6 flex flex-1 items-center justify-center">
                                <img
                                    src={showcase.imageSrc}
                                    alt={showcase.imageAlt}
                                    width={380}
                                    height={380}
                                    style={{
                                        maskImage: 'radial-gradient(closest-side, black 72%, transparent 100%)',
                                        WebkitMaskImage: 'radial-gradient(closest-side, black 72%, transparent 100%)',
                                    }}
                                    className="max-h-[360px] w-auto object-contain mix-blend-lighten drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
                                />
                            </div>

                            <Card
                                variant="surface"
                                className="relative z-10 flex items-center justify-between gap-6 rounded-2xl border-border-subtle/90 bg-surface/90 p-6 backdrop-blur-sm"
                            >
                                <div className="min-w-0 flex-1">
                                    <h2 className="text-base font-bold text-white">{showcase.title}</h2>
                                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                                        {showcase.description}
                                    </p>
                                </div>

                                <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-border-subtle bg-canvas/85 px-5 py-4 text-center">
                                    <KpiValue size="sm" className="text-xl sm:text-2xl">
                                        {showcase.statValue}
                                    </KpiValue>
                                    <span className="mt-1.5 text-[11px] font-medium text-brand-soft">
                                        {showcase.statLabel}
                                    </span>
                                </div>
                            </Card>
                        </Card>
                    </aside>
                </div>
                <Toast />
            </div>
        </MotionConfig>
    );
}
